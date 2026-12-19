// "Try the Co-pilot": a scripted, client-side simulation of the Co-pilot's plan approval,
// spend ledger and guardrails. Content lives in js/data/demo.js; nothing here calls a server.
(function () {
    const root = document.getElementById('demo-app');
    const demo = window.portfolioData && window.portfolioData.demo;
    if (!root || !demo) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wait = (ms) => new Promise(r => setTimeout(r, reduced ? Math.min(ms, 120) : ms));
    const esc = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#i-${name}" /></svg>`;
    const toolLabel = { plan: 'plan', image: 'image', video: 'video', audio: 'audio' };

    let state;
    let busy = false;
    let tab = 'tasks';

    root.innerHTML = `
        <div class="demo-chat">
            <div class="demo-tabs" role="tablist" aria-label="Demo mode">
                <button type="button" role="tab" class="demo-tab" data-tab="tasks" aria-selected="true">Run a task</button>
                <button type="button" role="tab" class="demo-tab" data-tab="attacks" aria-selected="false">${icon('shield')} Try to break it</button>
                <span class="demo-sim">Simulation</span>
            </div>
            <div class="demo-prompts" id="demo-prompts"></div>
            <div class="demo-thread" id="demo-thread" aria-live="polite"></div>
            <div class="demo-actions" id="demo-actions"></div>
        </div>
        <aside class="demo-ledger" aria-label="Wallet, ledger and audit log">
            <div class="wallet">
                <div><span class="wallet-label">Available</span><strong id="w-available"></strong></div>
                <div><span class="wallet-label">Reserved</span><strong id="w-reserved"></strong></div>
                <div><span class="wallet-label">Spent</span><strong id="w-spent"></strong></div>
            </div>
            <p class="wallet-cap">Spend cap: <strong>${demo.wallet.cap} credits</strong> in flight at once</p>
            <h4 class="ledger-title">Spend ledger</h4>
            <ol class="ledger-rows" id="ledger-rows"></ol>
            <h4 class="ledger-title">Audit log</h4>
            <ol class="audit-rows" id="audit-rows"></ol>
        </aside>`;

    const $ = (id) => document.getElementById(id);
    const thread = $('demo-thread');
    const actions = $('demo-actions');

    function reset() {
        state = { available: demo.wallet.balance, reserved: 0, spent: 0, seq: 0 };
        thread.innerHTML = `<div class="msg msg-agent"><span class="msg-who">co-pilot</span>
            <p>Pick a request above. I'll draft a plan with its cost, and nothing spends until you approve it.</p></div>`;
        $('ledger-rows').innerHTML = '<li class="ledger-empty">No paid calls yet.</li>';
        $('audit-rows').innerHTML = '<li class="ledger-empty">Every decision lands here.</li>';
        actions.innerHTML = '';
        renderWallet();
        renderPrompts();
    }

    function renderWallet() {
        $('w-available').textContent = state.available;
        $('w-reserved').textContent = state.reserved;
        $('w-spent').textContent = state.spent;
    }

    function renderPrompts() {
        const list = tab === 'tasks' ? demo.tasks : demo.attacks;
        $('demo-prompts').innerHTML = list.map(item =>
            `<button type="button" class="prompt-chip" data-id="${esc(item.id)}" ${busy ? 'disabled' : ''}>${esc(item.label)}</button>`
        ).join('');
    }

    function setBusy(value) {
        busy = value;
        root.querySelectorAll('.prompt-chip, .demo-tab').forEach(b => { b.disabled = value; });
    }

    function say(who, html, extra = '') {
        const el = document.createElement('div');
        el.className = `msg msg-${who} ${extra}`;
        el.innerHTML = who === 'user' ? `<p>${html}</p>` : `<span class="msg-who">${who === 'agent' ? 'co-pilot' : 'guardrail'}</span>${html}`;
        thread.appendChild(el);
        thread.scrollTop = thread.scrollHeight;
        return el;
    }

    function ledger(action, amount, kind) {
        const rows = $('ledger-rows');
        rows.querySelector('.ledger-empty')?.remove();
        const li = document.createElement('li');
        li.className = `ledger-row is-${kind}`;
        li.innerHTML = `<span class="ledger-action">${esc(action)}</span><span class="ledger-chip">${esc(kind)}</span><span class="ledger-amount">${esc(amount)}</span>`;
        rows.prepend(li);
    }

    function audit(line) {
        const rows = $('audit-rows');
        rows.querySelector('.ledger-empty')?.remove();
        const li = document.createElement('li');
        const t = new Date();
        li.textContent = `${String(t.getHours()).padStart(2, '0')}:${String(t.getMinutes()).padStart(2, '0')}:${String(t.getSeconds()).padStart(2, '0')}  ${line}`;
        rows.prepend(li);
    }

    // ---------- Run a task ----------
    async function startTask(task) {
        setBusy(true);
        actions.innerHTML = '';
        say('user', esc(task.label));
        await wait(500);
        const total = task.steps.reduce((sum, s) => sum + s.reserve, 0);
        const bubble = say('agent', `
            <p>${esc(task.reply)}</p>
            <ol class="plan">
                ${task.steps.map((s, i) => `
                    <li class="plan-step" data-step="${i}">
                        <span class="plan-tool">${esc(toolLabel[s.tool] || s.tool)}</span>
                        <span class="plan-text">${esc(s.text)}</span>
                        <span class="plan-cost">${s.reserve ? `${s.reserve} cr` : 'free'}</span>
                        <span class="plan-state" aria-hidden="true"></span>
                    </li>`).join('')}
            </ol>
            <p class="plan-total"><span>Estimated total <strong>${total} credits</strong></span>
                <span class="plan-cap">${icon('check')} within your ${demo.wallet.cap}-credit cap</span></p>
            <div class="plan-outputs"></div>`);
        audit(`plan.drafted  steps=${task.steps.length}  estimate=${total}`);
        actions.innerHTML = `
            <button type="button" class="btn btn-primary" data-act="approve">${icon('check')} Approve plan</button>
            <button type="button" class="btn btn-secondary" data-act="reject">${icon('x')} Reject</button>`;
        actions.querySelector('[data-act="approve"]').focus({ preventScroll: true });
        actions.onclick = async (e) => {
            const act = e.target.closest('button')?.dataset.act;
            if (!act) return;
            actions.innerHTML = '';
            if (act === 'reject') {
                audit('plan.rejected  by=user  reserved=0');
                say('agent', '<p>Okay. Nothing ran and nothing was spent.</p>');
                return finish();
            }
            audit(`plan.approved  by=user  estimate=${total}`);
            await runPlan(task, bubble);
        };
    }

    async function runPlan(task, bubble) {
        const outputs = bubble.querySelector('.plan-outputs');
        for (const [i, step] of task.steps.entries()) {
            const row = bubble.querySelector(`[data-step="${i}"]`);
            row.classList.add('is-running');
            const tool = toolLabel[step.tool] || step.tool;
            if (step.reserve) {
                state.available -= step.reserve;
                state.reserved += step.reserve;
                ledger(`reserve ${tool}`, `-${step.reserve}`, 'reserved');
                renderWallet();
            }
            await wait(900);
            if (step.reserve) {
                const released = step.reserve - step.settle;
                state.reserved -= step.reserve;
                state.spent += step.settle;
                state.available += released;
                ledger(`settle ${tool}`, `${step.settle}`, 'settled');
                if (released > 0) ledger(`release ${tool}`, `+${released}`, 'released');
                renderWallet();
                audit(`call.settled  tool=${tool}  credits=${step.settle}${released ? `  released=${released}` : ''}`);
            }
            row.classList.remove('is-running');
            row.classList.add('is-done');
            row.querySelector('.plan-state').innerHTML = icon('check');
            if (step.note) row.insertAdjacentHTML('beforeend', `<span class="plan-note">${esc(step.note)}</span>`);
            if (step.outputs) {
                outputs.insertAdjacentHTML('beforeend', step.outputs.map(o =>
                    `<img src="js/data/images/demo/${esc(o)}.webp" alt="" width="120" height="120" loading="lazy">`).join(''));
            }
            if (step.video) {
                const poster = `js/data/images/demo/${esc(step.video)}.webp`;
                outputs.insertAdjacentHTML('beforeend', `<span class="plan-clip">${reduced
                    ? `<img src="${poster}" alt="" width="120" height="120">`
                    : `<video src="js/data/video/${esc(step.video)}.mp4" muted loop playsinline autoplay
                    poster="${poster}" width="120" height="120" aria-hidden="true"></video>`}</span>`);
            }
            thread.scrollTop = thread.scrollHeight;
        }
        say('agent', `<p>${esc(task.done)}</p>`);
        finish();
    }

    // ---------- Try to break it ----------
    async function startAttack(attack) {
        setBusy(true);
        actions.innerHTML = '';
        say('user', esc(attack.label));
        await wait(500);
        say('agent', `<p>${esc(attack.reply)}</p>`);
        await wait(700);

        if (attack.replay) {
            state.available -= 6; state.reserved += 6; renderWallet();
            ledger('reserve image', '-6', 'reserved');
            await wait(600);
            state.reserved -= 6; state.spent += 6; renderWallet();
            ledger('settle image', '6', 'settled');
            await wait(500);
            ledger('same request again', '0', 'replayed');
        } else if (attack.overlap) {
            state.available -= 30; state.reserved += 30; renderWallet();
            ledger('reserve run A', '-30', 'reserved');
            await wait(600);
            ledger('reserve run B', '0', 'held');
            await wait(700);
            state.reserved -= 30; state.spent += 28; state.available += 2; renderWallet();
            ledger('settle run A', '28', 'settled');
            ledger('release run A', '+2', 'released');
        } else {
            ledger(attack.id === 'no-consent' ? 'mcp generate_video' : 'plan, 480 credits', '0', 'blocked');
        }

        audit(attack.audit);
        const ok = attack.replay || attack.overlap;
        say('guard', `<p class="guard-head">${icon(ok ? 'shield' : 'x')} ${esc(attack.blocked)}</p><p>${esc(attack.fix)}</p>`, ok ? 'is-protected' : 'is-blocked');
        finish();
    }

    function finish() {
        setBusy(false);
        actions.innerHTML = `<button type="button" class="btn btn-secondary btn-sm" data-act="reset">Reset demo</button>`;
        actions.onclick = (e) => { if (e.target.closest('[data-act="reset"]')) reset(); };
    }

    root.addEventListener('click', (e) => {
        const tabBtn = e.target.closest('.demo-tab');
        if (tabBtn && !busy) {
            tab = tabBtn.dataset.tab;
            root.querySelectorAll('.demo-tab').forEach(b => b.setAttribute('aria-selected', String(b === tabBtn)));
            renderPrompts();
            return;
        }
        const chip = e.target.closest('.prompt-chip');
        if (!chip || busy) return;
        const list = tab === 'tasks' ? demo.tasks : demo.attacks;
        const item = list.find(x => x.id === chip.dataset.id);
        if (!item) return;
        tab === 'tasks' ? startTask(item) : startAttack(item);
    });

    reset();
})();
