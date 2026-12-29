/* Forms on the worker profile and review pages. Each posts JSON to its data-api. */
(function () {
  async function post(url, data) {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    const body = await r.json().catch(() => ({}));
    return { ok: r.ok, body };
  }
  const FAILED = 'Something went wrong. Please try again.';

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
        out.textContent = (ok ? body.message : body.error) || FAILED;
        out.classList.toggle('rv-bad', !ok);
        if (ok && body.next) {
          const a = document.createElement('a');
          a.href = body.next;
          a.textContent = ' See it on their page';
          out.append(a);
        }
        // A sent review or a published one shouldn't be sent twice; a private rating can be changed.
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
})();
