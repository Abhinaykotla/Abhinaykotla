// "Follow one request": pins a drawing of the system and moves one request through it as the page scrolls.
// The words come from labRequestData in js/data/lab.js; the drawing is in lab-request.html.
(function () {
    const data = window.labRequestData;
    const trace = document.getElementById('trace');
    if (!data || !trace) return;

    const esc = (value) => String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // State 0 is the intro; states 1 to 6 are the stops. STOP_X is where the request sits for each state,
    // in drawing units, plus the far end of the line.
    const STOP_X = [60, 60, 300, 496, 700, 920, 1140, 1300];
    const SEGMENTS = STOP_X.length - 1;
    const LAST = data.stops.length;

    const panels = [data.intro, ...data.stops];
    document.getElementById('trace-copy').innerHTML = panels.map((panel, i) => `
        <article class="stop${i === 0 ? ' on' : ''}">
            <${i === 0 ? 'h1' : 'h2'} class="display">${esc(panel.title)}</${i === 0 ? 'h1' : 'h2'}>
            <p>${esc(panel.text)}</p>
            <aside><b>${esc(panel.fact)}</b>${esc(panel.factText)}</aside>
        </article>`).join('');
    document.getElementById('trace-rail').innerHTML = `
        <ol>${data.stops.map((stop, i) => `<li data-stop="${i + 1}">${esc(stop.name)}</li>`).join('')}</ol>
        <span>${esc(data.rail)}. <a class="link" href="#more">${esc(data.skip)}</a></span>`;

    const svg = document.getElementById('trace-svg');
    const dot = document.getElementById('trace-dot');
    const halo = document.getElementById('trace-halo');
    const lit = document.getElementById('trace-lit');
    const lever = document.getElementById('trace-lever');
    const stops = [...trace.querySelectorAll('.stop')];
    const marks = [...trace.querySelectorAll('[data-stop]')];

    function update() {
        const total = trace.offsetHeight - window.innerHeight;
        const progress = Math.min(1, Math.max(0, -trace.getBoundingClientRect().top / total));
        const position = progress * SEGMENTS;
        const segment = Math.min(SEGMENTS - 1, Math.floor(position));
        // Rest at each stop, then travel: the request moves during the middle half of a segment.
        let travel = Math.min(1, Math.max(0, (position - segment - 0.3) / 0.5));
        travel = reduced ? Math.round(travel) : travel * travel * (3 - 2 * travel);
        const x = STOP_X[segment] + (STOP_X[segment + 1] - STOP_X[segment]) * travel;
        const state = Math.min(LAST, Math.round(position));

        dot.setAttribute('cx', x);
        halo.setAttribute('cx', x);
        lit.setAttribute('x2', Math.max(67, x));
        lever.classList.toggle('closed', position >= 3.3);
        stops.forEach((stop, i) => stop.classList.toggle('on', i === state));
        marks.forEach(mark => mark.classList.toggle('cur', mark.dataset.stop.split(' ').includes(String(state))));

        // On a phone the drawing is wider than the screen, so it pans to keep the request in view.
        const width = svg.getBoundingClientRect().width;
        const view = svg.parentElement.clientWidth;
        svg.style.transform = width > view + 1
            ? `translateX(${Math.min(0, Math.max(view - width, view / 2 - x / 1360 * width))}px)`
            : '';
    }

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
})();
