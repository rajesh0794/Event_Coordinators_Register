================================================================================
  NOVA NEXUS 2027 — STUDENT LEADERSHIP APPLICATION
  README
================================================================================


================================================================================
  NOVA NEXUS 2027 — STUDENT LEADERSHIP APPLICATION
  README
================================================================================
================================================================================
  NOVA NEXUS 2027 — STUDENT LEADERSHIP APPLICATION
  README
================================================================================
================================================================================
================================================================================

================================================================================

================================================================================

================================================================================
================================================================================
================================================================================
=================================================================================================================================================

================================================================================

================================================================================
================================================================================
================================================================================
=================================================================================================================================================

================================================================================

================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================
================================================================================


PROJECT OVERVIEW
----------------
Eventlead is a standalone Student Leadership Application form for Nova Nexus 2027.
It allows students to apply for the Student Leader / Mentor role across all three
events: Nova Nexus 24H Sprint, MindRush Quiz Arena, and Broken Web Fix.

Submitted applications are synced directly to a Google Sheet via a Google Apps
Script webhook. No Firebase is used in this module.

APPLICATIONS CLOSE : June 15, 2027
RESULTS ANNOUNCED  : June 20, 2027
EVENTS COVERED     : Nova Nexus | MindRush | Broken Web Fix


--------------------------------------------------------------------------------
FILES
--------------------------------------------------------------------------------

index.html   — Single-page leadership application form + inline success section
style.css    — All styles for the form, hero, success card, and inputs
app.js       — Form logic: validation, submission, ID generation, confetti
title.png    — Browser favicon


--------------------------------------------------------------------------------
FORM SECTIONS
--------------------------------------------------------------------------------

SECTION 1 · PERSONAL INFORMATION
  - Full Name, Email, Phone Number
  - College / University, Department / Branch
  - Year of Study, City / State
  - Student ID / Roll Number (optional)

SECTION 2 · PROFESSIONAL PROFILES & EXPERIENCE
  - LinkedIn Profile URL (required)
  - Portfolio Website (optional)
  - Resume / CV link — Google Drive or cloud URL (required)
  - Number of Hackathons Participated (optional)
  - Number of Projects Completed (optional)

SECTION 3 · LEADERSHIP EXPERIENCE
  - Why do you want to become a Student Leader / Mentor? (required)
  - Previous leadership experience (required)
  - Event / workshop / hackathon organization experience (required)
  - Problem solving while leading a team (required)
  - Deadline and responsibility management (required)
  - Leadership qualities (required)
  - A leadership failure and lesson learned (required)
  - Why should we select you? (required)

SECTION 4 · TEAM MANAGEMENT & MENTORSHIP
  - How would you mentor first-time participants? (required)
  - Conflict resolution strategy (required)
  - Team motivation under pressure (required)
  - Handling an inactive team member (required)
  - Communication style while leading (required)
  - Team organization strategy (required)
  - Encouraging innovation and creativity (required)

SECTION 5 · COMMITMENT & FINAL DECLARATION
  - Available for full event duration? (radio: Yes / No, required)
  - Can you mentor participants and answer queries? (radio: Yes / No, required)
  - Initiatives / improvements you would introduce (required)
  - Additional information (optional)
  - Agree to fulfill responsibilities if selected (checkbox, required)
  - Understand organizing committee decision is final (checkbox, required)
  - Submit button: "Submit Leadership Application"


--------------------------------------------------------------------------------
TECH STACK
--------------------------------------------------------------------------------

Frontend  : HTML5, CSS3, Vanilla JavaScript
Animation : canvas-confetti v1.5.1 (CDN: cdn.jsdelivr.net)
Backend   : Google Apps Script (webhook POST) → Google Sheets


--------------------------------------------------------------------------------
APPLICATION WORKFLOW
--------------------------------------------------------------------------------

1. Applicant fills all 5 sections of the form
2. On submit → validateForm() checks all required fields
   - If any field is empty → scrolls to it, adds field-error class (clears in 3s)
   - Also validates: eventAvailability radio, mentorSupport radio,
     agreeResponsibilities checkbox, agreeSelection checkbox
3. generateApplicationId() creates a random SL-XXXXXXXXXX ID (client-side only)
4. All form data POSTed as JSON to Google Apps Script URL (no-cors mode)
5. On success:
   - Form hidden, hero section hidden
   - Success card shown with Application ID
   - fireConfetti() plays a multi-burst confetti animation
6. User can copy Application ID via clipboard button


--------------------------------------------------------------------------------
APPLICATION ID FORMAT
--------------------------------------------------------------------------------

Format : SL-XXXXXXXXXX
  - "SL-" prefix
  - 10 random characters from A-Z and 0-9
  - Generated client-side; no uniqueness check against a database


--------------------------------------------------------------------------------
DATA SENT TO GOOGLE SHEETS
--------------------------------------------------------------------------------

Field               Source
applicationId       generated (SL-XXXXXXXXXX)
fullName            Section 1
email               Section 1
phoneNumber         Section 1
college             Section 1
department          Section 1
yearOfStudy         Section 1
cityState           Section 1
studentId           Section 1 (optional)
linkedinProfile     Section 2
portfolioWebsite    Section 2 (optional)
resumeLink          Section 2
hackathonCount      Section 2 (optional)
projectCount        Section 2 (optional)
mentorMotivation    Section 3
leadershipExperience Section 3
eventOrganization   Section 3
problemSolving      Section 3
deadlineManagement  Section 3
leadershipQualities Section 3
leadershipFailure   Section 3
selectionReason     Section 3
mentorBeginners     Section 4
conflictResolution  Section 4
teamMotivation      Section 4
inactiveMember      Section 4
communicationStyle  Section 4
organizationStrategy Section 4
innovationStrategy  Section 4
eventAvailability   Section 5 (Yes / No)
mentorSupport       Section 5 (Yes / No)
eventImprovements   Section 5
additionalInformation Section 5 (optional)
agreeResponsibilities Section 5 (true/false)
agreeSelection      Section 5 (true/false)


--------------------------------------------------------------------------------
SETUP & DEPLOYMENT
--------------------------------------------------------------------------------

No build step, no dependencies to install.

1. Open index.html directly in a browser — or deploy to any static host
   (Firebase Hosting, Vercel, Netlify, GitHub Pages)

2. The Google Sheets webhook URL is hardcoded in app.js:
     const SHEET_URL = "https://script.google.com/macros/s/...exec";
   Replace this URL if the Apps Script is redeployed.

3. The form POST uses mode: "no-cors" so no CORS preflight is sent.
   The Apps Script must be deployed as "Execute as: Me" and
   "Who has access: Anyone".


--------------------------------------------------------------------------------
SUCCESS PAGE BEHAVIOUR
--------------------------------------------------------------------------------

After a successful submission:
  - The form (#leadershipForm) is hidden
  - The hero section (.register-hero) is hidden
  - The success section (#successSection) is shown
  - Application ID is displayed and can be copied to clipboard
  - Confetti fires after a 400ms delay
  - "Back to Home" → homepage.html
  - "Submit Another Response" → index.html


--------------------------------------------------------------------------------
GOOGLE APPS SCRIPT WEBHOOK URL
--------------------------------------------------------------------------------

Defined in app.js as SHEET_URL.
This is a POST endpoint that accepts JSON and appends a row to a Google Sheet.
Replace the URL if the script is redeployed from Google Apps Script editor.


================================================================================
© 2027 Tech-Nexus 2027. All rights reserved.
================================================================================
