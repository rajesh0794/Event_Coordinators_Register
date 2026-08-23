/**
 * Complete Application Serverless Function
 * All HTML, CSS, and JS are inlined - nothing shows in Sources panel
 */

module.exports = async (req, res) => {
    // Security headers
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('X-XSS-Protection', '1; mode=block');
    res.setHeader('Referrer-Policy', 'no-referrer');
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    res.setHeader('Pragma', 'no-cache');

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-Content-Type-Options" content="nosniff">
    <meta http-equiv="X-Frame-Options" content="DENY">
    <meta http-equiv="X-XSS-Protection" content="1; mode=block">
    <meta name="referrer" content="no-referrer">
    <meta name="robots" content="noindex, nofollow, nosnippet, noarchive">
    <title>Leadership</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&display=swap" rel="stylesheet">
    <style>
:root{--font-main:'Space Grotesk',sans-serif;--font-sub:'Space Grotesk',sans-serif}
*,*::before,*::after{box-sizing:border-box}
html,body{margin:0;padding:0;min-height:100%;font-family:var(--font-main);line-height:1.5;background:#f7f7f7;color:#111}
body{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}
button,input,textarea,select{font:inherit}
form#leadershipForm{width:min(100%,980px);margin:0 auto}
.input-grid{display:flex;flex-direction:column;gap:16px}
.input-group.full-width{width:100%}
.mentor-form-block{max-width:960px;margin:0 auto}
.success-card{width:min(100%,720px)}
.register-hero{background:#0d0d0d;padding:52px 5% 44px;position:relative;overflow:hidden;border-bottom:1px solid #1f1f1f}
.register-hero::before{content:'';position:absolute;top:0;left:0;width:100%;height:4px;background:linear-gradient(90deg,#7C3AED 0%,#9333EA 50%,#EC4899 100%)}
.register-hero::after{content:'';position:absolute;bottom:-80px;right:-80px;width:260px;height:260px;border-radius:50%;background:radial-gradient(circle,rgba(124,58,237,0.12) 0%,transparent 70%);pointer-events:none}
.register-content{max-width:860px;margin:0 auto;position:relative;z-index:1}
.register-content h1{font-size:30px;font-weight:700;color:#ffffff;margin:0 0 6px;line-height:1.2;font-family:var(--font-main);letter-spacing:-0.3px}
.register-content h2{font-size:14px;font-weight:400;color:#a78bfa;margin:0 0 24px;font-family:var(--font-main);letter-spacing:0.2px}
.event-info,.event-dates{font-size:13px;color:#9ca3af;line-height:1.7;margin-bottom:6px;font-family:var(--font-main)}
.event-info strong,.event-dates strong{color:#e5e7eb;font-weight:600}
.event-note{font-size:12px;color:#4b5563;line-height:1.75;margin-top:16px;padding-top:16px;border-top:1px solid #1f1f1f;font-family:var(--font-main);max-width:640px}
@media(max-width:768px){.register-hero{padding:40px 4% 36px}.register-content h1{font-size:24px}.register-content h2{font-size:13px;margin-bottom:20px}.event-info,.event-dates{font-size:12px}.event-note{font-size:12px}}
@media(max-width:480px){.register-hero{padding:32px 5% 28px}.register-content h1{font-size:20px;letter-spacing:-0.2px}.register-content h2{font-size:12px;margin-bottom:16px}.event-info,.event-dates{font-size:12.5px;line-height:1.8}.event-note{font-size:12.5px;margin-top:14px;padding-top:14px}}
.checkbox-grid{display:flex;flex-direction:column;gap:10px;margin-top:4px}
.checkbox-item{display:flex;align-items:flex-start;gap:10px;font-size:13px;color:#111;font-family:var(--font-main);cursor:pointer;line-height:1.5}
.checkbox-item input[type="checkbox"],.checkbox-item input[type="radio"]{width:16px;height:16px;min-width:16px;margin-top:2px;accent-color:#7C3AED;cursor:pointer;border:2px solid #222;box-sizing:border-box;padding:0}
.input-group{display:flex;flex-direction:column;gap:6px}
.input-group label{font-size:12px;font-weight:600;color:#111;font-family:var(--font-main)}
.input-group label span{color:#EC4899}
.input-group input,.input-group textarea,.input-group select{width:100%;padding:11px 14px;border:2px solid #222;background:#fff;font-size:13px;font-weight:550;color:#111;font-family:var(--font-main);outline:none;transition:0.25s ease;box-sizing:border-box}
.input-group textarea{min-height:140px;resize:vertical}
.input-group input::placeholder,.input-group textarea::placeholder{color:rgba(0,0,0,0.35)}
.input-group input:focus,.input-group textarea:focus,.input-group select:focus{border-color:#7C3AED;box-shadow:0 0 0 4px rgba(124,58,237,0.12)}
.input-group small{font-size:13px;font-weight:400;color:#6b7280;line-height:1.5;margin-top:-4px;font-family:var(--font-main)}
@media(max-width:768px){.input-grid{gap:14px}.input-group input,.input-group textarea,.input-group select{padding:10px 13px;font-size:13px}}
@media(max-width:480px){.input-group input,.input-group textarea,.input-group select{padding:12px 12px;font-size:14px}.input-group label{font-size:14px}}
.mentor-form-section{padding:16px 5% 40px;background:#f3f3f3}
.mentor-form-container{max-width:860px;margin:auto;background:#f8f8f8;border:2px solid #222;box-shadow:6px 6px 0px #222}
.mentor-form-header{padding:28px 32px;border-bottom:1px solid #ddd;position:relative}
.mentor-header-line{position:absolute;top:0;left:0;width:100%;height:4px;background:linear-gradient(90deg,#7C3AED 0%,#9333EA 50%,#EC4899 100%)}
.mentor-form-header h2{font-size:18px;font-weight:700;color:#111;margin-bottom:6px;font-family:var(--font-main)}
.mentor-form-header p{font-size:12px;color:#6b7280}
.mentor-form-block{padding:28px 32px;border-bottom:1px solid #ddd}
.mentor-form-block h3{font-size:13px;font-weight:700;letter-spacing:0.8px;text-transform:uppercase;color:#9333EA;margin-bottom:18px;font-family:var(--font-sub)}
.mentor-submit-btn{width:100%;height:48px;margin-top:18px;background:linear-gradient(135deg,#7C3AED,#9333EA,#EC4899);color:white;border:2px solid #222;box-shadow:4px 4px 0px #222;font-size:14px;font-weight:700;cursor:pointer;transition:0.25s ease;font-family:var(--font-main)}
.mentor-submit-btn:hover{transform:translateY(-3px);box-shadow:6px 6px 0px #111}
.mentor-submit-btn:disabled{opacity:0.6;cursor:not-allowed;transform:none}
.success-section{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:60px 5%;background:#f3f3f3}
.success-card{width:100%;max-width:720px;margin:0 auto;background:#f8f8f8;border:2px solid #222;box-shadow:8px 8px 0px #222;padding:52px 44px;position:relative;overflow:hidden;animation:fadeUp 0.6s ease}
@keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
.success-top-line{position:absolute;top:0;left:0;width:100%;height:5px;background:linear-gradient(90deg,#7C3AED 0%,#9333EA 50%,#EC4899 100%)}
.success-icon{width:72px;height:72px;margin:0 auto 20px;border-radius:50%;background:linear-gradient(135deg,#7C3AED,#EC4899);color:white;display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:700;border:2px solid #222;box-shadow:4px 4px 0px #222}
.success-card h1{font-size:22px;font-weight:700;color:#111;text-align:center;margin-bottom:10px;font-family:var(--font-main)}
.success-desc{font-size:13px;color:#6b7280;line-height:1.8;text-align:center;margin-bottom:16px;font-family:var(--font-main)}
.success-event{text-align:center;font-size:12px;color:#9ca3af;margin-bottom:20px;font-family:var(--font-main)}
.success-event strong{color:#7C3AED;font-weight:700}
.application-highlight{border:2px solid #222;background:white;box-shadow:4px 4px 0px #222;padding:16px 20px;margin-bottom:18px;word-break:break-word}
.application-highlight>span{display:block;font-size:10px;color:#888;letter-spacing:1.4px;text-transform:uppercase;margin-bottom:8px;font-family:var(--font-main)}
.application-id-wrapper{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.application-id-wrapper h2{font-size:18px;font-weight:700;color:#111;letter-spacing:0.08em;font-family:var(--font-main)}
.application-id-wrapper button{height:36px;padding:0 14px;border:2px solid #222;background:#111;color:white;font-size:12px;font-weight:700;cursor:pointer;box-shadow:3px 3px 0px #222;font-family:var(--font-main);transition:0.2s ease}
.application-id-wrapper button:hover{background:#000;transform:translateY(-2px)}
.important-note{border:2px solid #d1a700;background:#fff7d8;color:#2b230f;font-size:12px;line-height:1.75;padding:14px 18px;box-shadow:3px 3px 0px #222;margin-bottom:14px;font-family:var(--font-main)}
.mail-info{font-size:12px;color:#6b7280;background:#f0f0f0;border:1px solid #ddd;padding:10px 16px;text-align:center;margin-bottom:18px;font-family:var(--font-main)}
.success-actions{display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap;margin-top:20px}
.primary-btn,.secondary-btn{min-width:180px;flex:1;height:46px;display:inline-flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;border:2px solid #222;box-shadow:4px 4px 0px #222;text-decoration:none;transition:0.2s ease;font-family:var(--font-main)}
.primary-btn{background:#7C3AED;color:white}
.secondary-btn{background:white;color:#111}
.primary-btn:hover,.secondary-btn:hover{transform:translateY(-3px)}
.field-error{border-color:#EC4899!important;box-shadow:0 0 0 4px rgba(236,72,153,0.15)!important}
@media(max-width:768px){.success-card{padding:36px 24px}.success-card h1{font-size:20px}}
@media(max-width:480px){.success-section{padding:32px 4%}.success-card{padding:28px 16px}.success-card h1{font-size:18px}.success-desc{font-size:12px}.application-id-wrapper{flex-direction:column;align-items:flex-start}.application-id-wrapper button{width:100%}.primary-btn,.secondary-btn{min-width:100%}}
    </style>
</head>
<body>
<form id="leadershipForm" novalidate>
<section class="register-hero">
    <div class="register-content">
        <h1>Student Leadership Application</h1>
        <h2>Lead. Inspire. Make an Impact.</h2>
        <p class="event-info">
            <strong>Role:</strong> Student Leader & Team Mentor 
            <br>
            <strong>Events:</strong> Nova Nexus, Mind Rush & Broken Web Fix
        </p>
        <p class="event-dates">
            Applications close
            <strong>June 15, 2027</strong>
            <br>
            Selection results announced on
            <strong>June 20, 2027</strong>
        </p>
        <p class="event-note">
            Join our Student Leadership Program and become a guiding force for participants.
            Selected leaders will mentor teams, coordinate event activities, support organizers,
            and help create an exceptional experience throughout Nova Nexus 2027.
        </p>
    </div>
</section>
<div class="mentor-form-block">
    <h3>SECTION 1 · PERSONAL INFORMATION</h3>
    <div class="input-grid">
        <div class="input-group">
            <label>Full Name <span>*</span></label>
            <input type="text" id="fullName" name="fullName" placeholder="John Doe" required />
        </div>
        <div class="input-group">
            <label>Email Address <span>*</span></label>
            <input type="email" id="email" name="email" placeholder="example@gmail.com" required />
        </div>
        <div class="input-group">
            <label>Phone Number <span>*</span></label>
            <input type="tel" id="phoneNumber" name="phoneNumber" placeholder="+91 9876543210" required />
        </div>
        <div class="input-group">
            <label>College / University <span>*</span></label>
            <input type="text" id="college" name="college" placeholder="Your College / University Name" required />
        </div>
        <div class="input-group">
            <label>Department / Branch <span>*</span></label>
            <input type="text" id="department" name="department" placeholder="Computer Science Engineering" required />
        </div>
        <div class="input-group">
            <label>Year of Study <span>*</span></label>
            <input type="text" id="yearOfStudy" name="yearOfStudy" placeholder="3rd Year B.Tech" required />
        </div>
        <div class="input-group">
            <label>City / State <span>*</span></label>
            <input type="text" id="cityState" name="cityState" placeholder="Kakinada, Andhra Pradesh" required />
        </div>
        <div class="input-group">
            <label>Student ID / Roll Number</label>
            <input type="text" id="studentId" name="studentId" placeholder="22A91A05A1" />
        </div>
    </div>
</div>
<div class="mentor-form-block">
    <h3>SECTION 2 · PROFESSIONAL PROFILES & EXPERIENCE</h3>
    <div class="input-grid">
        <div class="input-group full-width">
            <label>LinkedIn Profile <span>*</span></label>
            <small>Share your LinkedIn profile URL.</small>
            <input type="url" id="linkedinProfile" name="linkedinProfile" placeholder="https://linkedin.com/in/your-profile" required />
        </div>
        <div class="input-group full-width">
            <label>Portfolio Website</label>
            <small>Personal portfolio or website (Optional).</small>
            <input type="url" id="portfolioWebsite" name="portfolioWebsite" placeholder="https://yourportfolio.com" />
        </div>
        <div class="input-group full-width">
            <label>Resume / CV Link <span>*</span></label>
            <small>Share a public Google Drive or cloud storage link.</small>
            <input type="url" id="resumeLink" name="resumeLink" placeholder="https://drive.google.com/..." required />
        </div>
        <div class="input-group full-width">
            <label>Number of Hackathons Participated</label>
            <small>Include college, national, or online hackathons you have participated in.</small>
            <input type="number" id="hackathonCount" name="hackathonCount" min="0" placeholder="Total hackathons participated (e.g., 5)" />
        </div>
        <div class="input-group full-width">
            <label>Number of Projects Completed</label>
            <small>Count academic, personal, freelance, or open-source projects you have successfully completed.</small>
            <input type="number" id="projectCount" name="projectCount" min="0" placeholder="Total projects completed (e.g., 12)" />
        </div>
    </div>
</div>
<div class="mentor-form-block">
    <h3>SECTION 3 · LEADERSHIP EXPERIENCE</h3>
    <div class="input-grid">
        <div class="input-group full-width">
            <label>Why do you want to become a Student Leader or Mentor? <span>*</span></label>
            <small>Share your motivation and explain what inspires you to take on this leadership responsibility.</small>
            <textarea id="mentorMotivation" name="mentorMotivation" placeholder="Describe your motivation, passion for leadership, and how you can positively impact participants and the event. (100–250 words)" required></textarea>
        </div>
        <div class="input-group full-width">
            <label>Describe your previous leadership experience. <span>*</span></label>
            <small>Mention any projects, clubs, teams, hackathons, or organizations where you served as a leader.</small>
            <textarea id="leadershipExperience" name="leadershipExperience" placeholder="Describe your leadership experience, responsibilities, achievements, and the impact you created. (150–300 words)" required></textarea>
        </div>
        <div class="input-group full-width">
            <label>Have you ever organized an event, workshop, club activity, or hackathon? Explain your role. <span>*</span></label>
            <small>Share your responsibilities and contributions in planning and executing the event.</small>
            <textarea id="eventOrganization" name="eventOrganization" placeholder="Explain the event you organized, your role, responsibilities, team size, and the final outcome. (100–250 words)" required></textarea>
        </div>
        <div class="input-group full-width">
            <label>Describe a situation where you solved a major problem while leading a team. <span>*</span></label>
            <small>Explain the challenge, your approach, and the outcome.</small>
            <textarea id="problemSolving" name="problemSolving" placeholder="Describe the challenge, your decision-making process, actions taken, and the final result. (150–300 words)" required></textarea>
        </div>
        <div class="input-group full-width">
            <label>How do you manage deadlines and responsibilities? <span>*</span></label>
            <small>Describe your planning, prioritization, and time management strategy.</small>
            <textarea id="deadlineManagement" name="deadlineManagement" placeholder="Explain how you plan tasks, prioritize responsibilities, and ensure deadlines are met efficiently. (80–200 words)" required></textarea>
        </div>
        <div class="input-group full-width">
            <label>What leadership qualities make you different from others? <span>*</span></label>
            <small>Highlight your strengths, communication style, and leadership philosophy.</small>
            <textarea id="leadershipQualities" name="leadershipQualities" placeholder="Describe the qualities that make you an effective leader, including communication, adaptability, teamwork, and decision-making. (100–250 words)" required></textarea>
        </div>
        <div class="input-group full-width">
            <label>Describe one failure that taught you an important leadership lesson. <span>*</span></label>
            <small>Share what happened, what you learned, and how you improved.</small>
            <textarea id="leadershipFailure" name="leadershipFailure" placeholder="Describe a leadership setback, how you handled it, the lessons you learned, and how it helped you grow. (150–300 words)" required></textarea>
        </div>
        <div class="input-group full-width">
            <label>Why should we select you as a Student Leader for Nova Nexus, Mind Rush, or Broken Web Fix? <span>*</span></label>
            <small>Convince the organizing committee why you are the right choice for this role.</small>
            <textarea id="selectionReason" name="selectionReason" placeholder="Explain why you should be selected as a Student Leader and how you will contribute to the success of Nova Nexus, Mind Rush, and Broken Web Fix. (100–250 words)" required></textarea>
        </div>
    </div>
</div>
<div class="mentor-form-block">
    <h3>SECTION 4 · TEAM MANAGEMENT & MENTORSHIP</h3>
    <div class="input-grid">
        <div class="input-group full-width">
            <label>How would you mentor first-time participants? <span>*</span></label>
            <small>Explain how you would guide, motivate, and support beginners throughout the event.</small>
            <textarea id="mentorBeginners" name="mentorBeginners" placeholder="Describe your mentoring approach, onboarding strategy, and how you would help first-time participants succeed. (100–250 words)" required></textarea>
        </div>
        <div class="input-group full-width">
            <label>If two teammates have a serious conflict, how would you resolve it? <span>*</span></label>
            <small>Share your conflict resolution and team management strategy.</small>
            <textarea id="conflictResolution" name="conflictResolution" placeholder="Explain how you would listen to both sides, resolve disagreements, and maintain a collaborative team environment. (100–250 words)" required></textarea>
        </div>
        <div class="input-group full-width">
            <label>How would you motivate your team during high-pressure situations? <span>*</span></label>
            <small>Describe your approach to maintaining morale and productivity under pressure.</small>
            <textarea id="teamMotivation" name="teamMotivation" placeholder="Describe how you would encourage, inspire, and keep your team focused during tight deadlines or unexpected challenges. (100–250 words)" required></textarea>
        </div>
        <div class="input-group full-width">
            <label>What would you do if one team member is not contributing? <span>*</span></label>
            <small>Explain how you would identify the issue and encourage participation.</small>
            <textarea id="inactiveMember" name="inactiveMember" placeholder="Describe how you would communicate with the team member, understand the issue, and help them become actively involved. (100–250 words)" required></textarea>
        </div>
        <div class="input-group full-width">
            <label>Describe your communication style while leading a team. <span>*</span></label>
            <small>Tell us how you communicate, delegate tasks, and provide feedback.</small>
            <textarea id="communicationStyle" name="communicationStyle" placeholder="Explain your communication approach, leadership style, and methods for keeping everyone informed and engaged. (80–200 words)" required></textarea>
        </div>
        <div class="input-group full-width">
            <label>What strategies would you use to keep your team organized during the event? <span>*</span></label>
            <small>Describe your planning and task management process.</small>
            <textarea id="organizationStrategy" name="organizationStrategy" placeholder="Explain how you would assign tasks, track progress, manage deadlines, and ensure smooth collaboration. (100–250 words)" required></textarea>
        </div>
        <div class="input-group full-width">
            <label>How would you encourage innovation and creativity among participants? <span>*</span></label>
            <small>Share your ideas for inspiring creativity and problem-solving.</small>
            <textarea id="innovationStrategy" name="innovationStrategy" placeholder="Describe how you would create an environment that encourages innovative thinking, collaboration, and creative solutions. (100–250 words)" required></textarea>
        </div>
    </div>
</div>
<div class="mentor-form-block">
    <h3>SECTION 5 · COMMITMENT & FINAL DECLARATION</h3>
    <div class="input-grid">
        <div class="input-group full-width">
            <label>Are you available throughout the complete event duration? <span>*</span></label>
            <small>Ensure you can actively participate and fulfill your responsibilities for the entire event.</small>
            <div class="checkbox-grid">
                <label class="checkbox-item"><input type="radio" name="eventAvailability" value="Yes" required /> Yes</label>
                <label class="checkbox-item"><input type="radio" name="eventAvailability" value="No" /> No</label>
            </div>
        </div>
        <div class="input-group full-width">
            <label>Can you mentor participants and answer their queries during the event? <span>*</span></label>
            <small>Selected leaders are expected to guide participants and provide support whenever needed.</small>
            <div class="checkbox-grid">
                <label class="checkbox-item"><input type="radio" name="mentorSupport" value="Yes" required /> Yes</label>
                <label class="checkbox-item"><input type="radio" name="mentorSupport" value="No" /> No</label>
            </div>
        </div>
        <div class="input-group full-width">
            <label>If selected, what initiatives or improvements would you like to introduce for the event? <span>*</span></label>
            <small>Share your ideas to improve leadership, participant engagement, collaboration, or event quality.</small>
            <textarea id="eventImprovements" name="eventImprovements" placeholder="Describe the initiatives or improvements you would introduce to make the event more engaging, organized, and impactful for participants. (100–250 words)" required></textarea>
        </div>
        <div class="input-group full-width">
            <label>Is there anything else you would like the organizing committee to know about you?</label>
            <small>Optional. You may share achievements, certifications, volunteering experience, or anything that strengthens your application.</small>
            <textarea id="additionalInformation" name="additionalInformation" placeholder="Share any additional accomplishments, leadership experiences, awards, certifications, or other relevant information that supports your application. (Optional · Up to 250 words)"></textarea>
        </div>
        <div class="input-group full-width">
            <label>Final Declaration <span>*</span></label>
            <div class="checkbox-grid">
                <label class="checkbox-item"><input type="checkbox" id="agreeResponsibilities" name="agreeResponsibilities" required /> I agree to fulfill my responsibilities if selected as a Student Leader or Mentor.</label>
                <label class="checkbox-item"><input type="checkbox" id="agreeSelection" name="agreeSelection" required /> I understand and accept that the organizing committee's decision regarding selection will be final.</label>
            </div>
        </div>
    </div>
    <button type="submit" class="mentor-submit-btn">Submit Leadership Application</button>
</div>
</form>
<section class="success-section" id="successSection" style="display:none;">
    <div class="success-card">
        <div class="success-top-line"></div>
        <div class="success-icon">✓</div>
        <h1>Application Submitted!</h1>
        <p class="success-desc">
            Your application has been securely received and added to our review pipeline.
            Our team will carefully evaluate your application and shortlisted candidates
            will receive confirmation through email shortly.
        </p>
        <p class="success-event">
            Program: <strong>Student Leadership · Nova Nexus 2027</strong>
        </p>
        <div class="application-highlight">
            <span>APPLICATION ID</span>
            <div class="application-id-wrapper">
                <h2 id="applicationIdText">--</h2>
                <button id="copyBtn" onclick="copyAppId()">Copy</button>
            </div>
        </div>
        <div class="important-note">
            Your application has been securely recorded.<br><br>
            Keep your Application ID safe and stay tuned to your inbox for
            shortlist announcements, participation updates, and final event instructions.
        </div>
        <div class="mail-info">📬 We will send you an email — keep an eye on your inbox.</div>
        <div class="success-actions">
            <a href="/" class="primary-btn">Back to Home</a>
            <a href="/" class="secondary-btn">Submit Another Response</a>
        </div>
    </div>
</section>
<script src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.5.1/dist/confetti.browser.min.js"></script>
<script>
var _0xa3f1=['\\x2f\\x61\\x70\\x69\\x2f\\x73\\x75\\x62\\x6d\\x69\\x74'];var _0xb2c9=function(_0xd3e5,_0xf4a7){return _0xa3f1[_0xd3e5];};var _0xe5f6='\\x41\\x42\\x43\\x44\\x45\\x46\\x47\\x48\\x49\\x4a\\x4b\\x4c\\x4d\\x4e\\x4f\\x50\\x51\\x52\\x53\\x54\\x55\\x56\\x57\\x58\\x59\\x5a\\x30\\x31\\x32\\x33\\x34\\x35\\x36\\x37\\x38\\x39';function _0x1a2b(){var _0x3c4d='';for(var _0x5e6f=0;_0x5e6f<10;_0x5e6f++){_0x3c4d+=_0xe5f6.charAt(Math.floor(Math.random()*_0xe5f6.length));}return'\\x53\\x4c\\x2d'+_0x3c4d;}function copyAppId(){var _0x9i0j=document.getElementById('\\x61\\x70\\x70\\x6c\\x69\\x63\\x61\\x74\\x69\\x6f\\x6e\\x49\\x64\\x54\\x65\\x78\\x74').textContent;navigator.clipboard.writeText(_0x9i0j).then(function(){var _0x1k2l=document.getElementById('\\x63\\x6f\\x70\\x79\\x42\\x74\\x6e');_0x1k2l.textContent='\\x43\\x6f\\x70\\x69\\x65\\x64\\x21';setTimeout(function(){_0x1k2l.textContent='\\x43\\x6f\\x70\\x79';},2000);});}function _0x3m4n(){var _0x5o6p=220;var _0x7q8r={origin:{y:0.6}};function _0x9s0t(_0x1u2v,_0x3w4x){confetti(Object.assign({},_0x7q8r,_0x3w4x,{particleCount:Math.floor(_0x5o6p*_0x1u2v)}));}_0x9s0t(0.25,{spread:26,startVelocity:55,colors:['\\x23\\x37\\x43\\x33\\x41\\x45\\x44','\\x23\\x39\\x33\\x33\\x33\\x45\\x41','\\x23\\x45\\x43\\x34\\x38\\x39\\x39']});_0x9s0t(0.2,{spread:60,colors:['\\x23\\x66\\x66\\x66\\x66\\x66\\x66','\\x23\\x61\\x37\\x38\\x62\\x66\\x61']});_0x9s0t(0.35,{spread:100,decay:0.91,scalar:0.8,colors:['\\x23\\x37\\x43\\x33\\x41\\x45\\x44','\\x23\\x45\\x43\\x34\\x38\\x39\\x39','\\x23\\x66\\x66\\x66']});_0x9s0t(0.1,{spread:120,startVelocity:25,decay:0.92,scalar:1.2});_0x9s0t(0.1,{spread:120,startVelocity:45});}function _0x5y6z(){var _0x7a8b=['\\x66\\x75\\x6c\\x6c\\x4e\\x61\\x6d\\x65','\\x65\\x6d\\x61\\x69\\x6c','\\x70\\x68\\x6f\\x6e\\x65\\x4e\\x75\\x6d\\x62\\x65\\x72','\\x63\\x6f\\x6c\\x6c\\x65\\x67\\x65','\\x64\\x65\\x70\\x61\\x72\\x74\\x6d\\x65\\x6e\\x74','\\x79\\x65\\x61\\x72\\x4f\\x66\\x53\\x74\\x75\\x64\\x79','\\x63\\x69\\x74\\x79\\x53\\x74\\x61\\x74\\x65','\\x6c\\x69\\x6e\\x6b\\x65\\x64\\x69\\x6e\\x50\\x72\\x6f\\x66\\x69\\x6c\\x65','\\x72\\x65\\x73\\x75\\x6d\\x65\\x4c\\x69\\x6e\\x6b','\\x6d\\x65\\x6e\\x74\\x6f\\x72\\x4d\\x6f\\x74\\x69\\x76\\x61\\x74\\x69\\x6f\\x6e','\\x6c\\x65\\x61\\x64\\x65\\x72\\x73\\x68\\x69\\x70\\x45\\x78\\x70\\x65\\x72\\x69\\x65\\x6e\\x63\\x65','\\x65\\x76\\x65\\x6e\\x74\\x4f\\x72\\x67\\x61\\x6e\\x69\\x7a\\x61\\x74\\x69\\x6f\\x6e','\\x70\\x72\\x6f\\x62\\x6c\\x65\\x6d\\x53\\x6f\\x6c\\x76\\x69\\x6e\\x67','\\x64\\x65\\x61\\x64\\x6c\\x69\\x6e\\x65\\x4d\\x61\\x6e\\x61\\x67\\x65\\x6d\\x65\\x6e\\x74','\\x6c\\x65\\x61\\x64\\x65\\x72\\x73\\x68\\x69\\x70\\x51\\x75\\x61\\x6c\\x69\\x74\\x69\\x65\\x73','\\x6c\\x65\\x61\\x64\\x65\\x72\\x73\\x68\\x69\\x70\\x46\\x61\\x69\\x6c\\x75\\x72\\x65','\\x73\\x65\\x6c\\x65\\x63\\x74\\x69\\x6f\\x6e\\x52\\x65\\x61\\x73\\x6f\\x6e','\\x6d\\x65\\x6e\\x74\\x6f\\x72\\x42\\x65\\x67\\x69\\x6e\\x6e\\x65\\x72\\x73','\\x63\\x6f\\x6e\\x66\\x6c\\x69\\x63\\x74\\x52\\x65\\x73\\x6f\\x6c\\x75\\x74\\x69\\x6f\\x6e','\\x74\\x65\\x61\\x6d\\x4d\\x6f\\x74\\x69\\x76\\x61\\x74\\x69\\x6f\\x6e','\\x69\\x6e\\x61\\x63\\x74\\x69\\x76\\x65\\x4d\\x65\\x6d\\x62\\x65\\x72','\\x63\\x6f\\x6d\\x6d\\x75\\x6e\\x69\\x63\\x61\\x74\\x69\\x6f\\x6e\\x53\\x74\\x79\\x6c\\x65','\\x6f\\x72\\x67\\x61\\x6e\\x69\\x7a\\x61\\x74\\x69\\x6f\\x6e\\x53\\x74\\x72\\x61\\x74\\x65\\x67\\x79','\\x69\\x6e\\x6e\\x6f\\x76\\x61\\x74\\x69\\x6f\\x6e\\x53\\x74\\x72\\x61\\x74\\x65\\x67\\x79','\\x65\\x76\\x65\\x6e\\x74\\x49\\x6d\\x70\\x72\\x6f\\x76\\x65\\x6d\\x65\\x6e\\x74\\x73'];for(var _0x9c0d=0;_0x9c0d<_0x7a8b.length;_0x9c0d++){var _0x1e2f=document.getElementById(_0x7a8b[_0x9c0d]);if(!_0x1e2f||!_0x1e2f.value.trim()){if(_0x1e2f){_0x1e2f.scrollIntoView({behavior:'\\x73\\x6d\\x6f\\x6f\\x74\\x68',block:'\\x63\\x65\\x6e\\x74\\x65\\x72'});_0x1e2f.focus();_0x1e2f.classList.add('\\x66\\x69\\x65\\x6c\\x64\\x2d\\x65\\x72\\x72\\x6f\\x72');setTimeout(function(_0x3g4h){return function(){if(_0x3g4h)_0x3g4h.classList.remove('\\x66\\x69\\x65\\x6c\\x64\\x2d\\x65\\x72\\x72\\x6f\\x72');};}(_0x1e2f),3000);}return false;}}if(!document.querySelector('\\x69\\x6e\\x70\\x75\\x74\\x5b\\x6e\\x61\\x6d\\x65\\x3d\\x22\\x65\\x76\\x65\\x6e\\x74\\x41\\x76\\x61\\x69\\x6c\\x61\\x62\\x69\\x6c\\x69\\x74\\x79\\x22\\x5d\\x3a\\x63\\x68\\x65\\x63\\x6b\\x65\\x64'))return false;if(!document.querySelector('\\x69\\x6e\\x70\\x75\\x74\\x5b\\x6e\\x61\\x6d\\x65\\x3d\\x22\\x6d\\x65\\x6e\\x74\\x6f\\x72\\x53\\x75\\x70\\x70\\x6f\\x72\\x74\\x22\\x5d\\x3a\\x63\\x68\\x65\\x63\\x6b\\x65\\x64'))return false;if(!document.getElementById('\\x61\\x67\\x72\\x65\\x65\\x52\\x65\\x73\\x70\\x6f\\x6e\\x73\\x69\\x62\\x69\\x6c\\x69\\x74\\x69\\x65\\x73').checked)return false;if(!document.getElementById('\\x61\\x67\\x72\\x65\\x65\\x53\\x65\\x6c\\x65\\x63\\x74\\x69\\x6f\\x6e').checked)return false;return true;}function _0x1122(_0x3344){return document.getElementById(_0x3344).value.trim();}function _0x5566(_0x7788){return document.querySelector('\\x69\\x6e\\x70\\x75\\x74\\x5b\\x6e\\x61\\x6d\\x65\\x3d\\x22'+_0x7788+'\\x22\\x5d\\x3a\\x63\\x68\\x65\\x63\\x6b\\x65\\x64')?.value||'';}
(function(){var _0xde01=0;var _0xde02=[];function _0xde03(){var _0xde04=new Date().getTime();debugger;var _0xde05=new Date().getTime();if(_0xde05-_0xde04>200){document.body.innerHTML='';window.location='about:blank';}}setInterval(_0xde03,1000);})();
document.addEventListener('\\x44\\x4f\\x4d\\x43\\x6f\\x6e\\x74\\x65\\x6e\\x74\\x4c\\x6f\\x61\\x64\\x65\\x64',function(_0xe001){var _0xe002=document.getElementById('\\x6c\\x65\\x61\\x64\\x65\\x72\\x73\\x68\\x69\\x70\\x46\\x6f\\x72\\x6d');_0xe002.addEventListener('\\x73\\x75\\x62\\x6d\\x69\\x74',async function(_0xe003){_0xe003.preventDefault();if(!_0x5y6z()){alert('\\x50\\x6c\\x65\\x61\\x73\\x65\\x20\\x66\\x69\\x6c\\x6c\\x20\\x69\\x6e\\x20\\x61\\x6c\\x6c\\x20\\x72\\x65\\x71\\x75\\x69\\x72\\x65\\x64\\x20\\x66\\x69\\x65\\x6c\\x64\\x73\\x20\\x62\\x65\\x66\\x6f\\x72\\x65\\x20\\x73\\x75\\x62\\x6d\\x69\\x74\\x74\\x69\\x6e\\x67\\x2e');return;}var _0xe004=document.querySelector('\\x2e\\x6d\\x65\\x6e\\x74\\x6f\\x72\\x2d\\x73\\x75\\x62\\x6d\\x69\\x74\\x2d\\x62\\x74\\x6e');var _0xe005=_0x1a2b();_0xe004.disabled=true;_0xe004.textContent='\\x53\\x75\\x62\\x6d\\x69\\x74\\x74\\x69\\x6e\\x67\\x2e\\x2e\\x2e';var _0xe006={applicationId:_0xe005,fullName:_0x1122('\\x66\\x75\\x6c\\x6c\\x4e\\x61\\x6d\\x65'),email:_0x1122('\\x65\\x6d\\x61\\x69\\x6c'),phoneNumber:_0x1122('\\x70\\x68\\x6f\\x6e\\x65\\x4e\\x75\\x6d\\x62\\x65\\x72'),college:_0x1122('\\x63\\x6f\\x6c\\x6c\\x65\\x67\\x65'),department:_0x1122('\\x64\\x65\\x70\\x61\\x72\\x74\\x6d\\x65\\x6e\\x74'),yearOfStudy:_0x1122('\\x79\\x65\\x61\\x72\\x4f\\x66\\x53\\x74\\x75\\x64\\x79'),cityState:_0x1122('\\x63\\x69\\x74\\x79\\x53\\x74\\x61\\x74\\x65'),studentId:_0x1122('\\x73\\x74\\x75\\x64\\x65\\x6e\\x74\\x49\\x64'),linkedinProfile:_0x1122('\\x6c\\x69\\x6e\\x6b\\x65\\x64\\x69\\x6e\\x50\\x72\\x6f\\x66\\x69\\x6c\\x65'),portfolioWebsite:_0x1122('\\x70\\x6f\\x72\\x74\\x66\\x6f\\x6c\\x69\\x6f\\x57\\x65\\x62\\x73\\x69\\x74\\x65'),resumeLink:_0x1122('\\x72\\x65\\x73\\x75\\x6d\\x65\\x4c\\x69\\x6e\\x6b'),hackathonCount:document.getElementById('\\x68\\x61\\x63\\x6b\\x61\\x74\\x68\\x6f\\x6e\\x43\\x6f\\x75\\x6e\\x74').value,projectCount:document.getElementById('\\x70\\x72\\x6f\\x6a\\x65\\x63\\x74\\x43\\x6f\\x75\\x6e\\x74').value,mentorMotivation:_0x1122('\\x6d\\x65\\x6e\\x74\\x6f\\x72\\x4d\\x6f\\x74\\x69\\x76\\x61\\x74\\x69\\x6f\\x6e'),leadershipExperience:_0x1122('\\x6c\\x65\\x61\\x64\\x65\\x72\\x73\\x68\\x69\\x70\\x45\\x78\\x70\\x65\\x72\\x69\\x65\\x6e\\x63\\x65'),eventOrganization:_0x1122('\\x65\\x76\\x65\\x6e\\x74\\x4f\\x72\\x67\\x61\\x6e\\x69\\x7a\\x61\\x74\\x69\\x6f\\x6e'),problemSolving:_0x1122('\\x70\\x72\\x6f\\x62\\x6c\\x65\\x6d\\x53\\x6f\\x6c\\x76\\x69\\x6e\\x67'),deadlineManagement:_0x1122('\\x64\\x65\\x61\\x64\\x6c\\x69\\x6e\\x65\\x4d\\x61\\x6e\\x61\\x67\\x65\\x6d\\x65\\x6e\\x74'),leadershipQualities:_0x1122('\\x6c\\x65\\x61\\x64\\x65\\x72\\x73\\x68\\x69\\x70\\x51\\x75\\x61\\x6c\\x69\\x74\\x69\\x65\\x73'),leadershipFailure:_0x1122('\\x6c\\x65\\x61\\x64\\x65\\x72\\x73\\x68\\x69\\x70\\x46\\x61\\x69\\x6c\\x75\\x72\\x65'),selectionReason:_0x1122('\\x73\\x65\\x6c\\x65\\x63\\x74\\x69\\x6f\\x6e\\x52\\x65\\x61\\x73\\x6f\\x6e'),mentorBeginners:_0x1122('\\x6d\\x65\\x6e\\x74\\x6f\\x72\\x42\\x65\\x67\\x69\\x6e\\x6e\\x65\\x72\\x73'),conflictResolution:_0x1122('\\x63\\x6f\\x6e\\x66\\x6c\\x69\\x63\\x74\\x52\\x65\\x73\\x6f\\x6c\\x75\\x74\\x69\\x6f\\x6e'),teamMotivation:_0x1122('\\x74\\x65\\x61\\x6d\\x4d\\x6f\\x74\\x69\\x76\\x61\\x74\\x69\\x6f\\x6e'),inactiveMember:_0x1122('\\x69\\x6e\\x61\\x63\\x74\\x69\\x76\\x65\\x4d\\x65\\x6d\\x62\\x65\\x72'),communicationStyle:_0x1122('\\x63\\x6f\\x6d\\x6d\\x75\\x6e\\x69\\x63\\x61\\x74\\x69\\x6f\\x6e\\x53\\x74\\x79\\x6c\\x65'),organizationStrategy:_0x1122('\\x6f\\x72\\x67\\x61\\x6e\\x69\\x7a\\x61\\x74\\x69\\x6f\\x6e\\x53\\x74\\x72\\x61\\x74\\x65\\x67\\x79'),innovationStrategy:_0x1122('\\x69\\x6e\\x6e\\x6f\\x76\\x61\\x74\\x69\\x6f\\x6e\\x53\\x74\\x72\\x61\\x74\\x65\\x67\\x79'),eventAvailability:_0x5566('\\x65\\x76\\x65\\x6e\\x74\\x41\\x76\\x61\\x69\\x6c\\x61\\x62\\x69\\x6c\\x69\\x74\\x79'),mentorSupport:_0x5566('\\x6d\\x65\\x6e\\x74\\x6f\\x72\\x53\\x75\\x70\\x70\\x6f\\x72\\x74'),eventImprovements:_0x1122('\\x65\\x76\\x65\\x6e\\x74\\x49\\x6d\\x70\\x72\\x6f\\x76\\x65\\x6d\\x65\\x6e\\x74\\x73'),additionalInformation:_0x1122('\\x61\\x64\\x64\\x69\\x74\\x69\\x6f\\x6e\\x61\\x6c\\x49\\x6e\\x66\\x6f\\x72\\x6d\\x61\\x74\\x69\\x6f\\x6e'),agreeResponsibilities:document.getElementById('\\x61\\x67\\x72\\x65\\x65\\x52\\x65\\x73\\x70\\x6f\\x6e\\x73\\x69\\x62\\x69\\x6c\\x69\\x74\\x69\\x65\\x73').checked,agreeSelection:document.getElementById('\\x61\\x67\\x72\\x65\\x65\\x53\\x65\\x6c\\x65\\x63\\x74\\x69\\x6f\\x6e').checked,};try{var _0xe007=_0xb2c9(0);var _0xe009=await fetch(_0xe007,{method:'\\x50\\x4f\\x53\\x54',headers:{'\\x43\\x6f\\x6e\\x74\\x65\\x6e\\x74\\x2d\\x54\\x79\\x70\\x65':'\\x61\\x70\\x70\\x6c\\x69\\x63\\x61\\x74\\x69\\x6f\\x6e\\x2f\\x6a\\x73\\x6f\\x6e'},body:JSON.stringify(_0xe006),});var _0xe00a=await _0xe009.json();if(!_0xe009.ok||!_0xe00a.success){throw new Error(_0xe00a.error||'\\x53\\x75\\x62\\x6d\\x69\\x73\\x73\\x69\\x6f\\x6e\\x20\\x66\\x61\\x69\\x6c\\x65\\x64');}document.getElementById('\\x61\\x70\\x70\\x6c\\x69\\x63\\x61\\x74\\x69\\x6f\\x6e\\x49\\x64\\x54\\x65\\x78\\x74').textContent=_0xe005;document.getElementById('\\x6c\\x65\\x61\\x64\\x65\\x72\\x73\\x68\\x69\\x70\\x46\\x6f\\x72\\x6d').style.display='\\x6e\\x6f\\x6e\\x65';document.querySelector('\\x2e\\x72\\x65\\x67\\x69\\x73\\x74\\x65\\x72\\x2d\\x68\\x65\\x72\\x6f').style.display='\\x6e\\x6f\\x6e\\x65';document.getElementById('\\x73\\x75\\x63\\x63\\x65\\x73\\x73\\x53\\x65\\x63\\x74\\x69\\x6f\\x6e').style.display='\\x62\\x6c\\x6f\\x63\\x6b';window.scrollTo({top:0,behavior:'\\x73\\x6d\\x6f\\x6f\\x74\\x68'});setTimeout(_0x3m4n,400);}catch(_0xe008){_0xe004.disabled=false;_0xe004.textContent='\\x53\\x75\\x62\\x6d\\x69\\x74\\x20\\x4c\\x65\\x61\\x64\\x65\\x72\\x73\\x68\\x69\\x70\\x20\\x41\\x70\\x70\\x6c\\x69\\x63\\x61\\x74\\x69\\x6f\\x6e';alert('\\x53\\x75\\x62\\x6d\\x69\\x73\\x73\\x69\\x6f\\x6e\\x20\\x66\\x61\\x69\\x6c\\x65\\x64\\x2e\\x20\\x50\\x6c\\x65\\x61\\x73\\x65\\x20\\x63\\x68\\x65\\x63\\x6b\\x20\\x79\\x6f\\x75\\x72\\x20\\x63\\x6f\\x6e\\x6e\\x65\\x63\\x74\\x69\\x6f\\x6e\\x20\\x61\\x6e\\x64\\x20\\x74\\x72\\x79\\x20\\x61\\x67\\x61\\x69\\x6e\\x2e');}});});
document.addEventListener('contextmenu',function(e){e.preventDefault();e.stopPropagation();return false;});
document.addEventListener('keydown',function(e){var key=e.key||e.keyCode;if(key==='F12'||key===123||(e.ctrlKey&&e.shiftKey&&['I','J','C','K','S'].includes(String.fromCharCode(key)))||(e.ctrlKey&&String.fromCharCode(key)==='U')||(e.ctrlKey&&String.fromCharCode(key)==='S')||(e.metaKey&&String.fromCharCode(key)==='U')||(e.metaKey&&e.altKey)||key==='PrintScreen'||key===44){e.preventDefault();e.stopPropagation();return false;}});
document.addEventListener('keyup',function(e){if(e.key==='F12'||e.keyCode===123){e.preventDefault();return false;}});
(function(){var _since=0;function check(){var wOuter=window.outerWidth;var wInner=window.innerWidth;var hOuter=window.outerHeight;var hInner=window.innerHeight;if(Math.abs(wOuter-wInner)>160||Math.abs(hOuter-hInner)>160){_since+=1000;if(_since>3000){document.body.innerHTML='';document.head.innerHTML='';window.location.href='about:blank';}}else{_since=0;}}setInterval(check,1000);})();
document.addEventListener('selectstart',function(e){if(e.target.tagName!=='INPUT'&&e.target.tagName!=='TEXTAREA'){e.preventDefault();}});
document.addEventListener('copy',function(e){if(e.target.tagName!=='INPUT'&&e.target.tagName!=='TEXTAREA'){e.preventDefault();}});
document.addEventListener('cut',function(e){if(e.target.tagName!=='INPUT'&&e.target.tagName!=='TEXTAREA'){e.preventDefault();}});
</script>
</body>
</html>`;

    res.end(html);
};
