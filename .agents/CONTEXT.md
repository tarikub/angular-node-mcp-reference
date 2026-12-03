# Project Context & State Log

## Current Architecture Snapshot
- **Workspaces:** `packages/contracts`, `apps/api`, `apps/mcp`, `apps/web`
- **Node/TS:** Node.js ESM (`"type": "module"`, `"moduleResolution": "NodeNext"`), TypeScript strict mode.
- **MCP Integration:** `apps/mcp/src/server.ts` exports `mcpServer`; `apps/mcp/src/stdio.ts` binds `stdio` transport for Copilot (`node apps/mcp/dist/stdio.js`).

## Architectural Decisions Log
- **ADR-001 (Shared Domain Logic):** Placed `createHelloResponse()` and `HelloResponseSchema` in `@hello/contracts` rather than importing MCP handlers into Express, preserving a clean directed acyclic dependency graph.
- **ADR-002 (Transport Decoupling):** Separated `mcpServer` definition from `stdio` transport startup to allow side-effect-free unit testing and future HTTP transport support.

## Recent Updates
- *[YYYY-MM-DD]* Initialized monorepo with Angular 20, Express 5, TypeBox contracts, and MCP Node server.

## Next Planned Milestones
- [ ] Add input parameters (TypeBox/Zod schema) to `get_hello` or a second domain tool in `@hello/contracts` + `apps/mcp`.
- [ ] Add automated contract and MCP tool handler unit tests.

## Review Log
- *2026-12-02* Pre-publication review: no application or architecture changes made. `npm run build` passed; `npm run test --workspace=web -- --watch=false` failed both existing Angular tests because `HttpClient` is not provided in the test module. The root README, test coverage outside Angular, and publication metadata were identified as review gaps.
- *2026-12-02* Remediation: added root setup/architecture documentation and CI, removed the redundant generated web README, updated the browser title, made web tests one-shot/headless and provided `HttpClient` in the spec, aligned workspace naming, corrected MCP scripts/dependency declarations, and narrowed/logged API errors. `npm run build`, `npm test`, and an MCP stdio initialize/tools-list smoke test passed. `npm ci` was blocked by a locked `esbuild` executable in the shared Windows workspace; dependencies were restored with `npm install --ignore-scripts --no-audit --no-fund`.
- *2026-12-02* README update: documented the repository agent instructions, shared context files, and architect/implementer/reviewer prompts for first-time contributors; corrected MCP setup details to match `.vscode/mcp.json`; aligned `start:web` with the `@hello/web` workspace. Verification: `npm run start --workspace=@hello/web -- --help` resolved successfully.