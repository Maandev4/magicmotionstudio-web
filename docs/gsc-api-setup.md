# Search Console API: read-only setup

One-time setup, about 10 minutes. The key stays on this machine in `.secrets/` (gitignored) and is never committed or printed.

## 1. Google Cloud project and API
1. Open https://console.cloud.google.com/ with the Google account that owns the Search Console property.
2. Create a project (any name, for example "mms-search-console").
3. APIs & Services → Library → search "Google Search Console API" → Enable.

## 2. Service account and key
1. APIs & Services → Credentials → Create credentials → Service account. Name it, for example "gsc-readonly". Skip the optional role steps (no project roles are needed).
2. Open the service account → Keys → Add key → Create new key → JSON. A `.json` file downloads.
3. Move it into the repo's gitignored folder, keeping the file private:
   ```
   mv ~/Downloads/<downloaded-key>.json ~/Projects/magicmotionstudio/.secrets/gsc-service-account.json
   chmod 600 ~/Projects/magicmotionstudio/.secrets/gsc-service-account.json
   ```
4. Copy the service account's email (ends in `.iam.gserviceaccount.com`).

## 3. Give it read-only access in Search Console
1. Search Console → magicmotionstudio.com property → Settings → Users and permissions → Add user.
2. Paste the service account email, permission **Restricted** (read-only).
3. Note the property type: a Domain property is `sc-domain:magicmotionstudio.com`; a URL-prefix property is `https://magicmotionstudio.com/`.

## 4. Pull the data
```
npm run gsc:pull -- --site=sc-domain:magicmotionstudio.com --days=90
npm run gsc:pull -- --site=sc-domain:magicmotionstudio.com --days=90 --country=usa
```
Output: `baseline/gsc-api/<end-date>/page-query-all.csv` and `page-query-usa.csv` (page, query, clicks, impressions, CTR, position).

Scope used: `webmasters.readonly` only. To revoke: delete the key in Cloud Console, or remove the user in Search Console.
