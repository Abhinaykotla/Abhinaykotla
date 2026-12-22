// Who Abhinay is: the hero lines and the contact links.
// Source of truth: the final base resume and LinkedIn profile in the Job-Hunt-OS-AK repo.
const personalData = {
    name: "Abhinay Kotla",
    title: "Founding Engineer | AI Agents and Guardrails",
    pitch: "I build AI agents, and the guardrails that let them spend real money.",
    background: "Before that: ML and full-stack work since 2020, two products co-founded, and an MS in Computer Science with a 4.0 GPA.",
    availability: { label: "Open to roles", where: "Remote or Dallas-Fort Worth" },
    status: "Open to roles building AI agents and AI products. Remote or Dallas-Fort Worth.",
    email: "abhinaykotla11@gmail.com",
    linkedin: "https://linkedin.com/in/abhinaykotla",
    github: "https://github.com/Abhinaykotla",
    resume: "js/data/Abhinay_s_CV.pdf"
};

if (typeof window !== 'undefined') {
    window.personalData = personalData;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = personalData;
}
