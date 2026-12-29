# Agent contracts

Each agent must have:
- A single responsibility.
- Typed input/output schema.
- Versioned system prompt.
- Evidence requirements.
- Explicit failure states.
- Evaluation cases.

The orchestrator owns routing and status transitions. Specialist agents cannot approve their own outputs. Human approval is required before client delivery.
