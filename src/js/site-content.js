/* KONTEN / Isi kedua layout dari satu konfigurasi, sebelum engine mengukur teks. */
(() => {
  'use strict';
  const site = window.RANDY_SITE;
  if (!site) return;
  document.documentElement.lang = site.language || 'en';

  const valueAt = path => path.split('.').reduce((obj, key) => obj?.[key], site);
  document.querySelectorAll('[data-content]').forEach(node => {
    const value = valueAt(node.dataset.content);
    if (typeof value === 'string' || typeof value === 'number') node.textContent = String(value);
  });

  // Judul menggunakan span per baris supaya komposisinya konsisten.
  document.querySelectorAll('[data-hero-title]').forEach(title => {
    title.replaceChildren(...site.hero.title.map(text => {
      const span = document.createElement('span');
      span.textContent = text;
      return span;
    }));
  });
  // Shared line breaks preserve the original footer and native heading composition.
  document.querySelectorAll('[data-lines]').forEach(node => {
    const lines = valueAt(node.dataset.lines);
    if (!Array.isArray(lines)) return;
    node.replaceChildren(...lines.map(text => {
      const span = document.createElement('span');
      span.textContent = text;
      return span;
    }));
  });
  document.title = `${site.brand} — ${site.hero.title.join(' ')}`;
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = site.hero.description;
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title);
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', site.hero.description);

  // Cerita desktop mengikuti pola kiri/kanan milik halaman referensi.
  const column = document.querySelector('#aboutColumn');
  column.replaceChildren(...site.story.map((text, i) => {
    const line = document.createElement('div');
    line.className = 'about__line';
    line.dataset.side = i % 2 ? 'r' : 'l';
    const p = document.createElement('p');
    p.className = 'anim-line';
    p.style.setProperty('--i', Math.min(i, 16));
    p.textContent = text;
    line.append(p);
    return line;
  }));

  // Panel konteks memakai markup list asli; tidak ada penghargaan fiktif.
  const panelTrack = document.querySelector('[data-awards-track]');
  panelTrack.replaceChildren(...site.panels.map(panel => {
    const group = document.createElement('div');
    group.className = 'hud__awgrp';
    const name = document.createElement('p');
    name.className = 'hud__awname';
    name.textContent = panel.name;
    const list = document.createElement('div');
    list.className = 'hud__awlist';
    [...panel.rows, panel.total].forEach((row, i) => {
      const item = document.createElement('div');
      item.className = 'hud__awrow' + (i === panel.rows.length ? ' hud__awtot' : '');
      row.forEach(text => {
        const p = document.createElement('p');
        p.textContent = text;
        item.append(p);
      });
      list.append(item);
    });
    group.append(name, list);
    return group;
  }));
  for (const [side, words] of [['l', site.leftWords], ['r', site.rightWords]]) {
    const list = document.querySelector(`.b2__col--${side} .b2__list`);
    list.replaceChildren(...words.map((text, i) => {
      const p = document.createElement('p');
      p.className = 'anim-line';
      p.style.setProperty('--i', i);
      p.textContent = text;
      return p;
    }));
  }

  // Prinsip kolaborasi pada mode native, dengan elemen semantik yang mudah diedit.
  const points = document.querySelector('[data-nomina-points]');
  points.replaceChildren(...site.collaboration.points.map(([n, heading, body]) => {
    const li = document.createElement('li');
    const index = document.createElement('span');
    index.className = 'point-index';
    index.textContent = n;
    const content = document.createElement('div');
    const h3 = document.createElement('h3');
    h3.textContent = heading;
    const p = document.createElement('p');
    p.textContent = body;
    content.append(h3, p);
    li.append(index, content);
    return li;
  }));

  // Teks dekoratif bukan kredensial. Posisi dan struktur strip dipertahankan.
  const replacements = {
    Bold: 'Live', Distinctive: 'Human', Functional: 'Useful',
    Clever: 'Clear', Unexpected: 'Curious', Characterful: 'Connected',
    Experimental: 'Exploring', sharp: 'Fresh', 'n/a': 'ry', '666': '001'
  };
  document.querySelectorAll('.ts p').forEach(p => {
    const replacement = replacements[p.textContent.trim()];
    if (replacement) p.textContent = replacement;
  });
  document.querySelectorAll('.randy-intro__side > p:first-of-type').forEach(p => {
    p.replaceChildren(document.createTextNode(site.name.toUpperCase()), document.createElement('br'));
    const span = document.createElement('span');
    span.textContent = site.role.toUpperCase();
    p.append(span);
  });
  document.querySelectorAll('.ftr__where > div p:last-child').forEach(p => p.textContent = site.locationLabel);
  document.querySelector('.ftr__copy').textContent = `©${site.year} ${site.name} / Webfolio`;
})();
