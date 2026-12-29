# Full-Width Contact Map Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Move the Banglalink Distribution House map out of Quick Support and show it full-width above the homepage footer.

**Architecture:** Keep the existing map iframe in `Contact.astro`, but render it in a separate section after contact details. Style the map frame edge-to-edge with a responsive height.

**Tech Stack:** Astro, existing CSS, Node test runner.

**Spec:** `docs/superpowers/specs/2026-12-29-contact-map-layout-design.md`

## Global Constraints

- Keep the existing Banglalink Distribution House map URL and accessible iframe title.
- Keep `loading="lazy"` and `referrerpolicy="strict-origin-when-cross-origin"`.
- Leave the customer-care page map unchanged.

## Review Focus

- The map remains after contact information and before the footer — test the homepage component structure.
- The Quick Support card no longer contains a map — test its markup separately from the new map section.
- The iframe remains visible and usable on narrow screens — verify responsive frame sizing in CSS and build output.

---

### Task 1: Relocate the Homepage Map

**Files:**
- Modify: `src/components/Contact.astro`
- Test: `tests/customer-care.test.mjs`

**Interfaces:**
- Consumes: Existing Banglalink Distribution House iframe markup.
- Produces: A standalone, edge-to-edge map section after the contact section.

- [ ] **Step 1: Write the failing layout test**

Add assertions to the homepage map test that the iframe is inside `.contact-map-section`, after the contact section, and not inside `.action-card`.

- [ ] **Step 2: Run the focused test to verify it fails**

Run: `node --experimental-strip-types --test tests/customer-care.test.mjs`

Expected: The homepage layout test fails because the iframe is still inside Quick Support.

- [ ] **Step 3: Move the iframe into its own full-width section**

Render `.contact-map-section` after the contact details section, remove the iframe from `.action-card`, and style the map frame edge-to-edge with a responsive height.

- [ ] **Step 4: Run tests and build**

Run: `npm test && npm run build`

Expected: All tests pass and Astro builds successfully.
