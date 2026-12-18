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
    website: "https://abhinaykotla.com",
    resume: "js/data/Abhinay_s_CV.pdf",
    resumeFileName: "Abhinay_Kotla_Resume.pdf",

    // Proof strip under the hero.
    stats: [
        { value: "394", label: "merged PRs in ten months" },
        { value: "15K+", label: "AI generations a month" },
        { value: "7", label: "AI providers behind one API" },
        { value: "7,450", label: "unit tests behind every merge" }
    ],

    // The hero card: how one paid agent run moves through the guardrails.
    agentRun: [
        { actor: "copilot", text: "Plan ready: 3 video clips and a voiceover" },
        { actor: "you", text: "Approve plan", tone: "ok" },
        { actor: "ledger", text: "Reserve credits for this run" },
        { actor: "agent", text: "Generate across 2 providers" },
        { actor: "ledger", text: "Settle what ran, release the rest" },
        { actor: "audit", text: "Logged, within the spend cap", tone: "ok" }
    ],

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
