# En Claro Platform

Mobile-first bilingual (Spanish/English) starter for En Claro, a mortgage advisory-support MVP for individuals.

## Current state
The landing page and interactive mortgage simulator are implemented. The simulator uses deterministic TypeScript amortisation calculations and supports principal, nominal annual rate, term, extra monthly repayments, upfront fees and monthly linked-product costs.

The upload form is a visual placeholder and the Cloudflare API currently exposes only `/api/health`. Real document uploads and AI analysis are intentionally disabled until authentication, consent, secure storage, file validation, access controls and privacy safeguards are implemented.

## Stack
- React + TypeScript + Vite
- Cloudflare Workers
- Planned private R2 object storage and D1 metadata
- Planned server-side OpenAI API orchestration
- Modular specialist-agent prompt contracts

## Requirements
- Node.js 20+
- npm
- Cloudflare account for deployment (later phase)

## Local development
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Project structure
- `src/`: bilingual responsive web UI and mortgage simulator
- `packages/calculations/`: deterministic mortgage calculation engine
- `packages/agents/`: agent responsibilities and system prompt contracts
- `prompts/`: report output schema
- `workers/api/`: Cloudflare Worker API scaffold
- `infrastructure/database/`: initial D1 schema
- `docs/`: product, architecture, privacy, advisory boundaries and roadmap

## Next implementation steps
1. Configure Cloudflare Workers + Static Assets.
2. Create private R2 bucket and D1 database; apply `infrastructure/database/001_initial.sql`.
3. Add authentication and consent.
4. Implement secure upload and PDF text extraction.
5. Add OpenAI API orchestration with typed agent outputs.
6. Add evidence-linked mortgage calculations and evaluation tests.
7. Build the human-review dashboard.

## Advisory and security boundaries
The MVP provides educational explanations and illustrative simulations, not a regulated financial-advisory or mortgage-broker service. Obtain qualified Spanish regulatory/legal advice before offering personalised recommendations or intermediation. Human review is a quality control, not a substitute for any required authorisation.

Never commit customer documents, API keys, `.env` files, production database exports or other secrets.
