// Terminal mode: the site as a command line. It opens with Ctrl/Cmd+K, from the Lab, or at
// index.html#terminal (js/main.js switches the view). The replies are text in js/data/cli.js; this
// file reads the input, keeps the session history, completes with Tab, and answers the commands
// that need code.
class CLIInterface {
    constructor() {
        this.output = document.getElementById('terminal-content');
        this.input = document.getElementById('terminal-input');
        this.replies = window.portfolioData?.cliCommands || {};
        this.projects = window.portfolioData?.projects || [];
        this.compact = window.matchMedia('(max-width: 760px)').matches;
        this.past = [];                 // what was typed this session
        this.pastIndex = 0;
        this.isActive = false;

        // Commands that need code. Every other command is a reply from js/data/cli.js.
        this.builtins = {
            clear: () => this.clear(),
            resume: () => this.resume(),
            project: (name) => this.project(name),
            history: () => this.reply(this.past.map((line, i) => `${String(i + 1).padStart(3)}  ${line}`).join('\n')),
            exit: () => this.leave(),
            quit: () => this.leave(),
            whoami: () => this.reply('abhinay: founding engineer, AI agents and guardrails'),
            pwd: () => this.reply('/home/abhinay/portfolio'),
            ls: () => this.reply(CLIInterface.LISTING),
            date: () => this.reply(new Date().toString()),
            uptime: () => this.reply(`up ${Math.floor(performance.now() / 60000)} minutes`),
            echo: (text) => this.reply(text),
            quote: () => this.reply(CLIInterface.QUOTES[Math.floor(Math.random() * CLIInterface.QUOTES.length)]),
            sudo: (rest) => (rest.toLowerCase() === 'make coffee' ? this.coffee() : this.reply(this.replies.sudo.response))
        };
        this.builtins.fortune = this.builtins.quote;
        this.names = [...new Set([...Object.keys(this.replies), ...Object.keys(this.builtins)])].sort();

        if (!this.output || !this.input) return;
        this.listen();
        this.welcome();
        if (this.compact) this.addShortcuts();
    }

    // ---------- Input ----------
    listen() {
        this.input.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                event.preventDefault();
                this.run(this.input.value);
                this.input.value = '';
            } else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
                event.preventDefault();
                this.recall(event.key === 'ArrowUp' ? -1 : 1);
            } else if (event.key === 'Tab') {
                event.preventDefault();
                this.complete();
            } else if (event.key.toLowerCase() === 'c' && event.ctrlKey) {
                event.preventDefault();
                this.print('', '^C', 'cli-error');
                this.input.value = '';
            }
        });

        document.querySelector('.btn-close')?.addEventListener('click', () => window.app?.showView('web'));

        // A click anywhere in the terminal goes to the prompt, unless it is a button or the visitor
        // is selecting what was printed (to copy the email address, say).
        document.addEventListener('click', (event) => {
            if (!this.isActive || !event.target.closest('.terminal') || event.target.closest('button')) return;
            if (!window.getSelection().isCollapsed) return;
            this.input.focus();
        });
    }

    // A phone has no Tab key and little room to type, so the main commands are one tap away.
    addShortcuts() {
        const bar = document.createElement('div');
        bar.className = 'mobile-command-bar';
        ['help', 'about', 'guardrails', 'projects', 'resume', 'contact', 'clear'].forEach(command => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'mobile-cmd-btn';
            button.textContent = command;
            button.addEventListener('click', () => this.run(command));
            bar.appendChild(button);
        });
        document.querySelector('.terminal')?.appendChild(bar);
    }

    recall(step) {
        if (!this.past.length) return;
        this.pastIndex = Math.min(this.past.length, Math.max(0, this.pastIndex + step));
        this.input.value = this.past[this.pastIndex] || '';
    }

    complete() {
        const typed = this.input.value;
        const space = typed.indexOf(' ');
        if (space === -1) {
            const matches = this.names.filter(name => name.startsWith(typed.toLowerCase()));
            if (matches.length === 1) this.input.value = matches[0];
            else if (matches.length > 1) this.reply(matches.join('  '));
        } else if (typed.slice(0, space).toLowerCase() === 'project') {
            const want = CLIInterface.plain(typed.slice(space + 1));
            const titles = this.projects.map(p => CLIInterface.plain(p.title));
            const starts = titles.filter(title => title.startsWith(want));
            const matches = starts.length ? starts : titles.filter(title => title.includes(want));
            if (matches.length === 1) this.input.value = `project ${matches[0]}`;
            else if (matches.length > 1) this.reply(matches.join('\n'));
        }
    }

    // ---------- Commands ----------
    run(line) {
        const text = line.trim();
        if (!text) return;
        this.past.push(text);
        this.pastIndex = this.past.length;
        this.print('abhinay@portfolio:~$', text, 'cli-command');

        const space = text.indexOf(' ');
        const command = (space === -1 ? text : text.slice(0, space)).toLowerCase();
        const rest = space === -1 ? '' : text.slice(space + 1).trim();
        if (this.builtins[command]) this.builtins[command](rest);
        else if (this.replies[command]) this.reply(this.replies[command].response);
        else this.print('', `Command not found: ${command}. Type 'help' to see the commands.`, 'cli-error', true);
    }

    project(name) {
        if (!name) {
            this.print('', "Which one? Type 'project' and a name, for example 'project finai'.", 'cli-error', true);
            return;
        }
        // Compare letters and digits only, so "tuneparams.ai", "tuneparamsai" and "edge connect" all land.
        // A name that starts with what was typed wins: "edge" is EdgeConnect+, not "knowledge".
        const squash = (text) => CLIInterface.plain(text).replace(/ /g, '');
        const want = squash(name);
        const project = want && (this.projects.find(p => squash(p.title).startsWith(want)) ||
            this.projects.find(p => squash(p.title).includes(want) || want.includes(CLIInterface.plain(p.title).split(' ')[0])));
        if (!project) {
            this.print('', `No project called "${name}". Try one of these:`, 'cli-error');
            this.reply(this.projects.map(p => `  project ${CLIInterface.plain(p.title)}`).join('\n'));
            return;
        }
        this.reply([
            `${project.title} (${project.kind})`,
            '',
            project.description,
            '',
            `Tech: ${project.technologies.join(', ')}`,
            project.site ? `Site: ${project.site}` : '',
            project.github ? `Code: ${project.github}` : '',
            project.post ? `Write-up: ${new URL(project.post, 'https://abhinaykotla.com/').href}` : ''
        ].filter((row, i) => row || i === 1 || i === 3).join('\n'));
    }

    // The same download the Resume links on the page start (js/main.js), so the file gets the same name.
    resume() {
        this.reply(this.replies.resume.response);
        document.querySelector('.js-resume')?.click();
    }

    coffee() {
        this.reply('Coffee is brewing. Please wait.');
        setTimeout(() => this.print('', 'Your coffee is ready.', 'cli-success', true), 2000);
    }

    leave() {
        this.reply('Back to the site. Thanks for stopping by.');
        setTimeout(() => window.app?.showView('web'), 700);
    }

    clear() {
        this.output.innerHTML = '';
        this.welcome();
    }

    // ---------- Output ----------
    welcome() {
        this.print('', 'Abhinay Kotla. Founding Engineer | AI Agents and Guardrails.', 'cli-welcome');
        this.print('', this.compact ? "Tap a shortcut below, or type 'help'." : "Type 'help' to see what you can ask.", 'cli-welcome', true);
    }

    reply(text) {
        text.split('\n').forEach(row => this.print('', row, 'cli-response'));
        this.print('', '', '');
    }

    // One line of output; `gap` adds the empty line that ends a reply.
    print(prompt, text, className, gap = false) {
        const line = document.createElement('div');
        line.className = `terminal-line ${className}`;
        if (prompt) {
            const mark = document.createElement('span');
            mark.className = 'prompt';
            mark.textContent = prompt;
            line.appendChild(mark);
        }
        const body = document.createElement('span');
        body.className = 'terminal-text';
        body.textContent = text;
        line.appendChild(body);
        this.output.appendChild(line);
        if (gap) this.print('', '', '');
        this.output.scrollTop = this.output.scrollHeight;
    }

    // ---------- Called by js/main.js when the view switches ----------
    activate() {
        this.isActive = true;
        // On a phone the keyboard would cover the shortcuts, so it waits for a tap on the prompt.
        if (!this.compact) this.input?.focus();
    }

    deactivate() {
        this.isActive = false;
    }

    // Lowercase letters, digits and single spaces: how project names are typed and compared.
    static plain(text) {
        return text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    }
}

CLIInterface.LISTING = `total 9
-rw-r--r--  1 abhinay abhinay  1337 Dec 18 2026 about.txt
-rw-r--r--  1 abhinay abhinay   394 Dec 18 2026 guardrails.md
drwxr-xr-x  2 abhinay abhinay   128 Dec 18 2026 experience/
-rw-r--r--  1 abhinay abhinay  2048 Dec 18 2026 projects.json
-rw-r--r--  1 abhinay abhinay   512 Dec 18 2026 skills.md
drwxr-xr-x  2 abhinay abhinay    64 Dec 18 2026 blog/
-rw-r--r--  1 abhinay abhinay   256 Dec 18 2026 contact.txt
-rw-r--r--  1 abhinay abhinay 41302 Dec 18 2026 resume.pdf

Each name is a command: try 'guardrails' or 'experience'.`;

CLIInterface.QUOTES = [
    'The best way to predict the future is to invent it. (Alan Kay)',
    'AI is the new electricity. (Andrew Ng)',
    'The future belongs to those who learn more skills and combine them in creative ways. (Robert Greene)'
];

window.CLIInterface = CLIInterface;
