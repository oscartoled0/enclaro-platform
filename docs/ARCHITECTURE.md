# Architecture

- Web: React + TypeScript + Vite; mobile-first.
- Edge/API: Cloudflare Workers.
- Object storage: private R2 bucket for uploaded documents.
- Relational metadata: D1.
- AI: OpenAI API called server-side only; key stored as a Worker secret.
- Orchestration: TypeScript workflow service; agents are modules with explicit input/output schemas.
- Human review: case status and approval gate before report delivery.

Do not expose R2 objects publicly. Use short-lived signed access patterns or authenticated Worker-mediated downloads. Add authentication, rate limiting, file validation, malware scanning, consent, deletion workflow and audit logging before real customer documents are accepted.
