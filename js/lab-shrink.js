// "Shrink a model": two models drawn to scale by file size, with a switch between them.
// The numbers come from labShrinkData in js/data/lab.js.
(function () {
    const data = window.labShrinkData;
    const root = document.getElementById('shrink-app');
    if (!data || !root) return;

    const esc = (value) => String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const [big] = data.models;
    const format = (size) => `${Number.isInteger(size) ? size : size.toFixed(1)} ${data.unit}`;
    // Area is file size, so a side is its square root.
    const side = (model) => Math.sqrt(model.size / big.size);

    root.innerHTML = `
        <div class="sk-stage">
            <div class="sk-ghost" aria-hidden="true"></div>
            <div class="sk-model" id="sk-model" aria-hidden="true"></div>
        </div>
        <div class="sk-side">
            <div class="sk-tabs" role="tablist" aria-label="Which model to show">
                ${data.models.map((model, i) => `<button type="button" role="tab" class="ap-tab" data-model="${esc(model.id)}" aria-selected="${i === 0}">${esc(model.label)}</button>`).join('')}
            </div>
            <p class="sk-size display" id="sk-size">${esc(format(big.size))}</p>
            <p class="sk-note" id="sk-note" aria-live="polite">${esc(big.note)}</p>
            <p class="sk-caption">${esc(data.caption)}</p>
            <dl class="sk-facts">
                ${data.facts.map(fact => `<div><dt>${esc(fact.value)}</dt><dd>${esc(fact.label)}</dd></div>`).join('')}
            </dl>
            <a class="btn" href="${esc(data.github)}" target="_blank" rel="noopener">See the code on GitHub</a>
        </div>`;

    const square = document.getElementById('sk-model');
    const sizeEl = document.getElementById('sk-size');
    const noteEl = document.getElementById('sk-note');
    let shown = big;
    let frame;

    function show(model) {
        if (model === shown) return;
        const from = shown.size;
        shown = model;
        root.querySelectorAll('[data-model]').forEach(tab => tab.setAttribute('aria-selected', String(tab.dataset.model === model.id)));
        square.style.setProperty('--side', side(model));
        square.classList.toggle('is-small', model !== big);
        noteEl.textContent = model.note;

        cancelAnimationFrame(frame);
        if (reduced) {
            sizeEl.textContent = format(model.size);
            return;
        }
        const start = performance.now();
        const tick = (now) => {
            const t = Math.min(1, (now - start) / 900);
            const eased = t * t * (3 - 2 * t);
            const value = from + (model.size - from) * eased;
            sizeEl.textContent = t < 1 ? format(value >= 20 ? Math.round(value) : Math.round(value * 10) / 10) : format(model.size);
            if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
    }

    // It shrinks once by itself, a moment after the page opens, so nobody has to guess that the
    // switch is there. A click before that cancels it, and nothing moves under reduced motion.
    const first = reduced ? 0 : setTimeout(() => {
        if (document.visibilityState === 'visible') show(data.models[data.models.length - 1]);
    }, 1800);

    root.addEventListener('click', (e) => {
        const tab = e.target.closest('[data-model]');
        if (!tab) return;
        clearTimeout(first);
        show(data.models.find(model => model.id === tab.dataset.model));
    });
})();
