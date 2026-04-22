# Matrix-style field mapping (browser extension)

FillMyMLS can **apply** an approved draft to a listing form in the browser by using a **JSON mapping**: each row ties a **draft field path** to a **CSS selector** that matches a real `<input>`, `<textarea>`, or `<select>` on the page.

This works on:

- **`/extension/mock-mls`** today (local dev / demo).
- **Real Matrix (or MLS) listing-edit pages** after you add hostnames, selectors, and broker/MLS approval.

## Mapping file format

Files live in `extensions/fillmymls-assistant/mappings/`.

```json
{
  "id": "my-mapping-v1",
  "name": "Human-readable name",
  "fields": [
    { "draftPath": "address.street", "selector": "#SomeMatrixFieldId" }
  ]
}
```

### `draftPath` (dot paths)

Resolved against a **context** built from the extension API response:

| Path | Source |
|------|--------|
| `address.street` | Listing address |
| `address.city` | Listing address |
| `address.state` | Listing address |
| `address.zip` | Listing address |
| `property.beds` | `fieldDraft.property` |
| `property.baths` | `fieldDraft.property` |
| `property.livingAreaSqft` | … |
| `property.yearBuilt` | … |
| `property.levels` | … |
| `property.garageSpaces` | … |
| `remarks.publicRemarksSuggestion` | `fieldDraft.remarks` |

Add more paths as your draft schema grows.

### `selector`

Any valid **`document.querySelector`** CSS selector. On Matrix, use DevTools → pick a **stable** attribute (`id`, `name`, `data-*`) that survives minor UI tweaks.

## What we need from you (when you have Matrix access)

1. **Exact hostname(s)** for listing add/edit — e.g. LVR area uses **`las.mlsmatrix.com`** (see address bar on Add Listing). We add them to `manifest.json` → `content_scripts.matches`.
2. **One saved mapping file** (copy `matrix-template.json`) with **real selectors** from your MLS screens.
3. **Broker / MLS OK** to use an assistive browser tool (your responsibility).

## Reloading the extension after edits

Chrome → **Extensions** → **Reload** the FillMyMLS Assistant after changing `mappings/*.json` or `manifest.json`.
