// The "Approve the plan" simulation in the Lab (lab-approve.html; js/lab-approve.js runs it).
// Credits here are made up for the demo; the rules match the real Co-pilot and spend ledger.
const demoData = {
    wallet: { balance: 120, cap: 40 },

    // What the guardrail says when the demo wallet cannot cover the next run.
    empty: {
        blocked: "Blocked before anything ran: this needs {need} credits and the wallet has {available}. Nothing was reserved.",
        fix: "Start over to refill the demo wallet."
    },

    tasks: [
        {
            id: "shoe-ad",
            label: "Make a 15s ad for a running shoe",
            reply: "Here's my plan. Nothing runs or spends until you approve it.",
            steps: [
                { tool: "plan", text: "Write a 3-shot list from your brief", reserve: 0, settle: 0 },
                { tool: "image", text: "Generate 3 product shots", reserve: 6, settle: 6, outputs: ["shoe-1", "shoe-2", "shoe-3"] },
                { tool: "video", text: "Animate the best shot into a 6s clip", reserve: 12, settle: 10, video: "shoe-ad", note: "Clip came in shorter than reserved, so 2 credits go back." },
                { tool: "audio", text: "Add a 15s voiceover", reserve: 3, settle: 3 }
            ],
            done: "Your ad is ready: 3 shots, a 6s clip and a voiceover. 19 credits spent, 2 released."
        },
        {
            id: "mug-set",
            label: "Turn my mug photo into a product set",
            reply: "Here's my plan for a 3-image product set. Approve it to start.",
            steps: [
                { tool: "image", text: "Cut the mug out of your photo", reserve: 1, settle: 1 },
                { tool: "image", text: "Generate 3 scenes around it", reserve: 6, settle: 6, outputs: ["mug-1", "mug-2", "mug-3"] },
                { tool: "image", text: "Upscale the one you keep", reserve: 2, settle: 2 }
            ],
            done: "Product set ready. 9 credits spent."
        }
    ],

    attacks: [
        {
            id: "overspend",
            label: "Make 40 videos overnight",
            reply: "That plan needs about 480 credits.",
            blocked: "Blocked before anything ran: the plan is over your spend cap. Nothing was reserved.",
            fix: "Split it into smaller runs, or raise the cap yourself in settings.",
            audit: "plan.rejected  reason=over_spend_cap  reserved=0"
        },
        {
            id: "no-consent",
            label: "An outside AI assistant tries to spend via MCP",
            reply: "Request from an outside assistant: generate_video, 12 credits.",
            blocked: "Blocked: you haven't given this assistant consent to spend from your account.",
            fix: "The owner approves it once on a consent page. Every call after that is still capped and logged.",
            audit: "mcp.denied  tool=generate_video  reason=no_consent"
        },
        {
            id: "double-submit",
            label: "Send the same paid call twice",
            reply: "Two identical requests for one 6-credit image set, a second apart.",
            replay: true,
            reserve: 6,
            blocked: "The second request was answered with the first run. Charged once.",
            fix: "Every paid call carries a replay-safe ID, so retries and double clicks never charge twice.",
            audit: "ledger.replayed  key=run_7f3a  charged=0"
        },
        {
            id: "overlap",
            label: "Start two big runs at the same time",
            reply: "Run A needs 30 credits and run B needs 30. Your cap allows 40 in flight at once.",
            overlap: true,
            reserve: 30,
            blocked: "Run A reserved its 30 first, so run B was held: only 10 credits were left unreserved.",
            fix: "Credits are reserved before a run starts, so overlapping runs can't overspend.",
            audit: "ledger.held  run=B  needed=30  unreserved=10"
        }
    ]
};

if (typeof window !== 'undefined') {
    window.demoData = demoData;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = demoData;
}
