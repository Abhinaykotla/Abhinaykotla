// "Follow one request": pins a drawing of the system and moves one request through it as the page scrolls.
// It plays by itself (the page scrolls slowly) until the visitor scrolls, who then has the controls.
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

    const intro = reduced ? { ...data.intro, text: data.intro.textScroll } : data.intro;
    const panels = [intro, ...data.stops];
    document.getElementById('trace-copy').innerHTML = panels.map((panel, i) => `
        <article class="stop${i === 0 ? ' on' : ''}">
            <${i === 0 ? 'h1' : 'h2'} class="display">${esc(panel.title)}</${i === 0 ? 'h1' : 'h2'}>
            <p>${esc(panel.text)}</p>
            <aside><b>${esc(panel.fact)}</b>${esc(panel.factText)}</aside>
        </article>`).join('');
    document.getElementById('trace-rail').innerHTML = `
        <ol>${data.stops.map((stop, i) => `<li data-stop="${i + 1}">${esc(stop.name)}</li>`).join('')}</ol>
        <div class="ctl">
            <button type="button" class="play" id="trace-play"${reduced ? ' hidden' : ''}>${esc(data.rail.pause)}</button>
            <span id="trace-hint">${esc(reduced ? data.rail.scroll : data.rail.playing)}</span>
            <a href="#more">${esc(data.rail.skip)}</a>
        </div>`;

    const svg = document.getElementById('trace-svg');
    const dot = document.getElementById('trace-dot');
    const halo = document.getElementById('trace-halo');
    const lit = document.getElementById('trace-lit');
    const lever = document.getElementById('trace-lever');
    const play = document.getElementById('trace-play');
    const hint = document.getElementById('trace-hint');
    const stops = [...trace.querySelectorAll('.stop')];
    const marks = [...trace.querySelectorAll('[data-stop]')];

    // The scroll positions where the request starts and where it has arrived.
    const span = () => {
        const start = trace.getBoundingClientRect().top + window.scrollY;
        return { start, end: start + trace.offsetHeight - window.innerHeight };
    };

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

    // ---------- Playing by itself ----------
    // Playing is the page scrolling slowly, so there is one source of truth (the scroll position) and
    // a visitor who scrolls is already exactly where the request was. Nothing plays under reduced motion.
    const SECONDS_PER_STOP = 7;
    const WAIT_BEFORE_PLAYING = 2400;
    let playing = false;
    let waiting = !reduced;     // the short pause on load, before it starts
    let y = 0;                  // where playing last put the page
    let last = 0;

    function label() {
        const on = playing || waiting;
        const text = on ? data.rail.pause : (window.scrollY >= span().end - 2 ? data.rail.again : data.rail.play);
        if (play.textContent !== text) play.textContent = text;
        const tip = on ? data.rail.playing : data.rail.scroll;
        if (hint.textContent !== tip) hint.textContent = tip;
    }

    function halt() {
        playing = false;
        waiting = false;
        label();
    }

    function frame(now) {
        if (!playing) return;
        // The page moved some other way (a dragged scrollbar, a link), so the visitor has the controls.
        if (Math.abs(window.scrollY - y) > 2) return halt();
        const { start, end } = span();
        y = Math.min(end, y + (end - start) / SEGMENTS / SECONDS_PER_STOP * Math.min(0.1, (now - last) / 1000));
        last = now;
        window.scrollTo({ top: y, behavior: 'instant' });
        update();
        if (y >= end) return halt();
        requestAnimationFrame(frame);
    }

    function begin() {
        if (window.scrollY >= span().end - 2) window.scrollTo({ top: 0, behavior: 'instant' });
        waiting = false;
        playing = true;
        y = window.scrollY;
        last = performance.now();
        label();
        requestAnimationFrame(frame);
    }

    if (!reduced) {
        const takeOver = (event) => {
            if ((playing || waiting) && !event.target.closest?.('#trace-play')) halt();
        };
        window.addEventListener('wheel', takeOver, { passive: true });
        window.addEventListener('touchstart', takeOver, { passive: true });
        window.addEventListener('keydown', (event) => {
            const scrolls = ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key);
            if (scrolls && !event.target.closest?.('a, button')) takeOver(event);
        });
        trace.addEventListener('click', (event) => {
            if (event.target.closest('a')) takeOver(event);
        });
        play.addEventListener('click', () => (playing || waiting ? halt() : begin()));

        // Start only for a visitor who is still at the top and looking at the page.
        const start = () => {
            if (!waiting) return;
            if (window.scrollY > 4) return halt();
            if (document.hidden) return document.addEventListener('visibilitychange', start, { once: true });
            begin();
        };
        setTimeout(start, WAIT_BEFORE_PLAYING);
    }

    window.addEventListener('scroll', () => {
        update();
        if (!reduced && !playing) label();
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
})();
