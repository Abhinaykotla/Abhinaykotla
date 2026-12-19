// "Approve the plan": a scripted, client-side simulation of the Co-pilot's plan approval,
// spend ledger and guardrails. Content lives in js/data/demo.js; nothing here calls a server.
(function () {
    const root = document.getElementById('approve-app');
    const demo = window.demoData;
    if (!root || !demo) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wait = (ms) => new Promise(r => setTimeout(r, reduced ? Math.min(ms, 120) : ms));
    const esc = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const check = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-8"/></svg>';
    const who = { user: 'You', agent: 'Co-pilot', guard: 'Guardrail' };

    let state;
    let busy = false;
    let tab = 'tasks';

    root.innerHTML = `
        <div class="ap-session">
            <div class="ap-tabs" role="tablist" aria-label="What to try">
                <button type="button" role="tab" class="ap-tab" data-tab="tasks" aria-selected="true">Run a task</button>
                <button type="button" role="tab" class="ap-tab" data-tab="attacks" aria-selected="false">Try to break it</button>
                <span class="ap-sim">Simulation</span>
            </div>
            <div class="ap-prompts" id="ap-prompts"></div>
            <div class="ap-thread" id="ap-thread" aria-live="polite"></div>
            <div class="ap-actions" id="ap-actions"></div>
        </div>
        <aside class="ap-ledger" aria-label="Wallet, ledger and audit log">
            <dl class="ap-wallet">
                <div><dt>Available</dt><dd id="w-available"></dd></div>
                <div><dt>Reserved</dt><dd id="w-reserved"></dd></div>
                <div><dt>Spent</dt><dd id="w-spent"></dd></div>
            </dl>
            <p class="ap-cap">Spend cap: ${demo.wallet.cap} credits in flight at once</p>
            <h2>Spend ledger</h2>
            <ol class="ap-rows" id="ledger-rows"></ol>
            <h2>Audit log</h2>
            <ol class="ap-audit" id="audit-rows"></ol>
        </aside>`;

    const $ = (id) => document.getElementById(id);
    const thread = $('ap-thread');
    const actions = $('ap-actions');
    const follow = (el) => el.scrollIntoView({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' });
    // The ledger column scrolls once it outgrows the screen; only then does it take keyboard focus.
    const side = root.querySelector('.ap-ledger');
    const fit = () => side.toggleAttribute('tabindex', side.scrollHeight > side.clientHeight + 1) && side.setAttribute('tabindex', '0');

    function reset() {
        state = { available: demo.wallet.balance, reserved: 0, spent: 0 };
        thread.innerHTML = `<div class="ap-msg is-agent"><span class="ap-who">${who.agent}</span>
            <div><p>Pick a request above. I'll draft a plan with its cost, and nothing spends until you approve it.</p></div></div>`;
        $('ledger-rows').innerHTML = '<li class="ap-empty">No paid calls yet.</li>';
        $('audit-rows').innerHTML = '<li class="ap-empty">Every decision lands here.</li>';
        actions.innerHTML = '';
        renderWallet();
        renderPrompts();
        fit();
    }

    function renderWallet() {
        $('w-available').textContent = state.available;
        $('w-reserved').textContent = state.reserved;
        $('w-spent').textContent = state.spent;
    }

    function renderPrompts() {
        const list = tab === 'tasks' ? demo.tasks : demo.attacks;
        $('ap-prompts').innerHTML = list.map(item =>
            `<button type="button" class="ap-prompt" data-id="${esc(item.id)}" ${busy ? 'disabled' : ''}><span>${esc(item.label)}</span><span aria-hidden="true">&rarr;</span></button>`
        ).join('');
    }

    function setBusy(value) {
        busy = value;
        root.querySelectorAll('.ap-prompt, .ap-tab').forEach(b => { b.disabled = value; });
    }

    function say(from, html, extra = '') {
        const el = document.createElement('div');
        el.className = `ap-msg is-${from} ${extra}`;
        el.innerHTML = `<span class="ap-who">${who[from]}</span><div>${from === 'user' ? `<p>${html}</p>` : html}</div>`;
        thread.appendChild(el);
        follow(el);
        return el;
    }

    function ledger(action, amount, kind) {
        const rows = $('ledger-rows');
        rows.querySelector('.ap-empty')?.remove();
        const li = document.createElement('li');
        li.className = `is-${kind}`;
        li.innerHTML = `<span>${esc(action)}</span><span class="ap-kind">${esc(kind)}</span><span class="ap-amount">${esc(amount)}</span>`;
        rows.prepend(li);
        fit();
    }

    function audit(line) {
        const rows = $('audit-rows');
        rows.querySelector('.ap-empty')?.remove();
        const li = document.createElement('li');
        const t = new Date();
        li.textContent = `${String(t.getHours()).padStart(2, '0')}:${String(t.getMinutes()).padStart(2, '0')}:${String(t.getSeconds()).padStart(2, '0')}  ${line}`;
        rows.prepend(li);
        fit();
    }

    // The wallet never goes below zero: a run it cannot cover is refused before anything is reserved.
    function covered(need, what) {
        if (need <= state.available) return true;
        ledger(what, '0', 'blocked');
        audit(`plan.rejected  reason=insufficient_credits  needed=${need}  available=${state.available}`);
        const blocked = demo.empty.blocked.replace('{need}', need).replace('{available}', state.available);
        say('guard', `<p><strong>${esc(blocked)}</strong></p><p>${esc(demo.empty.fix)}</p>`);
        finish();
        return false;
    }

    // ---------- Run a task ----------
    async function startTask(task) {
        setBusy(true);
        actions.innerHTML = '';
        say('user', esc(task.label));
        await wait(500);
        const total = task.steps.reduce((sum, s) => sum + s.reserve, 0);
        if (!covered(total, `plan, ${total} credits`)) return;
        const message = say('agent', `
            <p>${esc(task.reply)}</p>
            <ol class="ap-plan">
                ${task.steps.map((s, i) => `
                    <li data-step="${i}">
                        <span class="ap-tool">${esc(s.tool)}</span>
                        <span class="ap-text">${esc(s.text)}</span>
                        <span class="ap-cost">${s.reserve ? `${s.reserve} ${s.reserve === 1 ? 'credit' : 'credits'}` : 'free'}</span>
                        <span class="ap-state" aria-hidden="true"></span>
                    </li>`).join('')}
            </ol>
            <p class="ap-total">Estimated total: <strong>${total} credits</strong>, within your ${demo.wallet.cap}-credit cap.</p>
            <div class="ap-outputs"></div>`);
        audit(`plan.drafted  steps=${task.steps.length}  estimate=${total}`);
        actions.innerHTML = `
            <button type="button" class="btn btn-solid" data-act="approve">Approve plan</button>
            <button type="button" class="btn" data-act="reject">Reject</button>`;
        actions.querySelector('[data-act="approve"]').focus({ preventScroll: true });
        follow(actions);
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
            await runPlan(task, message);
        };
    }

    async function runPlan(task, message) {
        const outputs = message.querySelector('.ap-outputs');
        for (const [i, step] of task.steps.entries()) {
            const row = message.querySelector(`[data-step="${i}"]`);
            row.classList.add('is-running');
            if (step.reserve) {
                state.available -= step.reserve;
                state.reserved += step.reserve;
                ledger(`reserve ${step.tool}`, `-${step.reserve}`, 'reserved');
                renderWallet();
            }
            await wait(900);
            if (step.reserve) {
                const released = step.reserve - step.settle;
                state.reserved -= step.reserve;
                state.spent += step.settle;
                state.available += released;
                ledger(`settle ${step.tool}`, `${step.settle}`, 'settled');
                if (released > 0) ledger(`release ${step.tool}`, `+${released}`, 'released');
                renderWallet();
                audit(`call.settled  tool=${step.tool}  credits=${step.settle}${released ? `  released=${released}` : ''}`);
            }
            row.classList.remove('is-running');
            row.classList.add('is-done');
            row.querySelector('.ap-state').innerHTML = check;
            if (step.note) row.insertAdjacentHTML('beforeend', `<span class="ap-note">${esc(step.note)}</span>`);
            if (step.outputs) {
                outputs.insertAdjacentHTML('beforeend', step.outputs.map(o =>
                    `<img src="js/data/images/demo/${esc(o)}.webp" alt="" width="120" height="120" loading="lazy">`).join(''));
            }
            if (step.video) {
                const poster = `js/data/images/demo/${esc(step.video)}.webp`;
                outputs.insertAdjacentHTML('beforeend', reduced
                    ? `<img src="${poster}" alt="" width="120" height="120">`
                    : `<video src="js/data/video/${esc(step.video)}.mp4" muted loop playsinline autoplay
                        poster="${poster}" width="120" height="120" aria-hidden="true"></video>`);
            }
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
        if (attack.reserve && !covered(attack.reserve, attack.replay ? 'reserve image' : 'reserve run A')) return;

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
        say('guard', `<p><strong>${esc(attack.blocked)}</strong></p><p>${esc(attack.fix)}</p>`);
        finish();
    }

    function finish() {
        setBusy(false);
        actions.innerHTML = `<button type="button" class="btn" data-act="reset">Start over</button>`;
        actions.onclick = (e) => {
            if (!e.target.closest('[data-act="reset"]')) return;
            reset();
            $('ap-prompts').querySelector('button').focus({ preventScroll: true });
        };
        // The button that was pressed is gone, so keyboard focus moves to the next thing to press.
        if (document.activeElement === document.body) actions.firstElementChild.focus({ preventScroll: true });
    }

    root.addEventListener('click', (e) => {
        const tabBtn = e.target.closest('.ap-tab');
        if (tabBtn && !busy) {
            tab = tabBtn.dataset.tab;
            root.querySelectorAll('.ap-tab').forEach(b => b.setAttribute('aria-selected', String(b === tabBtn)));
            renderPrompts();
            return;
        }
        const prompt = e.target.closest('.ap-prompt');
        if (!prompt || busy) return;
        const list = tab === 'tasks' ? demo.tasks : demo.attacks;
        const item = list.find(x => x.id === prompt.dataset.id);
        if (!item) return;
        tab === 'tasks' ? startTask(item) : startAttack(item);
    });

    reset();
})();
