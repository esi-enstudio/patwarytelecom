# SQLite Database Design

## Intent

Prepare the Astro project to persist server-side data in a local SQLite database. The current site is an untouched starter with no business entities, so this change must not invent application tables.

## Goals

- Provide a reusable, lazy SQLite connection using Node's built-in `node:sqlite`.
- Store the database at `data/patwary-telecom.sqlite` by default, with `DATABASE_PATH` as an override.
- Keep existing pages statically rendered; support database access through an on-demand API route.
- Document local startup, database location, and the persistent-filesystem deployment requirement.

## Non-goals

- Define customer, service, or other business schemas.
- Add a form, CRUD interface, or sample records.
- Support serverless runtimes that do not provide persistent local storage.

## Approaches

- **Node built-in SQLite + Astro Node adapter (chosen):** Uses the runtime already required by the project and avoids a third-party database driver. The Node adapter enables one on-demand endpoint while existing pages stay static.
- **Third-party SQLite driver:** Adds a dependency and native module lifecycle without a need the starter project currently demonstrates.
- **External database service:** Conflicts with the request to use SQLite and requires infrastructure not present in the repository.

## Constraints and behavior

- Preserve the existing Node engine floor (`>=22.23.4`).
- Keep the database file out of version control.
- Initialize the connection lazily so static builds do not create or require a local database.
- Expose a minimal database-backed health endpoint as an integration seam, not a business feature.
- Deployments must provide a writable, persistent filesystem and may set `DATABASE_PATH`.
