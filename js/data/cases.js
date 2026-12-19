// Case studies from the current role, shown as video cards under "What I built".
// `video` is a basename in js/data/video/ (with .webm, .mp4 and a poster in js/data/images/cases/); null shows no media.
const casesData = [
    {
        id: "studio",
        kicker: "AI generation studio",
        title: "One studio, 7 AI providers, one API",
        problem: "Creators needed images, video and audio from many models, and every provider has its own API, prices and failure modes.",
        built: "A node-based canvas and a multi-track video editor on top of one generation pipeline: one manifest per model, shared provider adapters, and routing that can move a model between providers without changing its price.",
        metrics: [
            { value: "15K+", label: "generations a month" },
            { value: "7", label: "providers, one API" }
        ],
        details: [
            "Server-side job tracking with webhooks, sweeps and automatic refunds when a provider fails.",
            "Cancel, Restore and Retry, with a plain reason for every failure.",
            "Async submits cut video submit time from up to 48s to 610ms."
        ],
        video: "studio"
    },
    {
        id: "copilot",
        kicker: "Co-pilot agent",
        title: "An AI agent that asks before it spends",
        problem: "An agent that can call paid models can burn a user's credits in seconds, and two runs at once can overspend.",
        built: "A Co-pilot with memory and tool calling that drafts a plan and waits for approval before any paid run. A spend ledger reserves each paid call, then settles or releases it with a replay-safe ID.",
        metrics: [
            { value: "Approve", label: "before any paid run" },
            { value: "Once", label: "charged per call, even on retry" }
        ],
        details: [
            "Media mentions, per-model context windows and automatic compaction of long threads.",
            "Reservations come before the run, so overlapping runs can't overspend.",
            "You can try the same rules in the demo above."
        ],
        video: "copilot"
    },
    {
        id: "mcp",
        kicker: "MCP server",
        title: "Letting outside AI assistants in, safely",
        problem: "Creators wanted to drive the studio from their own AI assistants, which means a third party spending from their account.",
        built: "An MCP server with read tools, spend-capped generation, a consent page, run cards, a launch switch and an audit record for every call. Smoke-tested over the real protocol.",
        metrics: [
            { value: "Capped", label: "every paid call" },
            { value: "Logged", label: "every tool call" }
        ],
        details: [
            "Nothing spends until the owner gives consent once.",
            "A launch switch turns the whole surface off in one place.",
            "Run cards show the owner what an assistant made and what it cost."
        ],
        video: "mcp"
    },
    {
        id: "bug-to-pr",
        kicker: "AI-native delivery",
        title: "394 merged PRs in ten months",
        problem: "A 3-person team shipping two apps can't hand-write every change or let bug reports pile up.",
        built: "I plan, design and review; Claude Code and Codex write the code behind CI, type checks and about 7,450 unit tests. An hourly job turns each in-app bug report into its own branch and draft PR.",
        metrics: [
            { value: "394", label: "merged PRs" },
            { value: "7,450", label: "unit tests per merge" }
        ],
        details: [
            "I wrote the instructions and skills our coding agents follow: how they plan, build, review, test and fix.",
            "Agents document into an indexed knowledge base that the next agent reads first.",
            "Every merge passes the same gates, whoever or whatever wrote it."
        ],
        video: "bug-to-pr"
    }
];

if (typeof window !== 'undefined') {
    window.casesData = casesData;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = casesData;
}
