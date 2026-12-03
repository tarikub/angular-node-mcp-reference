# Repository Agent Instructions

Before planning, editing, or executing commands in this workspace, read and enforce:
1. `.agents/VISION.md` — Architectural intent, system boundaries, and MVP non-goals.
2. `.agents/GUARDRAILS.md` — Mandatory TypeScript, workspace, MCP, and security standards.
3. `.agents/CONTEXT.md` — Current implementation state, active decisions, and open tasks.

## Mandatory Session Lifecycle
- **Start of task:** Read `.agents/CONTEXT.md` to align with the current state of the repo.
- **During task:** Enforce every rule in `.agents/GUARDRAILS.md`. Never bypass workspace boundaries.
- **End of task:** Append a concise, factual entry to `.agents/CONTEXT.md` recording files changed, architectural decisions made, and verification commands run (`npm run build`, tests, lint).