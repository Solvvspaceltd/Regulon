import { randomUUID } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import pg from "pg";
import { expect, type Browser, type Page } from "@playwright/test";
import { MAIL_FILE } from "../playwright.config";

type Mail = { to: string; subject: string; text: string };

function mailFor(to: string): Mail[] {
  if (!existsSync(MAIL_FILE)) return [];
  // Only complete lines: the server may be part-way through writing the last
  // one, and the callers poll, so it is read on the next attempt.
  const text = readFileSync(MAIL_FILE, "utf8");
  return text
    .slice(0, text.lastIndexOf("\n") + 1)
    .split("\n")
    .filter(Boolean)
    .map((l) => JSON.parse(l) as Mail)
    .filter((m) => m.to === to);
}

/** Waits for the newest email to `to` matching `pattern`, and returns the first capture. */
export async function fromMail(to: string, pattern: RegExp, after = 0) {
  let found: string | undefined;
  await expect
    .poll(() => {
      const mails = mailFor(to).slice(after);
      found = mails.reverse().map((m) => m.text.match(pattern)?.[1]).find(Boolean);
      return found;
    }, { timeout: 15_000 })
    .toBeTruthy();
  return found!;
}

export const mailCount = (to: string) => mailFor(to).length;

export const unique = (name: string) => `${name}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}@example.test`;

/** Signs in with an email code from the sign-in screen. */
export async function signInWithCode(page: Page, email: string) {
  const before = mailCount(email);
  await page.getByLabel("Work email").fill(email);
  await page.getByRole("button", { name: "Email me a code" }).click();
  const code = await fromMail(email, /: (\d{6})/, before);
  await page.getByLabel("Code").fill(code);
  await page.getByRole("button", { name: "Sign in" }).click();
}

export async function completeWelcome(page: Page, region: "United Kingdom" | "Sierra Leone", name?: string) {
  await expect(page).toHaveURL(/\/welcome/);
  await expect(page.getByRole("button", { name: "Continue" })).toBeVisible();
  // Someone confirming updated terms already has a name and region.
  const updated = await page.getByText("Please confirm our updated terms").count();
  if (!updated) {
    if (name) await page.getByLabel("Your name").fill(name);
    await page.getByRole("radio", { name: new RegExp(region) }).check();
  }
  for (const box of await page.getByRole("checkbox").all()) await box.check();
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page).not.toHaveURL(/\/welcome/);
}

/**
 * What SolvvSpace does when a quote is paid, done straight through the same
 * database functions the Quotes page uses, so tests running side by side
 * don't all have to sign in as the reviewer. The full journey through the
 * pages is covered in quotes.spec.ts.
 */
export async function provisionOrg(orgName: string, email: string, plan: "none" | "bronze" | "silver" | "gold" = "none") {
  const db = new pg.Client({ connectionString: process.env.DATABASE_URL });
  await db.connect();
  try {
    const provisioner = "provisioner@e2e.test";
    await db.query("SELECT ensure_staff_account($1, $2)", [provisioner, randomUUID()]);
    const { rows } = await db.query<{ id: string }>(`SELECT id FROM "user" WHERE email = $1`, [provisioner]);
    await db.query("SELECT sync_platform_staff($1, true)", [rows[0]!.id]);
    await db.query("BEGIN");
    await db.query("SELECT set_config('app.user_id', $1, true)", [rows[0]!.id]);
    const q = await db.query<{ id: string }>("SELECT request_quote($1, 'Test Owner', $2, 'UK', '1-10', 'unsure', NULL, NULL) AS id", [orgName, email]);
    const quote = q.rows[0]!.id;
    await db.query("SELECT send_quote($1, $2, 0, 'GBP', '', '')", [quote, plan === "none" ? "bronze" : plan]);
    const orgId = randomUUID();
    await db.query("SELECT mark_quote_paid($1, $2, $3, $4)", [quote, orgId, `e2e-${orgId.slice(0, 8)}`, randomUUID()]);
    // Starter plan (no paid courses), for tests that upgrade later.
    if (plan === "none") await db.query("SELECT set_org_plan($1, 'none')", [orgId]);
    await db.query("COMMIT");
    return orgId;
  } catch (e) {
    await db.query("ROLLBACK").catch(() => {});
    throw e;
  } finally {
    await db.end();
  }
}

/** Adds a person straight into an organisation as a member, as accepting an invitation would. */
export async function addMember(orgId: string, email: string, name: string) {
  const db = new pg.Client({ connectionString: process.env.DATABASE_URL });
  await db.connect();
  try {
    const id = randomUUID();
    await db.query(`INSERT INTO "user" (id, name, email, "emailVerified") VALUES ($1, $2, $3, true)`, [id, name, email]);
    await db.query(`INSERT INTO member (id, "organizationId", "userId", role, "createdAt") VALUES ($1, $2, $3, 'member', now())`, [randomUUID(), orgId, id]);
  } finally {
    await db.end();
  }
}

/** A newly set-up organisation's owner, signed in for the first time and on the dashboard. */
export async function newOrgOwner(browser: Browser, orgName: string, name = "Ada Okoro") {
  const email = unique("owner");
  await provisionOrg(orgName, email);
  const page = await (await browser.newContext()).newPage();
  await page.goto("/sign-in");
  await signInWithCode(page, email);
  await completeWelcome(page, "United Kingdom", name);
  await expect(page.getByRole("heading", { name: /Good (morning|afternoon|evening)/ })).toBeVisible();
  return { page, email };
}

/** Signs in and lands somewhere inside the app, going through the welcome step if it's a first visit. */
export async function signInAnywhere(page: Page, email: string, name?: string) {
  await signInWithCode(page, email);
  await expect(page).not.toHaveURL(/\/sign-in/);
  await page.waitForLoadState("networkidle");
  if (page.url().includes("/welcome")) await completeWelcome(page, "United Kingdom", name);
}
