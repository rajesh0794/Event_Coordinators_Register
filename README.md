# Eventlead

Eventlead is a Nova Nexus student leadership application form. It sends applications to a Google Apps Script endpoint, which can add them to Google Sheets.

## Run locally

Install Node.js 18 or newer, then run `npm start` and open http://localhost:3000. Stop the server with Ctrl+C. The form needs the server to submit; opening the HTML file directly does not provide the API.

Set `GOOGLE_SHEET_URL` to your Apps Script web-app URL in the server environment. For local PowerShell, run `$env:GOOGLE_SHEET_URL = 'your Apps Script URL'` before `npm start`. Configure the same variable in Vercel for each deployment environment; redeploy after updating it. The API returns an error when it is missing. Test with a sheet you control.

Keep credentials out of source files. Local `.env` files are ignored by Git and excluded from deployment; the local server reads environment variables from the shell, not from `.env` files automatically. Environment variables do not hide values already committed to Git history. Replace an exposed endpoint or credential.

## Project structure

- `public/` — the HTML page, styles, browser JavaScript and favicon shared by local and Vercel deployments.
- `api/submit.js` — validates basic fields and forwards applications to Apps Script.
- `server.js` — local server for the page and submission API.
- `docs/email.html.txt` — email template.
- `vercel.json` — deployment headers; Vercel serves `public/` and the API.

A successful HTTP response from Apps Script does not by itself prove that a row was saved; check the sheet when testing. Application IDs are generated in the browser and are not checked for uniqueness.
