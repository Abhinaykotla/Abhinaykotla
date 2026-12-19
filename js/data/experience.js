// Work history, newest first. The current role groups its bullets by theme.
// `id` is the anchor the career map links to (js/data/map.js), `years` is the short label in the Work index,
// `summary` is what shows before the details are opened, and `lab` lists Lab pieces (js/data/lab.js) to try.
const experienceData = [
    {
        role: "Founding Engineer",
        company: "Anthum Inc. (General Creative)",
        dates: "Feb 2026 - Present",
        id: "anthum",
        years: "2026 to now",
        summary: "Built the AI generation studio from scratch, the Co-pilot agent that asks before any paid run, and an MCP server for outside AI assistants. 394 merged PRs in ten months, with Claude Code and Codex writing the code.",
        lab: ["request", "approve"],
        type: "Full-time, remote",
        context: "An AI creator platform with about 10,700 users: Anthum, where creators make AI images, video and audio, and General Creative, where brands run creator video ad campaigns.",
        groups: [
            {
                heading: "AI generation studio",
                bullets: [
                    "Built the studio from scratch: a node-based canvas and a multi-track video editor, with 7 AI providers behind one API, running 15,000 to 20,000 generations a month.",
                    "Added the Co-pilot, an AI agent with memory and tool calling that asks the user to approve a plan before any paid run. A spend ledger reserves and settles each paid call, so overlapping runs can't overspend.",
                    "Shipped an MCP server so outside AI assistants can act on a creator's account, with spend caps, consent and audit records."
                ]
            },
            {
                heading: "AI-native delivery",
                bullets: [
                    "Led design and review for 394 merged PRs in ten months, with Claude Code and Codex writing the code. Every merge passes CI, type checks and about 7,450 unit tests.",
                    "Wrote the instructions and skills our coding agents follow, an indexed knowledge base they document into, and an hourly job that drafts a PR for each bug report."
                ]
            },
            {
                heading: "Brand campaigns and payments",
                bullets: [
                    "Built ad attribution and creator pay: Meta Conversions API tracking per creator video, payouts by CPC, CPM, order or sales share, and daily settlement.",
                    "Built credit subscriptions and Stripe billing, with every event processed exactly once and every refund and payout safe to retry."
                ]
            },
            {
                heading: "Performance and security",
                bullets: [
                    "Async submits cut video submit time from up to 48s to 610ms, moving media to Cloudflare R2 cut 1.2 MB from every creator page, and removing one health check freed 48% of database time.",
                    "Audited Postgres access and row-level security across the app, with CI gates that block regressions."
                ]
            }
        ],
        tags: ["AI agents", "MCP", "TypeScript", "React", "PostgreSQL", "Supabase", "Stripe", "Claude Code"]
    },
    {
        role: "Co-Founder",
        company: "FinAI and Tudu",
        dates: "May 2024 - Jan 2026",
        id: "founder",
        years: "2024 to 2026",
        type: "Part-time",
        bullets: [
            "Co-founded FinAI, a multi-agent finance app that benchmarks holdings, scores risk from news and tracks spending through Plaid.",
            "Co-built Tudu, an AI task planner that turns plain notes into scheduled tasks."
        ],
        tags: ["Multi-agent systems", "OpenAI API", "Plaid", "Django REST", "React Native"]
    },
    {
        role: "Graduate Research Assistant",
        company: "UT Arlington, IT Operations",
        dates: "Aug 2024 - Dec 2025",
        id: "uta-ra",
        years: "2024 to 2025",
        type: "Part-time",
        bullets: [
            "Built a ServiceNow support assistant that answers from knowledge articles with RAG; ticket resolution time fell 18%."
        ],
        tags: ["RAG", "Python", "ServiceNow"]
    },
    {
        role: "AI Engineer",
        company: "Saintech Solutions LLC",
        dates: "Aug 2022 - Dec 2023",
        id: "saintech",
        years: "2022 to 2023",
        type: "Remote",
        bullets: [
            "First technical hire: built the company's AI features and full-stack apps from scratch to production."
        ],
        tags: ["React", "Next.js", "Node.js"]
    },
    {
        role: "Full Stack Engineer",
        company: "HA Talent Tech",
        dates: "Jan 2021 - Aug 2022",
        id: "hatalent",
        years: "2021 to 2022",
        bullets: [
            "Built and deployed a full-stack app with secure auth and role-based access control."
        ],
        tags: ["React", "Node.js", "REST APIs"]
    },
    {
        role: "Machine Learning Engineer Intern",
        company: "SmartKnower",
        dates: "Jul 2020 - Dec 2020",
        id: "smartknower",
        years: "2020",
        bullets: [
            "Trained course recommendation models for 10,000+ learners, lifting engagement 23%."
        ],
        tags: ["Machine learning", "scikit-learn"]
    },
    {
        role: "ML Engineer Intern",
        company: "1StopAI",
        dates: "Jan 2020 - Jun 2020",
        id: "onestopai",
        years: "2020",
        bullets: [
            "Deployed emotion detection models on support-call audio, tuned for real-time call routing."
        ],
        tags: ["Audio ML", "Python"]
    }
];

if (typeof window !== 'undefined') {
    window.experienceData = experienceData;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = experienceData;
}
