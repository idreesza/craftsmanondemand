/* Worker group chats: the list of a worker's chats, one open chat, and the example. */
(function () {
  const box = document.querySelector('[data-groups]');
  if (!box) return;
  const $ = (s) => box.querySelector(s);
  const out = $('[data-out]');
  const list = $('[data-messages]');
  const send = $('[data-send]');
  const note = $('[data-room-note]');
  const FAILED = 'Something went wrong. Please try again.';
  const el = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };
  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
  const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode */ } };
  const say = (text, bad) => { out.textContent = text; out.classList.toggle('rv-bad', !!bad); };

  const REASONS = [['cursing', 'Cursing'], ['adult', '18+ or 21+ content'], ['rude', 'Rude talk or troubling someone'], ['spam', 'Ads or spam'], ['other', 'Something else']];

  // The form that opens under a post. `done` sends it and says whether it worked.
  function reportForm(li, button, done) {
    if (li.querySelector('form')) return;
    const form = el('form', undefined, 'gc-report');
    const set = el('fieldset');
    set.append(el('legend', 'What’s wrong?'));
    REASONS.forEach(([value, label]) => {
      const row = el('label');
      const input = el('input');
      Object.assign(input, { type: 'radio', name: 'reason', value, required: true });
      row.append(input, label);
      set.append(row);
    });
    const person = el('label');
    const check = el('input');
    Object.assign(check, { type: 'checkbox', name: 'person' });
    person.append(check, 'Report this person too, not only the post');
    const send = el('button', 'Send report', 'btn btn-orange btn-sm');
    send.type = 'submit';
    const cancel = el('button', 'Cancel', 'btn btn-ghost btn-sm');
    cancel.type = 'button';
    const close = () => { form.remove(); button.hidden = false; };
    cancel.addEventListener('click', close);
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      send.disabled = true;
      if (await done({ reason: form.elements.reason.value, person: check.checked })) {
        close();
        button.textContent = 'Reported';
        button.disabled = true;
      } else send.disabled = false;
    });
    form.append(set, person, send, cancel);
    li.append(form);
    button.hidden = true;
  }

  function message(m, actions) {
    const li = el('li', undefined, m.mine ? 'mine' : '');
    li.dataset.id = m.id;
    const when = m.at ? new Date(m.at).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : '';
    li.append(el('span', `${m.mine ? 'You' : m.from}${when ? ' · ' + when : ''}`, 'gc-from'), el('span', m.text));
    const act = el('button', m.mine ? 'Delete' : 'Report', 'gc-act');
    act.type = 'button';
    act.addEventListener('click', () => actions(m, li, act));
    li.append(act);
    return li;
  }

  // Standard emoji only, all family friendly: a funny set, and one for each trade group.
  const FUNNY = '😂 🤣 😅 😎 🤦 🙃 🫠 😮‍💨 🤯 🐌 🦸 🙌 👀 🎉 🔨🤕 ☕😴 📏📏✂️ 💸😅';
  const TRADE_EMOJI = {
    handyman: '🧰 🔨 🪛 🔩 📏 🪜',
    carpenters: '🪚 🔨 📏 🪵 🪑 🚪',
    painters: '🎨 🖌️ 🪣 🪜 🌈 🏠',
    flooring: '🧱 📐 📏 🪵 🧽 👟',
    builders: '🏗️ 🏠 📐 🧱 👷 🔨',
    concrete: '🧱 🪨 🚧 👷 🛣️ 📏',
    roofing: '🏠 🪜 🌧️ ☀️ 🔨 🍂',
    'windows-doors': '🚪 🪟 🔑 📏 🪛 ✨',
    'fence-deck': '🪵 🔨 🏡 📏 🪚 🌳',
    'garage-door': '🚗 🏠 🔧 ⚙️ 🔩 🪜',
    appliance: '🧺 🧊 🔌 ⚙️ 🔧 🌡️',
    welders: '🔥 🥽 ⚙️ 🔩 🛠️ 🧯',
    plumbers: '🚰 🔧 🪠 🚿 🚽 💧',
    electricians: '⚡ 💡 🔌 🔋 ☀️ 🧯',
    hvac: '❄️ 🔥 🌡️ 💨 🥵 🥶',
    locksmiths: '🔑 🔐 🔒 🗝️ 🚗 🚪',
    security: '🚨 📹 🔔 🧯 🛡️ 👀',
    pest: '🐜 🪳 🐀 🐝 🦝 🕷️',
    yard: '🌱 🌳 ✂️ 🍂 🌻 🚜',
    pools: '🏊 💧 🌞 🧪 🛟 🐸',
    cleaners: '🧽 🧹 🪣 🧼 ✨ 🧴',
    movers: '📦 🚚 🛋️ 🎹 🪜 💪',
    hauling: '🚛 🛻 🗑️ ♻️ 📦 🧹',
    drivers: '🚚 🛻 🛣️ ⛽ 🗺️ 📍',
    mechanics: '🔧 🚗 🛞 🏍️ ⚙️ 🛥️',
    detailing: '🚘 ✨ 🧽 🪟 💎 🎨',
    devices: '📱 💻 🔋 🔌 🖨️ 🛠️',
    networking: '📡 📺 📶 🔌 💻 🪜',
    signs: '🪧 🖨️ 🎨 📐 🔤 ✂️',
    makers: '🧵 🪡 🎨 🏺 💍 ✂️',
    events: '🎉 🎈 📸 🎧 🎂 🎤',
    beauty: '✂️ 💇 💅 💄 🪞 🧖',
    lessons: '📚 ✏️ 🎸 🏋️ 🧘 🧠',
    pets: '🐶 🐱 🐾 🦴 🐠 🐴',
    other: '🛠️ ⭐ 🤝 📋 💼 🗂️',
  };

  // A button beside the message box that opens the emoji for the chat you're in.
  const input = send.elements.text;
  const panel = el('div', undefined, 'gc-emoji');
  panel.hidden = true;
  const opener = el('button', '😀', 'gc-emoji-open');
  opener.type = 'button';
  opener.setAttribute('aria-label', 'Add an emoji');
  opener.setAttribute('aria-expanded', 'false');
  function closeEmoji() {
    panel.hidden = true;
    opener.setAttribute('aria-expanded', 'false');
  }
  function insert(emoji) {
    if (input.value.length + emoji.length > input.maxLength) return;
    input.setRangeText(emoji, input.selectionStart, input.selectionEnd, 'end');
  }
  // `group` is the start of the chat's name, such as "movers" in "movers.19100".
  function setEmoji(group, label) {
    panel.replaceChildren();
    [[label, TRADE_EMOJI[group] || TRADE_EMOJI.other], ['Funny', FUNNY]].forEach(([head, set]) => {
      const row = el('div', undefined, 'gc-emoji-row');
      row.append(el('span', head, 'help'));
      set.split(' ').forEach((emoji) => {
        const b = el('button', emoji);
        b.type = 'button';
        b.addEventListener('click', () => insert(emoji));
        row.append(b);
      });
      panel.append(row);
    });
  }
  opener.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    opener.setAttribute('aria-expanded', String(!panel.hidden));
  });
  send.insertBefore(opener, send.querySelector('button[type=submit]'));
  send.after(panel);
  send.addEventListener('submit', closeEmoji);

  if (box.dataset.demo) return demo();

  const token = read('crafty_worker', '');
  if (!token) {
    say('Group chats are for signed-up Crafty workers. Join free, or open the private “your messages” link in your welcome email, then come back.', true);
    const join = el('a', ' Join free');
    join.href = '/join';
    out.append(join);
    return;
  }

  async function post(url, data) {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ t: token, ...data }) });
    const body = await r.json().catch(() => ({}));
    return { ok: r.ok, body };
  }

  let current = '';
  let timer;

  async function showList() {
    $('[data-room]').hidden = true;
    $('[data-title]').textContent = 'Group chats';
    $('[data-intro]').hidden = false;
    const ul = $('[data-list]');
    const { ok, body } = await post('/api/groups', {});
    if (current) return;
    ul.replaceChildren();
    if (!ok) return say(body.error || FAILED, true);
    say(body.rooms.length ? '' : 'We couldn’t match your ZIP code to an area yet.');
    const seen = read('crafty_groups_seen', {});
    body.rooms.forEach((r) => {
      const li = el('li', undefined, 'rv-item');
      const head = el('p', undefined, 'rv-head');
      const a = el('a', r.name);
      a.href = '#' + r.id;
      head.append(a, el('span', `${r.workers} ${r.workers === 1 ? 'worker' : 'workers'}`, 'help'));
      if (r.lastId && seen[r.id] !== r.lastId) head.append(el('span', 'New', 'chip chip-o'));
      li.append(head, el('p', r.last || 'No messages yet. Say hello.', 'rv-text'));
      ul.append(li);
    });
  }

  async function act(m, li, button) {
    if (!m.mine) {
      return reportForm(li, button, async (why) => {
        const { ok, body } = await post('/api/groups/report', { id: m.id, ...why });
        say(ok ? body.message : body.error || FAILED, !ok);
        if (ok) load();
        return ok;
      });
    }
    if (!confirm('Delete your message?')) return;
    button.disabled = true;
    const { ok, body } = await post('/api/groups/delete', { id: m.id });
    if (!ok) { button.disabled = false; return say(body.error || FAILED, true); }
    li.remove();
  }

  async function load() {
    const room = current;
    if (!room) return;
    const { ok, body } = await post('/api/groups/messages', { room });
    if (room !== current) return;
    if (!ok) { say(body.error || FAILED, true); $('[data-room]').hidden = true; return; }
    $('[data-title]').textContent = body.name;
    // Drop what has since been deleted or hidden, then add what is new.
    const ids = new Set(body.messages.map((m) => m.id));
    list.querySelectorAll('li[data-id]').forEach((li) => { if (!ids.has(li.dataset.id)) li.remove(); });
    let added = false;
    body.messages.forEach((m) => {
      if (!list.querySelector(`[data-id="${m.id}"]`)) { list.append(message(m, act)); added = true; }
    });
    if (added) list.scrollTop = list.scrollHeight;
    note.textContent = body.messages.length ? '' : 'No messages yet. Say hello.';
    const last = body.messages[body.messages.length - 1];
    if (last) write('crafty_groups_seen', { ...read('crafty_groups_seen', {}), [room]: last.id });
  }

  function route() {
    current = location.hash.slice(1);
    clearInterval(timer);
    list.replaceChildren();
    note.textContent = '';
    say('');
    closeEmoji();
    input.value = '';
    if (!current) return showList().catch(() => say(FAILED, true));
    setEmoji(current.split('.')[0], 'Your trade');
    $('[data-list]').replaceChildren();
    $('[data-intro]').hidden = true;
    $('[data-room]').hidden = false;
    load().catch(() => say(FAILED, true));
    timer = setInterval(() => { if (!document.hidden) load().catch(() => {}); }, 6000);
  }

  send.addEventListener('submit', async (e) => {
    e.preventDefault();
    const button = send.querySelector('button');
    button.disabled = true;
    try {
      const { ok, body } = await post('/api/groups/send', { room: current, text: send.elements.text.value });
      say(ok ? '' : body.error || FAILED, !ok);
      if (ok) { send.elements.text.value = ''; await load(); }
    } catch {
      say(FAILED, true);
    }
    button.disabled = false;
  });
  addEventListener('hashchange', route);
  route();

  // The example: made-up messages held in this page only.
  function demo() {
    const owner = $('[data-owner]');
    let n = 0;
    let reported;
    const add = (m) => list.append(message({ id: 'x' + n++, ...m }, demoAct));
    function demoAct(m, li, button) {
      if (m.mine) return li.remove();
      reportForm(li, button, async (why) => {
        reported = { m, li };
        say('Thanks. We’ll take a look. Three reports would hide the post.');
        owner.hidden = false;
        const reason = REASONS.find(([key]) => key === why.reason)[1];
        $('[data-owner-text]').textContent = `${m.from} wrote: “${m.text}” Reason: ${reason}${why.person ? ', and the person was reported too' : ''}.`;
        return true;
      });
    }
    function start() {
      list.replaceChildren();
      owner.hidden = true;
      say('');
      add({ from: 'Example A.', text: 'Example message: how do you all protect a piano on stairs?' });
      add({ from: 'Example B.', text: 'Example message: a stair board and three people. Never two.' });
      add({ from: 'Example C.', text: 'Example of a rude message someone would report.' });
    }
    $('[data-owner-remove]').addEventListener('click', () => { reported?.li.remove(); say('The message is removed.'); });
    $('[data-owner-lock]').addEventListener('click', () => {
      list.querySelectorAll('li').forEach((li) => { if (li.querySelector('.gc-from').textContent.startsWith(reported?.m.from)) li.remove(); });
      say(`${reported?.m.from} is locked out, and their messages no longer show.`);
    });
    send.addEventListener('submit', (e) => {
      e.preventDefault();
      const value = send.elements.text.value.trim();
      // The same rule the site applies to real messages.
      if (/https?:|www\.|[a-z0-9-]\.(com|net|org|io|co|us)\b|\S@\S+\.\S|(?:\d[\s().-]{0,2}){10,}|\b\d{3}[\s.-]\d{4}\b/i.test(value)) {
        return say('Please leave out links, email addresses and phone numbers.', true);
      }
      say('');
      add({ mine: true, text: value });
      send.elements.text.value = '';
      list.scrollTop = list.scrollHeight;
    });
    $('[data-where]').addEventListener('submit', async (e) => {
      e.preventDefault();
      const q = new URLSearchParams(new FormData(e.target));
      try {
        const r = await fetch('/api/groups/where?' + q);
        const body = await r.json();
        if (!r.ok) return say(body.error || FAILED, true);
        $('[data-title]').textContent = body.name;
        setEmoji(q.get('group'), body.name.split(', ')[0]);
        closeEmoji();
        start();
        // The sample piano talk only fits movers.
        if (q.get('group') !== 'movers') { list.replaceChildren(); add({ from: 'Example A.', text: 'Example message: any tips for a first week in this area?' }); add({ from: 'Example C.', text: 'Example of a rude message someone would report.' }); }
      } catch {
        say(FAILED, true);
      }
    });
    setEmoji('movers', 'Movers');
    start();
  }
})();
