// The Lab: pieces of my work a visitor can try on the site.
// `glyph` picks the small drawing beside the row (js/web-interface.js); `terminal: true` opens terminal mode
// instead of a page. Each lab page lists the other pieces from this file.
const labData = [
    {
        id: "request",
        title: "Follow one request",
        text: "Watch one paid request go through the guardrails I built: approval, spend ledger, seven AI providers.",
        source: "From Anthum, 2026",
        href: "lab-request.html",
        glyph: "switch"
    },
    {
        id: "approve",
        title: "Approve the plan",
        text: "Play the user. A simulated Co-pilot proposes paid runs and waits for your yes.",
        source: "A simulation of the Co-pilot at Anthum, 2026",
        href: "lab-approve.html",
        glyph: "plan"
    },
    {
        id: "shrink",
        title: "Shrink a model",
        text: "A 669 MB vision model beside its 6.5 MB student, drawn to scale, at 97% accuracy.",
        source: "ML research, knowledge distillation",
        href: "lab-shrink.html",
        glyph: "scale"
    },
    {
        id: "terminal",
        title: "Terminal",
        text: "This whole site as a command line, for people who would rather type.",
        source: "Press Ctrl+K, or Cmd+K on a Mac",
        action: "Open it",
        glyph: "prompt",
        terminal: true
    }
];

// "Follow one request" (lab-request.html, js/lab-request.js). The page pins a drawing of the system and
// moves one request through it as the visitor scrolls. `intro` shows first, then one entry of `stops`
// per stop on the drawing, in order.
const labRequestData = {
    intro: {
        title: "Follow one paid request.",
        text: "At Anthum I built a system that lets an AI agent spend real credits. Watch one request go through it, and scroll at any point to stop and look closer.",
        // Shown instead when the visitor asked for reduced motion, where nothing plays by itself.
        textScroll: "At Anthum I built a system that lets an AI agent spend real credits. Scroll to send one request through it and see every guardrail it meets.",
        fact: "Lab",
        factText: "From my work as Founding Engineer at Anthum Inc. (General Creative), 2026"
    },
    stops: [
        {
            name: "Ask",
            title: "A creator asks.",
            text: "It starts in the AI generation studio I built from scratch: a node-based canvas and a multi-track video editor.",
            fact: "15,000 to 20,000",
            factText: "generations a month, on a platform with about 10,700 users"
        },
        {
            name: "Plan",
            title: "The Co-pilot plans.",
            text: "The Co-pilot is an AI agent with memory and tool calling. It turns the request into a plan of paid runs. Then it stops.",
            fact: "Outside AI assistants too",
            factText: "They come in through an MCP server I shipped, with spend caps, consent and audit records."
        },
        {
            name: "Approve",
            title: "A person approves.",
            text: "This switch is the guardrail. Nothing paid runs until the user approves the plan, and only a person can close it.",
            fact: "Approval before any paid run",
            factText: "The agent proposes. The person decides."
        },
        {
            name: "Reserve",
            title: "The ledger reserves.",
            text: "Before the call goes out, a spend ledger reserves its credits, so runs that overlap can't overspend.",
            fact: "Reserve, then settle",
            factText: "Every paid call goes through the ledger twice."
        },
        {
            name: "Run",
            title: "A provider runs it.",
            text: "Seven AI providers sit behind one API. Async submits cut video submit time from up to 48 seconds to 610 milliseconds.",
            fact: "7 providers, one API",
            factText: "Images, video and audio"
        },
        {
            name: "Settle",
            title: "The ledger settles.",
            text: "When the call finishes, the ledger settles it and the creator has the result. One request, done safely.",
            fact: "394 merged PRs in ten months",
            factText: "is how all of this got built. Every merge passes CI, type checks and about 7,450 unit tests."
        }
    ],
    // The strip under the drawing. The piece plays by itself and scrolling by hand takes over.
    rail: {
        pause: "Pause",
        play: "Play",
        again: "Replay",
        playing: "Scroll to take over",
        scroll: "Scroll to move through it",
        skip: "Skip to the end"
    }
};

// "Shrink a model" (lab-shrink.html, js/lab-shrink.js). The two models are drawn to scale by file size,
// so `size` must stay in the same unit for both.
const labShrinkData = {
    unit: "MB",
    models: [
        { id: "teacher", label: "Teacher", size: 669, note: "The large CNN the project started from." },
        { id: "student", label: "Student", size: 6.5, note: "The small network that learned from it. 99% smaller, at 97% accuracy." }
    ],
    caption: "Both squares are drawn to scale by file size.",
    facts: [
        { value: "99% smaller", label: "669 MB down to 6.5 MB" },
        { value: "97% accuracy", label: "on Intel Image Classification" },
        { value: "How", label: "Knowledge distillation, residual pruning and quantized training in FP16 and FP8" }
    ],
    github: "https://github.com/Abhinaykotla/Knowledge_Distilation_for_Smaller_Models_in_CV"
};

if (typeof window !== 'undefined') {
    window.labData = labData;
    window.labRequestData = labRequestData;
    window.labShrinkData = labShrinkData;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { labData, labRequestData, labShrinkData };
}
