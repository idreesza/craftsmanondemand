/* The owner's chat watch page. The password stays in this tab only. */
(function () {
  const box = document.querySelector('[data-watch]');
  if (!box) return;
  const $ = (s) => box.querySelector(s);
  const out = $('[data-out]');
  const form = $('[data-unlock]');
  const KINDS = { cursing: 'Cursing', rude: 'Rude talk', adult: '18+ or 21+ content', other: 'Needs a look' };
  const el = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };
  const line = (head, text) => {
    const p = el('p');
    p.append(el('b', head + ' '), text);
    return p;
  };
  let key = '';
  try { key = sessionStorage.getItem('crafty_owner') || ''; } catch { /* private mode */ }

  const button = (label, data, style) => {
    const b = el('button', label, 'btn btn-sm ' + (style || 'btn-ghost'));
    b.type = 'button';
    b.addEventListener('click', () => {
      if (data.action === 'lock' && !confirm(label + '?')) return;
      load(data);
    });
    return b;
  };
  const lockButton = (who) =>
    who.locked
      ? button(`Let ${who.name} back in`, { action: 'unlock', workerId: who.id })
      : button(`Lock ${who.name} out`, { action: 'lock', workerId: who.id }, 'btn-orange');

  async function load(data) {
    out.textContent = 'One moment…';
    out.classList.remove('rv-bad');
    let r, body;
    try {
      r = await fetch('/api/groups/owner', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ key, ...data }) });
      body = await r.json();
    } catch {
      out.textContent = 'Something went wrong. Please try again.';
      return;
    }
    if (!r.ok) {
      out.textContent = body.error;
      out.classList.add('rv-bad');
      if (r.status === 401) { key = ''; form.hidden = false; }
      return;
    }
    try { sessionStorage.setItem('crafty_owner', key); } catch { /* private mode */ }
    form.hidden = true;
    $('[data-watcher]').textContent = body.watcher
      ? 'The automated watcher is on.'
      : 'The automated watcher is off until an AI key is added to the site. Member reports still show.';
    const list = $('[data-list]');
    list.replaceChildren(
      ...body.items.map((m) => {
        const li = el('li', undefined, 'rv-item');
        li.append(el('p', `${m.room} · ${new Date(m.at).toLocaleString('en-US')}${m.hidden ? ' · hidden' : ''}`, 'help'));
        li.append(line(m.writer.name + ':', m.text));
        if (m.flag) {
          li.append(line('Watcher:', KINDS[m.flag.kind] || 'Needs a look'), line('What happened:', m.flag.summary), line('Why:', m.flag.why));
          if (m.others.length) li.append(line('Also involved:', m.others.map((p) => p.name).join(', ')));
        }
        if (m.reports.length) li.append(line('Member reports:', m.reports.join(', ') + (m.aboutPerson ? `. About the person: ${m.aboutPerson}` : '')));
        const actions = el('p', undefined, 'p-actions');
        if (!m.hidden) actions.append(button('Remove the post', { action: 'remove', id: m.id }));
        actions.append(button('It’s fine', { action: 'fine', id: m.id }), lockButton(m.writer), ...m.others.map(lockButton));
        li.append(actions);
        return li;
      }),
    );
    const locked = $('[data-locked]');
    locked.replaceChildren();
    if (body.locked.length) {
      const actions = el('p', undefined, 'p-actions');
      actions.append(...body.locked.map(lockButton));
      locked.append(el('h2', 'Locked out', 'serif'), actions);
    }
    showIdeas(body);
    out.textContent = body.drafted === false ? 'No ideas were drafted this time. Please try again later.' : body.items.length ? '' : 'Nothing waiting for you.';
  }

  const IDEAS = { faq: 'FAQ entry', survey: 'Questionnaire', experience: 'Site experience', blog: 'Blog post' };

  function showIdeas(body) {
    const ideas = $('[data-ideas]');
    ideas.replaceChildren(el('h2', 'Ideas from the chats', 'serif'), el('p', 'Drafts only. Approving one files it here; nothing on the site changes.', 'help'));
    if (body.notesWaiting && body.watcher) {
      const actions = el('p', undefined, 'p-actions');
      actions.append(button(`Draft ideas from ${body.notesWaiting} new ${body.notesWaiting === 1 ? 'note' : 'notes'}`, { action: 'draft' }));
      ideas.append(actions);
    }
    if (!body.ideas.length) ideas.append(el('p', 'No ideas yet.', 'help'));
    const list = el('ul', undefined, 'rv-list');
    body.ideas.forEach((i) => {
      const li = el('li', undefined, 'rv-item');
      li.append(el('p', `${IDEAS[i.kind] || 'Idea'}${i.status === 'approved' ? ' · approved' : ''} · from ${i.noteCount} ${i.noteCount === 1 ? 'note' : 'notes'}`, 'help'));
      li.append(line(i.title, ''), el('p', i.body, 'rv-text'));
      const actions = el('p', undefined, 'p-actions');
      if (i.status !== 'approved') actions.append(button('Approve', { action: 'approve', ideaId: i.id }, 'btn-orange'));
      actions.append(button('Dismiss', { action: 'dismiss', ideaId: i.id }));
      li.append(actions);
      list.append(li);
    });
    ideas.append(list);

    const notes = $('[data-notes]');
    notes.replaceChildren();
    ['good', 'bad'].forEach((kind) => {
      const mine = body.notes.filter((n) => n.sentiment === kind);
      if (!mine.length) return;
      const ul = el('ul', undefined, 'rv-list');
      mine.forEach((n) => ul.append(el('li', `${n.trade}: ${n.text}`, 'rv-item')));
      notes.append(el('h2', kind === 'good' ? 'What’s good' : 'What’s not', 'serif'), ul);
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    key = form.elements.key.value;
    form.elements.key.value = '';
    load({});
  });
  if (key) load({});
})();
