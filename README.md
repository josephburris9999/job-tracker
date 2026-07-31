# Job Tracker

## Live Demo

[View the GitHub Pages site](https://josephburris9999.github.io/job-tracker/)

## Problem

Job searches create a lot of small details that are easy to lose: where you applied, which role it was for, when you applied, what the current status is, and when you should follow up next. A spreadsheet can work, but it can also become awkward on smaller screens and easy to clutter with extra columns.

## Value

Job Tracker gives applicants a focused, browser-based place to manage job applications without creating an account, installing software, or setting up a database. It stores data locally in the browser, supports JSON backup and restore, and works as a simple static site that can be deployed with GitHub Pages.

## Project Plan

The goal was to build a lightweight job application tracker using only static web technologies. The plan was to keep the app small and portable:

- Build with HTML, CSS, and vanilla JavaScript.
- Avoid frameworks, build tools, databases, and server-side code.
- Store records in browser `localStorage`.
- Design a responsive interface that works on desktop and phone screens.
- Add backup and restore through JSON export/import.
- Track project evolution with Git and GitHub.

## Features

Complete features:

- Add, edit, and delete job application records.
- Store company, role, URL, status, date applied, next action date, and brief notes.
- Auto-fill Date Applied with today's date for new records.
- Require Date Applied before saving.
- Limit field lengths for company, role, search, and notes.
- Remove URL query details after `?` when typed or pasted.
- Link the company name to the saved URL when one is present.
- Search across application details.
- Filter by status.
- Sort the table by company, role, status, applied date, or next action date.
- Hide lower-priority columns on smaller screens instead of switching to cards.
- Use a collapsible left shelf for add/edit on smaller screens.
- Export current data as JSON.
- Import JSON data after confirmation.

Features to build next:

- CSV export for spreadsheet compatibility.
- A merge option for JSON import instead of only replacing the current list.
- A dedicated "needs follow-up" filter based on next action date.
- Status color accents.
- Optional GitHub Pages deployment instructions with screenshots.

## Technologies Used

- HTML
- CSS
- Vanilla JavaScript
- Browser `localStorage`
- JSON file import/export
- SVG icons
- Git and GitHub
- GitHub Pages

## AI Tools Used

This project was built with assistance from OpenAI Codex inside the Codex desktop app. Codex helped plan the structure, implement the static app, review the code, and update documentation. The deployed app itself does not use AI features or call any AI APIs.

## Running the Project

No installation is required.

To run locally:

1. Clone or download the repository.
2. Open `index.html` in a modern web browser.

Because this is a static site, it can also be served by any basic local web server or deployed directly with GitHub Pages.

## Mission Brief

Job Tracker is a small local-first application for people managing a job search from whatever device they have available. It keeps the workflow intentionally narrow: record the application, track the current status, note the next action, and back up the data when needed. The project favors portability and clarity over complexity, using static files and browser storage instead of a backend or database.
