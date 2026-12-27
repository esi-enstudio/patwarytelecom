# SQLite Database Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Enable persistent SQLite access in the Astro project without inventing business data models.

**Architecture:** Keep the site static by default and configure the Astro Node adapter. Add a lazy `node:sqlite` connection helper and one dynamic health endpoint that proves the database can be opened and queried.

**Tech Stack:** Astro 7, `@astrojs/node`, Node.js `node:sqlite`, Node.js built-in test runner.

**Spec:** `docs/superpowers/specs/2026-12-27-sqlite-database-design.md`

## Global Constraints

- Preserve the Node engine floor `>=22.23.4`.
- Keep business tables and sample records out of scope.
- Keep the default database at `data/patwary-telecom.sqlite`, overridable by `DATABASE_PATH`.
- Do not require a database file during static build.
- Require a writable, persistent filesystem at runtime.

## Review Focus

- Static builds must not create the database or fail when it is absent — verify build output and no default DB file creation.
- A configured database path must create its parent directory — test a nested temporary path.
- SQLite open/query failures must remain visible as server errors, not success responses — test and manually check health endpoint error path where practical.
- API invocation must be on-demand while the rest of the site remains prerenderable — verify the built server serves the endpoint.
- Database files and SQLite sidecars must not enter git — inspect ignore rules and final status.

---

### Task 1: Add lazy SQLite access and endpoint

**Files:**
- Modify: `package.json` (Node adapter dependency)
- Modify: `astro.config.mjs` (Node standalone adapter)
- Create: `src/lib/db.ts` (lazy SQLite connection)
- Create: `src/pages/api/health.ts` (on-demand SQLite health check)
- Modify: `.gitignore` (database and sidecar files)
- Test: `tests/db.test.mjs` (database path, persistence, and health query)

**Interfaces:**
- Produces: `getDatabase(): DatabaseSync` from `src/lib/db.ts`.
- Endpoint: `GET /api/health` returns HTTP 200 JSON `{ "ok": true, "sqliteVersion": string }` on success; database errors are not converted into success responses.

- [x] **Step 1: Write focused tests** for opening a nested custom database path, retaining a created value after closing/reopening the database, and obtaining SQLite's version through the helper.
- [x] **Step 2: Run the tests** and verify they fail because the database helper does not exist.
- [x] **Step 3: Install and configure** `@astrojs/node` in standalone mode without changing Astro's default static output mode; add `npm run start` for the built Node server.
- [x] **Step 4: Implement** lazy `getDatabase()` using `DatabaseSync`, creating the parent directory and resolving `DATABASE_PATH` (default `data/patwary-telecom.sqlite`).
- [x] **Step 5: Add** a non-prerendered `GET /api/health` endpoint using the shared helper; return SQLite version from `SELECT sqlite_version()`.
- [x] **Step 6: Ignore** SQLite database files and `-wal`/`-shm` sidecars at default, nested, and custom paths.
- [x] **Step 7: Run tests and production build**, then smoke-test the built Node server's `/api/health` response and verify static build did not create the database.

### Task 2: Document SQLite operation

**Files:**
- Modify: `README.md`

- [x] **Step 1: Document** Node version, `npm run dev`, default SQLite path, `DATABASE_PATH` override, and writable persistent filesystem requirement.
- [x] **Step 2: Review** the README instructions against the test and production smoke-test commands.
