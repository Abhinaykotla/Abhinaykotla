// Work history, newest first.
// `id` is the anchor the career map links to (js/data/map.js) and `years` is the short label in the Work index.
// `summary` (or `bullets`) is what always shows. "What I built there" opens `dates`, then `context` (one line on
// what the company is, where it needs saying), then `groups`: each group has `bullets` and, when the role has
// more than one theme, a `heading`. `lab` lists Lab pieces (js/data/lab.js) to try, and `links` are outside
// pages for the company or its products.
const experienceData = [
    {
        role: "Founding Engineer",
        company: "Anthum Inc. (General Creative)",
        dates: "Feb 2026 to now",
        id: "anthum",
        years: "2026 to now",
        summary: "Built the AI generation studio from scratch, the Co-pilot agent that asks before any paid run, and an MCP server for outside AI assistants. 394 merged PRs in ten months, with Claude Code and Codex writing the code.",
        lab: ["request", "approve"],
        links: [
            { label: "anthum.ai", href: "https://anthum.ai" },
            { label: "generalcreative.ai", href: "https://generalcreative.ai" }
        ],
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
        dates: "May 2024 to Jan 2026",
        id: "founder",
        years: "2024 to 2026",
        type: "Part-time",
        bullets: [
            "Co-founded FinAI, a multi-agent finance app that benchmarks holdings, scores risk from news and tracks spending through Plaid.",
            "Co-built Tudu, an AI task planner that turns plain notes into scheduled tasks."
        ],
        links: [
            { label: "FinAI on GitHub", href: "https://github.com/FinaiWorld" }
        ],
        groups: [
            {
                heading: "FinAI",
                bullets: [
                    "Portfolio analysis in one view: performance, diversification and growth, compared against the S&P 500 and sector averages.",
                    "Underperformance detection that flags lagging stocks and explains why they fell, plus stock suggestions drawn from sector trends, fundamentals and sentiment.",
                    "News and sentiment tracking for each holding in real time, with fake-news detection and automatic risk scores.",
                    "Built as specialized agents on the OpenAI API that read live Plaid transactions to track spending, predict budgets and recommend actions."
                ]
            },
            {
                heading: "Tudu",
                bullets: [
                    "Turns a plain note such as \"Buy groceries on Saturday\" into a scheduled task, using GPT.",
                    "Adds nearby stores and directions from Google Maps, price comparison from APIs and web scraping, shopping and travel suggestions, group sharing, and reminders by time, priority and location.",
                    "Runs on Django REST, React and React Native, and PostgreSQL, with JWT sign-in, on Azure and GCP."
                ]
            }
        ],
        tags: ["Multi-agent systems", "OpenAI API", "Plaid", "Django REST", "React Native"]
    },
    {
        role: "Graduate Research Assistant",
        company: "UT Arlington, IT Operations",
        dates: "Aug 2024 to Dec 2025",
        id: "uta-ra",
        years: "2024 to 2025",
        type: "Part-time",
        bullets: [
            "Built a ServiceNow support assistant that answers from knowledge articles with RAG; ticket resolution time fell 18%."
        ],
        links: [
            { label: "oit.uta.edu", href: "https://oit.uta.edu" }
        ],
        groups: [
            {
                heading: "AI support assistant",
                bullets: [
                    "My research as a graduate assistant was a better way to handle tech support tickets, built and tested on live campus support work.",
                    "The result is an assistant in Python, wired into ServiceNow. It detects what a ticket is asking and answers from the knowledge articles with RAG. Ticket resolution time fell 18%."
                ]
            },
            {
                heading: "IT operations",
                bullets: [
                    "Supported 5,000+ users on Linux, macOS and Windows, and wrote knowledge-base guides that cut ticket escalations 20%.",
                    "Wrote automation scripts and internal tools for IT workflows and operational reporting."
                ]
            }
        ],
        tags: ["RAG", "Python", "ServiceNow"]
    },
    {
        role: "AI Engineer",
        company: "Saintech Solutions LLC",
        dates: "Aug 2022 to Dec 2023",
        id: "saintech",
        years: "2022 to 2023",
        type: "Remote",
        bullets: [
            "First technical hire: built the company's AI features and full-stack apps from scratch to production."
        ],
        links: [
            { label: "saintechinc.com", href: "https://saintechinc.com" }
        ],
        groups: [
            {
                bullets: [
                    "AI features and full-stack systems on React, Next.js and Node.js, taken from zero to production, including the APIs and data pipelines behind them.",
                    "The company website on React and Next.js, responsive and tuned for search."
                ]
            }
        ],
        tags: ["React", "Next.js", "Node.js"]
    },
    {
        role: "Full Stack Engineer",
        company: "HA Talent Tech",
        dates: "Jan 2021 to Aug 2022",
        id: "hatalent",
        years: "2021 to 2022",
        bullets: [
            "Built and deployed a full-stack app with secure auth and role-based access control."
        ],
        groups: [
            {
                bullets: [
                    "One production app, full stack: React in front, Node.js and REST APIs behind it, with secure sign-in and role-based access control. I built it and deployed it."
                ]
            }
        ],
        tags: ["React", "Node.js", "REST APIs"]
    },
    {
        role: "Machine Learning Engineer Intern",
        company: "SmartKnower",
        dates: "Jul 2020 to Dec 2020",
        id: "smartknower",
        years: "2020",
        bullets: [
            "Trained course recommendation models for 10,000+ learners, lifting engagement 23%."
        ],
        groups: [
            {
                bullets: [
                    "Classification models, in Python and scikit-learn, that adapt course recommendations to each learner. They served 10,000+ learners and lifted engagement 23%."
                ]
            }
        ],
        tags: ["Machine learning", "scikit-learn"]
    },
    {
        role: "ML Engineer Intern",
        company: "1StopAI",
        dates: "Jan 2020 to Jun 2020",
        id: "onestopai",
        years: "2020",
        bullets: [
            "Deployed emotion detection models on support-call audio, tuned for real-time call routing."
        ],
        links: [
            { label: "1stop.ai", href: "https://1stop.ai" }
        ],
        groups: [
            {
                bullets: [
                    "Emotion detection models that run on support-call audio, with the audio processing and feature engineering in Python. I tuned inference so calls can be routed in real time."
                ]
            }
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
