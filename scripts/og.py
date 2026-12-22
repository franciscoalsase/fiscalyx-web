# Genera las imágenes para compartir (1200x630) de cada página a partir de la web ya construida.
# Uso local, después de `npm run build`:  python3 scripts/og.py
# Escribe public/og/<ruta>.png y public/og.png (portada). No se ejecuta en Vercel.
import asyncio, base64, html, json, pathlib, re

from playwright.async_api import async_playwright

RAIZ = pathlib.Path(__file__).resolve().parent.parent
OUT = RAIZ / "out"
DESTINO = RAIZ / "public" / "og"
SALTAR = {"aviso-legal", "privacidad", "cookies", "fuentes", "404"}

precios = json.loads((RAIZ / "scripts" / "og-datos.json").read_text())
def fuente(nombre):
    # Incrustada en base64: una página creada con set_content no puede leer file://.
    return "data:font/woff2;base64," + base64.b64encode((RAIZ / "app" / "fuentes" / nombre).read_bytes()).decode()


TITULAR = fuente("gloock.woff2")
TEXTO = fuente("familjen.woff2")

# La misma cinta de hilos de las páginas interiores, con los colores de la noche y ya quieta.
CINTA = (RAIZ / "scripts" / "cinta.src.js").read_text()
for a, b in {
    "ruta = location.pathname": "ruta = window.RUTA",
    "matchMedia('(prefers-reduced-motion: reduce)').matches": "true",
    "TINTA = '#0b2a2e', GASTO = '#9a5b45', IVA = '#d8321a', IRPF = '#2f3dd6', CUOTA = '#8e1a69'": "TINTA = '#ffc9ad', GASTO = '#c98f78', IVA = '#ff6a48', IRPF = '#93a2ff', CUOTA = '#f18ad2'",
}.items():
    assert a in CINTA, a
    CINTA = CINTA.replace(a, b)
SIMBOLO = """<svg width="44" height="52" viewBox="0 0 34 40" fill="none" stroke-width="1.9"><g stroke="#ffc9ad"><path d="M2 40V14A12 12 0 0 1 14 2H34"/><path d="M5.2 40V14A8.8 8.8 0 0 1 14 5.2H34"/><path d="M8.4 40V14A5.6 5.6 0 0 1 14 8.4H34"/></g><g stroke="#ff6a48"><path d="M11.6 40V27.6A9.6 9.6 0 0 1 21.2 18H30"/><path d="M14.8 40V27.6A6.4 6.4 0 0 1 21.2 21.2H30"/><path d="M18 40V27.6A3.2 3.2 0 0 1 21.2 24.4H30"/></g></svg>"""


def etiqueta(ruta):
    if ruta.startswith("guias-"):
        return "Guía"
    if ruta.startswith("calculadora-"):
        return "Calculadora gratuita"
    if ruta.startswith("gestoria-"):
        return "Gestoría online"
    return ""


def plantilla(ruta, titulo, subtitulo, kicker, dato):
    largo = len(titulo)
    tam = 84 if largo < 34 else 74 if largo < 52 else 62 if largo < 74 else 54
    if dato:
        cola = f"""<p class="dato">{"<b>desde</b>" if dato.get("pre", "").lower() == "desde" else ""}<strong>{html.escape(dato["cifra"])}</strong><span>{html.escape(dato["pie"])}</span></p>"""
    else:
        cola = f'<p class="sub">{html.escape(subtitulo)}</p>'
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>
@font-face {{ font-family: G; src: url({TITULAR}); }}
@font-face {{ font-family: F; src: url({TEXTO}); font-weight: 400 700; }}
* {{ margin: 0; box-sizing: border-box; }}
body {{ width: 1200px; height: 630px; background: #0b2a2e; color: #ffc9ad; font-family: F; overflow: hidden; }}
.portada {{ position: relative; width: 1200px; height: 630px; }}
.cinta {{ position: absolute; inset: 0; width: 100%; height: 100%; }}
.contenedor > div {{ position: absolute; left: 64px; top: 56px; bottom: 56px; width: 760px; display: flex; flex-direction: column; }}
.marca {{ display: flex; align-items: center; gap: 16px; font: 400 46px/1 G; letter-spacing: -0.02em; }}
h1 {{ margin-top: auto; font: 400 {tam}px/1 G; letter-spacing: -0.026em; text-wrap: balance; }}
.sub {{ margin: 26px 0 auto; font-size: 28px; line-height: 1.35; color: #fff; max-width: 640px; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }}
.dato {{ display: flex; align-items: baseline; gap: 18px; margin: 30px 0 auto; color: #fff; font-size: 28px; line-height: 1.25; }}
.dato strong {{ font: 400 104px/1 G; letter-spacing: -0.03em; color: #ff6a48; white-space: nowrap; }}
.dato b {{ font-weight: 500; }}
.dato span {{ max-width: 330px; }}
.base {{ font-size: 24px; font-weight: 500; color: #fff; }}
</style></head><body>
<section class="portada"><div class="contenedor"><div><p class="marca">{SIMBOLO}Fiscalyx</p><h1>{html.escape(titulo)}</h1>{cola}<p class="base">Economistas colegiados, para toda España</p></div></div></section>
<script>window.RUTA="/{ruta.replace("guias-", "guias/", 1)}/";document.fonts.ready.then(function(){{{CINTA}}});</script>
</body></html>"""


def paginas():
    for f in sorted(OUT.rglob("index.html")):
        doc = f.read_text()
        canon = re.search(r'<link rel="canonical" href="https://[^/]+/([^"]*)"', doc)
        if not canon:
            continue
        ruta = canon.group(1).strip("/").replace("/", "-")
        if ruta in SALTAR or ruta == "guias-" or ruta.startswith("_"):
            continue
        h1 = re.search(r"<h1[^>]*>(.*?)</h1>", doc, re.S)
        desc = re.search(r'<meta name="description" content="([^"]*)"', doc)
        if not h1:
            continue
        titulo = html.unescape(re.sub(r"<[^>]+>", "", h1.group(1))).strip()
        sub = html.unescape(desc.group(1)) if desc else ""
        if len(sub) > 125:
            # Mejor una frase entera que un texto cortado con puntos suspensivos.
            primera = re.split(r"(?<=\.)\s", sub)[0]
            sub = primera if len(primera) <= 135 else sub
        yield ruta, titulo, sub


async def main():
    DESTINO.mkdir(parents=True, exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 1200, "height": 630})
        n = 0
        for ruta, titulo, sub in paginas():
            datos = precios.get(ruta or "inicio", {})
            await pg.set_content(plantilla(ruta, datos.get("titulo", titulo), datos.get("sub", sub), datos.get("kicker", etiqueta(ruta)), datos.get("dato")))
            await pg.evaluate("document.fonts.ready.then(() => [...document.fonts].map(f => f.status).join())")
            await pg.wait_for_timeout(180)
            destino = RAIZ / "public" / "og.png" if not ruta else DESTINO / f"{ruta}.png"
            await pg.screenshot(path=str(destino))
            n += 1
        await b.close()
    print(f"og: {n} imágenes")


asyncio.run(main())
