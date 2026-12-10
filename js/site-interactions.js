/* INTERAKSI / Navigasi adegan, kontak sosial, dialog aksesibel, dan keyboard. */
(() => {
  'use strict';
  const site = window.RANDY_SITE;
  const html = document.documentElement;
  const dialog = document.querySelector('#contactDialog');
  const channels = document.querySelector('[data-contact-channels]');
  const labels = { linkedin: 'LinkedIn', instagram: 'Instagram', facebook: 'Facebook' };
  let returnFocus = null;
  let activeScene = 'home';
  let sceneFrame = 0;
  let statusTimeout = 0;

  // Hanya https:// yang dapat menjadi tujuan profil; URL kosong tidak ditebak.
  function socialUrl(key) {
    const raw = site.socials?.[key]?.trim();
    if (!raw) return '';
    try {
      const url = new URL(raw);
      return url.protocol === 'https:' ? url.href : '';
    } catch { return ''; }
  }
  const configured = Object.keys(labels).filter(key => socialUrl(key));
  const primaryUrl = () => socialUrl(site.primarySocial) || socialUrl(configured[0]);

  // Tautan yang belum diisi ditampilkan sebagai informasi, bukan tombol palsu.
  for (const [key, label] of Object.entries(labels)) {
    const url = socialUrl(key);
    const row = document.createElement(url ? 'a' : 'div');
    row.className = 'contact-channel' + (url ? '' : ' is-unconfigured');
    if (url) { row.href = url; row.target = '_blank'; row.rel = 'noopener noreferrer'; }
    const name = document.createElement('span');
    name.className = 'contact-channel__label';
    name.textContent = label;
    const status = document.createElement('span');
    status.className = 'contact-channel__status';
    status.textContent = url ? site.contact.openProfile : site.contact.missingProfile;
    row.append(name, status);
    channels.append(row);
  }
  document.querySelector('[data-contact-notice]').hidden = configured.length === 3;
  document.querySelectorAll('[data-social]').forEach(link => {
    const url = socialUrl(link.dataset.social);
    if (url) {
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.removeAttribute('data-contact');
    } else {
      link.setAttribute('aria-label', `${labels[link.dataset.social]} — ${site.contact.unavailableLabel}`);
    }
  });
  document.querySelectorAll('a[data-contact]:not([data-social])').forEach(a => {
    const url = primaryUrl();
    if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; }
  });

  // showModal memberikan focus trap dan Escape bawaan tanpa library.
  function openContact(trigger) {
    returnFocus = trigger || document.activeElement;
    if (dialog.open) return;
    dialog.showModal();
    html.classList.add('contact-open');
  }
  function closeContact() { if (dialog.open) dialog.close(); }
  // Keyboard di dialog tidak diteruskan ke controller scene di window.
  dialog.addEventListener('keydown', e => e.stopPropagation());
  dialog.addEventListener('close', () => {
    html.classList.remove('contact-open');
    returnFocus?.focus?.({ preventScroll: true });
  });
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) closeContact();
  });

  // Satu tombol selalu membuka tujuan resmi jika tersedia; belum ada URL -> dialog.
  document.addEventListener('click', e => {
    const close = e.target.closest('[data-close-contact]');
    if (close) { closeContact(); return; }
    const social = e.target.closest('[data-social]');
    if (social) {
      if (socialUrl(social.dataset.social)) return;
      e.preventDefault();
      openContact(social);
      return;
    }
    const contact = e.target.closest('[data-contact]');
    if (contact) {
      const url = primaryUrl();
      if (url) {
        if (contact.tagName !== 'A') window.open(url, '_blank', 'noopener,noreferrer');
      } else {
        e.preventDefault();
        openContact(contact);
      }
      return;
    }
    const scene = e.target.closest('[data-scene]');
    if (scene) {
      e.preventDefault();
      goScene(scene.dataset.scene, true);
    }
  });

  // Salin nama memiliki fallback; status gagal dijelaskan, bukan sukses palsu.
  document.querySelector('[data-copy-name]').addEventListener('click', async () => {
    let copied = false;
    try {
      await navigator.clipboard.writeText(site.name);
      copied = true;
    } catch {
      const area = document.createElement('textarea');
      area.value = site.name;
      area.style.cssText = 'position:fixed;left:-9999px;top:0';
      dialog.append(area);
      area.select();
      try { copied = document.execCommand('copy'); } catch { /* tampilkan fallback teks */ }
      area.remove();
    }
    const status = document.querySelector('[data-copy-status]');
    status.textContent = copied ? site.contact.copied : `${site.contact.copyFallback} ${site.name}`;
    clearTimeout(statusTimeout);
    statusTimeout = setTimeout(() => { status.textContent = ''; }, 4500);
  });

  // Seek memakai API scroll asli: navigasi tidak mengunduh halaman milik pembuat referensi.
  function goScene(scene, updateHistory = false) {
    if (!['home', 'journey', 'nomina', 'contact'].includes(scene)) return;
    if (html.classList.contains('is-compact')) {
      document.getElementById(`m-${scene}`)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
    } else if (window.ABOUTTEXT && window.MASKSCROLL && window.BLOCK2) {
      const T = window.ABOUTTEXT;
      const M = window.MASKSCROLL;
      const B = window.BLOCK2;
      B.seek(0);
      M.seek(0);
      T.seek(0);
      T.hold(false);
      if (scene === 'journey') T.seek(Math.min(T.handoffTravel * .6, innerHeight * .65));
      if (scene === 'nomina' || scene === 'contact') {
        T.seek(T.handoffTravel);
        T.hold(true);
        M.seek(1);
        B.seek(scene === 'contact' ? 1 : .025);
      }
    } else {
      // Boot dapat belum selesai saat seseorang langsung menekan navigasi.
      window.RANDY_PENDING_SCENE = scene;
    }
    activeScene = scene;
    markNavigation(scene);
    if (updateHistory) {
      try { history.pushState({ scene }, '', `#${scene}`); }
      catch { /* Preview sandbox/file opaque dapat menolak History API; adegan tetap berpindah. */ }
    }
  }
  function markNavigation(scene) {
    document.querySelectorAll('.bar__btn[data-scene]').forEach(a => {
      const current = a.dataset.scene === scene;
      a.classList.toggle('is-current', current);
      if (current) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('popstate', () => {
    const scene = location.hash.slice(1).replace(/^m-/, '') || 'home';
    if (scene !== activeScene) goScene(scene);
  });

  // Overlay pembuka menghilang sebelum cerita naik di sekitar figur.
  const main = document.querySelector('#desktopSite');
  const intro = document.querySelector('.randy-intro');
  main.addEventListener('about:scroll', e => {
    const exit = Math.min(1, Math.max(0, e.detail.travel / 290));
    intro.style.setProperty('--intro-opacity', String(1 - exit));
    intro.style.setProperty('--intro-y', `${exit * -17}px`);
    intro.classList.toggle('is-exiting', exit >= .995);
    intro.inert = exit >= .995;
  });
  function watchScene() {
    if (!html.classList.contains('is-compact') && window.BLOCK2) {
      const p = window.BLOCK2.progress();
      const m = window.MASKSCROLL?.progress() || 0;
      document.querySelector('.randy-nomina').style.setProperty('--nomina-opacity', String(1 - Math.min(1, p / .2)));
      const scene = p > .62 ? 'contact' : m > .5 ? 'nomina' : (window.ABOUTTEXT?.travel || 0) > 290 ? 'journey' : 'home';
      if (scene !== activeScene) { activeScene = scene; markNavigation(scene); }
      const footer = document.querySelector('.ftr');
      footer.inert = !footer.classList.contains('is-open');
      document.querySelector('.bar').inert = document.querySelector('.bar').classList.contains('is-gone');
    }
    sceneFrame = requestAnimationFrame(watchScene);
  }
  sceneFrame = requestAnimationFrame(watchScene);

  // Keyboard menjalankan rantai wheel yang sama; jangan menangkap input dialog.
  window.addEventListener('keydown', e => {
    if (dialog.open || html.classList.contains('is-compact')) return;
    if (e.target.closest?.('input,textarea,select,[contenteditable]')) return;
    const actions = { Home: 'home', End: 'contact' };
    if (actions[e.key]) { e.preventDefault(); goScene(actions[e.key], true); return; }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.code === 'Space') {
      if (e.code === 'Space' && e.target.closest?.('a,button')) return;
      e.preventDefault();
      const amount = e.key === 'ArrowUp' || e.shiftKey ? -120 : 120;
      document.querySelector('#aboutStage').dispatchEvent(new WheelEvent('wheel', { deltaY: amount, bubbles: true, cancelable: true }));
    }
  });
  window.RANDY_UI = { goScene, openContact, closeContact, socialUrl };
})();
