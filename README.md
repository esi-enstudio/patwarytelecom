# Astro Starter Kit: Basics

```sh
npm create astro@latest -- --template basics
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
│   └── favicon.svg
├── src
│   ├── assets
│   │   └── astro.svg
│   ├── components
│   │   └── Welcome.astro
│   ├── layouts
│   │   └── Layout.astro
│   └── pages
│       └── index.astro
└── package.json
```

To learn more about the folder structure of an Astro project, refer to [our guide on project structure](https://docs.astro.build/en/basics/project-structure/).

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build the site for Cloudflare                    |
| `npm run preview`         | Preview the Cloudflare build locally             |
| `npm run deploy`          | Build and deploy to Cloudflare (D1 auto-created) |
| `npm test`                | Runs the SQLite tests                            |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## Website

The site is a Bengali-language website for Patwary Telecom, a Banglalink
Distribution House. It presents the house's operations, about information,
and contact details for all visitors (retailers, RSOs, and general customers).
The offers section links to Banglalink's official prepaid internet offers page
(`https://banglalink.net/prepaid/internet`) instead of showing static offers.

Operations and contact details live in SQLite (`operations`, `contacts` tables)
and are seeded automatically with sample data on first request. The home page
reads from the database on each request (`prerender = false`), so changes appear
without rebuilding.

## SQLite and Cloudflare D1

Locally (Node.js `>=22.23.4`), the app uses Node's built-in `node:sqlite`.
By default it stores data in `data/patwary-telecom.sqlite`. Set `DATABASE_PATH`
to use another path:

```sh
DATABASE_PATH=/var/lib/patwary-telecom.sqlite npm run dev
```

On Cloudflare, the same SQLite tables run on **D1** (bound as `env.DB` in
`cloudflare.config.ts`). `src/lib/site.ts` picks D1 in the Workers runtime and
`node:sqlite` locally, with identical table schema and seed data.

## Deploy to Cloudflare

Astro 7's Cloudflare adapter deploys to Cloudflare Workers with static assets
(the current replacement for Cloudflare Pages, in the same "Workers & Pages"
dashboard section).

```sh
npx cf auth login     # one-time sign-in
npm run deploy        # cf deploy — provisions the D1 database on first deploy
```

`cf deploy` creates the `patwary-telecom-db` D1 database automatically because
`cloudflare.config.ts` declares `bindings.d1({ name: 'patwary-telecom-db' })`
without a fixed `id`. To edit live offers/contact details, use `npx cf d1 ...`
or edit the D1 database in the Cloudflare dashboard; the site creates missing
tables and inserts sample rows only when a table is empty.

To verify without uploading or credentials:

```sh
npx cf deploy --dry-run
```

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
