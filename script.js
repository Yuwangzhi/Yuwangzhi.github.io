(function () {
  const root = document.documentElement;
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Toast notification ---------- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(enMsg, zhMsg) {
    if (!toastEl) return;
    const isZh = root.getAttribute('data-lang') === 'zh';
    toastEl.textContent = isZh ? zhMsg : enMsg;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 1800);
  }

  /* ---------- Bilingual EN / 中文 toggle ---------- */
  function setLang(lang, announce) {
    const next = lang === 'zh' ? 'zh' : 'en';
    root.setAttribute('data-lang', next);
    root.lang = next === 'zh' ? 'zh-CN' : 'en';
    document.title = next === 'zh'
      ? '余望之 (Wangzhi Yu) · 同济大学'
      : 'Wangzhi Yu (余望之) · Tongji University';
    try { localStorage.setItem('wy_lang', next); } catch (e) {}
    if (announce) {
      showToast('Switched to English', '已切换为中文');
    }
  }

  const langBtn = document.getElementById('lang-toggle');
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      const cur = root.getAttribute('data-lang') === 'zh' ? 'zh' : 'en';
      setLang(cur === 'en' ? 'zh' : 'en', true);
    });
  }
  // Sync initial <title> on load
  setLang(root.getAttribute('data-lang') === 'zh' ? 'zh' : 'en', false);

  /* ---------- Light / Dark theme toggle ---------- */
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = root.getAttribute('data-theme');
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      const isDark = current ? current === 'dark' : prefersDark;
      const next = isDark ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('wy_theme', next); } catch (e) {}
    });
  }

  /* ---------- Publication category filters ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const pubItems = document.querySelectorAll('.pub');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      pubItems.forEach((item) => {
        const cats = (item.getAttribute('data-cat') || '').split(/\s+/);
        item.hidden = filter !== 'all' && !cats.includes(filter);
      });
    });
  });

  /* ---------- Abstract & BibTeX drawers ---------- */
  document.querySelectorAll('[data-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-toggle');
      const drawer = document.getElementById(id);
      if (!drawer) return;
      const willOpen = drawer.hidden;
      // Close sibling drawer inside the same publication card
      const pub = btn.closest('.pub__body');
      if (pub && willOpen) {
        pub.querySelectorAll('.pub__drawer').forEach((d) => { d.hidden = true; });
        pub.querySelectorAll('[data-toggle]').forEach((b) => b.classList.remove('is-open'));
      }
      drawer.hidden = !willOpen;
      btn.classList.toggle('is-open', willOpen);
    });
  });

  /* ---------- Copy BibTeX / Email ---------- */
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    return Promise.resolve();
  }

  document.querySelectorAll('[data-copy-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const el = document.getElementById(btn.getAttribute('data-copy-target'));
      if (!el) return;
      copyText(el.textContent.trim()).then(() => showToast('BibTeX copied', 'BibTeX 已复制'));
    });
  });

  document.querySelectorAll('[data-copy-text]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const txt = btn.getAttribute('data-copy-text');
      if (!txt) return;
      copyText(txt).then(() => showToast('Email copied', '邮箱已复制'));
    });
  });

  /* ---------- Scroll-spy active nav highlight (desktop + mobile) ---------- */
  const sections = ['about', 'news', 'publications', 'projects', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navLinks = document.querySelectorAll('.topbar__links a[data-nav], .mobile-subnav a[data-nav]');
  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((a) => a.classList.toggle('is-current', a.getAttribute('data-nav') === id));
        }
      });
    }, { rootMargin: '-22% 0px -65% 0px' });
    sections.forEach((s) => observer.observe(s));
  }
})();
