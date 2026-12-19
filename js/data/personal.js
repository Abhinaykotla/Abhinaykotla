// Who Abhinay is, the hero, the proof numbers and the contact links.
// Source of truth: the final base resume and LinkedIn profile in the Job-Hunt-OS-AK repo.
const personalData = {
    name: "Abhinay Kotla",
    title: "Founding Engineer | AI Agents and Guardrails",
    pitch: "I build AI agents, and the guardrails that let them spend real money.",
    summary: "Founding engineer at a 3-person startup. I build agentic AI systems that spend real credits, plus the approval, spend tracking and audit controls that make them safe to run. I ship with Claude Code and Codex behind CI and tests, on top of ML and full-stack work since 2020.",
    statusShort: "Open to new roles · Remote or Dallas-Fort Worth",
    status: "Looking for my next role building AI agents and AI products. Remote or Dallas-Fort Worth.",
    email: "abhinaykotla@gmail.com",
    linkedin: "https://linkedin.com/in/abhinaykotla",
    github: "https://github.com/Abhinaykotla",

    // Proof strip under the hero.
    stats: [
        { value: "394", label: "merged PRs in ten months" },
        { value: "15K+", label: "AI generations a month" },
        { value: "7", label: "AI providers behind one API" },
        { value: "7,450", label: "unit tests behind every merge" }
    ],

    // Hero background loop: js/data/video/<name>.webm|.mp4, poster js/data/images/<name>-poster.webp.
    heroVideo: {
        name: "hero",
        caption: "Hero video made with Veo 3.1 in the AI studio I built"
    },

    // "How this site was built": replayed like a terminal when it scrolls into view.
    buildLog: [
        { cmd: "research", text: "Studied standout portfolios and what recruiters skim for" },
        { cmd: "plan", text: "Picked the concept: show the guardrails, don't describe them" },
        { cmd: "generate", text: "Stills on Nano Banana Pro, then every loop on this page on Veo 3.1, in the studio I built" },
        { cmd: "build", text: "Claude Code wrote the demo, data and styles to my plan" },
        { cmd: "check", text: "Playwright on desktop and phone: no console errors, no layout shift" },
        { cmd: "review", text: "Shipped as a pull request, reviewed before merge" }
    ],
    buildRepo: "https://github.com/Abhinaykotla/Abhinaykotla/pulls?q=is%3Apr",

    // How I work.
    pillars: [
        {
            title: "Guardrails before autonomy",
            body: "Our Co-pilot agent asks the user to approve a plan before any paid run, and a spend ledger reserves and settles every paid call. Outside AI assistants reach a creator's account through MCP with spend caps, consent and audit records."
        },
        {
            title: "AI-native delivery",
            body: "I plan, design and review; Claude Code and Codex write the code. I write the skills our coding agents follow, and an hourly job drafts a pull request for each bug report. Every merge passes CI, type checks and the full test suite."
        },
        {
            title: "Fast, end to end",
            body: "Generation pipelines, ad attribution, creator pay, Stripe billing, storage, database security and performance. I take each one from the first rough version to production, then keep it running."
        }
    ]
};

if (typeof window !== 'undefined') {
    window.personalData = personalData;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = personalData;
}
