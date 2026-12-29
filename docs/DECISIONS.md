# Architecture decisions

- Initial jurisdiction: Spain.
- Target users: individuals / retail consumers.
- Product: mortgage advisory-support MVP, with personalised scenario analysis.
- Languages: Spanish and English.
- Code: TypeScript.
- UX: mobile-first.
- Hosting/API: Cloudflare Workers + Static Assets.
- Storage: private R2 + D1 metadata.
- AI: OpenAI API; ChatGPT remains the operator/development interface.
- Repository: one modular monorepo until independent deployment or team ownership justifies splitting.
- Calculations: deterministic TypeScript functions, never free-form LLM arithmetic.
- Human approval: mandatory before high-impact report delivery; legal/professional authorisation requirements must be assessed separately.
