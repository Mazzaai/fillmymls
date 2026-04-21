# FillMyMLS (studio)

Draft-heavy MLS field packages and disclosure questionnaires from structured intake (and later: photos + tax records + MLS vendor APIs). Agents review and approve before anything is submitted.

## Prerequisites

- Node.js 20+ recommended (or use the portable Node bundle this repo can download into `.node/`)

## Setup

```bash
cd fillmymls-studio
cp .env.example .env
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

## Notes

- Auth is email + password (JWT sessions) for MVP speed.
- Draft generation is intentionally conservative: lots of `UNKNOWN_NEEDS_SELLER` style prompts on disclosures.
- MLS submission is **not** automated here; this repo focuses on drafting + approval workflow.
