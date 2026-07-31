# Job Tracker

A small static web app for tracking job applications.

## Project Goals

- Deployable on GitHub Pages.
- Built with HTML, CSS, and vanilla JavaScript.
- No frameworks, package managers, build step, database, or AI features.
- Store application records locally in the browser.
- Keep the first version responsive for desktop and phone use.

## Local Use

Open `index.html` in a browser.

## Current Features

- Add, edit, and delete job application records.
- Add new applications from the icon button beside the Applications title.
- Search by company, role, URL, status, date, or notes.
- Filter by status.
- Sort the table by company, role, status, applied date, or next action date.
- Display records in a responsive table.
- Link the company name to the saved URL when one is present.
- Show row actions as compact edit and delete SVG icons.
- Collapse the form shelf on smaller screens.
- Limit company, role, and notes field length.
- Remove URL query details after `?` when typed or pasted.
- Auto-fill Date Applied with today's date for new records.

## Persistence

Version 1 stores data in browser `localStorage` under `job-tracker-v1`.

Data is local to the current browser and device. Clearing browser site data can remove saved records. JSON export and import are planned for a later feature.

## Initial Fields

- Internal ID
- Company
- Role applied for
- URL
- Status
- Date applied
- Next action date
- Brief notes
- Created timestamp
- Updated timestamp

## Field Limits

- Company: 120 characters
- Role applied for: 140 characters
- Search: 140 characters
- Brief notes: 500 characters
- URL: query details after `?` are removed before saving
