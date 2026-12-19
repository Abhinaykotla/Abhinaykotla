// App shell: web/terminal view switch, resume downloads and the active nav link.
// Pages without a terminal (Writing, the Lab pages) load it too; each part skips what the page doesn't have.
class PortfolioApp {
    constructor() {
        this.web = document.getElementById('web-interface');
        this.cli = document.getElementById('cli-interface');
        this.currentView = 'web';

        if (this.cli && window.CLIInterface) {
            window.cliInterface = new CLIInterface();
        }

        this.setupViewToggle();
        this.setupResumeLinks();
        this.setupActiveNav();
        // Every script before this one has drawn its part, so the page can be shown (css/base.css).
        document.documentElement.classList.remove('pending');
    }

    showView(view) {
        if (!this.cli || !this.web) return;
        const toCli = view === 'cli';
        this.currentView = toCli ? 'cli' : 'web';
        this.cli.classList.toggle('active', toCli);
        this.web.classList.toggle('active', !toCli);
        document.body.style.overflow = toCli ? 'hidden' : '';
        // Leaving a terminal that a #terminal link opened: drop the hash, so a reload stays on the site.
        if (!toCli && location.hash === '#terminal') history.replaceState(null, '', location.pathname);
        if (window.cliInterface) {
            toCli ? window.cliInterface.activate() : window.cliInterface.deactivate();
        }
    }

    toggleView() {
        this.showView(this.currentView === 'cli' ? 'web' : 'cli');
    }

    // Terminal mode opens with Ctrl/Cmd+K, from the Lab row, or from a link to index.html#terminal.
    setupViewToggle() {
        if (!this.cli) return;
        document.addEventListener('click', (e) => {
            if (e.target.closest('[data-terminal]')) this.showView('cli');
        });

        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                this.toggleView();
            } else if (e.key === 'Escape' && this.currentView === 'cli') {
                this.showView('web');
            }
        });

        if (location.hash === '#terminal') this.showView('cli');
    }

    // Save the PDF as Abhinay_Kotla_Resume.pdf; if the fetch fails, open the fallback page instead.
    setupResumeLinks() {
        document.querySelectorAll('.js-resume').forEach(link => {
            link.addEventListener('click', async (e) => {
                e.preventDefault();
                try {
                    const response = await fetch(link.getAttribute('href'));
                    if (!response.ok) throw new Error(`HTTP ${response.status}`);
                    const url = URL.createObjectURL(await response.blob());
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = link.getAttribute('download') || 'Abhinay_Kotla_Resume.pdf';
                    document.body.appendChild(a);
                    a.click();
                    a.remove();
                    setTimeout(() => URL.revokeObjectURL(url), 1000);
                } catch (error) {
                    window.location.href = 'resume.html';
                }
            });
        });
    }

    setupActiveNav() {
        const links = document.querySelectorAll('.bar nav a[href^="#"]');
        if (!links.length || !('IntersectionObserver' in window)) return;

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${entry.target.id}`));
            });
        }, { rootMargin: '-45% 0px -50% 0px' });

        links.forEach(l => {
            const section = document.querySelector(l.getAttribute('href'));
            if (section) observer.observe(section);
        });
    }
}

window.app = new PortfolioApp();
