# Design Notes

## Decisions

- The app will be a static site suitable for GitHub Pages.
- The app will use HTML, CSS, and vanilla JavaScript.
- The app will not use frameworks, npm packages, a database, or server-side code.
- Persistence will use browser `localStorage` for version 1.
- JSON export and import are deferred until after the initial version.
- The layout should be responsive for both desktop and phone use.
- Contacts are intentionally out of scope for version 1.
- The add/edit form lives in a left shelf.
- The left shelf is always visible at larger viewport sizes.
- The left shelf is collapsed by default on smaller viewport sizes and opens when adding or editing a record.
- The job list remains a table at all viewport sizes.
- Smaller viewport sizes hide less important table columns instead of switching rows to cards.
- Sortable table headers toggle between ascending and descending order.
- The add action sits beside the Applications title as a compact plus icon button.
- JSON export downloads the current `version: 1` data with an export timestamp.
- JSON import replaces the current list after confirmation.
- Imported jobs are normalized to current field limits, skip invalid entries, and regenerate duplicate IDs.
- The URL is not displayed as a table column.
- When a URL is present, the Company value links to it.
- Notes are not displayed as a table column; they are viewed and edited in the left shelf.
- Table dates display as `MM/dd/yyyy`.
- Row actions use CSS classes that reference standalone SVG icon files.
- Company names are limited to 120 characters.
- Role names are limited to 140 characters.
- Search text is limited to 140 characters.
- Brief notes are limited to 500 characters and show a remaining-count indicator.
- Stored URLs omit query details from `?` onward.
- Date Applied is required and defaults to today's local date for new records.

## Data Shape

```js
{
  id: "generated-unique-id",
  company: "Example Company",
  role: "Role applied for",
  url: "https://example.com/job",
  status: "Applied",
  dateApplied: "2026-07-30",
  nextActionDate: "2026-08-06",
  notes: "Brief notes.",
  createdAt: "2026-07-30T00:00:00.000Z",
  updatedAt: "2026-07-30T00:00:00.000Z"
}
```

## Status Values

Initial candidate statuses:

- Interested
- Applied
- Follow Up
- Interview
- Offer
- Rejected
- Withdrawn
- Archived
