# FillMyMLS Extension API (v1)

Long-lived API keys authenticate **browser extensions** and other clients to read listing drafts from FillMyMLS. Keys are **not** MLS credentials.

## Base URL

Use your deployed app origin (e.g. `https://app.example.com`) or `http://localhost:3000` for local development.

## Authentication

Send the key on every request:

```http
Authorization: Bearer fml_live_…
```

Create and revoke keys in the app: **`/settings/extension`**.

Keys are stored **hashed** (`EXTENSION_TOKEN_PEPPER` + `NEXTAUTH_SECRET` fallback). The raw token is shown **once** when created.

## CORS

`GET` responses include `Access-Control-Allow-Origin: *` so the extension can call the API from `chrome-extension://` origins. Preflight `OPTIONS` is supported for `/api/extension/*`.

## Endpoints

### `GET /api/extension/v1/me`

Returns the authenticated user.

**200**

```json
{
  "user": {
    "id": "…",
    "email": "agent@example.com",
    "name": "…"
  }
}
```

**401** — missing or invalid `Authorization` header.

---

### `GET /api/extension/v1/listings`

Lists the user’s listings (newest first).

**200**

```json
{
  "listings": [
    {
      "id": "…",
      "street": "…",
      "city": "…",
      "state": "NV",
      "zip": "…",
      "status": "review",
      "updatedAt": "…"
    }
  ]
}
```

---

### `GET /api/extension/v1/listings/:id/draft`

Returns address, parsed MLS field draft, optional final snapshot, and disclosure JSON.

**200**

```json
{
  "listing": {
    "id": "…",
    "street": "…",
    "city": "…",
    "state": "…",
    "zip": "…",
    "status": "…",
    "intakeNotes": null,
    "mlsConnection": null
  },
  "fieldDraft": { },
  "fieldFinal": null,
  "disclosure": { },
  "mlsFieldDraft": { }
}
```

`fieldDraft` / `mlsFieldDraft` mirror the `MlsFieldDraft` shape in `src/lib/listing-draft.ts` (property, features, remarks, etc.).

**404** — listing not found or not owned by this user.

---

## Browser extension

See `extensions/fillmymls-assistant/README.md` for loading the unpacked extension and testing against **`/extension/mock-mls`**.

When LVR approves real Matrix hostnames, add them under `content_scripts.matches` in `manifest.json` (and narrow `host_permissions`) instead of relying on the mock page.

## Security notes

- Treat API keys like passwords; revoke if leaked.
- Do not commit keys or log them.
- Extension should use `chrome.storage.local` (not sync) for tokens on shared machines.
