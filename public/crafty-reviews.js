/* Worker profile, chat and review pages. Forms post JSON to their data-api. */
(function () {
  async function post(url, data) {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    const body = await r.json().catch(() => ({}));
    return { ok: r.ok, body };
  }
  const FAILED = 'Something went wrong. Please try again.';
  const el = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };

  document.querySelectorAll('form[data-api]').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const out = form.querySelector('[data-out]');
      const button = form.querySelector('button[type=submit]');
      if (form.dataset.example) { out.textContent = 'This is an example page, so nothing was sent.'; return; }
      const data = Object.fromEntries(new FormData(form));
      button.disabled = true;
      out.textContent = 'One moment…';
      try {
        const { ok, body } = await post(form.dataset.api, data);
        if (ok && form.dataset.store === 'chat') {
          window.craftyNotify?.addChat(body.token);
          location.href = body.next;
          return;
        }
        out.textContent = (ok ? body.message : body.error) || FAILED;
        out.classList.toggle('rv-bad', !ok);
        if (ok && body.next) {
          const a = el('a', ' See it on their page');
          a.href = body.next;
          out.append(a);
        }
        // A published review isn't sent twice; a private rating can be changed.
        button.disabled = ok && form.dataset.api !== '/api/customer-ratings';
      } catch {
        out.textContent = FAILED;
        button.disabled = false;
      }
    });
  });

  document.querySelectorAll('[data-report]').forEach((button) => {
    button.addEventListener('click', async () => {
      const out = document.querySelector('[data-report-out]');
      button.disabled = true;
      try {
        const { ok, body } = await post('/api/reviews/report', { id: button.dataset.report });
        out.textContent = (ok ? body.message : body.error) || FAILED;
        button.disabled = ok;
      } catch {
        out.textContent = FAILED;
        button.disabled = false;
      }
    });
  });

  // ---------- A chat ----------
  const chat = document.querySelector('[data-chat]');
  if (chat) (chat.dataset.demo ? demo : live)(chat);

  function render(chat, state) {
    chat.querySelector('[data-title]').textContent = 'Chat with ' + state.other;
    const list = chat.querySelector('[data-messages]');
    state.messages.forEach((m) => {
      if (list.querySelector(`[data-id="${m.id}"]`)) return;
      const li = el('li', m.text, m.mine ? 'mine' : '');
      li.dataset.id = m.id;
      list.append(li);
      list.scrollTop = list.scrollHeight;
    });
    const p = state.progress;
    const mine = state.side === 'worker' ? p.worker : p.customer;
    const theirs = state.side === 'worker' ? p.customer : p.worker;
    const n = (count) => `${Math.min(count, p.need)} of ${p.need}`;
    chat.querySelector('[data-progress]').textContent =
      state.weight === 100 ? 'A rating from this chat counts 100%: you both marked the job done.'
      : state.weight === 50 ? 'A rating from this chat counts 50%. It counts 100% once you both mark the job done.'
      : `A rating from this chat counts 10% now. 50% after ${p.need} messages each (you: ${n(mine)}, ${state.other}: ${n(theirs)}). 100% once you both mark the job done.`;
    // Both sides have to have written before a job can be called done.
    const job = chat.querySelector('[data-job]');
    job.hidden = !(mine && theirs) || state.weight === 100;
    job.querySelector('[data-done]').hidden = state.done.mine;
    job.querySelector('[data-job-note]').textContent = state.done.mine
      ? `You marked the job done. Waiting for ${state.other} to agree.`
      : state.done.theirs ? `${state.other} says the job is done. Press the button if you agree.` : '';
    chat.querySelectorAll('[data-rate]').forEach((box) => {
      const show = box.dataset.rate === state.side && !(state.side === 'customer' && state.rated);
      box.hidden = !show;
      if (show) box.querySelector('[data-rate-title]').textContent = `How was ${state.other}?`;
    });
    const rated = chat.querySelector('[data-rated]');
    rated.hidden = !state.rated;
    if (state.rated) rated.textContent = `You rated ${state.other} ${state.rated.rating} out of 5. It counts ${state.weight}%.`;
    const send = chat.querySelector('[data-send]');
    send.hidden = state.ended;
    const end = chat.querySelector('[data-end]');
    if (end) end.hidden = state.ended;
    if (state.ended) chat.querySelector('[data-chat-out]').textContent = 'This chat has ended.';
  }

  function live(chat) {
    const token = location.hash.slice(1);
    const out = chat.querySelector('[data-chat-out]');
    const send = chat.querySelector('[data-send]');
    addEventListener('hashchange', () => location.reload());
    if (!token) { out.textContent = 'Open a chat from your link or from a worker’s page.'; send.hidden = true; return; }
    chat.querySelectorAll('input[name=t]').forEach((input) => { input.value = token; });
    let filled = false;

    async function load() {
      try {
        const { ok, body } = await post('/api/chats/updates', { t: token });
        if (!ok) { out.textContent = body.error || FAILED; send.hidden = true; return false; }
        if (body.side === 'customer') window.craftyNotify?.addChat(token);
        render(chat, body);
        // A worker can change a saved rating, so start from it.
        if (!filled && body.side === 'worker' && body.rated) {
          const form = chat.querySelector('[data-rate=worker] form');
          form.querySelector(`input[name=rating][value="${body.rated.rating}"]`).checked = true;
          form.elements.comment.value = body.rated.comment || '';
        }
        filled = true;
        return true;
      } catch {
        return true; // offline for a moment
      }
    }

    send.addEventListener('submit', async (e) => {
      e.preventDefault();
      const box = send.elements.text;
      const button = send.querySelector('button');
      button.disabled = true;
      try {
        const { ok, body } = await post('/api/chats/messages', { t: token, text: box.value });
        out.textContent = ok ? '' : body.error || FAILED;
        if (ok) { box.value = ''; await load(); window.craftyNotify?.check(); }
      } catch {
        out.textContent = FAILED;
      }
      button.disabled = false;
    });

    chat.querySelector('[data-end]').addEventListener('click', async () => {
      if (!confirm('End this chat? No more messages can be sent.')) return;
      const { ok, body } = await post('/api/chats/end', { t: token });
      if (ok) load(); else out.textContent = body.error || FAILED;
    });

    chat.querySelector('[data-done]').addEventListener('click', async () => {
      if (!confirm('Mark this job as done? This can\u2019t be undone.')) return;
      try {
        const { ok, body } = await post('/api/chats/done', { t: token });
        out.textContent = ok ? '' : body.error || FAILED;
        if (ok) { await load(); window.craftyNotify?.check(); }
      } catch {
        out.textContent = FAILED;
      }
    });

    // A published review hides its form on the next check.
    load().then((good) => {
      window.craftyNotify?.check();
      if (good) setInterval(() => { if (!document.hidden) load(); }, 6000);
    });
  }

  // The example: both sides typed by the visitor, held in the page only.
  function demo(chat) {
    const messages = [];
    const done = { customer: false, worker: false };
    const send = chat.querySelector('[data-send]');
    const side = () => chat.querySelector('input[name=as]:checked').value;
    function draw() {
      const me = side();
      const them = me === 'worker' ? 'customer' : 'worker';
      const worker = messages.filter((m) => m.fromWorker).length;
      const customer = messages.length - worker;
      const weight = done.customer && done.worker ? 100 : customer >= 4 && worker >= 4 ? 50 : 10;
      const other = me === 'worker' ? 'Alex' : 'Example W.';
      chat.querySelector('[data-messages]').replaceChildren();
      render(chat, {
        side: me, other, ended: false, rated: null, weight,
        done: { mine: done[me], theirs: done[them] },
        messages: messages.map((m, i) => ({ id: i, text: m.text, mine: m.fromWorker === (me === 'worker') })),
        progress: { customer, worker, need: 4 },
      });
      window.craftyNotify?.show(done[them] && !done[me] ? [{ text: `${other} says the job is done. Do you agree?`, href: '#job' }] : []);
    }
    chat.querySelector('[data-job]').id = 'job';
    chat.querySelector('[data-done]').addEventListener('click', () => { done[side()] = true; draw(); });
    chat.querySelectorAll('input[name=as]').forEach((r) => r.addEventListener('change', draw));
    send.addEventListener('submit', (e) => {
      e.preventDefault();
      messages.push({ fromWorker: side() === 'worker', text: send.elements.text.value });
      send.elements.text.value = '';
      draw();
    });
    draw();
  }

  // ---------- A worker's list of chats ----------
  const inbox = document.querySelector('[data-inbox]');
  if (inbox) {
    addEventListener('hashchange', () => location.reload());
    const out = inbox.querySelector('[data-inbox-out]');
    let token = location.hash.slice(1);
    if (!token) { try { token = JSON.parse(localStorage.getItem('crafty_worker')) || ''; } catch { token = ''; } }
    if (!token) out.textContent = 'Open this page from the private link in your welcome email.';
    else post('/api/chats/inbox', { t: token }).then(({ ok, body }) => {
      if (!ok) { out.textContent = body.error || FAILED; return; }
      window.craftyNotify?.setWorker(token);
      out.textContent = body.chats.length ? '' : 'No chats yet.';
      const page = inbox.querySelector('[data-page-link]');
      page.href = body.page;
      page.hidden = false;
      body.chats.forEach((c) => {
        const li = el('li', undefined, 'rv-item');
        const a = el('a', `Chat with ${c.other}`);
        a.href = c.href;
        const head = el('p', undefined, 'rv-head');
        head.append(a);
        if (c.unread) head.append(el('span', 'New message', 'chip chip-o'));
        if (c.confirmDue) head.append(el('span', 'Job done? Confirm', 'chip chip-o'));
        if (c.rateDue) head.append(el('span', 'Rate them', 'chip'));
        li.append(head, el('p', c.last, 'rv-text'));
        inbox.querySelector('[data-list]').append(li);
      });
    }).catch(() => { out.textContent = FAILED; });
  }
})();
