# Angular + Node.js MCP Reference

A compact TypeScript monorepo showing an Angular client, an Express API, and an MCP server sharing runtime schemas and types.

## Architecture

```text
apps/web ──┐
apps/api ──┼──> packages/contracts
apps/mcp ──┘
```

The applications are separate transport adapters; they do not import from one another. The contracts package owns the TypeBox schema, inferred TypeScript type, and validated response builder. The API and MCP server use the builder at runtime. The Angular client shares the inferred type but trusts the API response at runtime.

The MCP tool server is defined separately from its stdio entrypoint. This keeps protocol/tool logic independent of process I/O; stdio is reserved for MCP JSON-RPC traffic.

## Agent Guidance

This repository includes written instructions for AI coding assistants. They do not change the application at runtime; they make the project's engineering expectations explicit and repeatable.

| File | Purpose |
| --- | --- |
| [`AGENTS.md`](AGENTS.md) | Repository entrypoint for agents: tells them what shared guidance to read and to record completed work in the context log. |
| [`.agents/VISION.md`](.agents/VISION.md) | Architecture direction, dependency boundaries, and explicit MVP non-goals. |
| [`.agents/GUARDRAILS.md`](.agents/GUARDRAILS.md) | Implementation standards for TypeScript, validation, MCP stdio, Angular, and verification. |
| [`.agents/CONTEXT.md`](.agents/CONTEXT.md) | Living project state: architecture decisions, recent changes, and outstanding work. |
| [`.agents/prompts/architect.agent.md`](.agents/prompts/architect.agent.md) | Architect role: evaluate scope and boundaries, then propose a concrete implementation plan without writing code. |
| [`.agents/prompts/implementer.agent.md`](.agents/prompts/implementer.agent.md) | Implementer role: make approved, minimal changes in dependency order, verify them, and update the context log. |
| [`.agents/prompts/reviewer.agent.md`](.agents/prompts/reviewer.agent.md) | Reviewer role: inspect changes for architecture, type/runtime safety, MCP hygiene, and repository conventions. |

For developers coming from a traditional workflow, think of `VISION.md` as the architecture and scope guide, `GUARDRAILS.md` as engineering standards, and `CONTEXT.md` as the team's current handoff notes. The role prompts make familiar architect, implementer, and reviewer responsibilities explicit for an AI assistant.

For a change, start with `AGENTS.md` and the current context. Use the architect prompt when the design or dependency boundaries need a decision, the implementer prompt for an approved change, and the reviewer prompt before considering it complete. The same build, tests, and review expectations apply whether work is done by a person or an assistant.

## Requirements

- Node.js 22.12 or later
- npm

## Setup

From the repository root:

```bash
npm ci
npm run build
```

## Run Locally

Start the API and web client in separate terminals:

```bash
npm run start:api
npm run start:web
```

The web development server proxies `/api` requests to the API on port 3000.

The MCP server uses stdio and is intended to be launched by an MCP client; it does not provide a browser page.

To run the MCP server directly:

```bash
npm run start:mcp
```

## Connect the MCP Server to VS Code

The checked-in `.vscode/mcp.json` launches the compiled stdio server. Build before connecting:

```bash
npm run build
```

The configured command is `node apps/mcp/dist/stdio.js`. Open the project in VS Code and use its MCP server controls to start or reload `hello-mcp`. The server communicates over stdio and will not open a browser page.

![MCP Demo](screen_shots/mcp_demo.png)

After it starts, verify `get_hello` appears in the available tools and make a call from Copilot Chat or another MCP-enabled client. If the server does not appear, rebuild and confirm `apps/mcp/dist/stdio.js` exists; check the MCP output/logs for startup errors.

## Verify

```bash
npm run build
npm test
```

`npm test` runs the Angular tests once and exits with the test result.

## Workspaces

| Workspace | Responsibility |
| ---------- | -------------- |
| `packages/contracts` | Shared TypeBox schema, types, and response builder |
| `apps/api` | Express HTTP adapter |
| `apps/mcp` | MCP tool definitions and stdio transport |
| `apps/web` | Angular client |