/* "Ask Crafty" chat helper, on every page. Plain JS in its own shadow root, so page styles
   and these styles never touch each other. Answers come from /api/chat.
   The open chat is kept in sessionStorage so it follows the visitor from page to page. */
(() => {
  if (window.__craftyChat) return;
  window.__craftyChat = true;

  const UI = {
    en: { open: 'Ask Crafty', sub: 'Automated helper', hi: 'Hi, I’m Crafty. I can help you find a pro, sign up as a worker or find your way around the site.', ph: 'Type your question or job', send: 'Send', close: 'Close chat', lang: 'Language', wait: 'Typing…', fail: 'Sorry, I couldn’t answer just now. Please try again.', note: 'Don’t type passwords or card numbers.',
      chips: { hire: 'I need a pro', join: 'I’m a worker', cost: 'What does it cost?', license: 'Licenses', areas: 'Where is Crafty?', services: 'Services', how: 'How it works', contact: 'Contact' } },
    es: { open: 'Pregúntale a Crafty', sub: 'Asistente automático', hi: 'Hola, soy Crafty. Te ayudo a encontrar un profesional, registrarte como trabajador o moverte por el sitio.', ph: 'Escribe tu pregunta o trabajo', send: 'Enviar', close: 'Cerrar chat', lang: 'Idioma', wait: 'Escribiendo…', fail: 'Lo siento, no pude responder. Inténtalo de nuevo.', note: 'No escribas contraseñas ni números de tarjeta.',
      chips: { hire: 'Necesito un profesional', join: 'Soy trabajador', cost: '¿Cuánto cuesta?', license: 'Licencias', areas: '¿Dónde están?', services: 'Servicios', how: 'Cómo funciona', contact: 'Contacto' } },
    zh: { open: '问问 Crafty', sub: '自动助手', hi: '您好，我是 Crafty。我可以帮您找师傅、注册成为工人，或在网站上找到您要的页面。', ph: '输入问题或需要做的工作', send: '发送', close: '关闭聊天', lang: '语言', wait: '正在输入…', fail: '抱歉，暂时无法回答，请再试一次。', note: '请勿输入密码或银行卡号。',
      chips: { hire: '我要找师傅', join: '我是工人', cost: '费用多少？', license: '执照', areas: '服务地区', services: '服务项目', how: '使用方法', contact: '联系我们' } },
    tl: { open: 'Tanungin si Crafty', sub: 'Awtomatikong katulong', hi: 'Hi, ako si Crafty. Matutulungan kitang maghanap ng pro, mag-sign up bilang manggagawa, o hanapin ang pahinang kailangan mo.', ph: 'I-type ang tanong o trabaho', send: 'Ipadala', close: 'Isara ang chat', lang: 'Wika', wait: 'Nagta-type…', fail: 'Pasensya, hindi ako makasagot ngayon. Subukan ulit.', note: 'Huwag mag-type ng password o numero ng card.',
      chips: { hire: 'Kailangan ko ng pro', join: 'Manggagawa ako', cost: 'Magkano?', license: 'Lisensya', areas: 'Saan ang Crafty?', services: 'Mga serbisyo', how: 'Paano gumagana', contact: 'Kontak' } },
    vi: { open: 'Hỏi Crafty', sub: 'Trợ lý tự động', hi: 'Chào bạn, tôi là Crafty. Tôi giúp bạn tìm thợ, đăng ký làm thợ hoặc tìm đúng trang trên website.', ph: 'Nhập câu hỏi hoặc việc cần làm', send: 'Gửi', close: 'Đóng trò chuyện', lang: 'Ngôn ngữ', wait: 'Đang trả lời…', fail: 'Xin lỗi, tôi chưa trả lời được. Vui lòng thử lại.', note: 'Đừng nhập mật khẩu hoặc số thẻ.',
      chips: { hire: 'Tôi cần thợ', join: 'Tôi là thợ', cost: 'Chi phí?', license: 'Giấy phép', areas: 'Khu vực', services: 'Dịch vụ', how: 'Cách hoạt động', contact: 'Liên hệ' } },
    ar: { open: 'اسأل Crafty', sub: 'مساعد آلي', hi: 'مرحبًا، أنا Crafty. أساعدك في إيجاد مختص، أو التسجيل كعامل، أو الوصول إلى الصفحة التي تريدها.', ph: 'اكتب سؤالك أو العمل المطلوب', send: 'إرسال', close: 'إغلاق المحادثة', lang: 'اللغة', wait: 'يكتب…', fail: 'عذرًا، تعذر الرد الآن. حاول مرة أخرى.', note: 'لا تكتب كلمات المرور أو أرقام البطاقات.',
      chips: { hire: 'أحتاج مختصًا', join: 'أنا عامل', cost: 'كم التكلفة؟', license: 'التراخيص', areas: 'أين تعملون؟', services: 'الخدمات', how: 'كيف يعمل', contact: 'تواصل معنا' } }
  };
  const NAMES = { en: 'English', es: 'Español', zh: '中文', tl: 'Tagalog', vi: 'Tiếng Việt', ar: 'العربية' };
  const FIRST_CHIPS = ['hire', 'join', 'cost', 'license', 'areas', 'how'];
  const KEY = 'craftyChat';

  let state = { open: false, lang: '', log: [] };
  try { state = Object.assign(state, JSON.parse(sessionStorage.getItem(KEY) || '{}')); } catch (e) {}
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };

  // Language: the one picked here, else the join page being read, else the browser's.
  const pageLang = () => {
    const m = location.pathname.match(/^\/join\/(en|es|zh|tl|vi|ar)/);
    return m && m[1];
  };
  const lang = () => {
    if (UI[state.lang]) return state.lang;
    const nav = String(navigator.language || 'en').slice(0, 2).toLowerCase();
    return pageLang() || (nav === 'fil' || nav === 'fi' ? (navigator.language.startsWith('fil') ? 'tl' : 'en') : UI[nav] ? nav : 'en');
  };

  const host = document.createElement('div');
  host.id = 'crafty-chat';
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>
    :host{all:initial}
    *{box-sizing:border-box;font-family:Figtree,system-ui,-apple-system,"Segoe UI",sans-serif}
    [hidden]{display:none!important}
    button,input,select{font:inherit;color:inherit}
    button{cursor:pointer}
    :focus-visible{outline:3px solid #cf5b28;outline-offset:2px}
    .launch{position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:2147483000;display:flex;align-items:center;gap:8px;min-height:52px;padding:10px 18px;border:2px solid #fff;border-radius:99px;background:#1f5137;color:#fff;font-weight:700;font-size:16px;box-shadow:0 8px 24px rgba(22,35,27,.3)}
    .launch svg{width:22px;height:22px;flex:none}
    .panel{position:fixed;right:16px;bottom:16px;z-index:2147483000;display:flex;flex-direction:column;width:min(380px,calc(100vw - 32px));height:min(580px,calc(100dvh - 32px));background:#fbf6ee;color:#16231b;border:1px solid #cfdccf;border-radius:18px;box-shadow:0 18px 50px rgba(22,35,27,.28);overflow:hidden;font-size:15px;line-height:1.5}
    header{display:flex;align-items:center;gap:8px;padding:10px 12px;background:#1f5137;color:#fff}
    header .who{flex:1;min-width:0}
    header b{display:block;font-size:17px}
    header small{display:block;font-size:12px;opacity:.85}
    select{max-width:110px;min-height:36px;border:1px solid rgba(255,255,255,.5);border-radius:8px;background:#163c28;color:#fff;font-size:13px}
    .x{width:40px;height:40px;border:0;border-radius:8px;background:transparent;color:#fff;font-size:24px;line-height:1}
    .log{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:12px;display:flex;flex-direction:column;gap:8px}
    .msg{max-width:88%;padding:9px 12px;border-radius:14px;white-space:pre-wrap;overflow-wrap:anywhere}
    .bot{align-self:flex-start;background:#fff;border:1px solid #e3e8e3;border-end-start-radius:4px}
    .me{align-self:flex-end;background:#1f5137;color:#fff;border-end-end-radius:4px}
    .links,.chips{display:flex;flex-wrap:wrap;gap:6px}
    .links a{display:inline-flex;align-items:center;min-height:40px;padding:7px 12px;border-radius:10px;background:#cf5b28;color:#fff;font-weight:700;font-size:14px;text-decoration:none}
    .chips button{min-height:36px;padding:5px 12px;border:1.5px solid #1f5137;border-radius:99px;background:#fff;color:#1f5137;font-weight:600;font-size:13.5px}
    .wait{color:#46554b;font-size:13px}
    form{display:flex;gap:8px;padding:10px 12px 4px;border-top:1px solid #e3e8e3;background:#fff}
    input{flex:1;min-width:0;min-height:44px;padding:8px 12px;border:1px solid #cfdccf;border-radius:10px;background:#fff;color:#16231b;font-size:16px}
    .send{min-height:44px;padding:8px 14px;border:0;border-radius:10px;background:#cf5b28;color:#fff;font-weight:700}
    .note{margin:0;padding:2px 12px calc(8px + env(safe-area-inset-bottom));background:#fff;color:#46554b;font-size:11.5px}
    @media(max-width:520px){
      .launch{right:10px;bottom:calc(10px + env(safe-area-inset-bottom));min-height:46px;padding:8px 14px;font-size:14px}
      .panel{right:0;left:0;bottom:0;width:100%;height:85dvh;border-radius:18px 18px 0 0}
    }
    @media print{.launch,.panel{display:none}}
  </style>
  <button type="button" class="launch" aria-haspopup="dialog">
    <svg aria-hidden="true" viewBox="0 0 40 40"><path d="M5 19 20 6l15 13" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 17v17h20V17" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linejoin="round"/><circle cx="20" cy="23" r="4" fill="currentColor"/></svg>
    <span></span>
  </button>
  <section class="panel" role="dialog" aria-label="Crafty" hidden>
    <header><div class="who"><b>Crafty</b><small></small></div><select></select><button type="button" class="x">×</button></header>
    <div class="log" role="log" aria-live="polite"></div>
    <form><input maxlength="500" autocomplete="off" enterkeyhint="send"><button type="submit" class="send"></button></form>
    <p class="note"></p>
  </section>`;

  const $ = s => root.querySelector(s);
  const launch = $('.launch'), panel = $('.panel'), log = $('.log'), input = $('input'), select = $('select');
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };
  for (const [code, name] of Object.entries(NAMES)) {
    const o = el('option', '', name);
    o.value = code;
    select.append(o);
  }

  let busy = false;
  const safeHref = h => typeof h === 'string' && ((h[0] === '/' && h[1] !== '/' && h[1] !== '\\') || h === 'mailto:hello@craftsmanondemand.com');

  function draw() {
    const l = lang(), t = UI[l];
    launch.querySelector('span').textContent = t.open;
    launch.hidden = state.open;
    panel.hidden = !state.open;
    panel.lang = l === 'zh' ? 'zh-Hans' : l;
    panel.dir = l === 'ar' ? 'rtl' : 'ltr';
    $('small').textContent = t.sub;
    $('.send').textContent = t.send;
    $('.x').setAttribute('aria-label', t.close);
    select.setAttribute('aria-label', t.lang);
    select.value = l;
    input.placeholder = t.ph;
    input.setAttribute('aria-label', t.ph);
    $('.note').textContent = t.note;

    log.textContent = '';
    log.append(el('div', 'msg bot', t.hi));
    for (const m of state.log) {
      const bubble = el('div', 'msg ' + (m.role === 'user' ? 'me' : 'bot'), m.text);
      bubble.dir = 'auto'; // earlier messages may be in another language
      log.append(bubble);
      if (m.links && m.links.length) {
        const row = el('div', 'links');
        for (const link of m.links) {
          if (!safeHref(link.href)) continue;
          const a = el('a', '', link.label);
          a.href = link.href;
          // On a phone the chat covers the page, so close it to show where the link went.
          a.addEventListener('click', () => { if (matchMedia('(max-width:520px)').matches) { state.open = false; save(); draw(); } });
          row.append(a);
        }
        log.append(row);
      }
    }
    if (busy) log.append(el('div', 'wait', t.wait));
    else {
      const last = state.log[state.log.length - 1];
      const ids = last ? last.chips || [] : FIRST_CHIPS;
      const row = el('div', 'chips');
      for (const id of ids) {
        if (!t.chips[id]) continue;
        const b = el('button', '', t.chips[id]);
        b.type = 'button';
        b.addEventListener('click', () => ask(t.chips[id], id));
        row.append(b);
      }
      log.append(row);
    }
    // Show the start of the newest answer.
    const bots = log.querySelectorAll('.bot, .me');
    const newest = bots[bots.length - 1];
    log.scrollTop = state.log.length ? newest.offsetTop - log.offsetTop - 60 : 0;
  }

  async function ask(text, topic) {
    text = String(text || '').trim().slice(0, 500);
    if (!text || busy) return;
    const history = state.log.slice(-6).map(m => ({ role: m.role, text: m.text }));
    state.log.push({ role: 'user', text });
    busy = true; save(); draw();
    let answer;
    try {
      const r = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, topic, locale: lang(), history }) });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const d = await r.json();
      answer = { role: 'assistant', text: String(d.reply), links: d.links || [], chips: d.chips || [] };
    } catch (e) {
      answer = { role: 'assistant', text: UI[lang()].fail, links: [], chips: FIRST_CHIPS };
    }
    busy = false;
    state.log.push(answer);
    state.log = state.log.slice(-30);
    save(); draw();
  }

  const show = on => {
    state.open = on; save(); draw();
    if (on && !matchMedia('(pointer:coarse)').matches) input.focus();
    else if (!on) launch.focus();
  };
  launch.addEventListener('click', () => show(true));
  $('.x').addEventListener('click', () => show(false));
  panel.addEventListener('keydown', e => { if (e.key === 'Escape') show(false); });
  select.addEventListener('change', () => { state.lang = select.value; save(); draw(); });
  $('form').addEventListener('submit', e => { e.preventDefault(); const v = input.value; if (!busy) { input.value = ''; ask(v); } });

  const mount = () => { document.body.append(host); draw(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();

// On-site notifications for customer and worker chats (see crafty-notify.js).
if (!window.craftyNotify && !document.querySelector('script[src="/crafty-notify.js"]')) {
  const s = document.createElement('script');
  s.src = '/crafty-notify.js';
  document.head.append(s);
}
