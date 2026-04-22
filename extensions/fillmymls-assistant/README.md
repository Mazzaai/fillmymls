# FillMyMLS Assistant (Chrome / Chromium)

Minimal Manifest V3 extension that opens a sidebar on the **mock MLS page** bundled with the FillMyMLS web app so you can test applying drafts to HTML fields.

## Load unpacked

1. Run the Next app: `npm run dev` (default `http://localhost:3000`).
2. In Chrome: **Extensions → Manage extensions → Developer mode → Load unpacked**.
3. Select this folder: `extensions/fillmymls-assistant`.
4. Sign in to FillMyMLS, go to **`/settings/extension`**, create an API key, copy it.
5. Open **`/extension/mock-mls`**, paste the API key in the sidebar (base URL should stay `http://localhost:3000`), click **Save connection**.
6. **Refresh listings** → choose a listing → **Apply draft to form**.

## Production

- Set **API base URL** to your deployed origin (`https://…`).
- Add your real Matrix listing-edit URLs to `content_scripts.matches` in `manifest.json` after MLS approval; narrow `host_permissions` to those hosts instead of `https://*/*`.

## Files

- `manifest.json` — MV3 manifest, content script only on the mock route for now.
- `content/mapping-core.js` — Resolves `draftPath` values and applies them to DOM nodes from a mapping file.
- `content/mock-page.js` — Sidebar UI + loads `mappings/mock-mls-v1.json` and applies your draft.
- `mappings/mock-mls-v1.json` — Works with `/extension/mock-mls` (`data-fmm-path` fields).
- `mappings/matrix-template.json` — Copy and fill selectors for real Matrix pages (see `docs/matrix-extension-mapping.md`).
- `background.js` — Placeholder for future use.

## Mapping-driven fill

After **Apply draft (mapping)**, the status line reports **filled** vs **skipped** (selectors not found on the page). For Matrix, build a new JSON file from the template and add a `content_scripts` entry + `matches` for your MLS hostname when allowed.
