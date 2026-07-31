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
