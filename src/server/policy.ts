/**
 * Versions of the documents people agree to. Bump a version when its text
 * changes; everyone is asked again on their next visit (see requireProfile).
 */
export const POLICY_VERSIONS = {
  terms: "2026-12",
  privacy: "2026-12",
  offshore_storage: "2026-10",
} as const;

export type ConsentPurpose = keyof typeof POLICY_VERSIONS;

/** Which agreements each home region needs before the app can be used. */
export const REQUIRED_CONSENTS: Record<"UK" | "SL", ConsentPurpose[]> = {
  UK: ["terms", "privacy"],
  // Sierra Leone accounts are stored in the UK; the person agrees to that explicitly.
  SL: ["terms", "privacy", "offshore_storage"],
};
