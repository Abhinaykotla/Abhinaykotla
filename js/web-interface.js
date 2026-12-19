// Renders the home page (index.html) from window.portfolioData: the intro, the career map,
// and the Lab, Work, Projects, Stack, Education and Writing indexes, plus the contact footer.
// Runs as soon as it loads (the script sits at the end of <body>), so content is in place before first paint.
(function () {
    const data = window.portfolioData;
    if (!data) return;

    const esc = (value) => String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    const set = (id, html) => {
        const el = document.getElementById(id);
        if (el) el.innerHTML = html;
    };
    const row = (id, inner, cls = '') =>
        `<article class="row grid ${cls}"${id ? ` id="${esc(id)}"` : ''}>${inner}</article>`;
    const paragraphs = (items = []) => items.map(text => `<p>${esc(text)}</p>`).join('');
    const labById = Object.fromEntries((data.lab || []).map(piece => [piece.id, piece]));
    const outLink = (link) =>
        `<a class="plain" href="${esc(link.href)}" target="_blank" rel="noopener">${esc(link.label)}</a>`;
    const labLink = (id) => {
        const piece = labById[id];
        return piece && piece.href ? `<a class="link" href="${esc(piece.href)}">${esc(piece.title)} &rarr;</a>` : '';
    };

    // ---------- Intro ----------
    const [role, focus] = String(data.title || '').split(' | ');
    set('intro', `
        <p class="i1"><b>${esc(role)}</b>${esc(focus)}</p>
        <p class="i2">${esc(data.pitch)} ${esc(data.background)}</p>
        <p class="i3"><b>${esc(data.availability?.label)}</b>${esc(data.availability?.where)}</p>`);

    // ---------- Career map ----------
    // One drawing, 1360 units wide. Time runs left to right and today is always the last stop.
    function renderMap(map) {
        const X0 = 70, X1 = 1311, MAIN = 160, UPPER = 70, LOWER = 250;
        const today = new Date();
        const yearStart = new Date(today.getFullYear(), 0, 1);
        const now = today.getFullYear() + (today - yearStart) / (365.25 * 864e5);
        const x = (t) => Math.round((X0 + (t - map.from) * (X1 - X0) / (now - map.from)) * 10) / 10;
        const lineY = { main: MAIN, upper: UPPER, lower: LOWER };

        const years = [];
        for (let y = map.from; y <= Math.floor(now); y++) years.push(y);
        const guides = years.map(y => `M${x(y)} 20V312`).join('');
        const yearLabels = years.map(y => `<text class="yr" x="${x(y)}" y="334" text-anchor="middle">${y}</text>`).join('');

        const a = x(map.split.from), b = x(map.split.to);
        const run = x(map.split.from + 0.33) - a;
        const branch = (y) => `M${a} ${MAIN}C${a + run * 0.5} ${MAIN} ${a + run * 0.5} ${y} ${a + run} ${y}`
            + `H${b - run}C${b - run * 0.5} ${y} ${b - run * 0.5} ${MAIN} ${b} ${MAIN}`;

        const label = (stop, cx, cy) => {
            const left = stop.side === 'below-left';
            const above = stop.side === 'above';
            const tx = left ? cx - 12 : cx - 6;
            const anchor = left ? ' text-anchor="end"' : '';
            const y1 = above ? cy - 36 : cy + 29;
            return `<text x="${tx}" y="${y1}"${anchor}>${esc(stop.label)}</text>`
                + `<text class="sub" x="${tx}" y="${y1 + 17}"${anchor}>${esc(stop.sub)}</text>`;
        };
        const stops = map.stops.map(stop => {
            const cx = x(stop.at), cy = lineY[stop.line];
            return `<a href="${esc(stop.href)}"><circle class="hit" cx="${cx}" cy="${cy}" r="16"/>`
                + `<circle class="stop" cx="${cx}" cy="${cy}" r="6"/>${label(stop, cx, cy)}</a>`;
        }).join('');

        const study = map.study;
        const sx = Math.max(X0, x(study.from)), sEnd = x(study.to);
        const studyLine = `${x(study.from) < X0 ? `<path class="quiet" d="M24 ${LOWER}H${X0}" stroke-dasharray="3 5"/>` : ''}`
            + `<path class="quiet" d="M${sx} ${LOWER}H${sEnd}"/><circle class="stop quiet" cx="${sEnd}" cy="${LOWER}" r="5"/>`
            + `<a href="${esc(study.href)}"><text x="${sx}" y="${LOWER + 26}">${esc(study.label)}</text>`
            + `<text class="sub" x="${sx}" y="${LOWER + 43}">${esc(study.sub)}</text></a>`;

        return `
            <div class="map-scroll" id="map-scroll">
                <svg viewBox="0 14 1360 330" role="group" aria-label="Career map from ${map.from} to now. Each stop links to that part of the page.">
                    <path class="guide" d="${guides}"/>${yearLabels}
                    ${studyLine}
                    <path class="route" d="M${x(map.stops[0].at)} ${MAIN}H${a}"/>
                    <path class="route" d="${branch(UPPER)}"/>
                    <path class="route" d="${branch(LOWER)}"/>
                    <path class="route" d="M${b} ${MAIN}H${X1}"/>
                    <path class="route" d="M${X1} ${MAIN}H1356" stroke-dasharray="3 5"/>
                    ${stops}
                    <circle class="now-halo" cx="${X1}" cy="${MAIN}" r="12"/>
                    <circle class="now" cx="${X1}" cy="${MAIN}" r="5.5"/>
                    <text x="${X1}" y="${MAIN + 34}" text-anchor="middle">${esc(map.now)}</text>
                </svg>
            </div>
            <figcaption class="map-cap">
                <span>${esc(map.caption)} <span class="wide-only">${esc(map.hint)}</span><span class="narrow-only">${esc(map.hintTouch)}</span></span>
                <span class="wide-only"><i aria-hidden="true">&#9679;</i> ${esc(map.legend)}</span>
            </figcaption>`;
    }
    if (data.map) {
        set('map', renderMap(data.map));
        // On a phone the map is wider than the screen: start at today, swipe back in time.
        const scroller = document.getElementById('map-scroll');
        if (scroller) scroller.scrollLeft = scroller.scrollWidth;
    }

    // ---------- Lab ----------
    set('lab-rows', window.labRows ? window.labRows(data.lab) : '');

    // ---------- Work ----------
    set('work-rows', (data.experience || []).map(job => {
        const place = job.type ? `${job.company}, ${job.type.toLowerCase()}` : job.company;
        const labLinks = (job.lab || []).map(labLink).join('');
        const built = job.groups?.length ? `built-${job.id}` : '';
        return row(`work-${job.id}`, `
            <span class="y">${esc(job.years)}</span>
            <h3 class="t">${esc(job.role)}<small>${esc(place)}</small></h3>
            <div class="d">
                ${job.summary ? `<p>${esc(job.summary)}</p>` : paragraphs(job.bullets)}
                <div class="acts">
                    ${built ? `<button type="button" class="more" aria-expanded="false" aria-controls="${built}"><b>What I built there</b></button>` : ''}
                    ${labLinks ? `<span>Try it in the Lab: ${labLinks}</span>` : ''}
                    ${job.links?.length ? `<span>${job.links.map(outLink).join('')}</span>` : ''}
                </div>
                ${built ? `<div class="built" id="${built}" hidden>
                    <p class="when">${esc(job.dates)}</p>
                    ${job.context ? `<p>${esc(job.context)}</p>` : ''}
                    ${job.groups.map(group => `${group.heading ? `<h4>${esc(group.heading)}</h4>` : ''}${paragraphs(group.bullets)}`).join('')}
                </div>` : ''}
                ${job.tags?.length ? `<p class="note">${esc(job.tags.join(', '))}</p>` : ''}
            </div>`);
    }).join(''));

    // "What I built there" opens the panel under its own line.
    document.getElementById('work-rows')?.addEventListener('click', (event) => {
        const button = event.target.closest('button.more');
        if (!button) return;
        const open = button.getAttribute('aria-expanded') !== 'true';
        button.setAttribute('aria-expanded', String(open));
        document.getElementById(button.getAttribute('aria-controls')).hidden = !open;
    });

    // ---------- Projects ----------
    set('project-rows', (data.projects || []).map(project => {
        const links = [
            project.lab ? labLink(project.lab) : '',
            project.post ? `<a class="plain" href="${esc(project.post)}">Read the post</a>` : '',
            project.site ? outLink({ label: new URL(project.site).hostname, href: project.site }) : '',
            project.github ? outLink({ label: 'GitHub', href: project.github }) : ''
        ].join('');
        return row('', `
            <span class="y">${esc(project.kind)}</span>
            <h3 class="t">${esc(project.title)}</h3>
            <div class="d">
                <p>${esc(project.description)}</p>
                <p class="note">${esc((project.technologies || []).join(', '))}</p>
                ${links ? `<p class="note links">${links}</p>` : ''}
            </div>`);
    }).join(''));

    // ---------- Stack ----------
    set('stack-rows', (data.skills || []).map(group => row('', `
        <h3 class="t">${esc(group.category)}</h3>
        <div class="d"><p>${esc(group.items.join(', '))}</p></div>`, 'stack')).join(''));

    // ---------- Education ----------
    set('education-rows', (data.education || []).map(school => row('', `
        <span class="y">${esc(school.years)}</span>
        <h3 class="t">${esc(school.degree)}</h3>
        <div class="d"><p>${esc(school.school)}</p><p class="note">${esc(school.detail)}</p></div>`)).join(''));

    // ---------- Writing ----------
    const month = (iso) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    set('writing-rows', (data.blogPosts || []).map(post => {
        const live = post.status === 'published';
        return row('', `
            <span class="y">${live ? esc(month(post.date)) : 'Coming soon'}</span>
            <h3 class="t">${live ? `<a class="plain" href="blog-post.html?slug=${esc(post.slug)}">${esc(post.title)}</a>` : esc(post.title)}</h3>
            <div class="d"><p>${esc(post.excerpt)}</p>${live ? `<p class="note">${esc(post.readTime)}</p>` : ''}</div>`, live ? '' : 'soon');
    }).join(''));

    // ---------- Contact ----------
    set('contact', `
        <a class="mail display" href="mailto:${esc(data.email)}">${esc(data.email)}</a>
        <div class="ft">
            <span>${esc(data.status)}</span>
            <nav aria-label="Contact links">
                <a class="js-resume" href="${esc(data.resume)}" download="Abhinay_Kotla_Resume.pdf">Resume (PDF)</a>
                <a href="${esc(data.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>
                <a href="${esc(data.github)}" target="_blank" rel="noopener">GitHub</a>
            </nav>
        </div>
        <p class="legal">&copy; ${new Date().getFullYear()} ${esc(data.name)}</p>`);
})();
