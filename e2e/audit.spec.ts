import { expect, test } from "@playwright/test";
import { AUDITOR_EMAIL } from "../playwright.config";
import { newOrgOwner, signInAnywhere } from "./helpers";

const PDF = Buffer.from("%PDF-1.4\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF\n");

test("IT audit: answer section by section, save and come back, submit; SolvvSpace reviews and publishes", async ({
  browser,
}) => {
  test.slow();
  const { page: c } = await newOrgOwner(browser, "Northwind Trading");

  // Starting the audit shows the walkthrough once.
  await c.getByRole("link", { name: "Start the audit", exact: true }).click();
  await c.getByRole("button", { name: "Start the audit" }).click();
  const tour = c.getByRole("dialog");
  await expect(
    tour.getByRole("heading", { name: "Your IT controls audit" }),
  ).toBeVisible();
  await tour.getByRole("button", { name: "Next" }).click();
  await expect(
    tour.getByRole("heading", { name: "Work section by section" }),
  ).toBeVisible();
  // Skipping records the tour as seen in the background; wait for that before reloading.
  await Promise.all([
    c.waitForResponse((r) => r.request().method() === "POST"),
    tour.getByRole("button", { name: "Skip" }).click(),
  ]);
  await expect(tour).toBeHidden();
  const overview = c.url();
  await c.reload();
  await expect(c.getByRole("dialog")).toBeHidden();

  // Section A: answer, then Save and continue to B.
  await c.getByRole("link", { name: "Start with section A" }).click();
  await c
    .getByLabel("Answer to question 1")
    .fill(
      "IT: Ade Okoro, ade@northwind.test. Finance: Bisi Lane, bisi@northwind.test",
    );
  await c.locator("#q-A1").getByText("Yes", { exact: true }).click();
  await expect(c.getByText("Unsaved changes")).toBeVisible();
  await c.getByRole("button", { name: "Save and continue to B" }).click();
  await expect(
    c.getByRole("heading", { name: /Data security incidents/ }),
  ).toBeVisible();

  // Section D: answer one question, Save, and the answer stays after a reload.
  await c.getByRole("link", { name: "D", exact: true }).click();
  // Typing before the page is interactive is lost, so retry until it registers.
  await expect(async () => {
    await c
      .getByLabel("Answer to question 17")
      .fill("MFA on all Microsoft 365 accounts. No VPN. SSO for Xero.");
    await expect(c.getByText("Unsaved changes")).toBeVisible({ timeout: 2000 });
  }).toPass();
  await c.getByRole("button", { name: "Save", exact: true }).click();
  await expect(c.getByText(/^Saved at/)).toBeVisible();
  await c.reload();
  await expect(c.getByLabel("Answer to question 17")).toHaveValue(
    /MFA on all Microsoft 365/,
  );

  // Section C: evidence. A real PDF is accepted; a disguised file is refused.
  await c.getByRole("link", { name: "C", exact: true }).click();
  const q11 = c.locator("#q-C11");
  await q11
    .locator('input[type="file"]')
    .setInputFiles({
      name: "IT Security Policy.pdf",
      mimeType: "application/pdf",
      buffer: PDF,
    });
  await expect(
    q11.getByRole("link", { name: "IT Security Policy.pdf" }),
  ).toBeVisible();
  await q11
    .locator('input[type="file"]')
    .setInputFiles({
      name: "invoice.pdf",
      mimeType: "application/pdf",
      buffer: Buffer.from("MZ not a pdf"),
    });
  await expect(q11.getByRole("alert")).toContainText(
    "doesn't look like a real .pdf",
  );

  // Save and finish later returns to the overview with progress kept.
  await c.getByLabel("Answer to question 11").fill("Yes. Policy attached.");
  await c.getByRole("button", { name: "Save and finish later" }).click();
  await expect(c.getByText("Section C saved.")).toBeVisible();
  await expect(
    c.getByRole("progressbar", { name: "Questions answered" }),
  ).toHaveAttribute("aria-valuenow", "3");

  // Submit.
  await c
    .getByRole("checkbox", { name: /accurate to the best of our knowledge/ })
    .check();
  await c.getByRole("button", { name: "Submit for review" }).click();
  await expect(c.getByText(/Submitted to SolvvSpace on/)).toBeVisible();
  await c.getByRole("link", { name: /User access management/ }).click();
  await expect(c.getByLabel("Answer to question 17")).toHaveCount(0);
  await expect(
    c.getByText("MFA on all Microsoft 365 accounts. No VPN. SSO for Xero."),
  ).toBeVisible();

  // SolvvSpace reviews.
  const s = await (await browser.newContext()).newPage();
  await s.goto("/sign-in");
  await signInAnywhere(s, AUDITOR_EMAIL, "Sam Auditor");
  await s.goto("/review");
  await s
    .getByRole("link", { name: /Northwind Trading/ })
    .first()
    .click();
  await expect(
    s.getByRole("heading", { name: "Northwind Trading", level: 1 }),
  ).toBeVisible();

  const download = s.waitForEvent("download");
  await s
    .locator("#q-C11")
    .getByRole("link", { name: "IT Security Policy.pdf" })
    .click();
  expect((await download).suggestedFilename()).toBe("IT Security Policy.pdf");

  const r1 = s.locator("#q-A1");
  await r1.getByText("Low risk").click();
  await r1.getByText("Fully in place").click();
  await r1.getByRole("button", { name: "Save review" }).click();
  await expect(r1.getByText("Saved")).toBeVisible();

  const r17 = s.locator("#q-D17");
  await r17.getByText("High risk").click();
  await r17.getByText("Partial").click();
  await r17
    .getByLabel("Note for the client")
    .fill("Enforce MFA on Xero and the bank portal.");
  await r17.getByText("Revise the client's answer").click();
  await r17
    .getByLabel("Revised answer")
    .fill("MFA on Microsoft 365 only. Xero uses passwords.");
  await r17.getByRole("button", { name: "Save review" }).click();
  await expect(
    r17.getByText("Give a reason for revising the client's answer."),
  ).toBeVisible();
  // Nothing typed is lost after the error: only the reason is added.
  await r17
    .getByLabel("Reason for the revision")
    .fill("Confirmed in the fieldwork meeting");
  await r17.getByRole("button", { name: "Save review" }).click();
  await expect(r17.getByText("Saved")).toBeVisible();

  await s
    .getByLabel("Overall summary")
    .fill(
      "Good foundations. Access control on finance systems needs attention.",
    );
  await s.getByRole("button", { name: "Save summary" }).click();

  // Before publication the client sees none of it.
  await c.goto(overview);
  await expect(
    c.getByRole("heading", { name: "Assessment result" }),
  ).toHaveCount(0);

  await s.getByRole("button", { name: "Publish to client" }).click();
  await expect(
    s.getByText(/^Published\. Reopening takes the results away/),
  ).toBeVisible();

  // The client sees the results, with their own answer kept beside the revision.
  await c.goto(overview);
  await expect(
    c.getByRole("heading", { name: "Assessment result" }),
  ).toBeVisible();
  await expect(
    c.getByText(
      "Good foundations. Access control on finance systems needs attention.",
    ),
  ).toBeVisible();
  await c
    .getByRole("link", { name: /User access management/ })
    .first()
    .click();
  const d17 = c.locator("#q-D17");
  await expect(
    d17.getByText("MFA on all Microsoft 365 accounts. No VPN. SSO for Xero."),
  ).toBeVisible();
  await expect(
    d17.getByText("MFA on Microsoft 365 only. Xero uses passwords."),
  ).toBeVisible();
  await expect(
    d17.getByText("Reason: Confirmed in the fieldwork meeting"),
  ).toBeVisible();
  await expect(
    d17.getByText("Enforce MFA on Xero and the bank portal."),
  ).toBeVisible();
});
