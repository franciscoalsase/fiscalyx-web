/* La cinta de hilos de las páginas interiores: se dibuja una vez al llegar y se queda quieta. */
(function () {
var TAU = Math.PI * 2, calma = matchMedia('(prefers-reduced-motion: reduce)').matches, ruta = location.pathname;
var TINTA = '#0b2a2e', GASTO = '#9a5b45', IVA = '#d8321a', IRPF = '#2f3dd6', CUOTA = '#8e1a69';
var semilla = 0; for (var i = 0; i < ruta.length; i++) semilla = (semilla * 31 + ruta.charCodeAt(i)) % 9973;
var acento = [IVA, IRPF, CUOTA][semilla % 3];

// Cada tipo cuenta una cosa: el autónomo reparte, la sociedad y su socio van trenzados y las operaciones de cripto acaban en una sola cuenta.
function forma(sec) {
  if (sec.classList.contains('cierre')) return 'enchufe';
  if (/cripto|binance|kraken|coinbase|bit2me|bitpanda|bitcoin|dac8|721|staking|nft|wallet|fifo/.test(ruta)) return 'une';
  if (/socie|constituir|cuentas-anuales/.test(ruta)) return 'trenza';
  if (/^\/autonomos\/|calculadora-autonomos|cuota|precios|303|130|renta-autonomos/.test(ruta)) return 'reparto';
  return 'cinta';
}

function derecha(el) { var g = document.createRange(), m = 0; g.selectNodeContents(el); [].forEach.call(g.getClientRects(), function (r) { m = Math.max(m, r.right); }); return m; }

function monta(sec) {
  var cv = document.createElement('canvas'), tipo = forma(sec), x = cv.getContext('2d');
  cv.className = 'cinta'; cv.setAttribute('aria-hidden', 'true'); sec.insertBefore(cv, sec.firstChild);
  var N = 150, W, H, alto, tumba, grupos, vivo = 0, ini = 0;

  function mide() {
    var caja = sec.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2), h1 = sec.querySelector('h1,h2'), cont = sec.querySelector('.contenedor'), ficha = cont && cont.children[1];
    W = caja.width; H = caja.height; tumba = W < 1000 && tipo !== 'enchufe';
    // En el móvil la cinta va tumbada al pie de la cabecera: el lienzo es solo esa franja.
    alto = H; if (tumba) H = 124; cv.style.cssText = tumba ? 'top:auto;height:124px' : '';
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); x.setTransform(dpr, 0, 0, dpr, 0, 0);
    var L = tumba ? W : H, A = tumba ? 1 : W, c, s;
    if (tipo === 'enchufe') {
      var b = sec.querySelector('.boton-principal').getBoundingClientRect(), bx = b.left - caja.left, by = b.top - caja.top;
      N = W < 780 ? 70 : 130;
      var pb = sec.querySelector('p').getBoundingClientRect().bottom - caja.top, chico = W < 1000;
      grupos = [[TINTA, 0, 1, [chico ? [pb, W * 1.25, W * 0.1, 1] : [-40, W * 0.82, W * 0.1, 1], chico ? [pb + (by - pb) * 0.42, W * 0.74, W * 0.17, 0.7] : [by * 0.45, W * 0.8, W * 0.12, 0.8], [by - 2, bx + b.width / 2, b.width / 2 - 8, 0]], by - 2]];
      return;
    }
    if (tumba) { c = H - 62; s = 40; N = 80; }
    else {
      var borde = ficha && ficha.offsetWidth > 60 && ficha.getBoundingClientRect().left > caja.left + W * 0.4 ? ficha.getBoundingClientRect().left - caja.left : 0;
      s = W * (borde ? 0.075 : 0.1); c = Math.max(borde ? borde - s * (ficha.classList.contains('precio-pasos') ? 1.4 : 0.15) : W * 0.8, derecha(h1) - caja.left + 34 + s * 1.2);
    }
    if (tipo === 'reparto') {
      var P = [[GASTO, 0.13], [IVA, 0.15], [IRPF, 0.13], [CUOTA, 0.1], [TINTA, 0.49]], a = 0, abre = s * (tumba ? 1.25 : 2.1), d = c - abre;
      grupos = P.map(function (p) { var w = p[1], g = [p[0], a, a + w, [[-60, c, s * 0.8, 0.5], [L * 0.32, c, s, 1], [L * 0.6, c, s * 0.8, 1], [L * 0.98, d + abre * 2 * (a * 0.86 + w * 0.4) + a * s * 0.3, w * s * 0.95, 0], [L + 40, d + abre * 2 * (a * 0.86 + w * 0.4) + a * s * 0.3, w * s * 0.95, 0]]]; a += w; return g; });
    } else if (tipo === 'trenza') {
      N = tumba ? 40 : 96; // son dos cintas completas: con la mitad de hilos pesan como una
      grupos = [[TINTA, 0, 1, [[-60, c - s * 0.7, s * 0.6, 0.6], [L * 0.3, c + s * 0.55, s * 0.62, 1], [L * 0.68, c - s * 0.6, s * 0.62, 1], [L + 40, c + s * 0.6, s * 0.6, 0.7]]],
        [IRPF, 0, 1, [[-60, c + s * 0.8, s * 0.4, 0.6], [L * 0.3, c - s * 0.55, s * 0.42, 1], [L * 0.68, c + s * 0.7, s * 0.42, 1], [L + 40, c - s * 0.7, s * 0.4, 0.7]]]];
    } else if (tipo === 'une') {
      var K = [IVA, IRPF, CUOTA, GASTO, TINTA], abreA = tumba ? 1.5 : 2.4;
      grupos = K.map(function (k, j) { var o = c + (j - 2) * s * abreA / 2.4; return [k, j / 5, (j + 1) / 5, [[-60, o, s * 0.34, 1], [L * 0.28, c + (j - 2) * s * 0.42 * (j % 2 ? -1 : 1), s * 0.36, 1], [L * 0.66, c, s * 0.62, 1], [L * 0.97, c - s * 0.1, s * 0.4, 0, 1], [L + 40, c - s * 0.1, s * 0.4, 0, 1]]]; });
    } else {
      grupos = [[TINTA, 0, 0.7, null], [acento, 0.7, 1, null]].map(function (g) { g[3] = [[-60, c + s * 0.3, s * 0.8, 0.8], [L * 0.45, c, s, 1], [L + 40, c - s * 0.5, s * 0.75, 1]]; return g; });
    }
  }

  function pasa(e, u, v, y, t) {
    var l = 2 * (e[4] ? u : v) - 1, w = e[3];
    if (w) l += (Math.cos(TAU * u + y * 0.0068 + t) * (0.86 + 0.14 * Math.sin(y * 0.012 - t + u * 9)) - l) * w;
    return e[1] + l * e[2] + (w && !tumba ? Math.sin(y * 0.0045 + t * 1.3) * e[2] * 0.2 * w : 0);
  }

  function pinta(t, frente) {
    x.clearRect(0, 0, W, H);
    var L = tumba ? W : H, paso = 9;
    x.lineWidth = tumba || W < 780 ? 0.6 : 0.8; x.lineJoin = 'round';
    grupos.forEach(function (g) {
      var E = g[3], fin = Math.min(g[4] || L + 2, frente);
      x.strokeStyle = g[0]; x.beginPath();
      for (var n = 0; n < N; n++) {
        var u = (n + 0.5) / N; if (u < g[1] || u >= g[2]) continue;
        var v = (u - g[1]) / (g[2] - g[1]), tope = Math.min(fin, frente - ((n * 0.618034) % 1) * L * 0.4), k = 0;
        for (var y = 0; y < tope + paso; y += paso) {
          var yy = Math.min(y, tope); if (tope <= 0) break;
          while (k < E.length - 2 && yy > E[k + 1][0]) k++;
          var a = E[k], b = E[k + 1], s = Math.max(0, Math.min(1, (yy - a[0]) / (b[0] - a[0]))); s = s * s * s * (s * (6 * s - 15) + 10);
          var q = pasa(a, u, v, yy, t); q += (pasa(b, u, v, yy, t) - q) * s;
          if (tumba) { if (y) x.lineTo(yy, q); else x.moveTo(yy, q); } else if (y) x.lineTo(q, yy); else x.moveTo(q, yy);
        }
      }
      x.stroke();
    });
  }

  var fase = semilla % 7, lentos = 0;
  function cuadro(ahora) {
    if (!ini) ini = ahora;
    var p = Math.min(1, (ahora - ini) / 2600), q = 1 - Math.pow(1 - p, 3);
    var antes = performance.now();
    pinta(fase + q * 1.1, p >= 1 ? 1e9 : (tumba ? W : H) * 1.45 * Math.min(1, 1 - Math.pow(1 - Math.min(1, p * 1.6), 2)));
    // Si el móvil no llega, mejor quieta que a tirones: se pinta entera y listo.
    if (performance.now() - antes > 16) lentos++;
    if (p < 1 && lentos > 5) ini = -1e9;
    if (p < 1) requestAnimationFrame(cuadro); else vivo = 2;
  }
  function empieza() { if (vivo) return; vivo = 1; if (calma) { vivo = 2; pinta(fase + 1.1, 1e9); } else requestAnimationFrame(cuadro); }
  mide();
  new ResizeObserver(function () { var r = sec.getBoundingClientRect(); if (Math.abs(r.width - W) < 1 && Math.abs(r.height - alto) < 1) return; mide(); if (vivo === 2) pinta(fase + 1.1, 1e9); }).observe(sec);
  if (document.fonts) document.fonts.ready.then(function () { mide(); if (vivo === 2) pinta(fase + 1.1, 1e9); });
  new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { o.disconnect(); empieza(); } }, { threshold: 0.12 }).observe(sec);
}
[].forEach.call(document.querySelectorAll('.portada, .articulo-cabeza, .cierre'), monta);
})();
