/* El hilo del dinero: la portada de fiscalyx.com. Cada hilo es una parte de lo que cobra un autónomo en un trimestre. */
(function () {
var R = document.querySelector('[data-hilo]');
if (!R || typeof fiscalyxReparto !== 'function') return;
var yo = {}, q = function (s) { return R.querySelector(s); }, qa = function (s) { return [].slice.call(R.querySelectorAll(s)); };
var quieto = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)');
var euro = function (n) { return Math.round(n).toLocaleString('es-ES', { useGrouping: 'always', maximumFractionDigits: 0 }) + ' €'; };
var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
var pos = function (el) { var x = 0, y = 0, e = el; while (e && e !== R) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; } return { x: x, y: y, w: el.offsetWidth, h: el.offsetHeight }; };

// Un hilo por cada tercio de punto de lo que cobra el cliente
var pagoTri = fiscalyxTrimestre(new Date()).pago, LETRA = getComputedStyle(R.querySelector('h1')).fontFamily, TEXTO = q('[data-cifra]').getAttribute('data-cifra');
var S = R.offsetWidth < 780 ? 100 : 300;
var orden = new Float32Array(S), grupo = new Int8Array(S), antes = new Int8Array(S), paso = new Float32Array(S);
for (var i = 0; i < S; i++) { orden[i] = (i + 0.5) / S; paso[i] = 1; }
var ini = [0, 0, 0, 0, 0], num = [1, 1, 1, 1, 1], iniObj = [0, 0, 0, 0, 0], numObj = [1, 1, 1, 1, 1];
var visto = [0, 0, 0, 0, 0], meta = [0, 0, 0, 0, 0];
var fF = q('#fx-factura'), fG = q('#fx-gasta'), fR = q('#fx-ret');

var nodos = [0, 1, 2, 3, 4].map(function (g) { return q('[data-ver=c' + g + ']'); });
function reparte(primera) {
var F = +fF.value, G = Math.min(+fG.value, F * 0.8), v = fiscalyxReparto(F, G, fR.checked, pagoTri), tot = F * 1.21, c = v.map(function (x) { return x / tot * S; }), n = c.map(Math.floor), falta = S - n.reduce(function (a, b) { return a + b; }, 0);
c.map(function (x, k) { return [x - n[k], k]; }).sort(function (a, b) { return b[0] - a[0]; }).slice(0, falta).forEach(function (p) { n[p[1]]++; });
var a = 0;
for (var k = 0; k < 5; k++) {
iniObj[k] = a; numObj[k] = Math.max(1, n[k]);
for (var j = a; j < a + n[k]; j++) { if (primera) { grupo[j] = antes[j] = k; } else if (grupo[j] !== k) { antes[j] = grupo[j]; grupo[j] = k; paso[j] = 0; } }
a += n[k];
}
meta = v;
if (primera) { ini = iniObj.slice(); num = numObj.slice(); visto = quieto && quieto.matches ? v.slice() : [0, 0, 0, 0, 0]; }
q('[data-ver=factura]').textContent = euro(F); q('[data-ver=gasta]').textContent = euro(G); q('[data-ver=cobras]').textContent = euro(tot);
}

// Estaciones: por dónde pasa cada grupo de hilos. [y, centro, semiancho, torsión, índice: 0 mezclado, 1 su grupo, 2 impuestos juntos]
// nitido: en el móvil se empieza con menos detalle, para no frenar la carga, y se afina al comprobar que el equipo va suelto
var lento = false, nitido = false, vueltas = 0, cuenta = 0, suma = 0, par = 0, W = 0, movil = false, E = [], fines = [], tramos = [], mascara = null, letra = 0, sep = 1.5;
var P0 = null;
function mide(rapido) {
if (!rapido || !P0) { P0 = {}; W = R.offsetWidth; movil = W < 780; }
var lee = function (n, sel) { return P0[n] || (P0[n] = pos(q(sel))); };
var hero = lee('hero', '[data-tramo=hero]'), man = lee('man', '[data-mandos]'), noche = lee('noche', '[data-tramo=noche]'), precio = lee('precio', '[data-tramo=precio]'), cifra = lee('cifra', '[data-cifra]'), gar = lee('gar', '[data-tramo=garantia]'), fin = lee('fin', '[data-tramo=final]'), enc = lee('enc', '[data-enchufe]');
var cols = movil && P0.cols ? P0.cols : (P0.cols = qa('[data-col]').map(pos)), H = hero.h;
sep = movil ? 0.86 : clamp(W / 1120, 0.6, 1.6);
E = []; fines = [];
var g, c;
for (g = 0; g < 5; g++) {
if (movil) {
c = cols[g];
var x0 = 20, banda = 98;
var acum = 0, k; for (k = 4; k > g; k--) acum += num[k];
var cx = x0 + (acum + num[g] / 2) * banda / S;
E[g] = [[-60, W * 0.8, W * 0.2, 0, 0], [man.y * 0.5, W * (W > 480 ? 0.88 : 1), W * 0.13, 1, 0], [man.y - 14, W * 1.14, W * 0.1, 1, 0], [man.y + man.h - 6, W * 1.14, W * 0.12, 1, 0], [man.y + man.h + 62, W * 0.62, W * 0.27, 1, 0], [cols[0].y - 6, cx, num[g] * banda / S / 2, 0, 1]];
if (g < 4) { E[g].push([c.y + 4, cx, num[g] * banda / S / 2, 0, 1]); E[g].push([c.y + 34, cx, num[g] * banda / S / 2, 0, 1]); fines[g] = c.y + 34; }
else { E[g].push([c.y + c.h, cx, num[g] * banda / S / 2, 0, 1]); }
} else {
c = cols[g];
var yb = Math.min(H * 0.24, man.y * 0.56), hw = num[g] * sep / 2, cxd = c.x + hw + 1;
E[g] = [[-80, W * 0.795, W * 0.085, 0.35, 0], [yb, W * 0.822, W * 0.13, 1, 0], [Math.max(man.y - H * 0.06, yb + 110), W * 0.79, W * 0.115, 1, 0]].concat([[c.y + (g < 4 ? -6 : -12), cxd, hw, 0, 1], [H + 4, cxd, hw, 0, 1]]);
}
}
if (!movil) {
var p = [1, 2, 3].map(function (n) { return lee('p' + n, '[data-paso="' + n + '"]'); }), fe = lee('fe', '[data-fecha]');
var tit = lee('tit', '[data-tramo=noche] h2');
E[0].push([noche.y + 170, -W * 0.12, 16, 0, 1]);
for (g = 1; g < 4; g++) {
E[g].push([tit.y - 10, W * 0.545, W * 0.05, 1, 2]);
E[g].push([tit.y + tit.h * 0.9, W * 0.52, W * 0.052, 1, 2]);
E[g].push([p[0].y + p[0].h * 0.7, W * 0.45, W * 0.062, 1, 2]);
E[g].push([p[1].y + p[1].h * 0.5, W * 0.565, W * 0.062, 1, 2]);
E[g].push([p[2].y + p[2].h * 0.6, W * 0.44, W * 0.062, 1, 2]);
E[g].push([fe.y - 34, W * 0.485, W * 0.375, 0, 2]);
fines[g] = fe.y - 34;
}
E[4].push([p[0].y - 60, W * 0.94, W * 0.046, 1, 1]);
E[4].push([fe.y + fe.h * 0.8, W * 0.94, W * 0.046, 1, 1]);
} else {
E[4].push([noche.y + 190, W - 34, 26, 1, 1]);
E[4].push([noche.y + noche.h - 60, W - 34, 26, 1, 1]);
}
var alto = cifra.h, y1 = cifra.y + alto * 0.17, y2 = cifra.y + alto * 0.93;
E[4].push([y1, W * 0.5, W * 0.53, 0, 1, 1]);
E[4].push([y2, W * 0.5, W * 0.53, 0, 1, 1]);
if (!movil) {
E[4].push([y2 + W * 0.13, W * 0.83, W * 0.1, 1, 1]);
E[4].push([gar.y + gar.h * 0.25, W * 0.8, W * 0.14, 1, 1]);
E[4].push([gar.y + gar.h * 0.7, W * 0.83, W * 0.1, 1, 1]);
} else {
E[4].push([y2 + 130, W - 30, 24, 1, 1]);
E[4].push([gar.y + gar.h - 40, W - 30, 24, 1, 1]);
}
E[4].push([enc.y - 3, enc.x + enc.w / 2, enc.w / 2 - 14, 0, 1]);
fines[4] = enc.y - 3;

var dpr = Math.min(typeof devicePixelRatio === 'number' ? devicePixelRatio : 1, lento ? (movil ? 1.5 : 1) : movil ? 2 : 1.75);
if (!rapido || !tramos.length) tramos = qa('[data-tramo]').map(function (sec) {
var b = pos(sec), cv = sec.querySelector('canvas'), d = movil && !nitido ? Math.min(dpr, 1.5) : dpr;
return { y: b.y, h: b.h, cv: cv, w: Math.round(b.w * d), a: Math.round(b.h * d), dpr: d, x: cv.getContext('2d'), tipo: sec.getAttribute('data-tramo') };
});
// La cifra se dibuja engordando los hilos justo donde la atraviesan: de borde a borde de la letra, en un solo trazo
var clave = [W, alto, letra].join();
if (mascara && mascara.clave === clave) { mascara.y = cifra.y; return; }
var K = movil ? 2 : 1, mw = Math.ceil(W * K), mh = Math.ceil(alto * K), mc = document.createElement('canvas'); mc.width = mw; mc.height = mh;
var m = mc.getContext('2d', { willReadFrequently: true }), fs = 100;
m.font = fs + "px " + LETRA; var an = m.measureText(TEXTO).width;
fs = Math.min(fs * (mw * 0.93) / an, mh * 0.94); m.font = fs + "px " + LETRA;
m.textAlign = 'center'; m.textBaseline = 'alphabetic'; m.lineJoin = 'round'; m.lineWidth = fs * (movil ? 0.034 : 0.028);
m.fillText(TEXTO, mw / 2, mh * 0.55 + fs * 0.345); m.strokeText(TEXTO, mw / 2, mh * 0.55 + fs * 0.345);
mascara = { d: m.getImageData(0, 0, mw, mh).data, w: mw, h: mh, k: K, y: cifra.y, alto: alto, clave: clave, col: {} };
}

// Trozos [desde, hasta] de una columna de la cifra, con el borde afinado por la transparencia
function trozos(x) {
var M = mascara, c = Math.round(x * M.k); if (c < 0 || c >= M.w) return [];
if (M.col[c]) return M.col[c];
var o = M.col[c] = [], a0 = 0, ini0 = -1;
for (var y = 0; y <= M.h; y++) {
var a = y < M.h ? M.d[(y * M.w + c) * 4 + 3] : 0;
if (a >= 128 && ini0 < 0) ini0 = y - (a - 128) / Math.max(1, a - a0);
else if (a < 128 && ini0 >= 0) { var f = y - (128 - a) / Math.max(1, a0 - a); if (f - ini0 > M.k * 0.8) o.push([ini0 / M.k, f / M.k]); ini0 = -1; }
a0 = a;
}
return o;
}
function empuje(X, y) {
if (raton.f <= 0.01) return X;
var dy = y - raton.sy; if (dy < -210 || dy > 210) return X;
var dx = X - raton.sx, d2 = dx * dx + dy * dy; return d2 < 44100 ? X + dx * raton.f * 1.15 * Math.exp(-d2 / 8200) : X;
}

var PAL = {
hero: ['#9A5B45', '#D8321A', '#2F3DD6', '#8E1A69', '#0B2A2E'],
noche: ['#C98F78', '#FF6A48', '#93A2FF', '#F18AD2', '#FFC9AD'],
precio: ['#0B2A2E', '#0B2A2E', '#0B2A2E', '#0B2A2E', '#0B2A2E'],
garantia: ['#0B2A2E', '#0B2A2E', '#0B2A2E', '#0B2A2E', '#0B2A2E'],
final: ['#0B2A2E', '#0B2A2E', '#0B2A2E', '#0B2A2E', '#0B2A2E']
};
var raton = { x: -9999, y: -9999, sx: -9999, sy: -9999, f: 0 }, frente = quieto && quieto.matches ? 1e9 : 0;
var TAU = Math.PI * 2;

function xEst(e, i, g, y, t) {
var u = e[4] === 0 ? orden[i] : e[4] === 1 ? ((e[5] ? i : i | 0) - ini[g] + 0.5) / num[g] : (i - ini[1] + 0.5) / (num[1] + num[2] + num[3]);
var l = 2 * u - 1, tw = e[3];
if (tw > 0) { var a = TAU * u + y * 0.0062 + t * 0.32; l += (Math.cos(a) * (0.86 + 0.14 * Math.sin(y * 0.011 - t * 0.5 + u * 9)) - l) * tw; }
return e[1] + l * e[2] + (tw > 0 ? Math.sin(y * 0.0042 + t * 0.45) * e[2] * 0.22 * tw : 0);
}
function xHilo(i, g, y, t) {
var L = E[g], n = L.length, k = 0;
if (y <= L[0][0]) return xEst(L[0], i, g, y, t);
while (k < n - 2 && y > L[k + 1][0]) k++;
var a = L[k], b = L[k + 1], s = clamp((y - a[0]) / (b[0] - a[0]), 0, 1);
if (s === 0) return xEst(a, i, g, y, t);
if (s === 1) return xEst(b, i, g, y, t);
s = s * s * s * (s * (6 * s - 15) + 10);
var xa = xEst(a, i, g, y, t);
return xa + (xEst(b, i, g, y, t) - xa) * s;
}

function pinta(T, t, arriba, abajo) {
var x = T.x, pal = PAL[T.tipo], y0 = Math.max(T.y, arriba), y1 = Math.min(T.y + T.h, abajo, frente);
x.clearRect(0, 0, W, T.h);
if (y1 <= y0) return;
var P = movil ? 11 : 8, cx = 0, cy = 0, esPrecio = T.tipo === 'precio';
x.lineCap = 'butt'; x.lineJoin = 'round';
var sepC = W * 1.06 / num[4] / (movil ? 4 : 2), sale = 1;
if (esPrecio) { var vis = R.getBoundingClientRect(), esc = vis.width / W || 1, vh = (typeof innerHeight === 'number' ? innerHeight : 900) / esc, techo = -vis.top / esc; sale = quieto && quieto.matches ? 1 : clamp((techo + vh * 0.92 - mascara.y) / (mascara.alto * 0.72), 0, 1); sale = sale * sale * (3 - 2 * sale); }
for (var g = 0; g < 5; g++) {
var tope = fines[g] ? Math.min(y1, fines[g]) : y1, ult = E[g][E[g].length - 1][0];
if (!fines[g]) tope = Math.min(tope, ult);
if (tope <= y0) continue;
x.strokeStyle = pal[g]; x.lineWidth = movil ? 0.58 : W < 1000 ? 0.62 : g === 4 && T.tipo === 'hero' ? 0.85 : g === 4 && T.tipo === 'noche' ? 0.62 : 1; x.beginPath();
var doble = g === 4 && (esPrecio || T.tipo === 'noche') ? 0.5 : 1;
for (var i = 0; i < S; i += doble) {
var ie = i | 0;
if (grupo[ie] !== g) continue;
var w = paso[ie], de = antes[ie], prim = true, fino = tope, desde = y0;
// En el móvil, los hilos de relleno solo viven alrededor de la cifra: en la cinta estrecha emborronan
if (movil && i !== ie) { if (esPrecio) fino = Math.min(fino, mascara.y + mascara.alto * 0.93 + 70 + ((ie * 0.618034) % 1) * 62); else desde = Math.max(desde, T.y + T.h - 66); if (fino <= desde) continue; }
if (frente < 1e8) { fino = Math.min(tope, frente - ((ie * 0.618034) % 1) * 340); if (fino <= y0) continue; }
for (var y = desde; ; y += P) {
if (y > fino) y = fino;
var X = xHilo(i, g, y, t);
if (w < 1) { var ww = w * w * (3 - 2 * w); var yd = y; X = xHilo(i, de, yd, t) * (1 - ww) + X * ww; }
X = empuje(X, y);
var ly = y - T.y;
if (prim) x.moveTo(X, ly);
else if (!movil) x.lineTo(X, ly);
else { x.quadraticCurveTo(cx, cy, (cx + X) / 2, (cy + ly) / 2); if (y >= fino) x.lineTo(X, ly); }
cx = X; cy = ly; prim = false;
if (y >= fino) break;
}
}
x.stroke();
if (esPrecio && g === 4 && mascara) {
// Con el doble de hilos en el móvil para que la cifra salga nítida
var medio = mascara.y + mascara.alto * 0.55, salto = movil ? 0.25 : 0.5;
x.lineWidth = Math.max(0.6, sepC * 0.74 * sale); x.beginPath();
for (var h = 0; h < S; h += salto) {
if (grupo[h | 0] !== 4) continue;
var X4 = xHilo(h, 4, medio, t), tr = trozos(X4);
for (var q4 = 0; q4 < tr.length; q4++) {
var ya = Math.max(tr[q4][0] + mascara.y, y0), yb = Math.min(tr[q4][1] + mascara.y, y1); if (yb <= ya) continue;
x.moveTo(empuje(X4, ya), ya - T.y);
if (raton.f > 0.01) for (var yy = ya + 9; yy < yb; yy += 9) x.lineTo(empuje(X4, yy), yy - T.y);
x.lineTo(empuje(X4, yb), yb - T.y);
}
}
if (sale > 0.02) x.stroke();
}
if (fines[g] && fines[g] <= y1 && fines[g] >= T.y && g < 4) {
x.fillStyle = pal[g]; x.beginPath();
for (var j = 0; j < S; j++) { if (grupo[j] !== g) continue; var fx = xHilo(j, g, fines[g], t), r = movil ? 1.3 : 2.6; x.moveTo(fx + r, fines[g] - T.y); x.arc(fx, fines[g] - T.y, r, 0, TAU); }
x.fill();
}
}
}

var tAnt = 0, tt = 6, sucio = true, scrAnt = -1;
function cuadro(ahora) {
requestAnimationFrame(cuadro);
var dt = tAnt ? Math.min(0.05, (ahora - tAnt) / 1000) : 0.016; tAnt = ahora;
var calma = quieto && quieto.matches, k = calma ? 1 : 1 - Math.pow(0.0009, dt), mueve = false, g, i;
for (g = 0; g < 5; g++) {
if (Math.abs(numObj[g] - num[g]) > 0.01 || Math.abs(iniObj[g] - ini[g]) > 0.01) { num[g] += (numObj[g] - num[g]) * k; ini[g] += (iniObj[g] - ini[g]) * k; mueve = true; }
if (Math.abs(meta[g] - visto[g]) > 0.4) { visto[g] += (meta[g] - visto[g]) * k; mueve = true; } else visto[g] = meta[g];
var tx = euro(visto[g]), nodo = nodos[g]; if (nodo.textContent !== tx) nodo.textContent = tx;
}
for (i = 0; i < S; i++) if (paso[i] < 1) { paso[i] = calma ? 1 : Math.min(1, paso[i] + dt * 1.7); mueve = true; }
if (mueve) { mideRapido(); sucio = true; }
if (raton.sx < -5000) { raton.sx = raton.x; raton.sy = raton.y; }
raton.sx += (raton.x - raton.sx) * Math.min(1, dt * 9); raton.sy += (raton.y - raton.sy) * Math.min(1, dt * 9); raton.f += (raton.on ? 1 - raton.f : -raton.f) * Math.min(1, dt * 5);
if (frente < 1e8) { frente += dt * (620 + frente * 1.7); if (frente > 9000) frente = 1e9; }
// En equipos lentos baja el detalle y dibuja uno de cada dos cuadros
if (!lento && tAnt) { suma += dt; if (++cuenta === 90) { if (suma / 90 > 0.03) { lento = true; mide(); } else if (movil && !nitido && ++vueltas === 4) { nitido = true; mide(); sucio = true; } cuenta = 0; suma = 0; } }
if (lento || movil) { par = (par + 1) % (movil ? 3 : 2); if (par && !(sucio && par === 1)) return; }
if (!calma && !parado) tt += dt;
if (parado && !sucio && raton.f < 0.01 && scrollY === scrAnt) return;
scrAnt = scrollY;
var rc = R.getBoundingClientRect(), esc = rc.width / (W || 1) || 1, vh = (typeof innerHeight === 'number' ? innerHeight : 900) / esc, arriba = -rc.top / esc - 40, abajo = arriba + vh + 80;
tramos.forEach(function (T) {
if (T.y < abajo + vh * 0.5 && T.y + T.h > arriba - vh * 0.5) {
if (T.cv.width !== T.w || T.cv.height !== T.a) { T.cv.width = T.w; T.cv.height = T.a; T.x.setTransform(T.dpr, 0, 0, T.dpr, 0, 0); }
else if (calma && !sucio && T.hecho) return;
if (calma || (T.y < abajo && T.y + T.h > arriba)) { pinta(T, tt, calma ? -100 : arriba, calma ? 1e7 : abajo); T.hecho = true; }
} else if (T.cv.width) { T.cv.width = T.cv.height = 0; T.hecho = false; }
});
sucio = false;
}
function mideRapido() { if (!movil) etiqueta(); mide(true); }
// La etiqueta de cada columna se aparta del ancho de su chorro
function etiqueta() {
qa('[data-col]').forEach(function (c, g) { if (g === 4) nodos[4].style.fontSize = R.offsetWidth < 780 ? (meta[4] >= 9999.5 ? 'clamp(46px, 14cqw, 100px)' : 'clamp(62px, 18cqw, 120px)') : meta[4] >= 9999.5 && R.offsetWidth >= 780 ? 'clamp(38px, min(5.7cqw, 14vh), 112px)' : 'clamp(54px, min(7.6cqw, 16.5vh), 140px)';
c.style.paddingLeft = R.offsetWidth < 780 ? '0px' : (num[g] * sep + clamp(R.offsetWidth / (g < 4 ? 120 : 56), g < 4 ? 7 : 14, g < 4 ? 13 : 28)) + 'px'; });
}
reparte(true); sep = clamp(R.offsetWidth / 1120, 0.6, 1.6); etiqueta(); mide();
var alCambiar = function () { reparte(false); sucio = true; lleva(); }, lleva = function () { q('[data-lleva]').href = '/empezar/#f=' + fF.value + '&g=' + Math.min(+fG.value, fF.value * 0.8) + (fR.checked ? '&r=1' : ''); }, voz = q('[data-voz]'), decir = function () { voz.textContent = 'De ' + euro(+fF.value * 1.21) + ' con IVA, tuyos son ' + euro(meta[4]) + '. IVA, ' + euro(meta[1]) + '. IRPF, ' + euro(meta[2]) + '. Cuota, ' + euro(meta[3]) + '.'; };
fF.addEventListener('change', decir); fG.addEventListener('change', decir);
fF.addEventListener('input', alCambiar); fG.addEventListener('input', alCambiar); fR.addEventListener('change', alCambiar); fR.addEventListener('change', decir);
lleva();
var parado = false, pausas = qa('[data-pausa]'), alPausar = function () { parado = !parado; pausas.forEach(function (b) { b.setAttribute('aria-pressed', String(parado)); b.querySelector('[data-icono]').setAttribute('d', parado ? 'M3.5 1.5v13L14 8z' : 'M3 2h3.4v12H3zM9.6 2H13v12H9.6z'); b.title = parado ? 'Reanudar el movimiento' : 'Parar el movimiento'; }); };
pausas.forEach(function (b) { b.addEventListener('click', alPausar); });
var mover = function (e) { if (e.pointerType === 'touch') return; var rc = R.getBoundingClientRect(), s = R.offsetWidth / rc.width; raton.x = (e.clientX - rc.left) * s; raton.y = (e.clientY - rc.top) * s; if (!raton.on) { raton.sx = raton.x; raton.sy = raton.y; } raton.on = true; };
var fuera = function () { raton.on = false; };
R.addEventListener('pointermove', mover); R.addEventListener('pointerleave', fuera);
var ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(function () { sep = clamp(R.offsetWidth / 1120, 0.6, 1.6); etiqueta(); mide(); sucio = true; }) : null;
if (ro) ro.observe(R);
if (document.fonts && document.fonts.load) Promise.all([document.fonts.load("80px " + LETRA.split(",")[0], TEXTO), document.fonts.load("18px " + getComputedStyle(R).fontFamily.split(",")[0])]).then(function () { letra = 1; etiqueta(); mide(); sucio = true; });
requestAnimationFrame(cuadro);
})();
