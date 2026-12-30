# Eventlead

Eventlead is the Nova Nexus student leadership application form. Applicants enter their details and experience, then receive an application ID after submitting. The server forwards submissions to a Google Apps Script endpoint for Google Sheets.

## Run locally

Install Node.js 18 or newer, then run:

```powershell
cd "C:\Crf\Nexus 27\Eventlead"
node server.js
```

Open http://localhost:3000. The form uses `/api/submit`, so opening `index.html` directly will not submit applications. Stop the server with Ctrl+C.

Set `GOOGLE_SHEET_URL` to your deployed Apps Script web-app URL to use your own sheet. If it is not set, the API uses the endpoint currently configured in `api/submit.js`. On Vercel, set the environment variable in the project settings. Test with a sheet you control before collecting real applications.

## Files

- `index.html`, `style.css`, `app.js` — local application form and its behavior.
- `server.js` — local HTTP server and API routing.
- `api/submit.js` — validates basic fields and forwards applications to the sheet endpoint.
- `api/index.js` — the inline page served by the Vercel deployment.
- `vercel.json` — Vercel routing and headers.

The Vercel page and local page are maintained separately; changes to one do not automatically update the other. A successful HTTP response from Apps Script does not by itself prove that a row was saved; check the sheet and the Apps Script response when testing. Application IDs are generated in the browser and are not checked for uniqueness.
