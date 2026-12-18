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

    const socialLinks = `
        <a href="${esc(data.linkedin)}" target="_blank" rel="noopener">${icon('linkedin')} LinkedIn</a>
        <a href="${esc(data.github)}" target="_blank" rel="noopener">${icon('github')} GitHub</a>
        <a href="mailto:${esc(data.email)}">${icon('mail')} ${esc(data.email)}</a>`;

    // Hero. "guardrails" in the pitch gets the accent gradient.
    set('hero-status', esc(data.statusShort));
    set('hero-role', esc(data.title));
    set('hero-title', esc(data.pitch).replace('guardrails', '<span class="accent">guardrails</span>'));
    set('hero-summary', esc(data.summary));
    set('hero-links', socialLinks);
    set('run-steps', (data.agentRun || []).map(step => `
        <li class="run-step${step.tone === 'ok' ? ' ok' : ''}">
            <span class="run-actor">${esc(step.actor)}</span>
            <span class="run-text">${esc(step.text)}</span>
            <span class="run-check" aria-hidden="true">&#10003;</span>
        </li>`).join(''));

    set('proof-list', (data.stats || []).map(s => `
        <li class="proof-item">
            <span class="proof-value">${esc(s.value)}</span>
            <span class="proof-label">${esc(s.label)}</span>
        </li>`).join(''));

    // Current role: the first entry with grouped bullets.
    const [current, ...earlier] = data.experience;
    if (current) {
        set('current-role', `
            <article class="role-card">
                <div class="role-head">
                    <h3 class="role-title">${esc(current.role)} <span class="at">@ ${esc(current.company)}</span></h3>
                    <span class="role-meta">${esc(current.dates)}${current.type ? ` / ${esc(current.type)}` : ''}</span>
                </div>
                <p class="role-context">${esc(current.context)}</p>
                <div class="role-groups">
                    ${(current.groups || []).map(g => `
                        <div class="role-group">
                            <h4>${esc(g.heading)}</h4>
                            ${bullets(g.bullets)}
                        </div>`).join('')}
                </div>
                ${tags(current.tags)}
            </article>`);
    }

    set('pillars', (data.pillars || []).map(p => `
        <article class="pillar">
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.body)}</p>
        </article>`).join(''));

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

    set('timeline', earlier.map(job => `
        <li class="timeline-item">
            <div class="timeline-date">${esc(job.dates)}${job.type ? `<small>${esc(job.type)}</small>` : ''}</div>
            <div class="timeline-body">
                <h3>${esc(job.role)}, <span class="company">${esc(job.company)}</span></h3>
                ${bullets(job.bullets)}
                ${tags(job.tags)}
            </div>
        </li>`).join(''));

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
})();
