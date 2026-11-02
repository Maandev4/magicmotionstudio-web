// The ONLY switch between a public site and a locked one (CLAUDE.md golden rule 5).
// Anything other than exactly "production" is treated as staging: fail closed.
export const isProduction = process.env.SITE_ENV === "production";

export const SITE_URL = "https://magicmotionstudio.com";
