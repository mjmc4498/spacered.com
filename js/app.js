/* Spacered — lógica de la app · autor: mjmc4498 */
{
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const F = window.SpaceFonts;
  const EMO = window.SpaceEmojis;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = s => String(s).replace(/[&<>"']/g, c => ESC[c]);
  const fmtN = n => Number(n).toLocaleString('es-PE');
  const norm = s => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
  const inFrame = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();

  const store = {
    get(k, d) { try { const v = localStorage.getItem('spacered:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('spacered:' + k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } }
  };

  /* ===================== PANTALLA DE CARGA ===================== */
  const loader = (() => {
    const el = $('#loader');
    if (!el) return { finish() {} };
    const fill = $('#ld-fill'), pct = $('#ld-pct'), msg = $('#ld-msg'), warp = $('#ld-warp');
    const MSGS = ['Encendiendo motores', 'Alineando planetas', 'Calibrando espacios invisibles', 'Cargando estilos de letra', 'Abriendo la escotilla'];
    const MIN = reduce ? 250 : 2000;
    const t0 = performance.now();
    const steps = { dom: true, fonts: false, load: false };
    let shown = 0, done = false, lastMsg = -1, raf = 0;

    if (!reduce) {
      warp.innerHTML = Array.from({ length: 70 }, () => {
        const t = 0.9 + Math.random() * 1.6;
        return `<i style="--a:${(Math.random() * 360).toFixed(1)}deg;--l:${(40 + Math.random() * 130).toFixed(0)}px;--t:${t.toFixed(2)}s;--dl:${(-Math.random() * t).toFixed(2)}s;--o:${(0.35 + Math.random() * 0.65).toFixed(2)}"></i>`;
      }).join('');
    }

    const target = () => 10 + (steps.dom ? 30 : 0) + (steps.fonts ? 30 : 0) + (steps.load ? 30 : 0);

    function tick(now) {
      const el2 = now - t0;
      const cap = el2 < MIN ? Math.min(target(), 15 + 80 * el2 / MIN) : target();
      shown += (cap - shown) * 0.14;
      if (cap - shown < 0.35) shown = cap;
      fill.style.width = shown.toFixed(1) + '%';
      pct.textContent = Math.round(shown) + '%';
      const mi = Math.min(MSGS.length - 1, Math.floor(shown / 100 * MSGS.length));
      if (mi !== lastMsg) { lastMsg = mi; msg.textContent = MSGS[mi]; }
      if (shown >= 100 && el2 >= MIN) { finish(); return; }
      raf = requestAnimationFrame(tick);
    }

    function finish() {
      if (done) return;
      done = true;
      cancelAnimationFrame(raf);
      fill.style.width = '100%';
      pct.textContent = '100%';
      msg.textContent = MSGS[MSGS.length - 1];
      el.classList.add('boost');
      setTimeout(() => {
        el.classList.add('done');
        document.body.classList.remove('is-loading');
        el.setAttribute('aria-hidden', 'true');
      }, reduce ? 0 : 380);
      setTimeout(() => el.remove(), 1600);
    }

    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { steps.fonts = true; });
    else steps.fonts = true;
    if (document.readyState === 'complete') steps.load = true;
    else addEventListener('load', () => { steps.load = true; });
    setTimeout(() => { steps.fonts = true; steps.load = true; }, 5000);
    $('#ld-skip').addEventListener('click', finish);
    raf = requestAnimationFrame(tick);
    return { finish };
  })();

  /* ===================== CIELO ESTRELLADO ===================== */
  (() => {
    const c = $('#sky');
    const x = c && c.getContext('2d');
    if (!x) return;
    let w = 0, h = 0, stars = [], last = 0, shoot = null, nextShoot = 2500;

    function size() {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      c.width = Math.round(w * d); c.height = Math.round(h * d);
      x.setTransform(d, 0, 0, d, 0, 0);
      const n = Math.min(360, Math.round(w * h / 4200));
      stars = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.2 + 0.25,
        p: Math.random() * 6.28, s: 0.4 + Math.random() * 1.6, z: Math.random(), warm: Math.random() < 0.18
      }));
      draw(performance.now());
    }

    function draw(t) {
      x.clearRect(0, 0, w, h);
      const sy = reduce ? 0 : window.scrollY;
      for (const s of stars) {
        const tw = Math.sin(s.p + t / 1000 * s.s);
        const a = reduce ? 0.75 : 0.4 + 0.6 * tw * tw;
        let y = (s.y - sy * (0.03 + s.z * 0.12)) % h;
        if (y < 0) y += h;
        x.globalAlpha = a * (0.35 + 0.65 * s.z);
        x.fillStyle = s.warm ? '#ffd9bf' : '#ffffff';
        x.beginPath(); x.arc(s.x, y, s.r, 0, 6.2832); x.fill();
      }
      if (shoot) {
        const k = shoot.life;
        const hx = shoot.x + shoot.vx * k, hy = shoot.y + shoot.vy * k;
        const g = x.createLinearGradient(hx, hy, hx - shoot.vx * 0.25, hy - shoot.vy * 0.25);
        g.addColorStop(0, 'rgba(255,240,230,.95)');
        g.addColorStop(1, 'rgba(255,240,230,0)');
        x.globalAlpha = Math.sin(Math.PI * k);
        x.strokeStyle = g; x.lineWidth = 1.6;
        x.beginPath(); x.moveTo(hx, hy); x.lineTo(hx - shoot.vx * 0.25, hy - shoot.vy * 0.25); x.stroke();
      }
      x.globalAlpha = 1;
    }

    function loop(t) {
      if (!document.hidden && t - last > 33) {
        const dt = last ? t - last : 33;
        last = t;
        nextShoot -= dt;
        if (!shoot && nextShoot <= 0) {
          shoot = { x: Math.random() * w * 0.7 + w * 0.2, y: Math.random() * h * 0.4, vx: -(220 + Math.random() * 200), vy: 120 + Math.random() * 120, life: 0 };
          nextShoot = 5000 + Math.random() * 7000;
        }
        if (shoot) { shoot.life += dt / 900; if (shoot.life >= 1) shoot = null; }
        draw(t);
      }
      requestAnimationFrame(loop);
    }

    size();
    let rt = 0;
    addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(size, 150); });
    if (reduce) return;
    requestAnimationFrame(loop);
  })();

  /* ===================== MENÚ MÓVIL ===================== */
  (() => {
    const btn = $('#menu-btn'), nav = $('#nav');
    if (!btn || !nav) return;
    const set = open => {
      nav.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    };
    btn.addEventListener('click', () => set(!nav.classList.contains('open')));
    nav.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    document.addEventListener('click', e => { if (nav.classList.contains('open') && !e.target.closest('#nav,#menu-btn')) set(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); btn.focus(); } });
    matchMedia('(min-width: 601px)').addEventListener('change', e => { if (e.matches) set(false); });
  })();

  /* ===================== DATOS ===================== */
  const NETS = [
    { id: 'ig', name: 'Instagram', sub: 'publicación', limit: 2200, tags: 30, ments: 20, more: 125, moreL: '… más', view: 'post' },
    { id: 'bio', name: 'Bio', sub: 'Instagram', limit: 150, view: 'profile' },
    { id: 'tt', name: 'TikTok', sub: 'descripción', limit: 4000, more: 90, moreL: '… más', view: 'post' },
    { id: 'x', name: 'X', sub: 'post', limit: 280, view: 'text' },
    { id: 'th', name: 'Threads', sub: 'post', limit: 500, view: 'text' },
    { id: 'li', name: 'LinkedIn', sub: 'publicación', limit: 3000, more: 210, moreL: '…ver más', view: 'text' },
    { id: 'fb', name: 'Facebook', sub: 'publicación', limit: 63206, more: 480, moreL: '… Ver más', view: 'post' }
  ];
  const netOf = id => NETS.find(n => n.id === id) || NETS[0];

  const INV = { braille: '\u2800', hangul: '\u3164', dot: '.' };
  const BULLETS = ['•', '◦', '▪', '➜', '➤', '→', '▸', '✓', '✔', '✦', '★', '◆', '✅', '👉', '🔹', '📌', '🚀', '✨'];
  const SEPS = ['──────────', '• • • • •', '✦ ✦ ✦', '⋆⋅☆⋅⋆', '═══════', '～～～～～', '▬▬▬▬▬▬', '· · · · · · ·'];
  const KEYCAPS = ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'];

  const B = t => F.apply(t, 'bold');
  const IT = t => F.apply(t, 'italic');
  const SB = t => F.apply(t, 'sansbold');
  const TPLS = [
    { name: 'Lanzamiento', desc: 'Presenta un producto o servicio', net: 'ig', text: () =>
      `🚀 ${B('Nueva colección')}\n\nDespués de meses de trabajo, por fin podemos mostrártela.\n\n✦ Diseños pensados para el día a día\n✦ Envíos a todo el país\n✦ 15% de descuento la primera semana\n\n¿Cuál es tu favorito? Te leo en los comentarios 👇\n\n.\n.\n.\n#lanzamiento #nuevacoleccion #emprendimiento` },
    { name: 'Lista de consejos', desc: 'Post educativo o carrusel', text: () =>
      `${B('5 consejos para escribir mejores textos')} ✍️\n\n1️⃣ Empieza con una frase que detenga el scroll.\n2️⃣ Una idea por párrafo.\n3️⃣ Deja aire entre líneas.\n4️⃣ Usa negritas solo en lo importante.\n5️⃣ Termina con una pregunta.\n\nGuárdalo para tu próxima publicación 📌` },
    { name: 'Sorteo', desc: 'Reglas claras para participar', net: 'ig', text: () =>
      `🎁 ${B('¡SORTEO!')} 🎁\n\nParticipa por un kit completo de nuestra tienda.\n\n${SB('Cómo participar:')}\n✅ Sigue a @tu_cuenta\n✅ Dale me gusta a esta publicación\n✅ Etiqueta a 2 amigos en los comentarios\n\n🗓️ Anunciamos al ganador el viernes en historias.\n\n${IT('Válido solo para residentes del país.')}\n\n#sorteo #regalo` },
    { name: 'Reflexión', desc: 'Una frase con firma', text: () =>
      `${IT('“Cada historia grande empieza con una línea en blanco.”')}\n\nHoy te comparto esta idea que me acompaña desde hace años.\n\n— ${SB('Tu nombre')}\n\n💬 ¿Qué frase te inspira a ti?` },
    { name: 'Evento', desc: 'Fecha, hora y lugar', text: () =>
      `📣 ${B('Te esperamos')}\n\n🗓️ Sábado 14 de febrero\n🕖 7:00 p. m.\n📍 Auditorio central\n\n🎟️ Entradas en el enlace de la bio.\n\n¡Comparte con quien vendría contigo! 💫` },
    { name: 'Bio de perfil', desc: '150 caracteres para tu marca', net: 'bio', text: () =>
      `${B('Tu Marca Studio')} 🪐\nTextos que llegan intactos ✦\n📍 Tu ciudad\n👇 Escríbenos` }
  ];
  const SAMPLE = TPLS[0].text();

  const ICONS = {
    heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
    comment: '<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12z"/></svg>',
    send: '<svg viewBox="0 0 24 24"><path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/></svg>',
    save: '<svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4z"/></svg>',
    repost: '<svg viewBox="0 0 24 24"><path d="M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3"/></svg>',
    share: '<svg viewBox="0 0 24 24"><path d="M12 3v12M7 8l5-5 5 5M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/></svg>',
    trash: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>'
  };

  // Ilustración de la publicación de ejemplo (fija, no aleatoria)
  const MEDIA = (() => {
    let seed = 7;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const dots = Array.from({ length: 46 }, () =>
      `<circle cx="${(rnd() * 400).toFixed(0)}" cy="${(rnd() * 300).toFixed(0)}" r="${(0.6 + rnd() * 1.6).toFixed(1)}" fill="#fff" opacity="${(0.35 + rnd() * 0.6).toFixed(2)}"/>`).join('');
    return `<svg viewBox="0 0 400 400" aria-hidden="true"><rect width="400" height="400" fill="url(#g-sky)"/>${dots}` +
      `<use href="#planet" x="96" y="26" width="290" height="290"/>` +
      `<use href="#moon" x="42" y="96" width="44" height="44"/>` +
      `<path d="M0 330 Q80 300 160 322 T300 316 T400 326 V400 H0z" fill="#3a0f24"/>` +
      `<path d="M0 356 Q110 330 220 352 T400 350 V400 H0z" fill="#1a0814"/>` +
      `<g transform="translate(118 262) rotate(28)"><use href="#rocket" x="-26" y="-26" width="52" height="52"/></g>` +
      `<path d="M104 290 q-18 26 -46 34" fill="none" stroke="#ffd9bf" stroke-opacity=".45" stroke-width="2" stroke-dasharray="3 6" stroke-linecap="round"/></svg>`;
  })();

  /* ===================== ESTADO ===================== */
  const S = Object.assign({ net: 'ig', inv: 'braille', trim: true, indent: false, show: false, draft: null }, store.get('prefs', {}));
  if (!INV[S.inv]) S.inv = 'braille';
  let drafts = store.get('drafts', []);
  if (!Array.isArray(drafts)) drafts = [];
  let recents = store.get('recent', []);
  if (!Array.isArray(recents)) recents = [];

  const input = $('#input');
  const hist = { st: [], i: -1 };
  let typeT = 0, saveT = 0, active = null, open = false, popName = null, ecat = recents.length ? 'recent' : 'caras', compStart = -1;

  const prefs = () => store.set('prefs', { net: S.net, inv: S.inv, trim: S.trim, indent: S.indent, show: S.show, draft: S.draft });
  const persist = () => { clearTimeout(saveT); saveT = setTimeout(() => store.set('text', input.value), 250); };

  /* ===================== CONVERSIÓN ===================== */
  function convert(text) {
    const fill = INV[S.inv];
    const lines = text.replace(/\r\n?/g, '\n').split('\n').map(l => {
      if (S.trim) l = l.replace(/[ \t\u00a0\u3000]+$/, '');
      if (S.indent) l = l.replace(/^[ \t\u00a0]+(?=\S)/, m => '\u2800'.repeat(m.replace(/\t/g, '  ').length));
      return /^\s*$/.test(l) ? fill : l;
    });
    if (S.trim) while (lines.length && lines[lines.length - 1] === fill) lines.pop();
    return lines.join('\n');
  }

  function stats(out) {
    const plain = F.plain(out);
    const tagList = plain.match(/(^|[^\p{L}\p{N}_&])#[\p{L}\p{N}_]+/gu) || [];
    return {
      chars: Array.from(out).length,
      words: (plain.match(/[\p{L}\p{N}][\p{L}\p{N}\p{M}'’_-]*/gu) || []).length,
      lines: out ? out.split('\n').length : 0,
      tags: tagList.length,
      ments: (plain.match(/(^|[^\p{L}\p{N}_])@[\p{L}\p{N}_.]+/gu) || []).length,
      emojis: F.graphemes(out).filter(g => /\p{Extended_Pictographic}/u.test(g)).length,
      styledTags: (out.match(/#[^\s#]+/gu) || []).some(t => F.unstyle(t) !== t)
    };
  }

  /* ===================== HISTORIAL ===================== */
  function snap() {
    const v = input.value;
    const top = hist.st[hist.i];
    if (top && top.v === v) { top.s = input.selectionStart; top.e = input.selectionEnd; return; }
    hist.st.splice(hist.i + 1);
    hist.st.push({ v, s: input.selectionStart, e: input.selectionEnd });
    if (hist.st.length > 300) hist.st.shift();
    hist.i = hist.st.length - 1;
    undoBtns();
  }
  function flush() { clearTimeout(typeT); if (!hist.st[hist.i] || hist.st[hist.i].v !== input.value) snap(); }
  function restore() {
    const h = hist.st[hist.i];
    input.value = h.v;
    try { input.setSelectionRange(h.s, h.e); } catch (e) { /* ignorar */ }
    changed();
  }
  function undo() { flush(); if (hist.i > 0) { hist.i--; restore(); } }
  function redo() { flush(); if (hist.i < hist.st.length - 1) { hist.i++; restore(); } }
  function undoBtns() {
    const cur = hist.st[hist.i];
    $('#undo').disabled = !(hist.i > 0 || (cur && cur.v !== input.value));
    $('#redo').disabled = hist.i >= hist.st.length - 1;
  }

  function replace(s, e, str, mode) {
    flush();
    input.setRangeText(str, s, e, mode || 'end');
    snap();
    changed();
  }
  const replaceAll = str => replace(0, input.value.length, str, 'end');
  function changed() { render(); persist(); }

  /* ===================== VISTA PREVIA ===================== */
  function fmt(s) {
    let h = esc(s).replace(/(^|[\s\u2800\u3164(¡¿])([#@][\p{L}\p{N}_.]*[\p{L}\p{N}_])/gu, '$1<span class="tag">$2</span>');
    if (S.show) h = h.replace(/[\u2800\u3164]/g, '<span class="inv">$&</span>');
    return h;
  }
  function body(out, limit) {
    const arr = Array.from(out);
    if (arr.length <= limit) return fmt(out);
    return fmt(arr.slice(0, limit).join('')) + '<mark class="ovf">' + fmt(arr.slice(limit).join('')) + '</mark>';
  }
  function cut(out, n) {
    const lines = out.split('\n');
    let trunc = lines.length > 2;
    let arr = Array.from(lines.slice(0, 2).join('\n'));
    if (arr.length > n) { arr = arr.slice(0, n); trunc = true; }
    return [arr.join('').replace(/[\s\u2800\u3164]+$/u, ''), trunc];
  }
  function caption(out, net) {
    if (!out.trim()) return '<span class="empty-cap">Tu texto aparecerá aquí</span>';
    if (net.more) {
      const [v, t] = cut(out, net.more);
      if (t && !open) return fmt(v) + ` <button type="button" class="more" data-more>${net.moreL}</button>`;
      if (t) return body(out, net.limit) + ' <button type="button" class="more" data-more>menos</button>';
    }
    return body(out, net.limit);
  }

  function preview(out, net) {
    const pv = $('#pv');
    $('#pv-net').textContent = net.name + (net.sub ? ' · ' + net.sub : '');
    if (net.view === 'profile') {
      pv.innerHTML = `<div class="pf"><div class="pf-top"><span class="av"></span><div class="pf-stats"><span><b>128</b>publicaciones</span><span><b>2,450</b>seguidores</span><span><b>310</b>seguidos</span></div></div>` +
        `<b class="pf-name">Tu nombre</b><div class="pf-bio">${out.trim() ? body(out, net.limit) : '<span class="empty-cap">Tu bio aparecerá aquí</span>'}</div>` +
        `<div class="pf-btns"><span>Seguir</span><span>Mensaje</span></div><div class="pf-grid">${'<i></i>'.repeat(9)}</div></div>`;
    } else if (net.view === 'text') {
      const ghost = '<div class="tw-ghost"><span class="av"></span><div style="flex:1"><i style="width:40%"></i><i></i><i style="width:75%"></i></div></div>';
      pv.innerHTML = `<div class="tw"><span class="av"></span><div style="flex:1"><div class="tw-name"><b>Tu nombre</b> <span>@tu_cuenta · 1 min</span></div>` +
        `<div class="tw-text">${caption(out, net)}</div><div class="tw-acts">${ICONS.comment}${ICONS.repost}${ICONS.heart}${ICONS.share}</div></div></div>` + ghost + ghost;
    } else {
      pv.innerHTML = `<div class="pv-head"><span class="av"></span><b>tu_cuenta</b><span class="dots">•••</span></div>` +
        `<div class="pv-media">${MEDIA}</div><div class="pv-icons">${ICONS.heart}${ICONS.comment}${ICONS.send}<span class="end">${ICONS.save}</span></div>` +
        `<div class="pv-cap"><b>tu_cuenta</b> ${caption(out, net)}</div><div class="pv-time">Hace un momento</div>`;
    }
  }

  /* ===================== RENDER ===================== */
  function render() {
    const net = netOf(S.net);
    const out = convert(input.value);
    const st = stats(out);

    $('#c-chars').textContent = fmtN(st.chars);
    $('#c-limit').textContent = fmtN(net.limit);
    const left = net.limit - st.chars;
    const cl = $('#c-left');
    cl.textContent = left >= 0 ? `Quedan ${fmtN(left)}` : `Te pasaste por ${fmtN(-left)}`;
    cl.classList.toggle('over', left < 0);
    const ratio = st.chars / net.limit;
    const bar = $('#c-bar');
    bar.style.width = Math.min(100, ratio * 100) + '%';
    bar.className = ratio > 1 ? 'over' : ratio > 0.85 ? 'mid' : '';

    $('#c-words').textContent = fmtN(st.words);
    $('#c-lines').textContent = fmtN(st.lines);
    $('#c-emojis').textContent = fmtN(st.emojis);
    $('#c-tags').textContent = net.tags ? `${st.tags} / ${net.tags}` : st.tags;
    $('#c-ments').textContent = net.ments ? `${st.ments} / ${net.ments}` : st.ments;
    $('#li-tags').classList.toggle('over', !!net.tags && st.tags > net.tags);
    $('#li-ments').classList.toggle('over', !!net.ments && st.ments > net.ments);

    const warns = [];
    if (left < 0) warns.push(`${net.name} admite hasta ${fmtN(net.limit)} caracteres: te sobran ${fmtN(-left)}.`);
    if (net.tags && st.tags > net.tags) warns.push(`${net.name} permite hasta ${net.tags} hashtags y tienes ${st.tags}.`);
    if (net.ments && st.ments > net.ments) warns.push(`${net.name} permite hasta ${net.ments} menciones y tienes ${st.ments}.`);
    if (st.styledTags) warns.push('Hay hashtags con letras de estilo: la red no los reconocerá. Escríbelos con letras normales.');
    const w = $('#warn');
    w.hidden = !warns.length;
    w.textContent = warns.join(' ');

    preview(out, net);
    $('#sample').hidden = input.value !== SAMPLE;
    undoBtns();
  }

  /* ===================== REDES ===================== */
  function renderNets() {
    $('#nets').innerHTML = NETS.map(n =>
      `<button type="button" class="net" role="radio" aria-checked="${n.id === S.net}" tabindex="${n.id === S.net ? 0 : -1}" data-net="${n.id}">${n.name}<small>${fmtN(n.limit)}</small></button>`).join('');
  }
  function setNet(id) {
    S.net = netOf(id).id;
    open = false;
    $$('.net').forEach(b => { const on = b.dataset.net === S.net; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; });
    prefs();
    render();
  }
  $('#nets').addEventListener('click', e => { const b = e.target.closest('[data-net]'); if (b) setNet(b.dataset.net); });
  $('#nets').addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const i = NETS.findIndex(n => n.id === S.net);
    const j = (i + (e.key === 'ArrowRight' ? 1 : NETS.length - 1)) % NETS.length;
    setNet(NETS[j].id);
    $(`[data-net="${NETS[j].id}"]`).focus();
  });

  /* ===================== ESTILOS ===================== */
  function setMode(id) {
    active = id || null;
    $('#mode').hidden = !active;
    $('#mode-name').textContent = active ? F.apply(F.get(active).name, active) : '';
    $$('[data-style]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.style === active)));
  }
  function applyStyle(id) {
    const s = input.selectionStart, e = input.selectionEnd;
    if (s === e) { setMode(active === id ? null : id); input.focus(); return false; }
    replace(s, e, F.toggle(input.value.slice(s, e), id), 'select');
    return true;
  }
  $('#sgrid').innerHTML = F.styles.map(st =>
    `<button type="button" class="sbtn" data-style="${st.id}" aria-pressed="false"><span>${esc(F.apply(st.name, st.id))}</span><small>${esc(st.name)}</small></button>`).join('');
  $('#mode-off').addEventListener('click', () => { setMode(null); input.focus(); });

  input.addEventListener('beforeinput', e => {
    if (!active || e.isComposing || e.inputType !== 'insertText' || !e.data) return;
    e.preventDefault();
    input.setRangeText(F.apply(e.data, active), input.selectionStart, input.selectionEnd, 'end');
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
  // Teclados móviles que escriben por "composición"
  input.addEventListener('compositionstart', () => { compStart = input.selectionStart; });
  input.addEventListener('compositionend', () => {
    if (!active || compStart < 0) return;
    const end = input.selectionStart;
    const seg = input.value.slice(compStart, end);
    if (seg) {
      input.setRangeText(F.apply(seg, active), compStart, end, 'end');
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
    compStart = -1;
  });

  /* ===================== INSERTAR ===================== */
  function lineSpan() {
    const v = input.value, s = input.selectionStart;
    let e = input.selectionEnd;
    if (e > s && v[e - 1] === '\n') e--;
    const ls = v.lastIndexOf('\n', s - 1) + 1;
    let le = v.indexOf('\n', e);
    if (le === -1) le = v.length;
    return [ls, le];
  }
  function prefixLines(make) {
    const v = input.value, s = input.selectionStart, e = input.selectionEnd;
    if (s !== e && v.slice(s, e).includes('\n')) {
      const [ls, le] = lineSpan();
      let n = 0;
      const out = v.slice(ls, le).split('\n').map(l => l.trim() ? make(++n) + ' ' + l.replace(/^\s+/, '') : l).join('\n');
      replace(ls, le, out, 'select');
    } else {
      replace(s, e, make(1) + ' ' + v.slice(s, e), 'end');
    }
  }
  function block(str) {
    const v = input.value, s = input.selectionStart, e = input.selectionEnd;
    const pre = s > 0 && v[s - 1] !== '\n' ? '\n' : '';
    const post = e < v.length && v[e] === '\n' ? '' : '\n';
    replace(s, e, pre + str + post, 'end');
  }
  function moveTags() {
    const v = input.value;
    const tags = [];
    let rest = v.replace(/(^|[^\p{L}\p{N}_&])(#[\p{L}\p{N}_]+)/gu, (m, a, t) => { if (!tags.includes(t)) tags.push(t); return a; });
    if (!tags.length) { toast('No hay hashtags en el texto'); return; }
    rest = rest.split('\n').map(l => l.replace(/[ \t]{2,}/g, ' ').replace(/[ \t]+$/, '')).join('\n')
      .replace(/\n{3,}/g, '\n\n')
      .replace(/(?:\n[ \t]*[.\u2800\u3164]?[ \t]*)+$/u, '');
    replaceAll(rest + '\n\n.\n.\n.\n' + tags.join(' '));
    toast(`${tags.length} hashtags movidos al final`, { label: 'Deshacer', fn: undo });
  }

  $('#bullets').innerHTML = BULLETS.map(b => `<button type="button" class="chip" data-bullet="${esc(b)}">${esc(b)}</button>`).join('');
  $('#seps').innerHTML = SEPS.map(b => `<button type="button" class="chip" data-sep="${esc(b)}">${esc(b)}</button>`).join('');

  /* ===================== MAYÚSCULAS ===================== */
  const CASES = {
    upper: s => s.toLocaleUpperCase('es'),
    lower: s => s.toLocaleLowerCase('es'),
    title: s => s.toLocaleLowerCase('es').replace(/(^|[\s\-"'“(¿¡/])(\p{L})/gu, (m, a, b) => a + b.toLocaleUpperCase('es')),
    sentence: s => s.toLocaleLowerCase('es').replace(/(^[^\p{L}]*|[.!?…][^\p{L}\n]*\s[^\p{L}]*|\n[^\p{L}]*)(\p{L})/gu, (m, a, b) => a + b.toLocaleUpperCase('es'))
  };
  function applyCase(kind) {
    let s = input.selectionStart, e = input.selectionEnd;
    if (s === e) { s = 0; e = input.value.length; }
    if (s === e) return;
    replace(s, e, F.changeCase(input.value.slice(s, e), CASES[kind]), 'select');
  }

  /* ===================== PLANTILLAS ===================== */
  $('#tpls').innerHTML = TPLS.map((t, i) => `<button type="button" class="tpl" data-tpl="${i}"><b>${esc(t.name)}</b><small>${esc(t.desc)}</small></button>`).join('');
  function loadTpl(i) {
    const t = TPLS[i];
    if (!t) return;
    if (t.net) setNet(t.net);
    replaceAll(t.text());
    toast(`Plantilla «${t.name}» cargada`, { label: 'Deshacer', fn: undo });
  }

  /* ===================== EMOJIS ===================== */
  function renderEcats() {
    const cats = [{ id: 'recent', name: 'Recientes', icon: '🕘' }].concat(EMO);
    $('#ecats').innerHTML = cats.map(c =>
      `<button type="button" class="ecat" role="tab" aria-selected="${c.id === ecat}" data-ecat="${c.id}" title="${esc(c.name)}" aria-label="${esc(c.name)}">${c.icon}</button>`).join('');
  }
  function renderEmoji() {
    const q = norm($('#emoji-q').value.trim());
    let items, txt = false;
    if (q) items = EMO.flatMap(c => c.items).filter(it => norm(it.k).includes(q) || it.e === q);
    else if (ecat === 'recent') items = recents.map(e => ({ e, k: '' }));
    else { const c = EMO.find(x => x.id === ecat) || EMO[0]; items = c.items; txt = c.id === 'texto'; }
    $('#egrid').innerHTML = items.length
      ? items.map(it => `<button type="button"${txt ? ' class="txt"' : ''} data-emoji="${esc(it.e)}" title="${esc(it.k || it.e)}" aria-label="${esc(it.k || it.e)}">${esc(it.e)}</button>`).join('')
      : `<p>${q ? 'Sin resultados. Prueba con otra palabra.' : 'Aquí aparecerán los emojis que uses.'}</p>`;
  }
  function addEmoji(em) {
    replace(input.selectionStart, input.selectionEnd, em, 'end');
    recents = [em].concat(recents.filter(x => x !== em)).slice(0, 36);
    store.set('recent', recents);
  }
  $('#emoji-q').addEventListener('input', renderEmoji);
  $('#emoji-q').addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); const b = $('#egrid [data-emoji]'); if (b) addEmoji(b.dataset.emoji); }
  });

  /* ===================== PANELES ===================== */
  function setPop(name) {
    popName = name || null;
    $$('[data-pop]').forEach(b => b.setAttribute('aria-expanded', String(b.dataset.pop === popName)));
    $$('.pop').forEach(p => { p.hidden = p.id !== 'pop-' + popName; });
    if (popName === 'emoji') {
      renderEcats(); renderEmoji();
      if (matchMedia('(hover: hover)').matches) $('#emoji-q').focus();
    }
  }

  const tools = $('#tools');
  // Mantener el foco y la selección del texto al pulsar botones
  tools.addEventListener('mousedown', e => { if (e.target.closest('button')) e.preventDefault(); });
  tools.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if (d.pop) { setPop(popName === d.pop ? null : d.pop); return; }
    if (d.style) { applyStyle(d.style); if (b.classList.contains('sbtn')) setPop(null); return; }
    if (d.ecat) { ecat = d.ecat; $('#emoji-q').value = ''; renderEcats(); renderEmoji(); return; }
    if (d.emoji) { addEmoji(d.emoji); return; }
    if (d.bullet) { prefixLines(() => d.bullet); setPop(null); return; }
    if (d.list) {
      const mk = d.list === 'num' ? n => n + '.' : d.list === 'keycap' ? n => KEYCAPS[n - 1] || n + '.' : n => n <= 20 ? String.fromCodePoint(0x2460 + n - 1) : n + '.';
      prefixLines(mk); setPop(null); return;
    }
    if (d.sep) { block(d.sep); setPop(null); return; }
    if (d.special === 'inv') { replace(input.selectionStart, input.selectionEnd, '\u2800', 'end'); setPop(null); return; }
    if (d.special === 'hashblock') { block('.\n.\n.'); setPop(null); return; }
    if (d.special === 'movetags') { moveTags(); setPop(null); return; }
    if (d.case) { applyCase(d.case); setPop(null); return; }
    if (d.tpl) { loadTpl(+d.tpl); setPop(null); return; }
  });
  document.addEventListener('click', e => { if (popName && !e.target.closest('#tools')) setPop(null); });

  $('#clear-fmt').addEventListener('click', () => {
    let s = input.selectionStart, e = input.selectionEnd;
    if (s === e) { s = 0; e = input.value.length; }
    const sel = input.value.slice(s, e), clean = F.plain(sel);
    if (clean === sel) { toast('No hay estilos que quitar'); return; }
    replace(s, e, clean, 'select');
    setMode(null);
  });
  $('#undo').addEventListener('click', undo);
  $('#redo').addEventListener('click', redo);

  /* ===================== ENTRADA DE TEXTO ===================== */
  input.addEventListener('input', () => {
    clearTimeout(typeT);
    typeT = setTimeout(snap, 400);
    changed();
  });
  input.addEventListener('keydown', e => {
    if (e.key === 'Escape' && active) { e.preventDefault(); setMode(null); return; }
    if (!(e.metaKey || e.ctrlKey) || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k === 'z' && !e.shiftKey) { e.preventDefault(); undo(); }
    else if ((k === 'z' && e.shiftKey) || k === 'y') { e.preventDefault(); redo(); }
    else if (k === 'b') { e.preventDefault(); applyStyle('bold'); }
    else if (k === 'i') { e.preventDefault(); applyStyle('italic'); }
    else if (k === 'u') { e.preventDefault(); applyStyle('underline'); }
    else if (k === 'enter') { e.preventDefault(); copyOut(); }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && popName) { setPop(null); return; }
    if ((e.metaKey || e.ctrlKey) && !e.altKey && e.key.toLowerCase() === 's') { e.preventDefault(); saveDraft(); }
  });
  $('#sample-clear').addEventListener('click', () => { replaceAll(''); input.focus(); });

  /* ===================== OPCIONES ===================== */
  const oInv = $('#o-inv'), oTrim = $('#o-trim'), oIndent = $('#o-indent'), oShow = $('#o-show');
  oInv.value = S.inv; oTrim.checked = S.trim; oIndent.checked = S.indent; oShow.checked = S.show;
  oInv.addEventListener('change', () => { S.inv = INV[oInv.value] ? oInv.value : 'braille'; prefs(); render(); });
  oTrim.addEventListener('change', () => { S.trim = oTrim.checked; prefs(); render(); });
  oIndent.addEventListener('change', () => { S.indent = oIndent.checked; prefs(); render(); });
  oShow.addEventListener('change', () => { S.show = oShow.checked; prefs(); render(); });

  $('#pv').addEventListener('click', e => { if (e.target.closest('[data-more]')) { open = !open; render(); } });

  /* ===================== COPIAR / COMPARTIR ===================== */
  async function copyText(str) {
    try { await navigator.clipboard.writeText(str); return true; } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = str; ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
      document.body.append(ta); ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
      ta.remove();
      return ok;
    }
  }
  let copyT = 0;
  async function copyOut() {
    const out = convert(input.value);
    if (!out.trim()) { toast('Escribe algo primero'); input.focus(); return; }
    const ok = await copyText(out);
    const b = $('#copy');
    if (ok) {
      b.classList.add('ok'); $('#copy-l').textContent = '¡Copiado!';
      clearTimeout(copyT);
      copyT = setTimeout(() => { b.classList.remove('ok'); $('#copy-l').textContent = 'Copiar texto'; }, 1800);
      toast(`Listo. Pégalo en ${netOf(S.net).name}.`);
    } else toast('No se pudo copiar. Selecciona el texto y cópialo a mano.');
  }
  $('#copy').addEventListener('click', copyOut);

  if (navigator.share && !inFrame) {
    $('#share').hidden = false;
    $('#share').addEventListener('click', () => {
      const out = convert(input.value);
      if (!out.trim()) { toast('Escribe algo primero'); return; }
      navigator.share({ text: out }).catch(() => {});
    });
  }
  if (inFrame) $('#dl').hidden = true;
  $('#dl').addEventListener('click', () => {
    const out = convert(input.value);
    if (!out.trim()) { toast('Escribe algo primero'); return; }
    const url = URL.createObjectURL(new Blob([out], { type: 'text/plain;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url; a.download = 'spacered-texto.txt';
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  });

  /* ===================== BORRADORES ===================== */
  const rtf = new Intl.RelativeTimeFormat('es', { numeric: 'auto' });
  function ago(ts) {
    const m = Math.round((Date.now() - ts) / 60000);
    if (m < 1) return 'ahora';
    if (m < 60) return rtf.format(-m, 'minute');
    const h = Math.round(m / 60);
    if (h < 24) return rtf.format(-h, 'hour');
    const d = Math.round(h / 24);
    if (d < 7) return rtf.format(-d, 'day');
    return new Date(ts).toLocaleDateString('es-PE', { day: 'numeric', month: 'short' });
  }
  function renderDrafts() {
    $('#dlist').innerHTML = drafts.map(d =>
      `<li class="${d.id === S.draft ? 'cur' : ''}"><button type="button" class="dl-open" data-open="${esc(d.id)}"><b>${esc(d.title)}</b>` +
      `<small>${esc(ago(d.at))} · ${fmtN(Array.from(d.text).length)} caracteres · ${esc(netOf(d.net).name)}</small></button>` +
      `<button type="button" class="dl-del" data-del="${esc(d.id)}" aria-label="Eliminar «${esc(d.title)}»" title="Eliminar">${ICONS.trash}</button></li>`).join('');
    $('#dempty').hidden = drafts.length > 0;
  }
  const saveDrafts = () => store.set('drafts', drafts);
  function saveDraft() {
    const t = input.value;
    if (!t.trim()) { toast('Escribe algo antes de guardar'); return; }
    const title = (F.plain(t).split('\n').map(l => l.trim()).find(l => /[\p{L}\p{N}]/u.test(l)) || 'Sin título').slice(0, 70);
    let d = drafts.find(x => x.id === S.draft);
    if (d) {
      Object.assign(d, { text: t, title, net: S.net, at: Date.now() });
      drafts = [d].concat(drafts.filter(x => x !== d));
    } else {
      d = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), title, text: t, net: S.net, at: Date.now() };
      drafts.unshift(d);
      S.draft = d.id;
    }
    drafts = drafts.slice(0, 50);
    saveDrafts(); prefs(); renderDrafts();
    toast('Borrador guardado en este navegador');
  }
  function newDoc() {
    if (!input.value) { S.draft = null; prefs(); renderDrafts(); input.focus(); return; }
    replaceAll('');
    S.draft = null; prefs(); renderDrafts();
    toast('Texto borrado', { label: 'Deshacer', fn: undo });
  }
  $('#save').addEventListener('click', saveDraft);
  $('#clear').addEventListener('click', newDoc);
  $('#new-doc').addEventListener('click', newDoc);
  $('#dlist').addEventListener('click', e => {
    const o = e.target.closest('[data-open]'), del = e.target.closest('[data-del]');
    if (o) {
      const d = drafts.find(x => x.id === o.dataset.open);
      if (!d) return;
      S.draft = d.id;
      if (d.net) setNet(d.net);
      replaceAll(d.text);
      prefs(); renderDrafts();
      toast('Borrador abierto', { label: 'Deshacer', fn: undo });
      $('#editor').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    } else if (del) {
      const i = drafts.findIndex(x => x.id === del.dataset.del);
      if (i < 0) return;
      const [d] = drafts.splice(i, 1);
      if (S.draft === d.id) S.draft = null;
      saveDrafts(); prefs(); renderDrafts();
      toast('Borrador eliminado', { label: 'Deshacer', fn: () => { drafts.splice(i, 0, d); saveDrafts(); renderDrafts(); } });
    }
  });

  /* ===================== AVISOS ===================== */
  let toastT = 0;
  function toast(msg, act) {
    const t = $('#toast'), b = $('#toast-act');
    $('#toast-msg').textContent = msg;
    b.hidden = !act;
    b.onclick = act ? () => { act.fn(); t.hidden = true; } : null;
    if (act) b.textContent = act.label;
    t.hidden = false;
    t.style.animation = 'none'; void t.offsetWidth; t.style.animation = '';
    clearTimeout(toastT);
    toastT = setTimeout(() => { t.hidden = true; }, act ? 5000 : 2400);
  }

  /* ===================== GENERADOR DE LETRAS ===================== */
  const genIn = $('#gen-in');
  function renderGen() {
    const v = genIn.value.trim() || 'Spacered';
    $('#gen').innerHTML = F.styles.map(st =>
      `<button type="button" class="gbtn" data-gen="${st.id}"><span>${esc(F.apply(v, st.id))}</span><small>${esc(st.name)}<em>Copiar</em></small></button>`).join('');
  }
  genIn.addEventListener('input', renderGen);
  $('#gen').addEventListener('click', async e => {
    const b = e.target.closest('[data-gen]');
    if (!b) return;
    const ok = await copyText(F.apply(genIn.value.trim() || 'Spacered', b.dataset.gen));
    if (!ok) { toast('No se pudo copiar'); return; }
    b.classList.add('ok'); b.querySelector('em').textContent = 'Copiado';
    setTimeout(() => { b.classList.remove('ok'); b.querySelector('em').textContent = 'Copiar'; }, 1500);
  });

  /* ===================== INICIO ===================== */
  function start(d) {
    d = d || {};
    const saved = store.get('text', null);
    input.value = typeof d.text === 'string' ? d.text : typeof saved === 'string' ? saved : SAMPLE;
    if (d.net) S.net = netOf(d.net).id;
    hist.st = []; hist.i = -1;
    snap();
    renderNets();
    renderDrafts();
    renderGen();
    render();
  }
  const H = window.claude && window.claude.hot;
  if (H && H.snapshot) H.snapshot(() => ({ text: input.value, net: S.net }));
  if (H && H.ready) { start({}); H.ready(start); } else start((H && H.data) || {});

  // Refrescar los "hace X minutos" de los borradores
  setInterval(renderDrafts, 60000);
  addEventListener('claude:export', e => {
    if (e.detail && e.detail.setRows) e.detail.setRows('#dlist', drafts.map(d => ({ Borrador: d.title, Red: netOf(d.net).name, Texto: d.text })));
  });
  void loader;
}
