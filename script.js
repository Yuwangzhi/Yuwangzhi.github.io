(() => {
  const root = document.documentElement;
  const bar = document.querySelector('.topbar');
  const menu = document.getElementById('menu-toggle');
  const nav = document.getElementById('navigation');
  const lang = document.getElementById('lang-toggle');
  const theme = document.getElementById('theme-toggle');
  const systemDark = matchMedia('(prefers-color-scheme: dark)');
  const filters = document.querySelector('.filters');
  const emailCopy = document.querySelector('[data-copy-target="email-address"]');
  const toast = document.getElementById('toast');
  const localize = (en, zh) => root.dataset.lang === 'zh' ? zh : en;

  document.getElementById('year').textContent = new Date().getFullYear();

  function save(key, value) {
    try { localStorage.setItem(key, value); } catch {}
  }

  function syncLabels() {
    document.title = localize('Wangzhi Yu (余望之) · Tongji University', '余望之 (Wangzhi Yu) · 同济大学');
    nav.setAttribute('aria-label', localize('Main', '主导航'));
    menu.setAttribute('aria-label', localize('Menu', '菜单'));
    theme.setAttribute('aria-label', localize('Dark mode', '深色模式'));
    filters.setAttribute('aria-label', localize('Filter publications', '筛选论文'));
    emailCopy.setAttribute('aria-label', localize('Copy email address', '复制邮箱地址'));
    emailCopy.title = emailCopy.getAttribute('aria-label');
  }

  lang.addEventListener('click', () => {
    const next = localize('zh', 'en');
    root.dataset.lang = next;
    root.lang = next === 'zh' ? 'zh-CN' : 'en';
    save('wy_lang', next);
    const url = new URL(location.href);
    if (url.protocol !== 'file:' && url.searchParams.has('lang')) {
      url.searchParams.set('lang', next);
      history.replaceState(null, '', url);
    }
    syncLabels();
  });
  syncLabels();

  function syncTheme() {
    if (root.hasAttribute('data-system-theme')) {
      root.dataset.theme = systemDark.matches ? 'dark' : 'light';
    }
    theme.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
  }
  systemDark.addEventListener('change', syncTheme);
  theme.addEventListener('click', () => {
    delete root.dataset.systemTheme;
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    save('wy_theme', root.dataset.theme);
    syncTheme();
  });
  syncTheme();

  function setMenu(open) {
    bar.classList.toggle('is-open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.querySelector('path').setAttribute('d', open ? 'M5 5l14 14M5 19 19 5' : 'M3 8.5h18M3 15.5h18');
  }
  menu.addEventListener('click', () => {
    const open = !bar.classList.contains('is-open');
    setMenu(open);
    if (open) nav.querySelector('a').focus({ preventScroll: true });
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && bar.classList.contains('is-open')) {
      setMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('click', event => {
    if (bar.classList.contains('is-open') && !menu.contains(event.target)) setMenu(false);
  });
  bar.addEventListener('focusout', event => {
    if (event.relatedTarget && !bar.contains(event.relatedTarget)) setMenu(false);
  });
  matchMedia('(max-width: 800px)').addEventListener('change', () => setMenu(false));

  const links = [...nav.querySelectorAll('a')];
  const sections = links.map(link => document.querySelector(link.hash));
  let current;
  function markSection() {
    const atEnd = scrollY + innerHeight >= root.scrollHeight - 2;
    const top = bar.offsetHeight + Math.min(innerHeight * .18, 120);
    let index = 0;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= top) index = i;
    });
    if (atEnd) index = location.hash === '#projects' ? links.length - 2 : links.length - 1;
    if (current === links[index]) return;
    current?.removeAttribute('aria-current');
    current = links[index];
    current.setAttribute('aria-current', 'location');
  }
  window.addEventListener('scroll', markSection, { passive: true });
  window.addEventListener('hashchange', markSection);
  new ResizeObserver(markSection).observe(document.body);

  const papers = document.querySelectorAll('.pub');
  for (const button of filters.querySelectorAll('button')) {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      for (const other of filters.querySelectorAll('button')) {
        other.setAttribute('aria-pressed', String(button === other));
      }
      for (const paper of papers) {
        paper.hidden = filter !== 'all' && paper.dataset.cat !== filter;
      }
    });
  }

  for (const paper of papers) {
    const toggles = paper.querySelectorAll('button[aria-controls]');
    for (const button of toggles) {
      button.addEventListener('click', () => {
        for (const toggle of toggles) {
          const drawer = document.getElementById(toggle.getAttribute('aria-controls'));
          const open = toggle === button && drawer.hidden;
          drawer.hidden = !open;
          toggle.setAttribute('aria-expanded', String(open));
        }
      });
    }
  }

  let timer;
  function notify(message) {
    toast.textContent = message;
    toast.classList.add('is-show');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('is-show'), 2200);
  }
  for (const button of document.querySelectorAll('[data-copy-target]')) {
    button.addEventListener('click', async () => {
      const source = document.getElementById(button.dataset.copyTarget);
      try {
        await navigator.clipboard.writeText(source.textContent.trim());
        notify(button === emailCopy ? localize('Email copied', '邮箱已复制') : localize('BibTeX copied', 'BibTeX 已复制'));
      } catch {
        const range = document.createRange();
        range.selectNodeContents(source);
        window.getSelection().removeAllRanges();
        window.getSelection().addRange(range);
        notify(localize('Text selected. Copy manually.', '已选中文本，请手动复制'));
      }
    });
  }
})();

// Load the full-resolution figure only on request.
(() => {
  const dialog = document.getElementById('figure-view');
  const picture = dialog.querySelector('img');
  const zoom = document.getElementById('zoom');
  const viewport = dialog.querySelector('.viewport');
  const original = dialog.querySelector('.source');
  const title = document.getElementById('figure-title');

  function setZoom(on) {
    zoom.setAttribute('aria-pressed', String(on));
    viewport.classList.toggle('actual', on);
    viewport.scrollTo(0, 0);
  }

  for (const figure of document.querySelectorAll('.figure')) {
    figure.addEventListener('click', () => {
      title.textContent = figure.dataset.title;
      picture.alt = document.documentElement.dataset.lang === 'zh'
        ? figure.dataset.title + ' 论文配图' : figure.dataset.title + ' overview';
      picture.src = figure.dataset.image;
      original.href = figure.dataset.image;
      setZoom(false);
      dialog.showModal();
    });
  }

  zoom.addEventListener('click', () => setZoom(!viewport.classList.contains('actual')));
  picture.addEventListener('click', () => zoom.click());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
})();
