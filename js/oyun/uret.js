/* ikra blog - Zihin Yarisi soru ureteçleri (ES3; BB OS 5 / Symbian uyumlu).
   Her uretec bir soru dondurur: [soru, dogru, [yanlis1, yanlis2, yanlis3]] ; cevaplar metindir. */
var UR = {};
function R(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
function RP(a) { return a[Math.floor(Math.random() * a.length)]; }
function NG(v) { return v < 0 ? '−' + (-v) : String(v); }          /* eksi isaretini guzel yaz */
function GCD(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a; }
function FR(n, d) { /* sadelestirilmis kesir metni */
  var g = GCD(n, d), s = '';
  n = n / g; d = d / g; if (d < 0) { n = -n; d = -d; }
  if (d === 1) { return NG(n); }
  return NG(n) + '/' + d;
}
/* sayisal cevap icin 3 farkli, makul yanlis */
function NW(v, step) {
  var c = [], tr = [1, -1, 2, -2, 3, 10, -10, 5], i, x, seen = {};
  step = step || 1;
  seen[v] = 1;
  if (v !== 0 && Math.abs(v) < 1000) { tr.push('*2', '/2', 'neg'); }
  for (i = 0; c.length < 3 && i < 40; i++) {
    var t = RP(tr);
    if (t === '*2') { x = v * 2; } else if (t === '/2') { x = v / 2; } else if (t === 'neg') { x = -v; } else { x = v + t * step; }
    if (x !== Math.floor(x) && v === Math.floor(v)) { continue; }
    if (!seen[x]) { seen[x] = 1; c.push(NG(x)); }
  }
  return c;
}
function Q(q, v, step) { return [q, NG(v), NW(v, step)]; }
function FACT(n) { var f = 1; while (n > 1) { f *= n; n--; } return f; }
function COMB(n, r) { var x = 1, i; for (i = 0; i < r; i++) { x = x * (n - i) / (i + 1); } return Math.round(x); }

/* ---------- MATEMATIK ---------- */
UR['mat1/01-temel-kavramlar.html'] = function () {
  var a = R(-30, 30), b = R(-30, 30), op = RP(['+', '−', '×', '÷']);
  if (op === '+') { return Q(NG(a) + ' + (' + NG(b) + ') = ?', a + b); }
  if (op === '−') { return Q(NG(a) + ' − (' + NG(b) + ') = ?', a - b); }
  if (op === '×') { a = R(-12, 12); b = R(-12, 12); return Q('(' + NG(a) + ') × (' + NG(b) + ') = ?', a * b); }
  b = RP([2, 3, 4, 5, 6, 7, 8, 9, -2, -3, -4, -5]); a = b * R(-12, 12);
  return Q('(' + NG(a) + ') ÷ (' + NG(b) + ') = ?', a / b);
};
UR['mat1/02-sayi-basamaklari.html'] = function () {
  var t = R(1, 3), n, d, pos, names = ['birler', 'onlar', 'yüzler', 'binler'];
  if (t === 1) {
    n = R(1000, 9999); pos = R(0, 3); d = Math.floor(n / Math.pow(10, pos)) % 10;
    return Q(n + ' sayısında ' + names[pos] + ' basamağındaki rakamın basamak değeri kaçtır?', d * Math.pow(10, pos), Math.pow(10, pos));
  }
  if (t === 2) { var a = R(1, 9), b = R(0, 9); return Q('AB iki basamaklı sayısında A = ' + a + ', B = ' + b + ' ise AB + BA kaçtır?', 11 * (a + b)); }
  n = R(100, 999); return Q(n + ' sayısının rakamları toplamı kaçtır?', Math.floor(n / 100) + Math.floor(n / 10) % 10 + n % 10);
};
UR['mat1/03-bolme-ve-bolunebilme.html'] = function () {
  var b = RP([3, 4, 5, 6, 7, 8, 9, 11]), a = R(100, 9999);
  return Q(a + ' sayısının ' + b + ' ile bölümünden kalan kaçtır?', a % b);
};
UR['mat1/04-ebob-ekok.html'] = function () {
  var g = RP([2, 3, 4, 5, 6, 8, 12]), x = R(1, 9), y = R(1, 9);
  while (GCD(x, y) !== 1 || x === y) { x = R(1, 9); y = R(1, 9); }
  var a = g * x, b = g * y;
  if (R(0, 1)) { return Q('EBOB(' + a + ', ' + b + ') kaçtır?', g); }
  return Q('EKOK(' + a + ', ' + b + ') kaçtır?', g * x * y);
};
UR['mat1/05-rasyonel-ve-ondalik-sayilar.html'] = function () {
  if (R(0, 1)) {
    var b = RP([2, 3, 4, 5, 6]), d = RP([2, 3, 4, 5, 6]), a = R(1, b - 1 || 1), c = R(1, d - 1 || 1);
    var cor = FR(a * d + c * b, b * d);
    return [a + '/' + b + ' + ' + c + '/' + d + ' = ?', cor, [FR(a + c, b + d), FR(a * d + c * b + d, b * d), FR(a * c, b * d)]];
  }
  var x = R(1, 9), y = R(1, 9), v = x * y;
  var s = function (k) { return (k / 100).toString().replace('.', ','); };
  return ['0,' + x + ' × 0,' + y + ' = ?', s(v), [s(v * 10), s(v + 1), (v / 1000).toString().replace('.', ',')]];
};
UR['mat1/06-basit-esitsizlikler.html'] = function () {
  var a = R(2, 5), b = R(-5, 9), x = R(-3, 8), c = a * x + b + R(1, a - 1 || 1);
  /* a x + b < c  =>  x < (c-b)/a ; en buyuk tam sayi */
  var m = Math.ceil((c - b) / a) - 1;
  return Q(a + 'x + ' + b + ' < ' + c + ' eşitsizliğini sağlayan en büyük tam sayı kaçtır?', m);
};
UR['mat1/07-mutlak-deger.html'] = function () {
  if (R(0, 1)) { var a = R(-15, 15), b = R(-15, 15); return Q('|' + NG(a) + '| + |' + NG(b) + '| − |' + NG(a + b) + '| = ?', Math.abs(a) + Math.abs(b) - Math.abs(a + b)); }
  var k = R(-6, 6), r = R(1, 9);
  return Q('|x ' + (k >= 0 ? '− ' + k : '+ ' + (-k)) + '| = ' + r + ' denkleminin kökleri toplamı kaçtır?', 2 * k);
};
UR['mat1/08-uslu-sayilar.html'] = function () {
  var t = R(1, 3), a = RP([2, 3, 5]), m = R(1, 4), n = R(1, 3);
  if (t === 1) { return Q(a + '^' + m + ' · ' + a + '^' + n + ' = ' + a + '^x ise x kaçtır?', m + n); }
  if (t === 2) { return Q('(' + a + '^' + m + ')^' + n + ' = ' + a + '^x ise x kaçtır?', m * n); }
  var e = R(2, 5); a = RP([2, 3]); return Q(a + '^' + e + ' kaçtır?', Math.pow(a, e));
};
UR['mat1/09-koklu-sayilar.html'] = function () {
  var t = R(1, 2);
  if (t === 1) { var n = R(2, 20); return Q('√' + (n * n) + ' kaçtır?', n); }
  var k = RP([2, 3, 5]), s = R(2, 6), v = s * s * k;
  return ['√' + v + ' ifadesinin en sade hâli nedir?', s + '√' + k, [(s + 1) + '√' + k, (s === k ? (s - 1) + '√' + k : k + '√' + s), s + '√' + (k * 2)]];
};
UR['mat1/10-carpanlara-ayirma-ve-ozdeslikler.html'] = function () {
  if (R(0, 1)) { var x = R(1, 9), y = R(1, 9); return Q('x + y = ' + (x + y) + ' ve x·y = ' + (x * y) + ' ise x² + y² kaçtır?', x * x + y * y); }
  var a = R(30, 99), b = a - R(1, 9); return Q(a + '² − ' + b + '² = ?', a * a - b * b);
};
UR['mat1/11-oran-oranti.html'] = function () {
  if (R(0, 1)) { var a = R(2, 9), b = R(2, 9), k = R(2, 6); return Q(a + '/' + b + ' = ' + (a * k) + '/x ise x kaçtır?', b * k); }
  var w = RP([2, 3, 4, 6]), d = RP([6, 12, 24]), w2 = RP([2, 3, 4, 6, 8, 12]);
  while ((w * d) % w2) { w2 = RP([2, 3, 4, 6, 8, 12]); }
  return Q(w + ' işçi bir işi ' + d + ' günde bitiriyor. ' + w2 + ' işçi aynı işi kaç günde bitirir?', w * d / w2);
};
UR['mat1/12-denklem-cozme.html'] = function () {
  var a = R(2, 9), x = R(-9, 12), b = R(-20, 20);
  return Q(a + 'x ' + (b < 0 ? '− ' + (-b) : '+ ' + b) + ' = ' + NG(a * x + b) + ' ise x kaçtır?', x);
};
UR['mat1/13-problemler-1-sayi-kesir-yas.html'] = function () {
  if (R(0, 1)) { var d = RP([3, 4, 5, 6, 7]), n = R(1, d - 1), k = R(2, 12), x = d * k; return Q('Bir sayının ' + n + '/' + d + '’' + 'i ' + (n * k) + ' ise sayı kaçtır?', x); }
  var c = R(5, 15), f = R(3, 4), p = c * f + R(0, 0); var y = R(1, 10);
  /* baba = f * cocuk, y yil sonra yaslari toplami */
  return Q('Babasının yaşı ' + c + ' yaşındaki oğlunun ' + f + ' katıdır. ' + y + ' yıl sonra yaşları toplamı kaç olur?', c * (f + 1) + 2 * y);
};
UR['mat1/14-problemler-2-yuzde-kar-zarar-karisim.html'] = function () {
  var t = R(1, 2), m = R(2, 20) * 10, k = RP([10, 20, 25, 30, 40, 50]);
  if (t === 1) { return Q(m + ' sayısının %' + k + '’' + 'i kaçtır?', m * k / 100, 5); }
  return Q('Maliyeti ' + m + ' TL olan mal %' + k + ' kârla kaç TL’ye satılır?', m * (100 + k) / 100, 5);
};
UR['mat1/15-problemler-3-hareket-isci-havuz.html'] = function () {
  if (R(0, 1)) { var v = R(4, 12) * 10, t = R(2, 6); return Q('Saatte ' + v + ' km hızla giden araç ' + t + ' saatte kaç km yol alır?', v * t, 10); }
  var p = RP([[3, 6, 2], [4, 12, 3], [6, 12, 4], [10, 15, 6], [12, 24, 8], [20, 30, 12], [6, 3, 2], [12, 4, 3]]);
  return Q('Bir musluk havuzu ' + p[0] + ' saatte, diğeri ' + p[1] + ' saatte dolduruyor. İkisi birlikte kaç saatte doldurur?', p[2]);
};
UR['mat1/16-kumeler.html'] = function () {
  if (R(0, 1)) { var a = R(5, 20), b = R(5, 20), c = R(1, Math.min(a, b)); return Q('s(A) = ' + a + ', s(B) = ' + b + ', s(A ∩ B) = ' + c + ' ise s(A ∪ B) kaçtır?', a + b - c); }
  var n = R(2, 7); return Q(n + ' elemanlı bir kümenin kaç alt kümesi vardır?', Math.pow(2, n));
};
UR['mat1/17-mantik.html'] = function () {
  var p = R(0, 1), q = R(0, 1), t = R(1, 4), v, s;
  if (t === 1) { s = 'p ∧ q'; v = p && q; } else if (t === 2) { s = 'p ∨ q'; v = p || q; }
  else if (t === 3) { s = 'p ⇒ q'; v = !p || q; } else { s = 'p ⇔ q'; v = p === q; }
  var D = v ? '1 (doğru)' : '0 (yanlış)', Y = v ? '0 (yanlış)' : '1 (doğru)';
  return ['p ≡ ' + p + ', q ≡ ' + q + ' ise ' + s + ' önermesinin doğruluk değeri nedir?', D, [Y]];
};
UR['mat1/18-fonksiyonlar.html'] = function () {
  var a = R(-5, 5) || 2, b = R(-9, 9), k = R(-5, 5);
  if (R(0, 1)) { return Q('f(x) = ' + a + 'x ' + (b < 0 ? '− ' + (-b) : '+ ' + b) + ' ise f(' + NG(k) + ') kaçtır?', a * k + b); }
  var c = R(1, 4); return Q('f(x) = ' + a + 'x ' + (b < 0 ? '− ' + (-b) : '+ ' + b) + ' ve g(x) = x + ' + c + ' ise f(g(' + NG(k) + ')) kaçtır?', a * (k + c) + b);
};
UR['mat1/19-polinomlar.html'] = function () {
  var a = R(1, 5), b = R(-6, 6), c = R(-9, 9), k = R(-3, 3);
  if (R(0, 1)) { return Q('P(x) = ' + a + 'x² ' + (b < 0 ? '− ' + (-b) : '+ ' + b) + 'x ' + (c < 0 ? '− ' + (-c) : '+ ' + c) + ' ise P(' + NG(k) + ') kaçtır?', a * k * k + b * k + c); }
  return Q('P(x) = ' + a + 'x³ ' + (b < 0 ? '− ' + (-b) : '+ ' + b) + 'x ' + (c < 0 ? '− ' + (-c) : '+ ' + c) + ' polinomunun katsayıları toplamı kaçtır?', a + b + c);
};
UR['mat1/20-ikinci-dereceden-denklemler.html'] = function () {
  var r = R(-6, 6), s = R(-6, 6), b = -(r + s), c = r * s;
  var eq = 'x² ' + (b < 0 ? '− ' + (-b) : '+ ' + b) + 'x ' + (c < 0 ? '− ' + (-c) : '+ ' + c) + ' = 0';
  if (R(0, 1)) { return Q(eq + ' denkleminin kökleri toplamı kaçtır?', r + s); }
  return Q(eq + ' denkleminin kökleri çarpımı kaçtır?', r * s);
};
UR['mat1/21-permutasyon-kombinasyon-olasilik.html'] = function () {
  var t = R(1, 4), n = R(4, 8), r = R(2, 3);
  if (t === 1) { n = R(3, 6); return Q(n + '! kaçtır?', FACT(n)); }
  if (t === 2) { return Q('C(' + n + ', ' + r + ') kaçtır?', COMB(n, r)); }
  if (t === 3) { return Q('P(' + n + ', ' + r + ') kaçtır?', FACT(n) / FACT(n - r)); }
  var s = R(2, 12), w = 6 - Math.abs(7 - s);
  return ['İki zar atılıyor. Toplamın ' + s + ' gelme olasılığı nedir?', FR(w, 36), [FR(w + 1, 36), FR(w, 6), FR(Math.max(1, w - 1), 36) === FR(w, 36) ? '1/2' : FR(Math.max(1, w - 1), 36)]];
};
UR['mat1/22-veri-istatistik.html'] = function () {
  var a = [], i, t = R(1, 3), s = 0;
  for (i = 0; i < 5; i++) { a.push(R(1, 20)); }
  a.sort(function (x, y) { return x - y; });
  for (i = 0; i < 5; i++) { s += a[i]; }
  var d = a.join(', ');
  if (t === 1) { var k = 5 - s % 5; if (k < 5) { a[4] += k; s += k; d = a.join(', '); } return Q(d + ' verilerinin aritmetik ortalaması kaçtır?', s / 5); }
  if (t === 2) { return Q(d + ' verilerinin medyanı kaçtır?', a[2]); }
  return Q(d + ' verilerinin açıklığı (en büyük − en küçük) kaçtır?', a[4] - a[0]);
};
UR['mat1/23-acilar.html'] = function () {
  var t = R(1, 3), x = R(10, 80);
  if (t === 1) { return Q(x + '° açının tümleri kaç derecedir?', 90 - x, 5); }
  if (t === 2) { x = R(10, 170); return Q(x + '° açının bütünleri kaç derecedir?', 180 - x, 5); }
  var a = R(20, 80), b = R(20, 80); return Q('Bir üçgenin iki açısı ' + a + '° ve ' + b + '° ise üçüncü açı kaç derecedir?', 180 - a - b, 5);
};
UR['mat1/24-ucgenler.html'] = function () {
  var p = RP([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15], [7, 24, 25]]);
  if (R(0, 1)) { return Q('Dik kenarları ' + p[0] + ' ve ' + p[1] + ' olan dik üçgenin hipotenüsü kaçtır?', p[2]); }
  return Q('Dik kenarları ' + p[0] + ' ve ' + p[1] + ' olan dik üçgenin alanı kaçtır?', p[0] * p[1] / 2);
};
UR['mat1/25-benzerlik-ve-thales.html'] = function () {
  var k = R(2, 5);
  if (R(0, 1)) { var a = R(2, 9); return Q('Benzerlik oranı ' + k + ' olan iki üçgenden küçüğünün bir kenarı ' + a + ' ise büyüğün karşılık gelen kenarı kaçtır?', a * k); }
  return Q('Benzerlik oranı ' + k + ' ise alanlar oranı kaçtır?', k * k);
};
UR['mat1/26-cokgenler-ve-dortgenler.html'] = function () {
  var n = R(5, 12), t = R(1, 3);
  if (t === 1) { return Q(n + ' kenarlı bir çokgenin iç açıları toplamı kaç derecedir?', (n - 2) * 180, 180); }
  if (t === 2) { return Q(n + ' kenarlı bir çokgenin kaç köşegeni vardır?', n * (n - 3) / 2); }
  var a = R(3, 15), b = R(3, 15); return Q('Kenarları ' + a + ' ve ' + b + ' olan dikdörtgenin alanı kaçtır?', a * b);
};
UR['mat1/27-cember-ve-daire.html'] = function () {
  var r = R(2, 10);
  if (R(0, 1)) { return Q('Yarıçapı ' + r + ' olan dairenin alanı kaçtır? (π = 3)', 3 * r * r); }
  return Q('Yarıçapı ' + r + ' olan çemberin çevresi kaçtır? (π = 3)', 6 * r);
};
UR['mat1/28-kati-cisimler.html'] = function () {
  var t = R(1, 3), a = R(2, 9), b = R(2, 9), c = R(2, 9);
  if (t === 1) { return Q('Bir kenarı ' + a + ' olan küpün hacmi kaçtır?', a * a * a); }
  if (t === 2) { return Q('Boyutları ' + a + ', ' + b + ', ' + c + ' olan dikdörtgenler prizmasının hacmi kaçtır?', a * b * c); }
  return Q('Yarıçapı ' + a + ', yüksekliği ' + b + ' olan silindirin hacmi kaçtır? (π = 3)', 3 * a * a * b);
};
UR['mat1/29-analitik-geometri.html'] = function () {
  var t = R(1, 3), p = RP([[3, 4, 5], [6, 8, 10], [5, 12, 13]]), x = R(-5, 5), y = R(-5, 5);
  if (t === 1) { return Q('A(' + NG(x) + ', ' + NG(y) + ') ile B(' + NG(x + p[0]) + ', ' + NG(y + p[1]) + ') arasındaki uzaklık kaçtır?', p[2]); }
  if (t === 2) { var dx = R(1, 5), m = R(-4, 4); return Q('A(' + NG(x) + ', ' + NG(y) + ') ve B(' + NG(x + dx) + ', ' + NG(y + m * dx) + ') noktalarından geçen doğrunun eğimi kaçtır?', m); }
  var x2 = x + 2 * R(-4, 4), y2 = y + 2 * R(-4, 4);
  return ['A(' + NG(x) + ', ' + NG(y) + ') ile B(' + NG(x2) + ', ' + NG(y2) + ') doğru parçasının orta noktası nedir?', '(' + NG((x + x2) / 2) + ', ' + NG((y + y2) / 2) + ')', ['(' + NG((x + x2) / 2 + 1) + ', ' + NG((y + y2) / 2) + ')', '(' + NG((x + x2) / 2) + ', ' + NG((y + y2) / 2 - 1) + ')', '(' + NG(x2 - x) + ', ' + NG(y2 - y) + ')']];
};
var TRIG = [['sin 30°', '1/2'], ['cos 60°', '1/2'], ['sin 45°', '√2/2'], ['cos 45°', '√2/2'], ['sin 60°', '√3/2'], ['cos 30°', '√3/2'], ['tan 45°', '1'], ['tan 60°', '√3'], ['tan 30°', '√3/3'], ['sin 90°', '1'], ['cos 90°', '0'], ['sin 0°', '0'], ['cos 180°', '−1'], ['sin 150°', '1/2'], ['cos 120°', '−1/2']];
var TRV = ['0', '1/2', '√2/2', '√3/2', '1', '√3', '√3/3', '−1', '−1/2'];
function trigQ() {
  var p = RP(TRIG), w = [], v;
  while (w.length < 3) { v = RP(TRV); if (v !== p[1] && w.join('|').indexOf(v) < 0) { w.push(v); } }
  return [p[0] + ' kaçtır?', p[1], w];
}
UR['mat1/30-trigonometri.html'] = trigQ;
UR['mat1/31-usel-ve-logaritma.html'] = function () {
  var t = R(1, 3), k = R(1, 6);
  if (t === 1) { var b = RP([2, 3, 5]); if (b > 2) { k = R(1, 4); } return Q('log' + b + '(' + Math.pow(b, k) + ') kaçtır?', k); }
  if (t === 2) { k = R(1, 5); return Q('log(' + Math.pow(10, k) + ') kaçtır? (10 tabanında)', k); }
  var a = R(2, 9), b2 = R(2, 9); return ['log 2 + log 5 ifadesinin değeri nedir?', '1', ['10', '7', '0']];
};
UR['mat1/32-diziler.html'] = function () {
  var a = R(-5, 10), d = R(-4, 6) || 3, n = R(5, 15);
  if (R(0, 1)) { return Q('Aritmetik dizide a₁ = ' + NG(a) + ', ortak fark ' + NG(d) + ' ise a' + n + ' kaçtır?', a + (n - 1) * d); }
  var g = RP([2, 3]), b = R(1, 3), m = R(3, 6); return Q('Geometrik dizide a₁ = ' + b + ', ortak çarpan ' + g + ' ise a' + m + ' kaçtır?', b * Math.pow(g, m - 1));
};
UR['mat1/33-karmasik-sayilar.html'] = function () {
  var t = R(1, 3);
  if (t === 1) { var n = R(5, 40), v = ['1', 'i', '−1', '−i'][n % 4]; var w = [], all = ['1', 'i', '−1', '−i'], j; for (j = 0; j < 4; j++) { if (all[j] !== v) { w.push(all[j]); } } return ['i^' + n + ' = ?', v, w]; }
  if (t === 2) { var p = RP([[3, 4, 5], [6, 8, 10], [5, 12, 13]]); return Q('|' + p[0] + ' + ' + p[1] + 'i| kaçtır?', p[2]); }
  var a = R(-5, 5), b = R(-5, 5), c = R(-5, 5), d = R(-5, 5);
  var f = function (x, y) { return NG(x) + (y < 0 ? ' − ' + (-y) : ' + ' + y) + 'i'; };
  return ['(' + f(a, b) + ') + (' + f(c, d) + ') = ?', f(a + c, b + d), [f(a + c, b - d), f(a - c, b + d), f(a + c + 1, b + d)]];
};
UR['mat1/34-limit-ve-sureklilik.html'] = function () {
  var a = R(-5, 5), b = R(-5, 5), k = R(-3, 4);
  if (R(0, 1)) { return Q('lim (x→' + NG(k) + ') (x² ' + (a < 0 ? '− ' + (-a) : '+ ' + a) + 'x ' + (b < 0 ? '− ' + (-b) : '+ ' + b) + ') = ?', k * k + a * k + b); }
  var c = R(1, 9); return Q('lim (x→' + c + ') (x² − ' + (c * c) + ') / (x − ' + c + ') = ?', 2 * c);
};
UR['mat1/35-turev.html'] = function () {
  var a = R(1, 5), n = R(2, 4), k = R(-3, 3);
  return Q('f(x) = ' + a + 'x^' + n + ' ise f′(' + NG(k) + ') kaçtır?', a * n * Math.pow(k, n - 1));
};
UR['mat1/36-integral.html'] = function () {
  var k = R(1, 5), a = 2 * R(1, 4);
  if (R(0, 1)) { return Q('∫₀^' + k + ' ' + a + 'x dx = ?', a * k * k / 2); }
  return Q('∫₀^' + k + ' 3x² dx = ?', k * k * k);
};
UR['mat1/37-parabol.html'] = function () {
  var r = R(-5, 5), s = R(-9, 9), b = -2 * r, c = r * r + s;
  var f = 'y = x² ' + (b < 0 ? '− ' + (-b) : '+ ' + b) + 'x ' + (c < 0 ? '− ' + (-c) : '+ ' + c);
  if (R(0, 1)) { return Q(f + ' parabolünün tepe noktasının apsisi kaçtır?', r); }
  return Q(f + ' parabolünün tepe noktasının ordinatı kaçtır?', s);
};
UR['mat1/38-trigonometrik-denklemler.html'] = function () {
  var p = RP([['sin x = 1/2', 30, 2], ['cos x = 1/2', 60, 2], ['tan x = 1', 45, 2], ['sin x = 1', 90, 1], ['cos x = 0', 90, 2], ['sin x = √3/2', 60, 2]]);
  if (R(0, 1)) { return Q('[0°, 360°) aralığında ' + p[0] + ' denkleminin en küçük pozitif kökü kaç derecedir?', p[1], 15); }
  return Q('[0°, 360°) aralığında ' + p[0] + ' denkleminin kaç kökü vardır?', p[2]);
};
UR['mat1/39-ikinci-dereceden-esitsizlikler.html'] = function () {
  var a = R(-6, 3), b = a + R(2, 9);
  return Q('(x ' + (a < 0 ? '+ ' + (-a) : '− ' + a) + ')(x ' + (b < 0 ? '+ ' + (-b) : '− ' + b) + ') < 0 eşitsizliğini sağlayan kaç tam sayı vardır?', b - a - 1);
};
UR['mat1/40-fonksiyon-grafikleri-ve-donusumler.html'] = function () {
  var a = R(-5, 5), b = R(-5, 5);
  var f = 'y = (x ' + (a < 0 ? '+ ' + (-a) : '− ' + a) + ')² ' + (b < 0 ? '− ' + (-b) : '+ ' + b);
  var p = function (x, y) { return '(' + NG(x) + ', ' + NG(y) + ')'; };
  return [f + ' grafiğinin tepe noktası nedir?', p(a, b), [p(-a, b), p(a, -b), p(b, a)]];
};
UR['mat1/41-binom-acilimi.html'] = function () {
  var n = R(3, 9), t = R(1, 3);
  if (t === 1) { return Q('(x + y)^' + n + ' açılımında kaç terim vardır?', n + 1); }
  if (t === 2) { n = R(2, 6); return Q('(x + 1)^' + n + ' açılımındaki katsayılar toplamı kaçtır?', Math.pow(2, n)); }
  n = R(4, 7); var r = R(1, 3); return Q('(x + y)^' + n + ' açılımında x^' + (n - r) + '·y^' + r + ' teriminin katsayısı kaçtır?', COMB(n, r));
};
UR['mat1/42-geometrik-donusumler.html'] = function () {
  var x = R(-7, 7) || 2, y = R(-7, 7) || 3, t = R(1, 3), p = function (a, b) { return '(' + NG(a) + ', ' + NG(b) + ')'; };
  if (t === 1) { return ['A' + p(x, y) + ' noktasının orijine göre simetriği nedir?', p(-x, -y), [p(x, -y), p(-x, y), p(y, x)]]; }
  if (t === 2) { return ['A' + p(x, y) + ' noktasının x eksenine göre simetriği nedir?', p(x, -y), [p(-x, y), p(-x, -y), p(y, x)]]; }
  var a = R(-4, 4), b = R(-4, 4); return ['A' + p(x, y) + ' noktası ' + p(a, b) + ' kadar ötelenirse yeni nokta nedir?', p(x + a, y + b), [p(x - a, y - b), p(x + b, y + a), p(x + a, y - b)]];
};
UR['mat1/43-cemberin-analitik-incelemesi.html'] = function () {
  var a = R(-6, 6), b = R(-6, 6), r = R(1, 9), p = function (x, y) { return '(' + NG(x) + ', ' + NG(y) + ')'; };
  var eq = '(x ' + (a < 0 ? '+ ' + (-a) : '− ' + a) + ')² + (y ' + (b < 0 ? '+ ' + (-b) : '− ' + b) + ')² = ' + (r * r);
  if (R(0, 1)) { return Q(eq + ' çemberinin yarıçapı kaçtır?', r); }
  return [eq + ' çemberinin merkezi nedir?', p(a, b), [p(-a, -b), p(b, a), p(a, -b)]];
};
UR['mat1/44-problemler-4-grafik-ve-sayisal-mantik.html'] = function () {
  var t = R(1, 3), a = R(1, 9), d = R(2, 7), s = [], i;
  if (t === 1) { for (i = 0; i < 4; i++) { s.push(a + i * d); } return Q(s.join(', ') + ', ? örüntüsünde sıradaki sayı kaçtır?', a + 4 * d); }
  if (t === 2) { var g = RP([2, 3]); for (i = 0; i < 4; i++) { s.push(a * Math.pow(g, i)); } return Q(s.join(', ') + ', ? örüntüsünde sıradaki sayı kaçtır?', a * Math.pow(g, 4)); }
  for (i = 1; i <= 4; i++) { s.push(i * i + a); } return Q(s.join(', ') + ', ? örüntüsünde sıradaki sayı kaçtır?', 25 + a);
};
UR['mat1/45-turevin-uygulamalari.html'] = function () {
  var r = R(-5, 5), c = R(-9, 9);
  if (R(0, 1)) { return Q('f(x) = x² ' + (r > 0 ? '− ' + (2 * r) : '+ ' + (-2 * r)) + 'x + ' + c + ' fonksiyonunun minimum olduğu x değeri kaçtır?', r); }
  var k = R(1, 4); return Q('f(x) = x³ − ' + (3 * k * k) + 'x fonksiyonunun yerel maksimum olduğu x değeri kaçtır?', -k);
};
/* 46: ilk secenegi dogru hesapla */
(function () {
  var f = UR['mat1/46-integralin-uygulamalari.html'];
  UR['mat1/46-integralin-uygulamalari.html'] = function () {
    if (R(0, 1)) { var m = 3 * R(1, 2); return Q('y = x² eğrisi, x ekseni ve x = 0, x = ' + m + ' doğruları arasındaki alan kaçtır?', m * m * m / 3); }
    var k = R(1, 6); return Q('y = 2x doğrusu, x ekseni ve x = ' + k + ' doğrusu arasındaki alan kaçtır?', k * k);
  };
})();

/* ---------- FIZIK (g = 10 m/s²) ---------- */
UR['fizik-02-hareket-ve-kuvvet.html'] = function () {
  var t = R(1, 2), v = R(2, 30), s = R(2, 10);
  if (t === 1) { return Q(v + ' m/s sabit hızla giden cisim ' + s + ' saniyede kaç metre yol alır?', v * s); }
  var m = R(2, 20), a = R(1, 6); return Q(m + ' kg kütleli cisme ' + a + ' m/s² ivme kazandıran net kuvvet kaç N’dur?', m * a);
};
UR['fizik-15-newton-ve-ivmeli-hareket.html'] = function () {
  var t = R(1, 2), a = R(1, 5), s = R(1, 6), v0 = R(0, 10);
  if (t === 1) { return Q('Durgun hâlden ' + a + ' m/s² ivmeyle hızlanan cismin ' + s + ' s sonundaki hızı kaç m/s’dir?', a * s); }
  var F = R(2, 12) * 10, m = RP([2, 4, 5, 10]); return Q(m + ' kg kütleli cisme ' + F + ' N net kuvvet etki ediyor. İvme kaç m/s²’dir?', F / m);
};
UR['fizik-03-is-enerji-guc.html'] = function () {
  var t = R(1, 3), F = R(2, 20) * 5, x = R(2, 10), m = R(1, 10), v = RP([2, 4, 6, 10]);
  if (t === 1) { return Q(F + ' N kuvvet cismi kuvvet doğrultusunda ' + x + ' m taşırsa yapılan iş kaç J’dür?', F * x, 10); }
  if (t === 2) { return Q(m + ' kg kütleli, ' + v + ' m/s hızla giden cismin kinetik enerjisi kaç J’dür?', m * v * v / 2, 10); }
  var W = R(2, 30) * 100, s = RP([2, 4, 5, 10]); return Q(W + ' J iş ' + s + ' saniyede yapılırsa güç kaç W olur?', W / s, 10);
};
UR['fizik-04-madde-ve-ozellikleri.html'] = function () {
  var d = RP([1, 2, 3, 5, 8]), V = R(2, 20); return Q('Özkütlesi ' + d + ' g/cm³ olan maddenin ' + V + ' cm³’ünün kütlesi kaç g’dır?', d * V);
};
UR['fizik-05-isi-sicaklik-genlesme.html'] = function () {
  var m = R(1, 10) * 100, dT = R(1, 8) * 5; return Q('Özısısı 1 cal/g·°C olan ' + m + ' g suyun sıcaklığını ' + dT + ' °C artırmak için kaç cal ısı gerekir?', m * dT, 100);
};
UR['fizik-06-basinc.html'] = function () {
  if (R(0, 1)) { var F = R(2, 20) * 10, A = RP([2, 4, 5, 10]); return Q(F + ' N kuvvet ' + A + ' m² yüzeye dik etki ediyor. Basınç kaç Pa’dır?', F / A); }
  var h = R(1, 10); return Q('Su içinde ' + h + ' m derinlikteki sıvı basıncı kaç Pa’dır? (d = 1000 kg/m³, g = 10)', 10000 * h, 1000);
};
UR['fizik-07-kaldirma-kuvveti.html'] = function () {
  var V = R(1, 10); return Q('Suya tamamen batırılmış ' + V + ' dm³ hacimli cisme etki eden kaldırma kuvveti kaç N’dur? (d = 1 kg/dm³, g = 10)', 10 * V, 10);
};
UR['fizik-09-elektrik-akimi-ve-devreler.html'] = function () {
  var t = R(1, 3), I = R(1, 6), Rr = R(2, 12);
  if (t === 1) { return Q('Direnci ' + Rr + ' Ω olan iletkenden ' + I + ' A akım geçiyorsa uçları arasındaki gerilim kaç V’tur?', I * Rr); }
  if (t === 2) { var a = R(2, 10), b = R(2, 10); return Q(a + ' Ω ve ' + b + ' Ω dirençler seri bağlanırsa eşdeğer direnç kaç Ω olur?', a + b); }
  var p = RP([[3, 6, 2], [4, 4, 2], [6, 12, 4], [10, 10, 5], [12, 6, 4]]); return Q(p[0] + ' Ω ve ' + p[1] + ' Ω dirençler paralel bağlanırsa eşdeğer direnç kaç Ω olur?', p[2]);
};
UR['fizik-11-dalgalar.html'] = function () {
  var f = R(2, 20), l = R(1, 10); return Q('Frekansı ' + f + ' Hz, dalga boyu ' + l + ' m olan dalganın hızı kaç m/s’dir?', f * l);
};
UR['fizik-16-atislar.html'] = function () {
  var t = R(1, 6); return Q('Serbest bırakılan cismin ' + t + ' s sonundaki hızı kaç m/s’dir? (g = 10)', 10 * t, 10);
};
UR['fizik-17-enerji-itme-momentum.html'] = function () {
  var m = R(1, 10), v = R(2, 20); return Q(m + ' kg kütleli cisim ' + v + ' m/s hızla gidiyor. Momentumu kaç kg·m/s’dir?', m * v);
};
UR['fizik-18-tork-denge-basit-makineler.html'] = function () {
  var F = R(2, 20), d = R(1, 5); return Q(F + ' N kuvvet dönme eksenine ' + d + ' m dik uzaklıktan uygulanırsa tork kaç N·m olur?', F * d);
};
UR['fizik-21-cembersel-hareket-kutle-cekim.html'] = function () {
  var T = RP([2, 4, 5, 10]); return ['Periyodu ' + T + ' s olan düzgün çembersel hareketin frekansı kaç Hz’dir?', FR(1, T), [String(T), FR(2, T), FR(1, 2 * T)]];
};
UR['fizik-01-fizik-bilimi-ve-olcme.html'] = function () {
  var p = RP([['1 km', 'm', 1000], ['1 m', 'cm', 100], ['1 kg', 'g', 1000], ['1 saat', 's', 3600], ['1 L', 'mL', 1000], ['1 m²', 'cm²', 10000]]), k = R(1, 9);
  return Q(k + ' ' + p[0].replace('1 ', '') + ' kaç ' + p[1] + '’dir?', k * p[2], p[2]);
};

/* ---------- KIMYA ---------- */
var MOL = [['H₂O', 18], ['CO₂', 44], ['NaCl', 58.5], ['CH₄', 16], ['O₂', 32], ['NH₃', 17], ['H₂', 2], ['C', 12], ['Mg', 24], ['Ca', 40]];
UR['kimya-07-mol-ve-temel-kanunlar.html'] = function () {
  var p = RP(MOL), n = RP([0.5, 1, 2, 3, 4]);
  if (p[1] === 58.5 && n !== 2 && n !== 4) { n = 2; }
  if (R(0, 1)) { return Q(n.toString().replace('.', ',') + ' mol ' + p[0] + ' kaç gramdır? (' + p[0] + ' = ' + p[1] + ' g/mol)', n * p[1], p[1]); }
  return Q((n * p[1]) + ' g ' + p[0] + ' kaç moldür? (' + p[0] + ' = ' + p[1] + ' g/mol)', n, 1);
};
UR['kimya-01-kimya-bilimi-ve-atom.html'] = function () {
  var e = RP([['C', 6, 12], ['O', 8, 16], ['Na', 11, 23], ['Mg', 12, 24], ['Al', 13, 27], ['Cl', 17, 35], ['Ca', 20, 40], ['N', 7, 14]]);
  if (R(0, 1)) { return Q(e[0] + ' atomunun atom numarası ' + e[1] + ', kütle numarası ' + e[2] + ' ise nötron sayısı kaçtır?', e[2] - e[1]); }
  return Q('Atom numarası ' + e[1] + ' olan nötr ' + e[0] + ' atomunun elektron sayısı kaçtır?', e[1]);
};
UR['kimya-04-asit-baz.html'] = function () {
  var k = R(1, 13); if (R(0, 1)) { return Q('[H⁺] = 10^−' + k + ' M olan çözeltinin pH değeri kaçtır?', k); }
  return Q('pH = ' + k + ' olan çözeltinin pOH değeri kaçtır? (25 °C)', 14 - k);
};
UR['kimya-12-gazlar.html'] = function () {
  var n = RP([1, 2, 5, 10]); var v = n * 22.4; var s = function (x) { return (Math.round(x * 10) / 10).toString().replace('.', ','); };
  return ['Normal koşullarda ' + n + ' mol ideal gaz kaç litre hacim kaplar? (1 mol = 22,4 L)', s(v), [s(v + 22.4), s(v / 2), s(n * 24.5)]];
};
UR['kimya-13-cozeltiler-cozunurluk.html'] = function () {
  var n = RP([0.5, 1, 2, 3]), V = RP([0.5, 1, 2]); var s = function (x) { return x.toString().replace('.', ','); };
  return [s(n) + ' mol çözünen ' + s(V) + ' L çözeltide bulunuyorsa molarite kaç M’dir?', s(n / V), [s(n * V), s(n / V + 1), s(n / V * 2)]];
};

/* tum ureteçler: yanlislari temizle (dogruyla ayni olan ve tekrar edenleri at) */
(function () {
  var k;
  function wrap(f) {
    return function () {
      var q, i, w, seen, t;
      for (t = 0; t < 8; t++) {
        q = f(); w = []; seen = {}; seen[q[1]] = 1;
        for (i = 0; i < q[2].length; i++) { if (!seen[q[2][i]]) { seen[q[2][i]] = 1; w.push(q[2][i]); } }
        if (w.length) { q[2] = w; return q; }
      }
      return q;
    };
  }
  for (k in UR) { if (UR.hasOwnProperty(k)) { UR[k] = wrap(UR[k]); } }
})();
