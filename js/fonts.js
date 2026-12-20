/* Spacered · autor: mjmc4498 — estilos de letra Unicode (negrita, cursiva, manuscrita...)
   Funcionan en Instagram, TikTok, X, LinkedIn y Facebook porque no son
   formato real: son caracteres Unicode distintos que se ven con estilo. */
(function () {
  'use strict';

  function mk(up, low, dig, ex) {
    var m = {};
    for (var i = 0; i < 26; i++) {
      if (up != null) m[String.fromCharCode(65 + i)] = String.fromCodePoint(up + i);
      if (low != null) m[String.fromCharCode(97 + i)] = String.fromCodePoint(low + i);
    }
    if (dig != null) for (var d = 0; d < 10; d++) m[String(d)] = String.fromCodePoint(dig + d);
    if (ex) for (var k in ex) m[k] = String.fromCodePoint(ex[k]);
    return m;
  }

  // Mapa de mayúsculas para ambos casos (cuadros, burbujas negras)
  function upperOnly(start) {
    var m = {};
    for (var i = 0; i < 26; i++) {
      var c = String.fromCodePoint(start + i);
      m[String.fromCharCode(65 + i)] = c;
      m[String.fromCharCode(97 + i)] = c;
    }
    return m;
  }

  function fromStrings(plain, fancy) {
    var m = {}, a = Array.from(plain), b = Array.from(fancy);
    a.forEach(function (ch, i) { if (b[i]) m[ch] = b[i]; });
    return m;
  }

  var circled = mk(0x24B6, 0x24D0, null);
  circled['0'] = '\u24EA';
  for (var i = 1; i < 10; i++) circled[String(i)] = String.fromCodePoint(0x2460 + i - 1);

  var circledNeg = upperOnly(0x1F150);
  circledNeg['0'] = '\u24FF';
  for (var j = 1; j < 10; j++) circledNeg[String(j)] = String.fromCodePoint(0x2776 + j - 1);

  var wide = {};
  for (var c = 0x21; c <= 0x7E; c++) wide[String.fromCharCode(c)] = String.fromCodePoint(c + 0xFEE0);
  wide[' '] = '\u3000';

  var STYLES = [
    { id: 'bold', name: 'Negrita', key: 'B', map: mk(0x1D400, 0x1D41A, 0x1D7CE) },
    { id: 'italic', name: 'Cursiva', key: 'I', map: mk(0x1D434, 0x1D44E, null, { h: 0x210E }) },
    { id: 'bolditalic', name: 'Negrita cursiva', map: mk(0x1D468, 0x1D482, 0x1D7CE) },
    { id: 'sansbold', name: 'Sans negrita', map: mk(0x1D5D4, 0x1D5EE, 0x1D7EC) },
    { id: 'sansitalic', name: 'Sans cursiva', map: mk(0x1D608, 0x1D622, 0x1D7E2) },
    { id: 'sansbolditalic', name: 'Sans negrita cursiva', map: mk(0x1D63C, 0x1D656, 0x1D7EC) },
    { id: 'sans', name: 'Sans fina', map: mk(0x1D5A0, 0x1D5BA, 0x1D7E2) },
    { id: 'mono', name: 'Máquina de escribir', map: mk(0x1D670, 0x1D68A, 0x1D7F6) },
    { id: 'script', name: 'Manuscrita', map: mk(0x1D49C, 0x1D4B6, null, { B: 0x212C, E: 0x2130, F: 0x2131, H: 0x210B, I: 0x2110, L: 0x2112, M: 0x2133, R: 0x211B, e: 0x212F, g: 0x210A, o: 0x2134 }) },
    { id: 'boldscript', name: 'Manuscrita negrita', map: mk(0x1D4D0, 0x1D4EA, 0x1D7CE) },
    { id: 'fraktur', name: 'Gótica', map: mk(0x1D504, 0x1D51E, null, { C: 0x212D, H: 0x210C, I: 0x2111, R: 0x211C, Z: 0x2128 }) },
    { id: 'boldfraktur', name: 'Gótica negrita', map: mk(0x1D56C, 0x1D586, 0x1D7CE) },
    { id: 'double', name: 'Doble trazo', map: mk(0x1D538, 0x1D552, 0x1D7D8, { C: 0x2102, H: 0x210D, N: 0x2115, P: 0x2119, Q: 0x211A, R: 0x211D, Z: 0x2124 }) },
    { id: 'smallcaps', name: 'Versalitas', map: fromStrings('abcdefghijklmnopqrstuvwxyz', 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ') },
    { id: 'wide', name: 'Ancha', map: wide },
    { id: 'circled', name: 'Burbujas', map: circled },
    { id: 'circledneg', name: 'Burbujas negras', map: circledNeg },
    { id: 'squared', name: 'Cuadros', map: upperOnly(0x1F130) },
    { id: 'squaredneg', name: 'Cuadros negros', map: upperOnly(0x1F170) },
    { id: 'underline', name: 'Subrayado', key: 'U', mark: '\u0332' },
    { id: 'strike', name: 'Tachado', mark: '\u0336' }
  ];

  var byId = {};
  var rev = {};   // carácter con estilo -> { k: letra normal, s: id de estilo }
  STYLES.forEach(function (st) {
    byId[st.id] = st;
    if (!st.map) return;
    Object.keys(st.map).forEach(function (k) {
      var v = st.map[k];
      if (v === k) return;
      // No sobrescribir: el primer estilo (y la minúscula) gana en mapas compartidos
      if (!rev[v]) rev[v] = { k: k, s: st.id };
    });
  });

  var MARKS = /[\u0332\u0336]/g;

  var seg = (typeof Intl !== 'undefined' && Intl.Segmenter) ? new Intl.Segmenter('es', { granularity: 'grapheme' }) : null;
  function graphemes(text) {
    if (seg) return Array.from(seg.segment(text), function (s) { return s.segment; });
    return Array.from(text);
  }

  // Quita los estilos de letra pero conserva subrayado/tachado
  function unstyle(text) {
    var out = '';
    for (var ch of text) out += rev[ch] ? rev[ch].k : ch;
    return out.normalize('NFC');
  }

  // Texto completamente limpio
  function plain(text) {
    return unstyle(text).replace(MARKS, '').normalize('NFC');
  }

  function applyMap(text, st) {
    // NFD separa tildes y ñ: la letra base toma el estilo y la tilde se conserva
    var out = '';
    for (var ch of text.normalize('NFD')) out += st.map[ch] || ch;
    return out.normalize('NFC');
  }

  function applyMark(text, mark) {
    return graphemes(text.normalize('NFC')).map(function (g) {
      return /^\s+$/.test(g) ? g : g + mark;
    }).join('');
  }

  function hasMarkEverywhere(text, mark) {
    var gs = graphemes(text).filter(function (g) { return !/^\s+$/.test(g); });
    return gs.length > 0 && gs.every(function (g) { return g.indexOf(mark) !== -1; });
  }

  // Aplica un estilo; si el texto ya lo tiene, lo quita (comportamiento de interruptor)
  function toggle(text, id) {
    var st = byId[id];
    if (!st) return text;
    if (st.mark) {
      var clean = text.split(st.mark).join('');
      return hasMarkEverywhere(text, st.mark) ? clean.normalize('NFC') : applyMark(clean, st.mark);
    }
    var base = unstyle(text);
    var styled = applyMap(base, st);
    return styled === text.normalize('NFC') ? base : styled;
  }

  function apply(text, id) {
    var st = byId[id];
    if (!st) return text;
    return st.mark ? applyMark(text.split(st.mark).join(''), st.mark) : applyMap(unstyle(text), st);
  }

  // Cambia mayúsculas/minúsculas respetando el estilo de cada letra
  function changeCase(text, fn) {
    var info = Array.from(text).map(function (ch) {
      return rev[ch] ? { k: rev[ch].k, s: rev[ch].s } : { k: ch, s: null };
    });
    var base = info.map(function (x) { return x.k; }).join('');
    var next = Array.from(fn(base));
    if (next.length !== info.length) return fn(plain(text));
    return next.map(function (ch, i) {
      var s = info[i].s;
      if (!s) return ch;
      var m = byId[s].map;
      return m[ch] || m[ch.toLowerCase()] || ch;
    }).join('');
  }

  window.SpaceFonts = {
    styles: STYLES,
    get: function (id) { return byId[id]; },
    apply: apply,
    toggle: toggle,
    unstyle: unstyle,
    plain: plain,
    changeCase: changeCase,
    graphemes: graphemes
  };
})();
