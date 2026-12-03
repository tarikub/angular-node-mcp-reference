# System Vision & Architectural Boundaries

## Core Thesis
Demonstrate a contract-first TypeScript monorepo where a single shared domain package (`@hello/contracts`) powers three decoupled interfaces without duplicating validation or business logic:
1. **Web Client (`apps/web`):** Angular 20 standalone app using Signals and `HttpClient`.
2. **REST API (`apps/api`):** Express HTTP service exposing `/api/*` endpoints.
3. **Agent Tooling (`apps/mcp`):** Model Context Protocol (MCP) server exposing validated tools over `stdio`.

## Dependency Direction (Strict DAG)
`apps/web` ──┐
`apps/api` ──┼──▶ `packages/contracts`
`apps/mcp` ──┘

- Apps are peer transport adapters. They **never** import from each other.
- All runtime schemas, inferred TypeScript types, and core payload builders live in `packages/contracts`.

## Explicit Non-Goals (MVP Scope Control)
- No database or ORM layer; deterministic in-memory/contract-validated payloads only.
- No authentication middleware or multi-tenant state unless explicitly added to `VISION.md`.
- No speculative abstractions, generic base repositories, or unrequested dependencies.