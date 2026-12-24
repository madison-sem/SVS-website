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
  $('#cast').innerHTML = cast.map(([f, n]) => `<li><img src="img/animals/${f}.webp" alt="" loading="lazy"><span class="mono">${n}</span></li>`).join('');

  // Ranch film on the home page: plays only while it is on screen
  const vid = $('#film'), vb = $('#vidbtn');
  let paused = still, seen = false;
  const playFilm = () => {
    if (!paused && seen && vid.offsetParent) vid.play().catch(() => {}); else vid.pause();
    vb.textContent = paused ? 'Play video' : 'Pause video';
  };
  vb.addEventListener('click', () => { paused = !paused; playFilm(); });
  new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; playFilm(); }, { threshold: .2 }).observe(vid);

  // Pages: the address after # picks the page
  const pages = $$('[data-page]');
  const show = first => {
    const want = location.hash.slice(1);
    const page = pages.find(p => p.dataset.page === want) || pages[0];
    pages.forEach(p => p.hidden = p !== page);
    document.body.classList.toggle('solid', page.classList.contains('pad'));
    setMenu(false);
    $$('#nav a, .side a').forEach(a => {
      if (a.getAttribute('href') === '#' + page.dataset.page) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    playFilm();
    if (!first) { scrollTo(0, 0); $('#content').focus({ preventScroll: true }); }
  };

  // Menu
  const menu = $('#menu'), nav = $('#nav');
  const setMenu = open => {
    root.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
    for (const el of [$('header'), $('#content'), $('footer')]) el.inert = open;
  };
  menu.addEventListener('click', () => { setMenu(true); $('#close').focus(); });
  $('#close').addEventListener('click', () => { setMenu(false); menu.focus(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('open')) { setMenu(false); menu.focus(); } });
  nav.addEventListener('click', e => { if (e.target.closest('a[href^="#"]')) setMenu(false); });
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
