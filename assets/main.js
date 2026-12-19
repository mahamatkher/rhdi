(() => {
  document.documentElement.classList.add('js');

  const burger = document.querySelector('.burger'), nav = document.getElementById('menu');
  const toggle = (open) => { burger.setAttribute('aria-expanded', open); nav.classList.toggle('open', open); };
  burger.addEventListener('click', () => toggle(burger.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { toggle(false); burger.focus(); }
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.header')) toggle(false); });

  // Projets : filtre par statut
  const filters = document.querySelector('.filters');
  if (filters) {
    filters.hidden = false;
    const items = [...document.querySelectorAll('[data-status]')], none = document.getElementById('no-project');
    filters.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      for (const x of filters.querySelectorAll('button')) x.setAttribute('aria-pressed', x === b);
      let shown = 0;
      for (const i of items) { i.hidden = b.value !== 'all' && i.dataset.status !== b.value; if (!i.hidden) shown++; }
      none.hidden = shown > 0;
    });
  }

  // Contact : le message est préparé dans l'application e-mail du visiteur, rien n'est envoyé ni stocké par le site
  const form = document.getElementById('contact-form');
  if (form) {
    const wanted = new URLSearchParams(location.search).get('objet');
    const opt = wanted && [...form.objet.options].find((o) => o.dataset.key === wanted);
    if (opt) form.objet.value = opt.value;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = form.dataset, v = (n) => form.elements[n].value.trim();
      const body = `${v('message')}\n\n${d.name} ${v('nom')}\n${d.mail} ${v('email')}`.replace(/\r?\n/g, '\r\n');
      const s = document.getElementById('form-status');
      s.hidden = false;
      s.focus();
      location.href = `mailto:${d.to}?subject=${encodeURIComponent(`[RHDI] ${v('objet')}`)}&body=${encodeURIComponent(body)}`;
    });
  }
})();
