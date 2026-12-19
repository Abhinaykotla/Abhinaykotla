// The Lab: pieces of my work a visitor can try on the site.
// `glyph` picks the small drawing beside the row (js/web-interface.js); `terminal: true` opens terminal mode
// instead of a page. Each lab page lists the other pieces from this file.
const labData = [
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

if (typeof window !== 'undefined') {
    window.labData = labData;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = labData;
}
