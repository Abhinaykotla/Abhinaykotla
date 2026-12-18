// App shell: web/terminal view switch, mobile menu, resume downloads, active nav link and the service worker.
// Pages without a terminal (the blog) load it too; each part skips what the page doesn't have.
class PortfolioApp {
    constructor() {
        this.web = document.getElementById('web-interface');
        this.cli = document.getElementById('cli-interface');
        this.currentView = 'web';

        if (this.cli && window.CLIInterface) {
            window.cliInterface = new CLIInterface();
            window.cliInterface.setupEasterEggs();
        }

        this.setupViewToggle();
        this.setupMenu();
        this.setupResumeLinks();
        this.setupActiveNav();
        this.setupServiceWorker();
    }

    showView(view) {
        if (!this.cli || !this.web) return;
        const toCli = view === 'cli';
        this.currentView = toCli ? 'cli' : 'web';
        this.cli.classList.toggle('active', toCli);
        this.web.classList.toggle('active', !toCli);
        document.body.style.overflow = toCli ? 'hidden' : '';
        if (window.cliInterface) {
            toCli ? window.cliInterface.activate() : window.cliInterface.deactivate();
        }
    }

    toggleView() {
        this.showView(this.currentView === 'cli' ? 'web' : 'cli');
    }

    setupViewToggle() {
        if (!this.cli) return;
        const toggle = document.getElementById('toggle-view');
        if (toggle) toggle.addEventListener('click', () => this.toggleView());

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

    setupMenu() {
        const button = document.getElementById('menu-btn');
        const nav = document.getElementById('site-nav');
        if (!button || !nav) return;

        const close = () => {
            nav.classList.remove('open');
            button.setAttribute('aria-expanded', 'false');
        };
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            const open = nav.classList.toggle('open');
            button.setAttribute('aria-expanded', String(open));
        });
        nav.addEventListener('click', (e) => {
            if (e.target.closest('a')) close();
        });
        document.addEventListener('click', (e) => {
            if (!nav.contains(e.target)) close();
        });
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
        const links = document.querySelectorAll('.site-nav a[href^="#"]');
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

    setupServiceWorker() {
        if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/sw.js').catch(() => { });
        });
    }
}

window.app = new PortfolioApp();
