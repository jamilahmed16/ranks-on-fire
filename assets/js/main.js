(() => {
  // Mobile menu
  const menuBtn = document.querySelector('.menu-toggle');
  const nav = document.getElementById('primary-nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const open = menuBtn.getAttribute('aria-expanded') !== 'true';
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      nav.classList.toggle('is-open', open);
    });
  }

  // Services dropdown: click and keyboard everywhere, hover on desktop
  const desktop = window.matchMedia('(min-width: 861px) and (hover: hover)');
  document.querySelectorAll('.has-sub').forEach((item) => {
    const btn = item.querySelector('.nav-sub-toggle');
    const set = (open) => {
      item.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    };
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    item.addEventListener('mouseenter', () => desktop.matches && set(true));
    item.addEventListener('mouseleave', () => desktop.matches && set(false));
    item.addEventListener('keydown', (e) => { if (e.key === 'Escape') { set(false); btn.focus(); } });
    document.addEventListener('click', (e) => { if (!item.contains(e.target)) set(false); });
  });

  // Footer year
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
