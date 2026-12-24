{
  const $ = (q, el = document) => el.querySelector(q);
  const $$ = (q, el = document) => [...el.querySelectorAll(q)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;

  // Animals page: [file name in img/animals, label]
  const cast = [
    ['longhorn', 'Longhorn'], ['bison', 'Bison'], ['zebra', 'Zebra'], ['mule', 'Mule'],
    ['water-buffalo', 'Water buffalo'], ['alpaca', 'Alpaca'], ['bongo', 'Bongo'], ['axis', 'Axis'],
    ['blackbuck', 'Blackbuck'], ['eland', 'Eland'], ['springbok', 'Springbok'], ['emu', 'Emu'],
    ['nyala', 'Nyala'], ['scimbok', 'Scimbok'], ['kudu', 'Kudu'], ['arabian-oryx', 'Arabian oryx'],
    ['addax', 'Addax'], ['ostrich', 'Ostrich'], ['scimitar-oryx', 'Scimitar oryx'], ['wildebeest', 'Wildebeest'],
    ['thomson-gazelle', 'Thomson gazelle'], ['gemsbok', 'Gemsbok'], ['giraffe', 'Giraffe'], ['mini-mule', 'Mini mule'],
    ['miniature-pony', 'Miniature pony'], ['brahman-cow', 'Brahman cow'], ['zonkey', 'Z-Donk or Zonkey'],
  ];
  $('#cast').innerHTML = cast.map(([f, n]) => `<li><img src="img/animals/${f}.webp" alt="" loading="lazy"><h4>${n}</h4></li>`).join('');

  // Wavy scrolling headlines
  const NS = 'http://www.w3.org/2000/svg';
  const waves = $$('.wave').map((el, i) => {
    let d = 'M-1400 130', x = -1400;
    for (let k = 0; k < 9; k++, x += 350) d += ` q175 ${k % 2 ? 100 : -100} 350 0`;
    el.innerHTML = `<svg viewBox="0 0 1400 260" role="heading" aria-level="2" aria-label="${el.dataset.text}"><path id="wv${i}" d="${d}" fill="none"/><text aria-hidden="true"><textPath href="#wv${i}"></textPath></text></svg>`;
    const tp = $('textPath', el), unit = el.dataset.text.toUpperCase() + '\u00a0\u00a0';
    tp.textContent = unit.repeat(8);
    return { el, tp, unit, w: 0, off: 0 };
  });
  const drawWaves = dt => {
    for (const v of waves) {
      if (!v.el.offsetParent) continue;
      if (!v.w) {
        v.w = v.tp.getComputedTextLength() / 8;
        if (!v.w) continue;
      }
      v.off = (v.off + dt * .05) % v.w;
      v.tp.setAttribute('startOffset', -v.off);
    }
  };
  let last = 0;
  const tick = t => { drawWaves(Math.min(t - last, 60)); last = t; requestAnimationFrame(tick); };
  document.fonts?.ready.then(() => waves.forEach(v => v.w = 0));
  if (!still) requestAnimationFrame(tick);

  // Hero video
  const vid = $('#herovid'), vb = $('#vidbtn');
  let paused = still;
  const playHero = () => {
    if (!paused && vid.offsetParent) vid.play().catch(() => {}); else vid.pause();
    vb.textContent = paused ? 'Play video' : 'Pause video';
  };
  vb.addEventListener('click', () => { paused = !paused; playHero(); });

  // Pages: the address after # picks the page
  const pages = $$('[data-page]'), html = document.body;
  const show = first => {
    const want = location.hash.slice(1);
    const page = pages.find(p => p.dataset.page === want) || pages[0];
    pages.forEach(p => p.hidden = p !== page);
    html.classList.toggle('solid', page.classList.contains('pad'));
    closeMenu();
    $$('nav a').forEach(a => {
      if (a.getAttribute('href') === '#' + page.dataset.page) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    playHero();
    drawWaves(0);
    if (!first) { scrollTo(0, 0); $('#content').focus({ preventScroll: true }); }
  };

  // Menu
  const menu = $('#menu'), stay = $('#stay');
  const setMenu = open => { root.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); menu.textContent = open ? 'Close' : 'Menu'; };
  const closeMenu = () => { setMenu(false); stay.open = false; };
  menu.addEventListener('click', () => setMenu(!root.classList.contains('open')));
  addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  document.addEventListener('click', e => {
    if (!stay.contains(e.target)) stay.open = false;
    const a = e.target.closest('nav a[href^="#"], .logo');
    if (a) closeMenu();
  });
  $('#skip').addEventListener('click', e => { e.preventDefault(); $('#content').focus(); });

  // Photo and review scrollers
  for (const r of $$('.reel')) {
    const t = $('.track', r);
    const go = dir => {
      const step = t.children[1].offsetLeft - t.children[0].offsetLeft, max = t.scrollWidth - t.clientWidth;
      let to = t.scrollLeft + dir * step;
      if (dir > 0 && t.scrollLeft >= max - 4) to = 0;
      if (dir < 0 && t.scrollLeft <= 4) to = max;
      t.scrollTo({ left: to, behavior: still ? 'auto' : 'smooth' });
    };
    $('.prev', r).addEventListener('click', () => go(-1));
    $('.next', r).addEventListener('click', () => go(1));
    t.addEventListener('keydown', e => {
      const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (d) { e.preventDefault(); go(d); }
    });
  }

  // Contact form: writes an email for the visitor to send
  const val = id => $(id).value.trim();
  $('#cform').addEventListener('submit', e => {
    e.preventDefault();
    const name = `${val('#c-first')} ${val('#c-last')}`;
    const body = `Name: ${name}\nEmail: ${val('#c-email')}\nPhone: ${val('#c-phone') || 'Not given'}\n\n${val('#c-msg')}`;
    $('#ctext').textContent = body;
    $('#cmail').href = `mailto:support@saddlerocksafaris.com?subject=${encodeURIComponent('Website question from ' + name)}&body=${encodeURIComponent(body)}`;
    $('#cout').hidden = false;
  });
  $('#ccopy').addEventListener('click', async e => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText($('#ctext').textContent); b.textContent = 'Copied'; }
    catch { b.textContent = 'Select the text above to copy'; }
  });

  addEventListener('hashchange', () => show(false));
  show(true);
}
