// Show a placeholder instead of a broken image if a photo file is missing
document.querySelectorAll('img').forEach((img) => {
  const mark = () => img.classList.add('is-missing');
  if (img.complete && img.naturalWidth === 0 && img.src) mark();
  img.addEventListener('error', mark);
});

// Click a work photo to see it with its details; click a writing card to read the full piece
(function () {
  const dlg = document.getElementById('viewer');
  if (!dlg) return; // only work sample pages have the image viewer
  const body = document.getElementById('v-body');
  const where = document.getElementById('v-where');
  const prevB = document.getElementById('v-prev');
  const nextB = document.getElementById('v-next');
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const list = [];
  let idx = -1;

  // Wrap every work image (not the About photos) in a button
  document.querySelectorAll('main img').forEach((img) => {
    if (img.closest('#about, .reel')) return;
    const stem = img.getAttribute('src').replace(/^.*\//, '').replace(/\.\w+$/, '');
    const key = ALIAS[stem] || stem;
    if (!DETAILS[key]) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'zoom';
    b.dataset.key = key;
    b.dataset.src = img.getAttribute('src');
    b.dataset.alt = img.alt;
    b.setAttribute('aria-label', 'Details: ' + DETAILS[key].title);
    img.replaceWith(b);
    b.appendChild(img);
    b.addEventListener('click', () => showPhoto(list.indexOf(b)));
    list.push(b);
  });

  function open() {
    if (!dlg.open) { dlg.showModal(); document.body.classList.add('locked'); }
    body.scrollTop = 0;
  }

  function showPhoto(i) {
    idx = i;
    const b = list[i];
    const d = DETAILS[b.dataset.key];
    where.textContent = d.where;
    body.innerHTML = `<div class="detail"><div class="pic"><img src="${b.dataset.src}" alt="${esc(b.dataset.alt)}"></div>
      <div class="txt"><p class="kicker">${esc(d.kicker)}</p><h2>${esc(d.title)}</h2>
      ${d.body.map((p) => `<p>${esc(p)}</p>`).join('')}
      <dl>${d.facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl></div></div>`;
    prevB.hidden = nextB.hidden = false;
    open();
  }

  function showArticle(id) {
    const t = document.getElementById('a-' + id);
    if (!t) return;
    idx = -1;
    where.textContent = 'Writing';
    body.innerHTML = '';
    const art = document.createElement('article');
    art.className = 'reader';
    art.appendChild(t.content.cloneNode(true));
    body.appendChild(art);
    prevB.hidden = nextB.hidden = true;
    open();
  }

  document.querySelectorAll('[data-read]').forEach((card) => {
    card.addEventListener('click', (e) => { if (!e.target.closest('a')) showArticle(card.dataset.read); });
  });
  prevB.addEventListener('click', () => showPhoto((idx - 1 + list.length) % list.length));
  nextB.addEventListener('click', () => showPhoto((idx + 1) % list.length));
  document.getElementById('v-close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => document.body.classList.remove('locked'));
  dlg.addEventListener('keydown', (e) => {
    if (idx < 0) return;
    if (e.key === 'ArrowRight') nextB.click();
    if (e.key === 'ArrowLeft') prevB.click();
  });
})();
