/* Menyusun isi halaman dari data.js, lalu menyalakan animasi ringan. */
(function () {
  const BAB = window.BAB || [];
  const LAPORAN = window.LAPORAN || [];
  const FILES = window.FILES || [];

  const ICON = {
    chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    arm: '<path d="M4 20h9M8 20v-5l6-6M14 9l4-4M18 5l2 2M14 9l3 3"/><circle cx="8" cy="15" r="1.6"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
  };
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const babJudul = (no) => (BAB.find((b) => b.no === no) || {}).judul || 'Umum';

  /* ---------- 5 bab ---------- */
  const babList = document.getElementById('babList');
  babList.innerHTML = BAB.map((b, i) => {
    const ada = !!b.url;
    const inner = `
      <div class="bab__top"><span class="bab__no">BAB ${esc(b.no)}</span>
        <span class="bab__icon"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[b.ikon] || ICON.gear}</svg></span></div>
      <h3>${esc(b.judul)}</h3>
      <p>${esc(b.ringkas)}</p>
      <div class="bab__foot">${ada
        ? '<span class="status status--ok">TERSEDIA</span><span class="go">Masuk →</span>'
        : '<span class="status status--soon">SEGERA HADIR</span>'}</div>`;
    const card = ada
      ? `<a class="bab" href="${esc(b.url)}">${inner}</a>`
      : `<div class="bab bab--soon" aria-label="Bab ${esc(b.no)} ${esc(b.judul)}, segera hadir">${inner}</div>`;
    return `<li class="reveal" style="--stagger:${i * 0.07}s">${card}</li>`;
  }).join('');

  document.getElementById('footerLinks').innerHTML = BAB.map((b) =>
    b.url ? `<a href="${esc(b.url)}">Bab ${esc(b.no)} · ${esc(b.judul)}</a>` : `<a href="#bab">Bab ${esc(b.no)} · ${esc(b.judul)}</a>`
  ).join('');

  /* ---------- filter umum ---------- */
  function makeFilter(el, options, onChange) {
    let current = 'semua';
    el.innerHTML = options.map((o) =>
      `<button type="button" class="chip" data-v="${esc(o.v)}" aria-pressed="${o.v === 'semua'}" ${o.n === 0 && o.v !== 'semua' ? 'disabled' : ''}>${esc(o.label)}${o.n != null ? ` (${o.n})` : ''}</button>`
    ).join('');
    el.addEventListener('click', (e) => {
      const btn = e.target.closest('.chip');
      if (!btn || btn.disabled) return;
      current = btn.dataset.v;
      el.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c === btn)));
      onChange(current);
    });
    onChange(current);
  }

  /* ---------- laporan ---------- */
  const lapGrid = document.getElementById('laporanGrid');
  const JENIS_LAP = [['semua', 'Semua'], ['foto', 'Foto'], ['infografis', 'Infografis'], ['video', 'Video']];
  function media(l) {
    const src = esc(l.file || '');
    if (l.jenis === 'video') {
      if (l.url && /youtu/.test(l.url)) {
        const id = (l.url.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{6,})/) || [])[1];
        if (id) return `<iframe class="lap__media" src="https://www.youtube-nocookie.com/embed/${esc(id)}" title="${esc(l.judul)}" loading="lazy" allowfullscreen></iframe>`;
      }
      return `<video class="lap__media" src="${src}" controls preload="metadata"></video>`;
    }
    return `<a href="${src}" target="_blank" rel="noopener"><img class="lap__media" src="${src}" alt="${esc(l.judul)}" loading="lazy"></a>`;
  }
  function renderLaporan(jenis) {
    const items = LAPORAN.filter((l) => jenis === 'semua' || l.jenis === jenis)
      .sort((a, b) => String(b.tanggal || '').localeCompare(String(a.tanggal || '')));
    if (!items.length) {
      lapGrid.innerHTML = `<div class="empty"><img src="assets/kura-bot.svg" alt="" aria-hidden="true">
        <div><h3>Dokumentasi kegiatan segera ditambahkan</h3>
        <p>Foto, infografis, dan video kegiatan akan tampil di sini.</p></div></div>`;
      return;
    }
    lapGrid.innerHTML = items.map((l) => `
      <article class="lap reveal is-in">${media(l)}
        <div class="lap__body"><div class="lap__meta"><span class="lap__type">${esc(String(l.jenis).toUpperCase())}</span>${l.tanggal ? `<span>${esc(fmtTanggal(l.tanggal))}</span>` : ''}</div>
        <h3>${esc(l.judul)}</h3>${l.ket ? `<p>${esc(l.ket)}</p>` : ''}</div>
      </article>`).join('');
  }
  function fmtTanggal(s) {
    const d = new Date(s + 'T00:00:00');
    return isNaN(d) ? s : d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  }
  makeFilter(document.getElementById('laporanFilter'),
    JENIS_LAP.map(([v, label]) => ({ v, label, n: v === 'semua' ? LAPORAN.length : LAPORAN.filter((l) => l.jenis === v).length })),
    renderLaporan);

  /* ---------- unduhan ---------- */
  const fileList = document.getElementById('fileList');
  function renderFiles(bab) {
    const items = FILES.filter((f) => bab === 'semua' || f.bab === bab);
    if (!items.length) {
      fileList.innerHTML = `<li class="empty"><img src="assets/kura-bot.svg" alt="" aria-hidden="true">
        <div><h3>Belum ada file untuk bab ini</h3><p>File akan ditambahkan bersama materinya.</p></div></li>`;
      return;
    }
    fileList.innerHTML = items.map((f) => `
      <li class="file"><span class="file__type">${esc(f.jenis)}</span>
        <span class="file__name">${esc(f.nama)}<span class="file__sub">${f.bab === 'umum' ? 'Umum' : `Bab ${esc(f.bab)} · ${esc(babJudul(f.bab))}`}${f.versi ? ` · ${esc(f.versi)}` : ''}</span></span>
        <span class="file__size">${esc(f.ukuran || '')}</span>
        <span class="file__actions">
          ${viewTarget(f) ? `<button type="button" class="btn btn--ghost btn--sm" data-view="${FILES.indexOf(f)}" aria-label="Lihat ${esc(f.nama)}">Lihat</button>` : ''}
          <a class="btn btn--sm" href="${esc(f.url)}" download aria-label="Unduh ${esc(f.nama)}">Unduh</a>
        </span>
      </li>`).join('');
  }

  /* ---------- lihat file tanpa mengunduh ---------- */
  // PDF, gambar, dan video dibuka di jendela pratinjau; yang lain (mis. ZIP dari GitHub) dibuka di tab baru lewat `lihat`.
  function viewTarget(f) {
    if (f.lihat) return { kind: 'link', url: f.lihat };
    const u = String(f.url || '').toLowerCase().split('?')[0];
    if (u.endsWith('.pdf')) return { kind: 'pdf', url: f.url };
    if (/\.(png|jpe?g|webp|gif|svg)$/.test(u)) return { kind: 'img', url: f.url };
    if (/\.(mp4|webm)$/.test(u)) return { kind: 'video', url: f.url };
    return null;
  }
  const viewer = document.getElementById('viewer');
  const viewerBody = document.getElementById('viewerBody');
  const viewerTitle = document.getElementById('viewerTitle');
  const viewerOpen = document.getElementById('viewerOpen');
  const viewerDownload = document.getElementById('viewerDownload');
  const smallScreen = () => window.matchMedia('(max-width: 639px)').matches;
  fileList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-view]');
    if (!btn) return;
    const f = FILES[Number(btn.dataset.view)];
    const v = viewTarget(f);
    // Tautan luar, atau PDF di HP (browser HP sering tidak bisa menampilkan PDF di dalam halaman): buka tab baru.
    if (v.kind === 'link' || (v.kind === 'pdf' && smallScreen()) || !viewer.showModal) { window.open(v.url, '_blank', 'noopener'); return; }
    viewerTitle.textContent = f.nama;
    viewerOpen.href = v.url;
    viewerDownload.href = f.url;
    viewerBody.innerHTML = v.kind === 'pdf'
      ? `<iframe src="${esc(v.url)}#view=FitH" title="${esc(f.nama)}"></iframe>`
      : v.kind === 'img'
        ? `<img src="${esc(v.url)}" alt="${esc(f.nama)}">`
        : `<video src="${esc(v.url)}" controls autoplay playsinline></video>`;
    viewer.showModal();
  });
  if (viewer) {
    viewer.addEventListener('close', () => { viewerBody.innerHTML = ''; });
    viewer.addEventListener('click', (e) => { if (e.target === viewer) viewer.close(); });
    document.getElementById('viewerClose').addEventListener('click', () => viewer.close());
  }
  makeFilter(document.getElementById('fileFilter'),
    [{ v: 'semua', label: 'Semua', n: FILES.length }].concat(BAB.map((b) => ({ v: b.no, label: `Bab ${b.no}`, n: FILES.filter((f) => f.bab === b.no).length }))),
    renderFiles);

  /* ---------- angka ringkas ---------- */
  const COUNTS = { bab: BAB.length, aktif: BAB.filter((b) => b.url).length, file: FILES.length };
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-count]').forEach((el) => {
    const target = COUNTS[el.dataset.count] || 0;
    if (reduce || target === 0) { el.textContent = target; return; }
    let start = null;
    const step = (ts) => {
      if (start === null) start = ts;
      const k = Math.min(1, (ts - start) / 900);
      el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    el.textContent = '0';
    setTimeout(() => requestAnimationFrame(step), 500);
  });

  /* ---------- muncul saat digulir ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach((el) => io.observe(el));
  }

  /* ---------- navigasi ---------- */
  const nav = document.getElementById('nav');
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
  });
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) { menu.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); }
  });

  const links = [...menu.querySelectorAll('a')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href')));
  if ('IntersectionObserver' in window) {
    const so = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => s && so.observe(s));
  }
})();
