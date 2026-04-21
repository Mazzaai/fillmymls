# FillMyMLS (studio)

Draft-heavy MLS field packages and disclosure questionnaires from structured intake (and later: photos + tax records + MLS vendor APIs). Agents review and approve before anything is submitted.

## Prerequisites

- Node.js 20+ recommended (or use the portable Node bundle this repo can download into `.node/`)

## Setup

```bash
cd fillmymls-studio
cp .env.example .env
# Set DATABASE_URL to Postgres (e.g. free tier from https://neon.tech — copy the connection string)
# Set NEXTAUTH_SECRET to a long random string, e.g. openssl rand -base64 32
npm install
npx prisma db push
npm run dev
```

Open `http://localhost:3000`.

### If you do not have Node installed yet (macOS Apple Silicon)

This repo can use a **portable Node** extracted to `.node/` (ignored by git). From the project root:

```bash
NODE_VERSION=20.18.1
ARCH="$(uname -m)"
curl -fsSL "https://nodejs.org/dist/v${NODE_VERSION}/node-v${NODE_VERSION}-darwin-${ARCH}.tar.gz" | tar -xz
mv "node-v${NODE_VERSION}-darwin-${ARCH}" .node
./scripts/dev.sh
```

Or, if you already have Node on your PATH, run `npm run dev` as usual.

## Stripe (optional)

1. Create a Product/Price in Stripe for the **$99/mo** solo plan (recurring).
2. Put keys in `.env`:

- `STRIPE_SECRET_KEY`
- `STRIPE_PRICE_SOLO` (Price id `price_...`)
- `STRIPE_WEBHOOK_SECRET` (after you configure the webhook endpoint)

Checkout route: `POST /api/stripe/checkout` (requires login).

## MLS vendor path (integrations)

1. Sign in and open **`/settings/integrations`**.
2. Save a **vendor profile** (MLS Grid, Bridge, Trestle, Spark, etc.) — this stores onboarding metadata only, **not** API secrets.
3. Optional JSON checklist: **`GET /api/mls/preflight`**
4. When your broker has vendor credentials, add them to **environment variables** (see `.env.example` placeholders), never to the database.

Listings can optionally **link** to a saved vendor profile on **`/listings/new`** so future RESO field mapping knows which market rules apply.

## Browser extension (pilot)

1. Create an API key under **`/settings/extension`**.
2. Load the unpacked extension from **`extensions/fillmymls-assistant`** (see that folder’s README).
3. Test on **`/extension/mock-mls`** — applies drafts to labeled fields via the Extension API.

API contract: **`docs/extension-api.md`**.

## Notes

- Auth is email + password (JWT sessions) for MVP speed.
- Draft generation is intentionally conservative: lots of `UNKNOWN_NEEDS_SELLER` style prompts on disclosures.
- Live MLS **write** via vendor APIs is the next engineering phase after field mapping + credentials.
