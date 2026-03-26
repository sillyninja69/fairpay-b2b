This is a standalone FairPay B2B SaaS app in a separate folder and separate git repository.

## Features

- Landing page for B2B API positioning
- API key dashboard at `/dashboard/api-keys`
- API key REST endpoints at `/api/keys`
- Escrow REST endpoints at `/api/v1/escrows` (API key protected)
- Billing page at `/dashboard/billing`
- Billing checkout scaffold at `/api/billing/checkout`
- Docs page at `/docs`

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## Notes

This app stores API keys in a local JSON file at `data/keys.json` and escrows in `data/escrows.json` to keep setup simple.
