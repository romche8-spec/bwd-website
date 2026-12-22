(() => {
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('nav');
  document.documentElement.classList.add('js');
  btn.hidden = false;
  const setMenu = (open) => { btn.setAttribute('aria-expanded', String(open)); nav.classList.toggle('open', open); };
  btn.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); btn.focus(); }
  });

  const form = document.querySelector('.brief');

  // The mobile action bar repeats the hero buttons and would cover the form's own, so it leaves while either is on screen.
  const bar = document.querySelector('.bar');
  if ('IntersectionObserver' in window) {
    const seen = new Set();
    const watch = new IntersectionObserver((entries) => {
      for (const e of entries) seen[e.isIntersecting ? 'add' : 'delete'](e.target);
      bar.classList.toggle('away', seen.size > 0);
    });
    for (const el of [document.querySelector('main .actions'), form]) if (el) watch.observe(el);
  }
  if (!form) return;

  const s = JSON.parse(form.dataset.strings);
  const steps = [...form.querySelectorAll('.step')];
  const progress = form.querySelector('.progress');
  const back = form.querySelector('[data-back]');
  const next = form.querySelector('[data-next]');
  const send = form.querySelector('[data-send]');
  const done = form.querySelector('.done');
  const moves = form.querySelector('.moves');
  let step = 0;
  let sentCopy = '';
  form.noValidate = true;

  const show = (n, focus = true) => {
    step = n;
    steps.forEach((el, i) => { el.hidden = i !== n; });
    progress.hidden = false;
    progress.textContent = s.stepOf.replace('{n}', n + 1);
    form.dataset.step = n + 1;
    back.hidden = n === 0;
    next.hidden = n === steps.length - 1;
    send.hidden = n !== steps.length - 1;
    if (focus) steps[n].querySelector('legend').focus();
  };

  const fail = (name, message) => {
    const err = document.getElementById(`e-${name}`);
    const input = document.getElementById(`f-${name}`);
    err.textContent = message || '';
    err.hidden = !message;
    if (input) input.setAttribute('aria-invalid', String(Boolean(message)));
    return !message;
  };
  const value = (name) => String(new FormData(form).get(name) || '').trim();
  const rules = {
    service: () => fail('service', value('service') ? '' : s.errService),
    name: () => fail('name', value('name') ? '' : s.errName),
    phone: () => {
      const digits = value('phone').replace(/\D/g, '');
      return fail('phone', digits.length >= 9 && digits.length <= 15 ? '' : s.errPhone);
    },
    email: () => fail('email', !value('email') || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value('email')) ? '' : s.errEmail),
  };
  const perStep = [['service'], [], ['name', 'phone', 'email']];
  const valid = (n) => {
    const bad = perStep[n].filter((k) => !rules[k]());
    const first = bad[0] && document.getElementById(`f-${bad[0]}`);
    if (first) first.focus();
    return !bad.length;
  };
  form.addEventListener('change', (e) => {
    const err = document.getElementById(`e-${e.target.name}`);
    if (err && !err.hidden) rules[e.target.name]();
  });

  next.addEventListener('click', () => { if (valid(step)) show(step + 1); });
  back.addEventListener('click', () => show(step - 1));

  const message = () => {
    const lines = Object.entries(s.msg).filter(([k]) => value(k)).map(([k, label]) => `${label}${s.colon}${value(k)}`);
    return `${s.hello}\n\n${lines.join('\n')}`;
  };

  // Best effort copy through Netlify Forms. WhatsApp stays the main route, so a failure here is silent.
  const saveCopy = async (body) => {
    if (!form.getAttribute('action') || body === sentCopy) return;
    try {
      const res = await fetch(form.getAttribute('action'), { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body, keepalive: true });
      if (res.ok) { sentCopy = body; done.querySelector('.saved').hidden = false; }
    } catch { /* offline or forms not enabled */ }
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // Enter in an early step moves forward instead of sending.
    if (step < steps.length - 1) { next.click(); return; }
    if (!valid(step)) return;
    const text = message();
    const link = `https://wa.me/${s.wa}?text=${encodeURIComponent(text)}`;
    done.querySelector('pre').textContent = text;
    done.querySelector('[data-open]').href = link;
    done.querySelector('.saved').hidden = true;
    window.open(link, '_blank', 'noopener');
    saveCopy(new URLSearchParams(new FormData(form)).toString());
    steps[step].hidden = true;
    moves.hidden = true;
    progress.hidden = true;
    done.hidden = false;
    done.querySelector('h3').focus();
  });

  form.querySelector('[data-edit]').addEventListener('click', () => { done.hidden = true; moves.hidden = false; show(0); });
  const copy = form.querySelector('[data-copy]');
  copy.addEventListener('click', async () => {
    const pre = done.querySelector('pre');
    try {
      await navigator.clipboard.writeText(pre.textContent);
      copy.textContent = s.copied;
      setTimeout(() => { copy.textContent = s.copy; }, 3000);
    } catch {
      getSelection().selectAllChildren(pre);
    }
  });

  show(0, false);
})();
