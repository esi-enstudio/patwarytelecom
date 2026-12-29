# Homepage Contact Map Layout

- Intent: show the Banglalink Distribution House location map prominently before the site footer, rather than inside the Quick Support card.
- Goal: move the existing map into its own edge-to-edge section immediately after the contact details section and before the footer.
- Non-goals: change the map embed URL, contact information, or the separate customer-care page map.
- Constraints: reuse the existing Astro contact component, keep lazy iframe loading and its accessible title, and retain a responsive map height.
- Approaches: keep it in Quick Support (rejected because the user asked to move it); make a separate map route (rejected because the homepage should show it); use a full-width map section after the contact section (chosen because it matches the requested placement).
- Implementation call: use one iframe in a separate section emitted after the contact section, with a full-width responsive frame.
