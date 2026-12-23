import type { Metadata } from "next";
import Link from "next/link";
import { Cabecera } from "@/components/Cabecera";
import { Pie } from "@/components/Pie";
import { guias } from "@/lib/guias";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Guías de impuestos para autónomos y cripto",
  description: "Guías y calculadoras revisadas por economistas colegiados: cuota de autónomos, gastos deducibles, autónomo o SL, Renta con criptomonedas, Modelo 721 y más.",
  alternates: { canonical: "/guias/" },
};

// Todas las guías, por el momento en que se necesitan. El orden es el de la página.
const grupos: { id: string; t: string; slugs: string[] }[] = [
  { id: "guias-empezar", t: "Si estás empezando", slugs: ["darse-de-alta-autonomo", "ayudas-autonomos", "autonomo-o-sociedad", "programas-facturacion-gratis-autonomos"] },
  {
    id: "guias-impuestos",
    t: "Impuestos del autónomo",
    slugs: ["cambios-autonomos-2027", "calendario-fiscal-autonomos-2027", "cierre-del-ano-autonomos", "modelo-303-iva-trimestral", "modelo-130-retenciones", "renta-autonomos", "modelo-347", "factura-electronica-verifactu", "facturar-clientes-extranjeros", "requerimiento-hacienda", "irpf-por-comunidades-2026", "deducciones-comunitat-valenciana-renta"],
  },
  { id: "guias-cuota", t: "Cuota y gastos", slugs: ["cuota-autonomos-2027", "gastos-deducibles-autonomos"] },
  { id: "guias-sociedad", t: "Si tienes una sociedad", slugs: ["cobrar-de-tu-sociedad", "cuentas-anuales-sociedad"] },
  { id: "guias-gestoria", t: "Elegir gestoría", slugs: ["cuanto-cuesta-una-gestoria", "comparativa-gestorias-online", "alternativas-declarando", "alternativas-taxdown", "alternativas-taxfix"] },
  {
    id: "guias-cripto",
    t: "Criptomonedas",
    slugs: ["declarar-criptomonedas-renta", "impuestos-vender-bitcoin", "vender-criptomonedas-fin-de-ano", "permutas-criptomonedas-fifo", "compensar-perdidas-criptomonedas", "staking-defi-impuestos", "airdrops-nft-impuestos", "dac8-criptomonedas", "modelo-721", "regularizar-criptomonedas", "informe-origen-fondos-criptomonedas"],
  },
  { id: "guias-plataformas", t: "Cripto, por plataforma", slugs: ["binance-hacienda", "retirar-dinero-binance-hacienda", "coinbase-hacienda", "bit2me-hacienda", "kraken-hacienda", "bitpanda-hacienda", "wallet-propia-hacienda"] },
];

// Una guía nueva que no esté en ningún grupo detiene la compilación: así ninguna se queda fuera del índice.
const fuera = guias.filter((g) => !grupos.some((gr) => gr.slugs.includes(g.slug)));
if (fuera.length) throw new Error(`Guías sin grupo en /guias/: ${fuera.map((g) => g.slug).join(", ")}`);

const herramientas: [string, string, string][] = [
  ["/calculadora-cuota-autonomos/", "Calculadora de la cuota de autónomos", "Tu tramo y tu cuota mínima según tu rendimiento neto, con la tabla de 2027."],
  ["/calculadora-autonomos/", "Calculadora de IVA e IRPF trimestral", "Cuánto pagarás en el próximo modelo 303 y 130 con tus ingresos y gastos."],
  ["/calculadora-factura-autonomo/", "Calculadora de factura con IVA y retención", "El total de tu factura y lo que cobras, o cuánto facturar para cobrar una cantidad limpia."],
  ["/calculadora-autonomo-o-sociedad/", "Calculadora de autónomo o sociedad", "Compara IRPF, Impuesto sobre Sociedades y Seguridad Social con tus números."],
  ["/calculadora-criptomonedas/", "Calculadora de criptomonedas con FIFO", "Apunta compras y ventas y calcula la ganancia de cada venta y lo que pagarías."],
  ["/criptomonedas/#presupuesto", "Presupuesto de tu Renta con criptomonedas", "Tu precio en tres preguntas: operaciones, tipo de inversiones y años pendientes."],
];

// Palabras que la gente escribe y que no salen en el título ni en el resumen.
const claves: Record<string, string> = {
  "darse-de-alta-autonomo": "036 037 reta seguridad social hacerse autonomo",
  "ayudas-autonomos": "subvencion tarifa plana cuota cero",
  "autonomo-o-sociedad": "sl slu empresa pasar a sociedad",
  "programas-facturacion-gratis-autonomos": "hacer facturas software",
  "cambios-autonomos-2027": "novedades iva anual decreto",
  "calendario-fiscal-autonomos-2027": "plazos fechas trimestre vencimientos",
  "modelo-303-iva-trimestral": "390 declaracion trimestral",
  "modelo-130-retenciones": "irpf pago fraccionado 111 trimestre",
  "renta-autonomos": "declaracion irpf modelo 100 borrador",
  "facturar-clientes-extranjeros": "intracomunitario 349 vies roi exportar",
  "requerimiento-hacienda": "notificacion inspeccion sancion multa",
  "cuota-autonomos-2027": "seguridad social reta base cotizacion",
  "gastos-deducibles-autonomos": "desgravar coche gasolina movil luz internet dietas",
  "cobrar-de-tu-sociedad": "sl nomina administrador dividendos",
  "cuentas-anuales-sociedad": "sl registro mercantil balance",
  "cuanto-cuesta-una-gestoria": "precio asesoria",
  "comparativa-gestorias-online": "mejor asesoria",
  "declarar-criptomonedas-renta": "bitcoin ethereum irpf",
  "binance-hacienda": "cierre sepa usdc exchange",
  "wallet-propia-hacienda": "metamask ledger trezor monedero",
  "regularizar-criptomonedas": "complementaria sancion años anteriores",
};

const buscador = `(function(){
  var q=document.getElementById("buscar-guia"),r=document.getElementById("buscar-resultado"),n=document.getElementById("buscar-nada");
  if(!q)return;
  var limpio=function(t){return t.toLowerCase().normalize("NFD").replace(/[\\u0300-\\u036f]/g,"")};
  var grupos=[].map.call(document.querySelectorAll(".indice-guias section"),function(s){return{s:s,l:[].map.call(s.querySelectorAll("li"),function(li){return{e:li,h:limpio(li.querySelector("a").textContent),t:limpio(li.textContent+" "+(li.getAttribute("data-k")||""))}})}});
  function filtra(){
    var p=limpio(q.value).split(/[^a-z0-9ñ]+/).filter(function(w){return w&&!/^(de|la|el|los|las|un|una|en|y|a|que|como|mi|mis|para|por|con|del|al)$/.test(w)}).map(function(w){return w.length>4?w.replace(/(es|s)$/,""):w}),total=0;
    grupos.forEach(function(g){var v=0,m=0;g.l.forEach(function(i){var ok=p.every(function(w){return i.t.indexOf(w)>-1});i.e.hidden=!ok;if(ok){v++;if(p.length&&p.every(function(w){return i.h.indexOf(w)>-1}))m++}});g.s.hidden=!v;g.s.style.order=m?-1:0;total+=v});
    r.textContent=p.length?(total===1?"1 resultado":total+" resultados"):"";
    n.hidden=total>0;
  }
  q.addEventListener("input",filtra);
  document.getElementById("buscador-guias").addEventListener("submit",function(e){e.preventDefault();filtra();q.blur()});
  if(q.value)filtra();
})();`;

export default function Guias() {
  return (
    <>
      <Cabecera actual="/guias/" />
      <main id="contenido">
        <section className="portada portada-corta portada-clara">
          <div className="contenedor" style={{ gridTemplateColumns: "1fr" }}>
            <div>
              <h1 style={{ maxWidth: "20ch" }}>Guías para <span className="trazo">entender</span> tus impuestos</h1>
              <p className="entradilla">
                Escritas y revisadas por economistas colegiados, con las fuentes oficiales al final de cada una.
              </p>
              <form id="buscador-guias" className="buscador-guias" role="search">
                <label htmlFor="buscar-guia">Busca tu duda</label>
                <input id="buscar-guia" type="search" placeholder="cuota, IVA, Binance…" autoComplete="off" enterKeyHint="search" />
                <p id="buscar-resultado" className="buscador-cuenta" role="status"></p>
              </form>
            </div>
          </div>
        </section>
        <div className="seccion" style={{ paddingTop: 0, borderTop: "none" }}>
          <div className="contenedor indice-guias">
            {grupos.map((gr) => (
              <section key={gr.id} aria-labelledby={gr.id}>
                <h2 id={gr.id}>{gr.t}</h2>
                <ul>
                  {gr.slugs
                    .map((sl) => guias.find((g) => g.slug === sl))
                    .filter((g): g is (typeof guias)[number] => Boolean(g))
                    .map((g) => (
                      <li key={g.slug} data-k={claves[g.slug]}>
                        <Link href={`/guias/${g.slug}/`}>{g.titulo}</Link>
                        <p>{g.resumen}</p>
                      </li>
                    ))}
                </ul>
              </section>
            ))}
            <section aria-labelledby="herramientas">
              <h2 id="herramientas">Calculadoras</h2>
              <ul>
                {herramientas.map(([href, t, r]) => (
                  <li key={href}>
                    <Link href={href}>{t}</Link>
                    <p>{r}</p>
                  </li>
                ))}
              </ul>
            </section>
            <p id="buscar-nada" className="buscador-nada" hidden>
              No tenemos una guía sobre eso.{" "}
              <a href={whatsappLink("Hola, no encuentro esto en vuestras guías: ")} target="_blank" rel="nofollow noopener noreferrer">
                Pregúntanoslo por WhatsApp
              </a>{" "}
              y te contestamos.
            </p>
          </div>
        </div>
      </main>
      <Pie cierre />
      <script id="buscador-script" dangerouslySetInnerHTML={{ __html: buscador }} />
    </>
  );
}
