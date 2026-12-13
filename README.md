# Office Management System

A single-user, offline register for daily office operations. MIT licensed.

Download index.html and open it in a modern browser. Or run `python3 -m http.server 8000 --bind 127.0.0.1` from this folder and visit http://127.0.0.1:8000.

Choose **Load examples** in an empty workspace to try four fictional records. Edit or delete them individually. Use the register buttons to switch views.

- Tasks and maintenance track priorities, owners, deadlines and status.
- Bookings use same-day local times. Back-to-back meetings are allowed. Cancelled meetings free the room.
- Assets have unique IDs and next-service dates.
- Search and status filters apply to the exported CSV.

## Data limits

Only this browser profile and origin store your records. Use the same address and one tab. Local file storage varies by browser. Clearing site data or moving files can lose records. Export regularly. CSV import, authentication, encryption and shared calendars are not included. Use fictional data for evaluation. Never post private records in issues.

## Maintenance

Run `node test.cjs` with Node 20+ to check scheduling, asset IDs and CSV escaping. For UI changes, test adding, editing, filtering, exporting and deleting on a narrow screen, then reload and verify persistence. Report defects using the bug template. Include a regression test with fixes where possible.
