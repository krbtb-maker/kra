/* ikra blog - Zihin Yarisi (ES3; BB OS 5 / Symbian uyumlu).
   Konu sayfasindan gelinir: oyun.html?d=<ders>&k=<konu-sayfasi>
   Modlar: hizli (60 sn), can (3 can), pratik (suresiz). Kayit: sset (theme.js). */
var OY = {
  T: {},        /* konu -> {t, q:[...]} */
  order: [],    /* ders icindeki konu sirasi */
  add: function (href, t, q) { OY.T[href] = { t: t, q: q }; OY.order.push(href); }
};
var DERS = {
  mat: 'Matematik', turkce: 'Türkçe', edebiyat: 'Türk Dili ve Edebiyatı', cografya: 'Coğrafya',
  tarih: 'Tarih', sanat: 'Sanat Tarihi', felsefe: 'Felsefe', mantik: 'Mantık', psikoloji: 'Psikoloji',
  sosyoloji: 'Sosyoloji', din: 'Din Kültürü', fizik: 'Fizik', kimya: 'Kimya', biyoloji: 'Biyoloji', ingilizce: 'İngilizce'
};
var MODS = {
  hizli: { ad: 'Hızlı tur', ac: '60 saniye. Doğru +2 sn, yanlış −3 sn.' },
  can: { ad: 'Üç can', ac: 'Süre yok, 3 yanlışta biter. Her soruda 15 sn.' },
  pratik: { ad: 'Pratik', ac: 'Süresiz, puan tutulmaz; yanlışları öğren.' }
};

var G = null;          /* oyun durumu */
var OYD = '', OYK = '';  /* ders, konu */

function oyEsc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function oyEl(id) { return document.getElementById(id); }
function oyShuffle(a) { var i, j, t; for (i = a.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function oyKey(mode) { return 'oy' + (window.okHash ? okHash(OYD + '|' + OYK) : OYK.length) + mode; }
function oyBest(mode) { var v = parseInt(window.sget ? sget(oyKey(mode)) : '', 10); return isNaN(v) ? 0 : v; }

/* ---- soru havuzu ---- */
function oyPool() {
  var p = [], i, k, gen = window.UR && UR[OYK] ? UR[OYK] : null, t = OY.T[OYK], mixed = false;
  if (OYK === '*') {
    for (i = 0; i < OY.order.length; i++) { k = OY.T[OY.order[i]]; p = p.concat(k.q); }
    return { q: p, gen: null, mixed: false };
  }
  if (t) { p = p.concat(t.q); }
  if (!gen && p.length < 8) {   /* az soru: ayni dersin diger konularindan da ekle */
    for (i = 0; i < OY.order.length; i++) { if (OY.order[i] !== OYK) { p = p.concat(OY.T[OY.order[i]].q); } }
    mixed = true;
  }
  return { q: p, gen: gen, mixed: mixed };
}
function oyNext() {
  var q, src;
  if (G.pool.gen && (!G.bag.length || Math.random() < 0.7)) { q = G.pool.gen(); }
  else {
    if (!G.bag.length) { G.bag = oyShuffle(G.pool.q.slice(0)); }
    q = G.bag.pop();
  }
  src = [q[1]].concat(q[2].slice(0, 3));
  G.cur = { q: q[0], a: q[1], o: oyShuffle(src) };
}

/* ---- ekranlar ---- */
function oyTitle() {
  if (OYK === '*') { return (DERS[OYD] || 'Ders') + ' – Karışık'; }
  return OY.T[OYK] ? OY.T[OYK].t : (DERS[OYD] || 'Konu');
}
function oyStart() {
  var p = oyPool(), h = '', m, n = p.q.length;
  h += '<div class="oyhead"><b>' + oyEsc(oyTitle()) + '</b><br><small>' + oyEsc(DERS[OYD] || '') + ' · ' +
    (p.gen ? 'Sınırsız üretilen sorular + ' : '') + n + ' soru' + (p.mixed ? ' (dersin diğer konuları da karışık)' : '') + '</small></div>';
  if (!n && !p.gen) { oyEl('oyw').innerHTML = h + '<div class="note">Bu konu için henüz soru yok.</div>'; return false; }
  h += '<table class="oymods" cellspacing="0" cellpadding="0">';
  for (m in MODS) {
    if (MODS.hasOwnProperty(m)) {
      h += '<tr><td><a href="#" class="solbtn oybig" onclick="return oyPlay(\'' + m + '\')">' + (oyLocked(m) ? '&#128274; ' : '') + MODS[m].ad + '</a></td><td><small>' + MODS[m].ac +
        (m !== 'pratik' ? '<br>Rekor: <b>' + oyBest(m) + '</b>' : '') + '</small></td></tr>';
    }
  }
  h += '</table><div class="oytip">Klavyeden <b>1–4</b> tuşlarıyla da cevap verebilirsin.</div>';
  oyEl('oyw').innerHTML = h;
  oySt('Hazır');
  return false;
}
function oySt(s) { var e = oyEl('oyst'); if (e) { e.innerHTML = s; } }

function oyLocked(m) { return m !== 'pratik' && window.premOk && !premOk(); }
function oyPlay(mode) {
  if (oyLocked(mode)) {
    oyEl('oyw').innerHTML = premBox('Zihin Yarışı (' + MODS[mode].ad + ')') +
      '<p><a href="#" class="solbtn" onclick="return oyPlay(\'pratik\')">Ücretsiz pratik moduyla oyna</a> <a href="#" class="solbtn" onclick="G=null;return oyStart()">Geri</a></p>';
    return false;
  }
  if (G && G.tm) { clearInterval(G.tm); }
  G = { mode: mode, pool: oyPool(), bag: [], score: 0, ok: 0, bad: 0, streak: 0, best: 0, lives: 3,
        time: mode === 'hizli' ? 600 : (mode === 'can' ? 150 : 0), lock: false, wrong: [], tm: null };
  oyNext(); oyDraw();
  if (mode !== 'pratik') { G.tm = setInterval(oyTick, 100); }
  return false;
}
function oyTick() {
  if (!G || G.lock) { return; }
  G.time -= 1;
  if (G.time <= 0) {
    if (G.mode === 'hizli') { oyEnd(); return; }
    oyAnswer(-1); return;   /* can modunda sure doldu = yanlis */
  }
  oyBar();
}
function oyBar() {
  var b = oyEl('oybar'), max = G.mode === 'hizli' ? 600 : 150, w;
  if (!b) { return; }
  w = Math.max(0, Math.min(100, Math.round(G.time * 100 / max)));
  b.style.width = w + '%';
  b.className = 'oybi' + (w < 25 ? ' oylow' : '');
  var t = oyEl('oytime'); if (t) { t.innerHTML = Math.ceil(G.time / 10) + ' sn'; }
}
function oyDraw() {
  var c = G.cur, h = '', i, hearts = '';
  for (i = 0; i < 3; i++) { hearts += '<span class="' + (i < G.lives ? 'oyh' : 'oyh oyh0') + '">&#9829;</span>'; }
  h += '<table class="oyinfo" cellspacing="0" cellpadding="0"><tr>' +
    '<td>Puan<br><b id="oyscore">' + G.score + '</b></td>' +
    '<td>Seri<br><b>' + (G.streak > 1 ? '×' + G.streak : '–') + '</b></td>' +
    '<td>' + (G.mode === 'can' ? 'Can<br>' + hearts : 'Doğru<br><b>' + G.ok + '/' + (G.ok + G.bad) + '</b>') + '</td></tr></table>';
  if (G.mode !== 'pratik') {
    h += '<div class="oypb"><div id="oybar" class="oybi" style="width:100%"></div></div><div class="oytime" id="oytime">&nbsp;</div>';
  }
  h += '<div class="oyq">' + oyEsc(c.q) + '</div><div class="oyopts">';
  for (i = 0; i < c.o.length; i++) {
    h += '<a href="#" id="oyo' + i + '" class="oyopt" onclick="return oyAnswer(' + i + ')"><span class="oyn">' + (i + 1) + '</span>' + oyEsc(c.o[i]) + '</a>';
  }
  h += '</div><div class="gbtns"><a href="#" class="solbtn" onclick="return oyEnd()">Bitir</a></div>';
  oyEl('oyw').innerHTML = h;
  if (G.mode !== 'pratik') { oyBar(); }
  oySt(MODS[G.mode].ad + ' · ' + oyEsc(oyTitle()));
}
function oyAnswer(i) {
  var c, right, el, k, add;
  if (!G || G.lock) { return false; }
  c = G.cur; right = i >= 0 && c.o[i] === c.a;
  G.lock = true;
  for (k = 0; k < c.o.length; k++) {
    el = oyEl('oyo' + k);
    if (el) { if (c.o[k] === c.a) { el.className = 'oyopt oyok'; } else if (k === i) { el.className = 'oyopt oybad'; } }
  }
  if (right) {
    G.ok++; G.streak++; if (G.streak > G.best) { G.best = G.streak; }
    add = 10 + Math.min(G.streak - 1, 10) * 2;
    if (G.mode !== 'pratik') { G.score += add; }
    if (G.mode === 'hizli') { G.time = Math.min(600, G.time + 20); }
    oySnd(1);
  } else {
    G.bad++; G.streak = 0;
    G.wrong.push([c.q, c.a]);
    if (G.mode === 'hizli') { G.time = Math.max(1, G.time - 30); }
    if (G.mode === 'can') { G.lives--; }
    oySnd(0);
  }
  var sc = oyEl('oyscore'); if (sc) { sc.innerHTML = G.score + (right && G.mode !== 'pratik' ? ' <small class="oyplus">+' + add + '</small>' : ''); }
  setTimeout(function () {
    if (!G) { return; }
    G.lock = false;
    if (G.mode === 'can' && G.lives <= 0) { oyEnd(); return; }
    if (G.mode === 'can') { G.time = 150; }
    oyNext(); oyDraw();
  }, right ? 550 : 1400);
  return false;
}
function oyEnd() {
  var h = '', best, rec = false, n, i, acc;
  if (!G) { return false; }
  if (G.tm) { clearInterval(G.tm); G.tm = null; }
  n = G.ok + G.bad; acc = n ? Math.round(G.ok * 100 / n) : 0;
  if (G.mode !== 'pratik') {
    best = oyBest(G.mode);
    if (G.score > best) { rec = true; if (window.sset) { sset(oyKey(G.mode), G.score); } }
  }
  h += '<div class="oyhead"><b>' + (rec ? '&#9733; Yeni rekor! &#9733;' : 'Oyun bitti') + '</b></div>';
  h += '<table class="oyinfo" cellspacing="0" cellpadding="0"><tr><td>Puan<br><b>' + G.score + '</b></td><td>İsabet<br><b>%' + acc + '</b></td><td>En uzun seri<br><b>' + G.best + '</b></td></tr></table>';
  h += '<p>Doğru: <b>' + G.ok + '</b> · Yanlış: <b>' + G.bad + '</b>' + (G.mode !== 'pratik' ? ' · Rekor: <b>' + Math.max(best, G.score) + '</b>' : '') + '</p>';
  if (G.wrong.length) {
    h += '<h3>Tekrar et</h3><div class="movelist">';
    for (i = 0; i < G.wrong.length && i < 10; i++) { h += '<p>' + oyEsc(G.wrong[i][0]) + '<br>&rarr; <b>' + oyEsc(G.wrong[i][1]) + '</b></p>'; }
    h += '</div>';
  }
  h += '<div class="gbtns"><a href="#" class="solbtn" onclick="return oyPlay(\'' + G.mode + '\')">Tekrar oyna</a><a href="#" class="solbtn" onclick="G=null;return oyStart()">Mod seç</a>' +
    (OYK && OYK !== '*' ? '<a class="solbtn" href="' + oyEsc(OYK) + '">Konuya dön</a>' : '') + '</div>';
  oyEl('oyw').innerHTML = h;
  oySt('Bitti');
  G.lock = true;
  return false;
}

/* ---- ses: dogru = iki tiz ton, yanlis = kalin ton (destek yoksa sessiz) ---- */
var OY_SES = true;
function oySnd(ok) {
  var c;
  if (!OY_SES || !window.sndCtx) { return; }
  c = sndCtx(); if (!c) { return; }
  try {
    if (c.resume) { c.resume(); }
    if (ok) { sndTone(c, 880, 0, 0.08, 0.15); sndTone(c, 1320, 0.08, 0.1, 0.15); }
    else { sndTone(c, 220, 0, 0.25, 0.2); }
  } catch (e) {}
}

/* ---- klavye: 1-4 ---- */
document.onkeypress = function (e) {
  var c;
  e = e || window.event;
  c = e.which || e.keyCode;
  if (G && !G.lock && c >= 49 && c <= 52) { oyAnswer(c - 49); return false; }
  return true;
};

/* ---- konu secici (parametresiz acilinca) ---- */
var OY_DERSLER = ['mat', 'turkce', 'edebiyat', 'cografya', 'tarih', 'sanat', 'felsefe', 'mantik', 'psikoloji', 'sosyoloji', 'din', 'fizik', 'kimya', 'biyoloji', 'ingilizce'];
function oyHub() {
  var h = '<div class="oyhead"><b>Zihin Yarışı</b><br><small>Bir ders seç; o dersin konuları listelenir.</small></div><div class="oyhub">', i;
  for (i = 0; i < OY_DERSLER.length; i++) {
    h += '<a class="solbtn oybig" href="oyun.html?d=' + OY_DERSLER[i] + '">' + DERS[OY_DERSLER[i]] + '</a> ';
  }
  oyEl('oyw').innerHTML = h + '</div>';
  oySt('Ders seç');
}
function oyTopics() {
  var h = '<div class="oyhead"><b>' + oyEsc(DERS[OYD]) + '</b><br><small>Konu seç ya da tüm dersi karışık oyna.</small></div>', i, k;
  h += '<p><a class="solbtn oybig" href="oyun.html?d=' + OYD + '&amp;k=*">&#9654; Karışık (tüm konular)</a></p><ul class="sl">';
  for (i = 0; i < OY.order.length; i++) {
    k = OY.order[i];
    h += '<li><a href="oyun.html?d=' + OYD + '&amp;k=' + encodeURIComponent(k) + '">' + oyEsc(OY.T[k].t) + '</a></li>';
  }
  h += '</ul><p><a class="solbtn" href="oyun.html">&larr; Dersler</a></p>';
  oyEl('oyw').innerHTML = h;
  oySt(DERS[OYD]);
}
function oyInit() {
  var nj = oyEl('nojs'); if (nj) { nj.style.display = 'none'; }
  oyEl('game').style.display = 'block';
  if (!OYD || !DERS[OYD]) { oyHub(); return; }
  if (!OYK) { oyTopics(); return; }
  try { document.title = oyTitle() + ' | Zihin Yarışı'; } catch (e) {}
  var h1 = document.getElementsByTagName('h1'); if (h1.length) { h1[0].innerHTML = 'Zihin Yarışı: ' + oyEsc(oyTitle()); }
  oyStart();
}
