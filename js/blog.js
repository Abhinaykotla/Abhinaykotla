// Writing pages: the list on blog.html and one post on blog-post.html?slug=<slug>.
// Posts come from js/data/blog.js.
(function () {
    const posts = window.blogData || [];
    const esc = (value) => String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    const date = (iso, options) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', options);
    const isLive = (post) => post.status === 'published';

    // ---------- The list ----------
    const list = document.getElementById('writing-rows');
    if (list) {
        list.innerHTML = posts.map(post => {
            const live = isLive(post);
            return `
                <article class="row grid${live ? '' : ' soon'}">
                    <span class="y">${live ? esc(date(post.date, { month: 'short', year: 'numeric' })) : 'Coming soon'}</span>
                    <h2 class="t">${live ? `<a class="plain" href="blog-post.html?slug=${esc(post.slug)}">${esc(post.title)}</a>` : esc(post.title)}</h2>
                    <div class="d">
                        <p>${esc(post.excerpt)}</p>
                        <p class="note">${esc(live ? `${post.readTime}. ${post.tags.join(', ')}` : post.tags.join(', '))}</p>
                    </div>
                </article>`;
        }).join('');
    }

    // ---------- One post ----------
    const article = document.getElementById('post');
    if (article) {
        const slug = new URLSearchParams(location.search).get('slug');
        const post = posts.find(p => p.slug === slug);

        if (!post || !isLive(post)) {
            article.innerHTML = `
                <header class="post-head">
                    <h1 class="display">${post ? esc(post.title) : 'That post is not here'}</h1>
                    <p class="post-meta">${post ? 'This post is coming soon.' : 'The link may be old.'} <a class="link" href="blog.html">See all writing &rarr;</a></p>
                </header>`;
            return;
        }

        document.title = `${post.title} | Abhinay Kotla`;
        const live = posts.filter(isLive);
        const index = live.indexOf(post);
        const neighbor = (other, label) => other
            ? `<a href="blog-post.html?slug=${esc(other.slug)}"><small>${label}</small>${esc(other.title)}</a>`
            : '<span></span>';

        article.innerHTML = `
            <header class="post-head">
                <p class="post-meta">${esc(date(post.date, { month: 'long', day: 'numeric', year: 'numeric' }))}, ${esc(post.readTime)}</p>
                <h1 class="display">${esc(post.title)}</h1>
                <p class="post-tags">${esc(post.tags.join(', '))}</p>
            </header>
            <div class="post-layout grid">
                <p class="post-back"><a class="link" href="blog.html">&larr; All writing</a></p>
                <div class="post-body">${post.content}</div>
            </div>
            ${live.length > 1 ? `
            <nav class="post-next" aria-label="More posts">
                ${neighbor(live[index + 1], 'Older')}
                ${neighbor(live[index - 1], 'Newer')}
            </nav>` : ''}`;
    }
})();
