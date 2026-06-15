const SHEET_URL = "https://script.google.com/macros/s/AKfycbzlRL8Jr_uP1rOERH06_E94FRcbO8ScLu5_1Z_gFIFU9OHgpExjfqY02BLyIispSJbaAQ/exec";

// ─── APPLICATION ID GENERATOR ───────────────────────────────
function generateApplicationId() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let random = "";
    for (let i = 0; i < 10; i++) {
        random += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return `SL-${random}`;
}

// ─── COPY APP ID ─────────────────────────────────────────────
function copyAppId() {
    const id = document.getElementById("applicationIdText").textContent;
    navigator.clipboard.writeText(id).then(() => {
        const btn = document.getElementById("copyBtn");
        btn.textContent = "Copied!";
        setTimeout(() => btn.textContent = "Copy", 2000);
    });
}

// ─── CONFETTI ────────────────────────────────────────────────
function fireConfetti() {
    const count = 220;
    const defaults = { origin: { y: 0.6 } };

    function fire(particleRatio, opts) {
        confetti(Object.assign({}, defaults, opts, {
            particleCount: Math.floor(count * particleRatio)
        }));
    }

    fire(0.25, { spread: 26,  startVelocity: 55, colors: ["#7C3AED","#9333EA","#EC4899"] });
    fire(0.2,  { spread: 60,  colors: ["#ffffff","#a78bfa"] });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8, colors: ["#7C3AED","#EC4899","#fff"] });
    fire(0.1,  { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1,  { spread: 120, startVelocity: 45 });
}

// ─── VALIDATE REQUIRED FIELDS ────────────────────────────────
function validateForm() {
    const required = [
        "fullName","email","phoneNumber","college","department",
        "yearOfStudy","cityState","linkedinProfile","resumeLink",
        "mentorMotivation","leadershipExperience","eventOrganization",
        "problemSolving","deadlineManagement","leadershipQualities",
        "leadershipFailure","selectionReason","mentorBeginners",
        "conflictResolution","teamMotivation","inactiveMember",
        "communicationStyle","organizationStrategy","innovationStrategy",
        "eventImprovements"
    ];

    for (const id of required) {
        const el = document.getElementById(id);
        if (!el || !el.value.trim()) {
            el?.scrollIntoView({ behavior: "smooth", block: "center" });
            el?.focus();
            el?.classList.add("field-error");
            setTimeout(() => el?.classList.remove("field-error"), 3000);
            return false;
        }
    }

    if (!document.querySelector('input[name="eventAvailability"]:checked')) return false;
    if (!document.querySelector('input[name="mentorSupport"]:checked'))     return false;
    if (!document.getElementById("agreeResponsibilities").checked)           return false;
    if (!document.getElementById("agreeSelection").checked)                  return false;

    return true;
}

// ─── SUBMIT ──────────────────────────────────────────────────
document.getElementById("leadershipForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    if (!validateForm()) {
        alert("Please fill in all required fields before submitting.");
        return;
    }

    const btn  = document.querySelector(".mentor-submit-btn");
    const appId = generateApplicationId();

    btn.disabled    = true;
    btn.textContent = "Submitting...";

    const data = {
        applicationId: appId,

        // Section 1
        fullName:              document.getElementById("fullName").value.trim(),
        email:                 document.getElementById("email").value.trim(),
        phoneNumber:           document.getElementById("phoneNumber").value.trim(),
        college:               document.getElementById("college").value.trim(),
        department:            document.getElementById("department").value.trim(),
        yearOfStudy:           document.getElementById("yearOfStudy").value.trim(),
        cityState:             document.getElementById("cityState").value.trim(),
        studentId:             document.getElementById("studentId").value.trim(),

        // Section 2
        linkedinProfile:       document.getElementById("linkedinProfile").value.trim(),
        portfolioWebsite:      document.getElementById("portfolioWebsite").value.trim(),
        resumeLink:            document.getElementById("resumeLink").value.trim(),
        hackathonCount:        document.getElementById("hackathonCount").value,
        projectCount:          document.getElementById("projectCount").value,

        // Section 3
        mentorMotivation:      document.getElementById("mentorMotivation").value.trim(),
        leadershipExperience:  document.getElementById("leadershipExperience").value.trim(),
        eventOrganization:     document.getElementById("eventOrganization").value.trim(),
        problemSolving:        document.getElementById("problemSolving").value.trim(),
        deadlineManagement:    document.getElementById("deadlineManagement").value.trim(),
        leadershipQualities:   document.getElementById("leadershipQualities").value.trim(),
        leadershipFailure:     document.getElementById("leadershipFailure").value.trim(),
        selectionReason:       document.getElementById("selectionReason").value.trim(),

        // Section 4
        mentorBeginners:       document.getElementById("mentorBeginners").value.trim(),
        conflictResolution:    document.getElementById("conflictResolution").value.trim(),
        teamMotivation:        document.getElementById("teamMotivation").value.trim(),
        inactiveMember:        document.getElementById("inactiveMember").value.trim(),
        communicationStyle:    document.getElementById("communicationStyle").value.trim(),
        organizationStrategy:  document.getElementById("organizationStrategy").value.trim(),
        innovationStrategy:    document.getElementById("innovationStrategy").value.trim(),

        // Section 5
        eventAvailability:     document.querySelector('input[name="eventAvailability"]:checked')?.value || "",
        mentorSupport:         document.querySelector('input[name="mentorSupport"]:checked')?.value || "",
        eventImprovements:     document.getElementById("eventImprovements").value.trim(),
        additionalInformation: document.getElementById("additionalInformation").value.trim(),
        agreeResponsibilities: document.getElementById("agreeResponsibilities").checked,
        agreeSelection:        document.getElementById("agreeSelection").checked,
    };

    try {
        await fetch(SHEET_URL, {
            method:  "POST",
            mode:    "no-cors",
            headers: { "Content-Type": "text/plain" },
            body:    JSON.stringify(data),
        });

        // show success
        document.getElementById("applicationIdText").textContent = appId;
        document.getElementById("leadershipForm").style.display   = "none";
        document.querySelector(".register-hero").style.display    = "none";
        document.getElementById("successSection").style.display   = "block";

        window.scrollTo({ top: 0, behavior: "smooth" });
        setTimeout(fireConfetti, 400);

    } catch (err) {
        btn.disabled    = false;
        btn.textContent = "Submit Leadership Application";
        alert("Submission failed. Please check your connection and try again.");
    }
});
