/* Plain JavaScript. Hash links work on GitHub Pages, in a project folder,
   and in an unzipped copy opened directly from disk. */
(() => {
  const one = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const menu = one('.menu');
  const nav = one('nav');
  const pages = all('.pane');
  const entries = all('.pubyear article');
  const search = one('#query');
  const year = one('#year');
  const kind = one('#kind');
  const simplify = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const index = entries.map(el => simplify([el.textContent,el.dataset.year,el.dataset.kind,el.querySelector('a')?.href || ''].join(' ')));
  function filter() {
    const words = simplify(search.value).split(' ');
    let count = 0;
    entries.forEach((entry,i) => {
      entry.hidden = !!((year.value && entry.dataset.year !== year.value) ||
        (kind.value && entry.dataset.kind !== kind.value) || !words.every(w => index[i].includes(w)));
      if(!entry.hidden) count++;
    });
    all('.pubyear').forEach(section => section.hidden = !section.querySelector('article:not([hidden])'));
    one('#result').textContent = count ? (count === entries.length ? count + ' entries' : count + ' of ' + entries.length + ' entries') :
      'No matches. Try another term or reset the filters.';
  }
  const filters = one('#filters');
  filters.addEventListener('submit', event => event.preventDefault());
  filters.addEventListener('input', filter);
  filters.addEventListener('change', filter);
  filters.addEventListener('reset', () => requestAnimationFrame(filter));

  function closeMenu() {menu.setAttribute('aria-expanded','false')}
  menu.addEventListener('click', () => menu.setAttribute('aria-expanded',String(menu.getAttribute('aria-expanded') !== 'true')));
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {closeMenu();menu.focus();}
  });
  document.addEventListener('click', e => {if(!e.target.closest('.bar')) closeMenu()});
  document.addEventListener('focusin',e => {if(!e.target.closest('.bar')) closeMenu()});
  nav.addEventListener('click', e => {if(e.target.closest('a')) closeMenu()});
  function showPage(focus) {
    const target = document.getElementById(location.hash.slice(1));
    const page = target?.closest('.pane') || pages[0];
    closeMenu();
    pages.forEach(p => p.hidden = p !== page);
    all('nav a').forEach(a => {
      if(a.hash === '#' + page.id) a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    });
    document.title = (page.id==='about' ? 'Burghardt Lab' : page.getAttribute('aria-label') + ' | Burghardt Lab') + ' | Keith Burghardt, UNC Charlotte';
    if (focus) page.focus({preventScroll:true});
    if (target?.matches('.pubyear article')) {
      filters.reset();filter();
      target.setAttribute('tabindex','-1');
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'center'});
    } else {window.scrollTo(0,0)}
  }
  window.addEventListener('hashchange', () => showPage(true));
  document.addEventListener('click',event => {
    const a=event.target.closest('a[href^="#"]');
    if(!a || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    if(a.classList.contains('skip')){
      event.preventDefault();
      one('main').focus();
    } else if(a.hash===location.hash) {
      event.preventDefault(); showPage(true);
    }
  });
  one('.copy').addEventListener('click',async () => {
    const field=one('.emailrow a');
    const status=one('#copy-status');
    try {
      await navigator.clipboard.writeText(field.textContent);
      status.textContent = 'Copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(field);
      const selection = window.getSelection();
      selection.removeAllRanges();selection.addRange(range);
      let copied = false;
      try {copied = document.execCommand('copy')} catch {}
      status.textContent = copied ? 'Copied' : 'Email selected. Use Copy.';
    }
    setTimeout(()=>status.textContent='',3500);
  });
  filter();showPage(false);
})();
