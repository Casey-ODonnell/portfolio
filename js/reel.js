// Hero carousel: cycles through the work, click arrows or swipe, click a piece to jump to it on the page
(function () {
  const reel = document.getElementById('reel');
  if (!reel) return;
  const track = document.getElementById('reel-track');
  const slides = [...track.querySelectorAll('.reel-slide')];
  const client = document.getElementById('reel-client');
  const title = document.getElementById('reel-title');
  const count = document.getElementById('reel-count');
  const bar = document.getElementById('reel-progress');
  const pauseB = document.getElementById('reel-pause');
  const DELAY = 5000;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = 0, timer = null, paused = reduced, hovering = false;

  function center() {
    const s = slides[i];
    const x = reel.clientWidth / 2 - (s.offsetLeft + s.offsetWidth / 2);
    track.style.transform = `translateX(${x}px)`;
  }

  function go(n) {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => {
      s.classList.toggle('is-active', k === i);
      s.tabIndex = k === i ? 0 : -1;
      s.setAttribute('aria-hidden', k === i ? 'false' : 'true');
    });
    const s = slides[i];
    client.textContent = s.dataset.client;
    title.textContent = s.dataset.title;
    count.textContent = String(i + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0');
    center();
    restart();
  }

  function restart() {
    clearTimeout(timer);
    bar.style.transition = 'none';
    bar.style.transform = 'scaleX(0)';
    if (paused || hovering || document.hidden) return;
    bar.offsetWidth; // reflow so the bar animates from zero
    bar.style.transition = `transform ${DELAY}ms linear`;
    bar.style.transform = 'scaleX(1)';
    timer = setTimeout(() => go(i + 1), DELAY);
  }

  function setPaused(p) {
    paused = p;
    pauseB.innerHTML = p ? '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3.5 2.2v9.6a.6.6 0 0 0 .9.5l7.6-4.8a.6.6 0 0 0 0-1L4.4 1.7a.6.6 0 0 0-.9.5z" fill="currentColor"/></svg>' : '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><rect x="2.5" y="2" width="3" height="10" rx="1" fill="currentColor"/><rect x="8.5" y="2" width="3" height="10" rx="1" fill="currentColor"/></svg>';
    pauseB.setAttribute('aria-label', p ? 'Play slideshow' : 'Pause slideshow');
    restart();
  }

  // Jump to the same image further down the page and flash it
  function jumpTo(slide) {
    const src = slide.dataset.target;
    const img = [...document.querySelectorAll('main img')].find((im) => im.getAttribute('src') === src && !im.closest('.reel'));
    if (!img) { location.hash = slide.getAttribute('href'); return; }
    img.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    img.classList.remove('spotlight');
    void img.offsetWidth;
    img.classList.add('spotlight');
    setTimeout(() => img.classList.remove('spotlight'), 2400);
  }

  slides.forEach((s, k) => {
    s.addEventListener('click', (e) => {
      e.preventDefault();
      if (k === i) jumpTo(s); else go(k);
    });
  });
  document.getElementById('reel-prev').addEventListener('click', () => go(i - 1));
  document.getElementById('reel-next').addEventListener('click', () => go(i + 1));
  pauseB.addEventListener('click', () => setPaused(!paused));

  reel.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1); }
  });

  // Hold still while someone is looking closely
  track.addEventListener('mouseenter', () => { hovering = true; restart(); });
  track.addEventListener('mouseleave', () => { hovering = false; restart(); });
  document.addEventListener('visibilitychange', restart);

  // Swipe on touch screens
  let startX = null, swiped = false;
  track.addEventListener('pointerdown', (e) => { swiped = false; if (e.pointerType !== 'mouse') startX = e.clientX; });
  track.addEventListener('pointerup', (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 40) { swiped = true; go(i + (dx < 0 ? 1 : -1)); }
  });
  // A swipe shouldn't also count as a tap on the slide
  track.addEventListener('click', (e) => { if (swiped) { e.preventDefault(); e.stopPropagation(); swiped = false; } }, true);

  addEventListener('resize', center);
  if (reduced) setPaused(true);
  go(0);
})();
