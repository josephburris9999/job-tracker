# Design Notes

## Decisions

- The app will be a static site suitable for GitHub Pages.
- The app will use HTML, CSS, and vanilla JavaScript.
- The app will not use frameworks, npm packages, a database, or server-side code.
- Persistence will use browser `localStorage` for version 1.
- JSON export and import are deferred until after the initial version.
- The layout should be responsive for both desktop and phone use.
- Contacts are intentionally out of scope for version 1.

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
