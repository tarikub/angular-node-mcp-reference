# Senior Engineering Guardrails

These rules are non-negotiable. Any generated code or plan that violates them must be rejected and revised.

## 1. Monorepo & Build Integrity
- **No cross-app imports:** `apps/api`, `apps/mcp`, and `apps/web` must never import source or `dist` files from a sibling app. Shared code belongs in `packages/contracts`.
- **Contract build ordering:** Whenever `packages/contracts/src/**` changes, run `npm run build:contracts` before building or type-checking dependent workspaces so emitted `.d.ts` files stay current.
- **ESM NodeNext discipline:** Relative imports in Node workspaces (`packages/contracts`, `apps/api`, `apps/mcp`) must include explicit `.js` extensions (e.g., `import { mcpServer } from "./server.js"`).

## 2. Type Safety & Runtime Validation
- **Strict TypeScript:** Never use `any`, `@ts-ignore`, `@ts-expect-error`, or unsafe type assertions (`as Foo`) to silence compiler errors.
- **Validate at boundaries:** External inputs and outbound payloads must be validated via compiled TypeBox schemas (`TypeCompiler.Compile(...)`).
- **Narrow `unknown` errors:** In `catch (error: unknown)` blocks, narrow explicitly (`error instanceof Error`) before accessing properties. Never leave an empty `catch` block.

## 3. MCP Protocol & Transport Hygiene
- **Zero `stdout` pollution in `apps/mcp`:** `stdout` is reserved exclusively for JSON-RPC frames over `stdio`. Never use `console.log()` in `apps/mcp`; use `console.error()` only when diagnostics are strictly required.
- **Pure server definition:** Keep `McpServer` instantiation and `registerTool` definitions decoupled from transport entrypoints (`src/stdio.ts`) so tools remain unit-testable without binding `process.stdin`/`process.stdout`.
- **Structured tool failures:** Catch runtime errors inside tool handlers and return `{ content: [{ type: "text", text: "..." }], isError: true }` instead of crashing the server process.

## 4. Angular 20 Conventions (`apps/web`)
- Use standalone components, `inject()`, Signals (`signal`, `computed`), and built-in control flow (`@if`, `@for`).
- Do not introduce `NgModule`, constructor injection, or legacy `*ngIf`/`*ngFor` directives.

## 5. Verification Before Completion
- A task is incomplete until `npm run build` succeeds with zero TypeScript errors across all workspaces.
- Update `.agents/CONTEXT.md` before finishing any substantive change.