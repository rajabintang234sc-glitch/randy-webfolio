/* BOOT / Native pada ponsel/reduced motion; scene asli hanya dipasang pada desktop. */
(() => {
  'use strict';
  const root = document.documentElement;
  const desktop = document.querySelector('#desktopSite');
  const native = document.querySelector('#mobileSite');
  const compactQuery = matchMedia('(max-width:720px), (max-width:1024px) and (pointer:coarse)');
  const reducedQuery = matchMedia('(prefers-reduced-motion:reduce)');
  const forceLite = /[?&]lite(?:[=&]|$)/.test(location.search);
  const scriptCache = new Map();
  let page = null;
  let generation = 0;
  let loaderStarted = false;
  let glAvailable = true;

  // Seluruh dependensi berada di folder proyek. Map inline dipakai preview mandiri.
  const sceneAssets = [
    'vendor/three.min.js',
    'assets/about/figure.js',
    'assets/about/skeleton.js',
    'assets/about/head.js',
    'assets/about/head-map.js',
    'assets/about/skull.js',
    'assets/about/figure-lite.js',
    'assets/about/logo.js'
  ];
  function loadScript(path) {
    if (scriptCache.has(path)) return scriptCache.get(path);
    const job = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.dataset.localAsset = path;
      if (window.WEBFOLIO_SCRIPTS?.[path]) {
        script.textContent = window.WEBFOLIO_SCRIPTS[path];
        document.body.append(script);
        resolve();
        return;
      }
      script.src = path;
      script.onload = resolve;
      script.onerror = () => reject(new Error(`Unable to load asset: ${path}`));
      document.body.append(script);
    });
    scriptCache.set(path, job);
    return job;
  }

  // Tidak menyisakan halaman kosong jika WebGL ditolak browser/perangkat.
  function supportsWebGL() {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl');
      if (!gl) return false;
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return true;
    } catch { return false; }
  }
  glAvailable = supportsWebGL();

  async function chooseMode() {
    const token = ++generation;
    const compact = compactQuery.matches || reducedQuery.matches || forceLite || !glAvailable;
    root.classList.toggle('is-compact', compact);
    desktop.inert = compact;
    native.inert = !compact;
    if (compact) {
      page?.unmount();
      page = null;
      root.classList.remove('is-loading', 'has-scene');
      if (document.querySelector('.sheetfx')) window.SHEETFX?.scrub?.(0);
      document.querySelector('[data-loader]')?.remove();
      root.dataset.ready = 'native';
      return;
    }
    if (page) return;
    try {
      // Mesh dan library hanya diunduh pada mode desktop.
      await Promise.all(sceneAssets.map(loadScript));
      await document.fonts.ready;
      if (token !== generation) return;
      page = window.PAGE.mount(desktop);
      if (!window.FIGURE || !window.MASKSCROLL || !window.BLOCK2) throw new Error('The WebGL scene did not finish mounting.');
      requestAnimationFrame(() => root.classList.add('has-scene'));
      root.dataset.ready = 'desktop';
      const desired = window.RANDY_PENDING_SCENE || location.hash.slice(1).replace(/^m-/, '');
      window.RANDY_UI.goScene(desired || 'home');
      if (!loaderStarted) {
        loaderStarted = true;
        await loadScript('js/engine/loader.js');
      } else root.classList.remove('is-loading');
      document.dispatchEvent(new CustomEvent('webfolio:ready'));
    } catch (error) {
      console.warn('[webfolio] Switching to the lightweight layout:', error.message);
      page?.unmount();
      page = null;
      root.classList.add('is-compact');
      root.classList.remove('is-loading', 'has-scene');
      desktop.inert = true;
      native.inert = false;
      document.querySelector('[data-loader]')?.remove();
      root.dataset.ready = 'native-fallback';
    }
  }
  compactQuery.addEventListener('change', chooseMode);
  reducedQuery.addEventListener('change', chooseMode);
  chooseMode();

  // Pergantian tab tidak memaksa figur utama terus digambar.
  document.addEventListener('visibilitychange', () => {
    const hidden = document.hidden;
    window.FIGURE?.setDormant?.(hidden);
    window.XRAY?.setDormant?.(hidden);
  });
  window.WEBFOLIO_BOOT = { chooseMode, loadScript };
})();
