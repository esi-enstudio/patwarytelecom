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
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run start`           | Starts the built Node server                     |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm test`                | Runs the SQLite tests                            |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## Website

The site is a Bengali-language website for Patwary Telecom, a Banglalink
Distribution House. It presents the house's operations, current offers,
about information, and contact details for all visitors (retailers, DSRs, and
general customers). Offers can be filtered by category on the page.

Content lives in SQLite (`offers`, `operations`, `contacts` tables) and is
seeded automatically with sample data on first request. Edit those rows in
`data/patwary-telecom.sqlite` to update offers, operations, and contact details.
The home page reads from SQLite on each request (`prerender = false`), so changes
appear without rebuilding.

## SQLite

The app uses Node's built-in SQLite support and requires Node.js `>=22.23.4`.
The database opens lazily on the first request that reads site content or
`/api/health`.

By default, SQLite stores data in `data/patwary-telecom.sqlite`. Set
`DATABASE_PATH` to use another absolute or working-directory-relative path:

```sh
DATABASE_PATH=/var/lib/patwary-telecom.sqlite npm run dev
```

For production, build and start the standalone Node server:

```sh
npm run build
DATABASE_PATH=/var/lib/patwary-telecom.sqlite npm run start
```

The server must have a writable, persistent filesystem at the chosen database
path. On hosts with ephemeral filesystems, mount persistent storage and point
`DATABASE_PATH` to it; otherwise database contents will be lost when the
instance is replaced.

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
