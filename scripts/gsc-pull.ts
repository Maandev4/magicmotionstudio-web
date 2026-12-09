/**
 * Read-only Search Console pull: clicks / impressions / CTR / position by page + query.
 * Auth: a Google service-account key (JSON) at .secrets/gsc-service-account.json (gitignored), or GSC_KEY_FILE.
 * Scope: webmasters.readonly only. The key is never printed or logged.
 *
 * Usage:
 *   npm run gsc:pull -- --site=sc-domain:magicmotionstudio.com --days=90            (worldwide)
 *   npm run gsc:pull -- --site=sc-domain:magicmotionstudio.com --days=90 --country=usa
 * Output: baseline/gsc-api/<end-date>/page-query-<all|usa>.csv
 */
import { createSign } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const arg = (k: string, d = "") => process.argv.find((a) => a.startsWith(`--${k}=`))?.split("=").slice(1).join("=") ?? d;
const KEY_FILE = process.env.GSC_KEY_FILE ?? ".secrets/gsc-service-account.json";
const SITE = arg("site", process.env.GSC_SITE ?? "sc-domain:magicmotionstudio.com");
const DAYS = Number(arg("days", "90"));
const COUNTRY = arg("country"); // ISO-3166 alpha-3, e.g. usa
const SCOPE = "https://www.googleapis.com/auth/webmasters.readonly";

const b64url = (b: Buffer | string) => Buffer.from(b).toString("base64").replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_");

async function token(): Promise<string> {
  if (!existsSync(KEY_FILE)) {
    console.error(`No key at ${KEY_FILE}. See docs/gsc-api-setup.md.`);
    process.exit(2);
  }
  const key = JSON.parse(readFileSync(KEY_FILE, "utf8")) as { client_email: string; private_key: string; token_uri?: string };
  const now = Math.floor(Date.now() / 1000);
  const head = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = b64url(JSON.stringify({ iss: key.client_email, scope: SCOPE, aud: key.token_uri ?? "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600 }));
  const sig = b64url(createSign("RSA-SHA256").update(`${head}.${claim}`).sign(key.private_key));
  const res = await fetch(key.token_uri ?? "https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${head}.${claim}.${sig}` }),
  });
  if (!res.ok) {
    console.error(`Token request failed (${res.status}). Check the key file and that the Search Console API is enabled.`);
    process.exit(3);
  }
  return ((await res.json()) as { access_token: string }).access_token;
}

const day = (d: Date) => d.toISOString().slice(0, 10);

async function main() {
  const t = await token();
  const end = new Date(Date.now() - 3 * 864e5); // Search Console data lags ~2-3 days
  const start = new Date(end.getTime() - (DAYS - 1) * 864e5);
  const rows: { keys: string[]; clicks: number; impressions: number; ctr: number; position: number }[] = [];
  for (let startRow = 0; ; startRow += 25000) {
    const body: Record<string, unknown> = { startDate: day(start), endDate: day(end), dimensions: ["page", "query"], rowLimit: 25000, startRow, dataState: "final" };
    if (COUNTRY) body.dimensionFilterGroups = [{ filters: [{ dimension: "country", operator: "equals", expression: COUNTRY }] }];
    const res = await fetch(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE)}/searchAnalytics/query`, {
      method: "POST",
      headers: { authorization: `Bearer ${t}`, "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      console.error(`Query failed (${res.status}). Is the service account added as a user on ${SITE}?`);
      process.exit(4);
    }
    const page = ((await res.json()) as { rows?: typeof rows }).rows ?? [];
    rows.push(...page);
    if (page.length < 25000) break;
  }
  const dir = `baseline/gsc-api/${day(end)}`;
  mkdirSync(dir, { recursive: true });
  const csv = ["page,query,clicks,impressions,ctr,position", ...rows.map((r) => [r.keys[0].replace("https://magicmotionstudio.com", ""), `"${r.keys[1].replace(/"/g, '""')}"`, r.clicks, r.impressions, r.ctr.toFixed(4), r.position.toFixed(2)].join(","))].join("\n");
  const file = `${dir}/page-query-${COUNTRY || "all"}.csv`;
  writeFileSync(file, csv + "\n");
  console.log(`${rows.length} rows, ${day(start)} to ${day(end)} → ${file}`);
}

main();
