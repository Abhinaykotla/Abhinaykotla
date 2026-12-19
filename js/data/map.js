// The career map on the home page (drawn by js/web-interface.js).
// Times are years with a fraction (2024.33 is May 2024). The route runs on one line, splits into two
// parallel lines between `split.from` and `split.to`, and ends at today's date.
// `href` is where a stop links to; `side` is where its label sits.
const mapData = {
    from: 2020,
    stops: [
        { at: 2020.0, line: "main", label: "1StopAI", sub: "ML intern", side: "above", href: "#work-onestopai" },
        { at: 2020.5, line: "main", label: "SmartKnower", sub: "ML intern", side: "below", href: "#work-smartknower" },
        { at: 2021.0, line: "main", label: "HA Talent Tech", sub: "Full stack engineer", side: "above", href: "#work-hatalent" },
        { at: 2022.58, line: "main", label: "Saintech Solutions", sub: "AI engineer, first technical hire", side: "above", href: "#work-saintech" },
        { at: 2024.0, line: "main", label: "MS, Computer Science", sub: "UT Arlington, GPA 4.0", side: "below-left", href: "#education" },
        { at: 2024.33, line: "upper", label: "FinAI and Tudu", sub: "Co-founder", side: "above", href: "#work-founder" },
        { at: 2024.58, line: "lower", label: "Research assistant", sub: "UT Arlington IT Operations", side: "below", href: "#work-uta-ra" },
        { at: 2026.08, line: "main", label: "Anthum Inc. (General Creative)", sub: "Founding engineer", side: "above", href: "#work-anthum" }
    ],
    split: { from: 2024.0, to: 2026.08 },
    // The first degree ran under the early jobs, so it gets its own quieter line.
    study: { from: 2019.42, to: 2023.29, label: "BE, Computer Science", sub: "GITAM, 2019 to 2023", href: "#education" },
    caption: "Everything since 2020 on one line.",
    hint: "Pick a stop to read about it.",
    hintTouch: "Swipe back to 2020.",
    now: "Now",
    legend: "Where I am now"
};

if (typeof window !== 'undefined') {
    window.mapData = mapData;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = mapData;
}
