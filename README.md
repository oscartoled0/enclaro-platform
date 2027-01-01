# En Claro Platform

Mobile-first bilingual (Spanish/English) MVP for En Claro, a mortgage and financial-document clarity product for individuals in Spain.

## Current MVP
- Responsive Spanish/English React website.
- Interactive mortgage simulator using deterministic TypeScript amortisation calculations.
- Cloudflare Worker serving the Vite static build and a same-origin `GET /api/health` endpoint.
- Upload and AI analysis flows remain disabled until authentication, consent, file validation, malware scanning, access controls and privacy safeguards are implemented.

## Stack
- React 19 + TypeScript + Vite 7
- Cloudflare Workers + Workers Static Assets
- Planned private R2 object storage and D1 metadata
- Planned server-side OpenAI API orchestration
- Modular specialist-agent prompt contracts

## Requirements
- Node.js 20.19+ (Node.js 22 recommended)
- npm
- Cloudflare account for deployment

## Local development
```bash
npm install
npm run dev
```

## Verification
```bash
npm run typecheck
npm run build
```

A GitHub Actions workflow runs the type check and production build on pushes and pull requests to `main`.

## Deploy
Authenticate Wrangler with the intended Cloudflare account, then run:
```bash
npx wrangler login
npm run deploy
```
The deployment config is `workers/api/wrangler.jsonc`. It serves the `dist/` SPA assets and routes `/api/*` requests through the Worker. Connect `enclaro.work` as a Workers Custom Domain after the domain is active in the same Cloudflare account and its nameservers are delegated to Cloudflare.

## Project structure
- `src/`: bilingual responsive web UI and mortgage simulator
- `packages/calculations/`: deterministic mortgage calculation engine
- `packages/agents/`: agent responsibilities and system prompt contracts
- `prompts/`: report output schema
- `workers/api/`: Cloudflare Worker API and deployment config
- `infrastructure/database/`: initial D1 schema (not yet provisioned)
- `docs/`: product, architecture, privacy, advisory boundaries and roadmap

## Security and advisory boundaries
The MVP provides educational explanations and illustrative simulations, not regulated financial advice or mortgage intermediation. Obtain qualified Spanish regulatory/legal advice before offering personalised recommendations or intermediation. Human review is a quality control, not a substitute for any required authorisation.

Do not upload customer documents until the secure intake flow is implemented. Never commit API keys, `.env` files, production database exports or customer documents.
