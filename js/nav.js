// Work Samples dropdown in the top bar: opens on hover (desktop) or click/tap, closes on Escape or click outside
(function () {
  const drop = document.querySelector('.nav-drop');
  if (!drop) return;
  const btn = drop.querySelector('.nav-drop-btn');

  function set(open) {
    drop.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  }

  btn.addEventListener('click', () => set(!drop.classList.contains('open')));
  document.addEventListener('click', (e) => { if (!drop.contains(e.target)) set(false); });
  drop.addEventListener('focusout', (e) => { if (!drop.contains(e.relatedTarget)) set(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drop.classList.contains('open')) { set(false); btn.focus(); }
  });
  // Close after picking a link to a section on this same page
  drop.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => set(false)));
})();
