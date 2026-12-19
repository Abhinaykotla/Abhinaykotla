// Draws the Lab index rows from js/data/lab.js. The home page lists every piece; a lab page lists the others.
// A piece with `terminal: true` opens terminal mode, which lives on the home page.
(function () {
    const esc = (value) => String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

    const glyphs = {
        switch: '<path d="M2 26H18M38 26H54"/><circle cx="20" cy="26" r="2.4"/><circle cx="36" cy="26" r="2.4"/><path d="M21 25L35 14"/>',
        plan: '<path d="M4 10H30M4 20H30M4 30H30M40 20l5 5 9-11"/>',
        scale: '<rect x="2" y="2" width="36" height="36"/><rect x="48" y="34.4" width="3.6" height="3.6"/>',
        prompt: '<path d="M6 10l12 10L6 30M24 30H46"/>'
    };

    window.labRows = function (pieces = []) {
        const hasTerminal = Boolean(document.getElementById('cli-interface'));
        return pieces.map(piece => {
            const inner = `
                <span class="g"><svg viewBox="0 0 56 40" aria-hidden="true">${glyphs[piece.glyph] || ''}</svg></span>
                <span class="t">${esc(piece.title)}</span>
                <span class="d">${esc(piece.text)}<small>${esc(piece.source)}</small></span>
                <span class="go">${esc(piece.action || 'Try it')} &rarr;</span>`;
            if (piece.terminal && hasTerminal) {
                return `<button type="button" class="row grid lab" data-terminal>${inner}</button>`;
            }
            return `<a class="row grid lab" href="${esc(piece.terminal ? 'index.html#terminal' : piece.href)}">${inner}</a>`;
        }).join('');
    };

    // On a lab page: <div id="lab-more" data-current="request"> lists every other piece.
    const more = document.getElementById('lab-more');
    if (more) more.innerHTML = window.labRows((window.labData || []).filter(piece => piece.id !== more.dataset.current));
})();
