/*
 * On-site notifications for chats and ratings. Runs on every page, and does
 * nothing unless this browser holds a chat key or a worker key. No emails.
 */
(function () {
  if (window.craftyNotify) return;
  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
  const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode */ } };

  window.craftyNotify = {
    addChat(token) {
      const id = token.split('.')[0];
      write('crafty_chats', [token, ...read('crafty_chats', []).filter((t) => t.split('.')[0] !== id)].slice(0, 10));
    },
    setWorker(token) { write('crafty_worker', token); },
    show,
    check,
  };

  // A worker who just verified their email arrives with their key in the address.
  const key = /^#k=([\w.-]+)$/.exec(location.hash);
  if (key && location.pathname === '/verify-email') {
    write('crafty_worker', key[1]);
    history.replaceState(null, '', location.pathname + location.search);
  }

  let bar;
  function show(notices) {
    bar?.remove();
    bar = null;
    if (!notices.length) return;
    bar = document.createElement('div');
    bar.setAttribute('role', 'status');
    bar.style.cssText = 'position:sticky;top:0;z-index:2147482000;background:#fbeee5;border-bottom:2px solid #cf5b28;padding:8px 16px;display:grid;gap:4px;font:600 15px/1.4 system-ui,sans-serif;color:#16231b';
    notices.slice(0, 3).forEach((n) => {
      const a = document.createElement('a');
      a.href = n.href;
      a.textContent = '🔔 ' + n.text + ' · Open →';
      a.style.cssText = 'color:#16231b;text-decoration:none;min-height:32px;display:flex;align-items:center';
      bar.append(a);
    });
    document.body.prepend(bar);
  }

  async function check() {
    const chats = read('crafty_chats', []);
    const worker = read('crafty_worker', '');
    if ((!chats.length && !worker) || document.hidden) return;
    try {
      const r = await fetch('/api/chats/notices', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chats, worker }) });
      const body = await r.json();
      // Nothing to announce about the page already open.
      show((body.notices || []).filter((n) => n.href !== location.pathname + location.hash));
    } catch { /* try again next time */ }
  }

  // The chat page calls check() itself once it has marked the chat as read.
  if (!location.pathname.startsWith('/chat')) check();
  else if (location.pathname === '/chats') setTimeout(check, 1500);
  setInterval(check, 45000);
})();
