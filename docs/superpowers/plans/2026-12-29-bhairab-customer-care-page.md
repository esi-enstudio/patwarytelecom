# Bhairab Customer Care Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a dedicated Bengali customer-care page for Islam Pharmacy And Telecom and link it from the existing site navigation.

**Architecture:** Create a server-rendered Astro route at `/customer-care` using the existing `Layout`, `Header`, and `Footer` components. Keep the supplied shop name, phone number, and Google Maps link as exact static page data.

**Tech Stack:** Astro 7, existing component styling, TypeScript.

**Spec:** Short design approved in the conversation: standalone `/customer-care` page, existing warm-orange visual system, call and map actions, and header/footer navigation entry.

## Global Constraints

- Page language: Bengali.
- Shop name: `Islam Pharmacy And Telecom`.
- Phone number: `01931672111`.
- Google Maps URL: `https://maps.app.goo.gl/rP45qtgUwHdf6U2Q6`.
- Preserve the existing header, footer, layout, and mobile navigation behavior.

## Review Focus

- International and local phone handling: the call link must use `tel:+8801931672111` while visible copy remains `01931672111`. Owned by Task 1.
- Mobile navigation: the customer-care link must remain readable and open without breaking the existing menu. Owned by Task 2.
- External map navigation: the Google Maps link must open in a new tab with safe rel attributes. Owned by Task 1.
- Missing route assets: `/customer-care` must render through a real Astro page, not a client-only route. Owned by Task 1.
- Existing page behavior: header/footer and homepage routes must remain unchanged apart from the new customer-care link. Owned by Task 2.

---

### Task 1: Create the Customer Care Page

**Files:**
- Create: `src/pages/customer-care.astro`

**Interfaces:**
- Consumes: `Layout`, `Header`, `Footer` components.
- Produces: `/customer-care` route with shop identity, phone CTA, and Google Maps CTA.

- [ ] **Step 1: Add the route and exact customer-care copy**

Create `src/pages/customer-care.astro` and render `Layout`, `Header`, a `main` section, and `Footer`.

Use these exact values:
- Eyebrow: `ভৈরব কাস্টমার কেয়ার`
- Heading: `Islam Pharmacy And Telecom`
- Status: `বর্তমান Banglalink Customer Care`
- Visible phone: `01931672111`
- Phone href: `tel:+8801931672111`
- Maps href: `https://maps.app.goo.gl/rP45qtgUwHdf6U2Q6`

- [ ] **Step 2: Add responsive page styles**

In the same page component, add a two-column details card and map-call action card that stacks below 760px. Reuse existing CSS variables and the existing orange/dark visual language.

- [ ] **Step 3: Verify the route builds**

Run: `npm run build`

Expected: Astro builds successfully and emits the `/customer-care` route without diagnostics.

### Task 2: Link the Page from Existing Navigation

**Files:**
- Modify: `src/components/Header.astro`
- Modify: `src/components/Footer.astro`

- [ ] **Step 1: Add customer-care navigation links**

Add a `কাস্টমার কেয়ার` entry to the header links and footer quick links.

Use `/customer-care` as the link target so it works from every route.

- [ ] **Step 2: Run build and smoke-check key routes**

Run: `npm run build`

Expected: Build succeeds with no route or component errors.

Run: `npm run dev -- --host 127.0.0.1`

Expected: Start the Astro dev server and confirm `/customer-care`, `/`, and the phone/map anchors render successfully.
