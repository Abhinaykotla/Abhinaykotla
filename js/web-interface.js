// Renders the web view of index.html from window.portfolioData.
// Runs as soon as it loads (the script sits at the end of <body>), so content is in place before first paint.
(function () {
    const data = window.portfolioData;
    if (!data) return;

    const esc = (value) => String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

    const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#i-${name}" /></svg>`;
    const set = (id, html) => {
        const el = document.getElementById(id);
        if (el) el.innerHTML = html;
    };
    const tags = (items = []) => items.length
        ? `<ul class="tag-list">${items.map(t => `<li class="tag">${esc(t)}</li>`).join('')}</ul>`
        : '';
    const bullets = (items = []) => `<ul class="bullets">${items.map(b => `<li>${esc(b)}</li>`).join('')}</ul>`;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // A muted looping clip with a poster. Below-the-fold clips load and play only near the viewport.
    const videoTag = (name, poster, { eager = false } = {}) => `
        <video class="loop-video" muted loop playsinline ${eager ? 'autoplay preload="auto"' : 'preload="none" data-lazy'}
            poster="${esc(poster)}" aria-hidden="true">
            <source src="js/data/video/${esc(name)}.webm" type="video/webm">
            <source src="js/data/video/${esc(name)}.mp4" type="video/mp4">
        </video>`;

    const socialLinks = `
        <a href="${esc(data.linkedin)}" target="_blank" rel="noopener">${icon('linkedin')} LinkedIn</a>
        <a href="${esc(data.github)}" target="_blank" rel="noopener">${icon('github')} GitHub</a>
        <a href="mailto:${esc(data.email)}">${icon('mail')} ${esc(data.email)}</a>`;

    // ---------- Hero ----------
    set('hero-status', esc(data.statusShort));
    set('hero-role', esc(data.title));
    set('hero-title', esc(data.pitch).replace('guardrails', '<span class="accent">guardrails</span>'));
    set('hero-summary', esc(data.summary));
    set('hero-links', socialLinks);

    const hero = data.heroVideo;
    if (hero) {
        const poster = `js/data/images/${hero.name}-poster.webp`;
        set('hero-media', reducedMotion
            ? `<img src="${poster}" alt="" fetchpriority="high">`
            : videoTag(hero.name, poster, { eager: true }));
        set('hero-caption', esc(hero.caption));

        const toggle = document.getElementById('hero-video-toggle');
        const video = document.querySelector('#hero-media video');
        if (toggle && video) {
            toggle.hidden = false;
            toggle.setAttribute('aria-label', 'Pause the background video');
            toggle.addEventListener('click', () => {
                const paused = video.paused;
                paused ? video.play() : video.pause();
                toggle.querySelector('use').setAttribute('href', paused ? '#i-pause' : '#i-play');
                toggle.setAttribute('aria-label', paused ? 'Pause the background video' : 'Play the background video');
            });
        }
    }

    set('proof-list', (data.stats || []).map(s => `
        <li class="proof-item">
            <span class="proof-value">${esc(s.value)}</span>
            <span class="proof-label">${esc(s.label)}</span>
        </li>`).join(''));

    // ---------- What I built ----------
    const [current, ...earlier] = data.experience;
    if (current) set('work-lead', esc(current.context));

    set('case-grid', (data.cases || []).map(c => `
        <article class="case-card" id="case-${esc(c.id)}">
            ${c.video ? `<div class="case-media">${reducedMotion
                ? `<img src="js/data/images/cases/${esc(c.video)}.webp" alt="" loading="lazy">`
                : videoTag(c.video, `js/data/images/cases/${esc(c.video)}.webp`)}</div>` : ''}
            <div class="case-body">
                <span class="case-kicker">${esc(c.kicker)}</span>
                <h3>${esc(c.title)}</h3>
                <dl class="case-story">
                    <div><dt>Problem</dt><dd>${esc(c.problem)}</dd></div>
                    <div><dt>What I built</dt><dd>${esc(c.built)}</dd></div>
                </dl>
                <ul class="case-metrics">
                    ${(c.metrics || []).map(m => `<li><strong>${esc(m.value)}</strong><span>${esc(m.label)}</span></li>`).join('')}
                </ul>
                <details class="case-more">
                    <summary>How it works ${icon('chevron')}</summary>
                    ${bullets(c.details)}
                </details>
            </div>
        </article>`).join(''));

    // ---------- How this site was built ----------
    set('pillars', (data.pillars || []).map(p => `
        <article class="pillar">
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.body)}</p>
        </article>`).join(''));

    set('build-steps', (data.buildLog || []).map(step => `
        <li class="build-step">
            <span class="build-cmd">$ ${esc(step.cmd)}</span>
            <span class="build-text">${esc(step.text)}</span>
            <span class="build-ok" aria-hidden="true">${icon('check')}</span>
        </li>`).join(''));
    const buildLink = document.getElementById('build-link');
    if (buildLink && data.buildRepo) buildLink.href = data.buildRepo;

    // ---------- Projects ----------
    set('project-grid', data.projects.map(p => `
        <article class="project-card">
            <span class="project-kind">${esc(p.kind)}</span>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.description)}</p>
            ${tags(p.technologies)}
            ${(p.github || p.post) ? `<div class="project-links">
                ${p.github ? `<a href="${esc(p.github)}" target="_blank" rel="noopener">${icon('github')} Code</a>` : ''}
                ${p.post ? `<a href="${esc(p.post)}">${icon('arrow')} Write-up</a>` : ''}
            </div>` : ''}
        </article>`).join(''));

    // ---------- Earlier roles, as collapsibles ----------
    set('timeline', earlier.map(job => `
        <details class="role">
            <summary>
                <span class="role-line">
                    <strong>${esc(job.role)}</strong>
                    <span class="company">${esc(job.company)}</span>
                </span>
                <span class="role-dates">${esc(job.dates)}</span>
                ${icon('chevron')}
            </summary>
            <div class="role-body">
                ${job.type ? `<p class="role-type">${esc(job.type)}</p>` : ''}
                ${bullets(job.bullets)}
                ${tags(job.tags)}
            </div>
        </details>`).join(''));

    set('skill-rows', data.skills.map(s => `
        <div class="skill-row">
            <h3>${esc(s.category)}</h3>
            ${tags(s.items)}
        </div>`).join(''));

    set('edu-list', data.education.map(e => `
        <li class="edu-item">
            <h3>${esc(e.degree)}</h3>
            <p>${esc(e.school)}</p>
            <span class="meta">${esc(e.dates)} / ${esc(e.detail)}</span>
        </li>`).join(''));

    const post = data.blogPosts.find(p => p.status === 'published' && p.featured)
        || data.blogPosts.find(p => p.status === 'published');
    if (post) {
        const date = new Date(post.date + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        set('latest-post', `
            <a class="post-card" href="blog-post.html?slug=${encodeURIComponent(post.slug)}">
                <span class="meta">${esc(date)} / ${esc(post.readTime)}</span>
                <h3>${esc(post.title)}</h3>
                <p>${esc(post.excerpt)}</p>
            </a>`);
    }

    set('contact-lead', esc(data.status));
    const email = document.getElementById('contact-email');
    if (email) email.href = `mailto:${data.email}`;
    set('contact-links', socialLinks);

    // ---------- In-view behaviour ----------
    if (!('IntersectionObserver' in window)) return;

    // Lazy clips: attach sources and play near the viewport, pause when far away.
    const clipObserver = new IntersectionObserver(entries => {
        entries.forEach(({ target, isIntersecting }) => {
            if (isIntersecting) {
                if (target.dataset.lazy !== undefined) {
                    target.preload = 'auto';
                    delete target.dataset.lazy;
                    target.load();
                }
                target.play().catch(() => { });
            } else {
                target.pause();
            }
        });
    }, { rootMargin: '200px 0px' });
    document.querySelectorAll('.case-media video').forEach(v => clipObserver.observe(v));

    // Build log: ticks each step in turn the first time it scrolls into view.
    const log = document.getElementById('build-steps');
    if (log && !reducedMotion) {
        log.classList.add('is-pending');
        const logObserver = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            logObserver.disconnect();
            log.querySelectorAll('.build-step').forEach((step, i) => {
                setTimeout(() => step.classList.add('is-done'), 350 * (i + 1));
            });
        }, { threshold: 0.4 });
        logObserver.observe(log);
    }
})();
