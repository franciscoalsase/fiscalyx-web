import type { Metadata } from "next";
import Link from "next/link";
import { Preguntas } from "@/components/Preguntas";
import { Cabecera } from "@/components/Cabecera";
import { Pie } from "@/components/Pie";
import { FormularioContacto } from "@/components/FormularioContacto";
import { GuiasRelacionadas } from "@/components/GuiasRelacionadas";
import { prices, site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Asesoría laboral online: nóminas y seguros sociales",
  description: `Contratos, altas, nóminas y seguros sociales de tus trabajadores por ${prices.nominaMes} € al mes + IVA cada uno. Calcula lo que te cuesta contratar en 2027.`,
  alternates: { canonical: "/asesoria-laboral/" },
};

// SMI 2027: Real Decreto 1013/2026 (1.286 € en 14 pagas). Tipos de la empresa y tope: proyecto de orden de cotización
// para 2027, artículos 2, 4, 16 y 33. Comunes 23,60 + MEI 0,83 + desempleo 5,50 (6,70 temporal) + FOGASA 0,20 + formación 0,60.
const SMI_ANUAL = 18004;
const TOPE_MES = 5341.2;
const TIPO_INDEFINIDO = 30.73;
const TIPO_TEMPORAL = 31.93;

const euros = (n: number) =>
  `${n.toLocaleString("es-ES", { minimumFractionDigits: 0, maximumFractionDigits: 0, useGrouping: "always" } as Intl.NumberFormatOptions)} €`;
const costeSmiMes = (SMI_ANUAL / 12) * (1 + TIPO_INDEFINIDO / 100);

const script = `(function(){
  var eur=function(n){return Math.round(n).toLocaleString("es-ES",{useGrouping:"always"})+" €"};
  function calc(){
    var f=document.getElementById("coste-forma"); if(!f) return;
    var v=parseFloat(String(f.elements.sueldo.value).replace(/\\./g,"").replace(",",".").replace(/[^\\d.]/g,""))||0;
    var tipo=f.elements.contrato.value==="temporal"?${TIPO_TEMPORAL}:${TIPO_INDEFINIDO};
    var ss=Math.min(v/12,${TOPE_MES})*tipo/100;
    var set=function(id,t){document.getElementById(id).textContent=t};
    set("ct-mes",v?eur(v/12+ss):"—"); set("ct-anio",v?eur(v+ss*12):"—"); set("ct-ss",v?eur(ss):"—");
    var a=document.getElementById("ct-aviso");
    a.textContent=v&&v<${SMI_ANUAL}?"Por debajo de ${euros(SMI_ANUAL)} al año solo puede ser una jornada parcial.":v/12>${TOPE_MES}?"Por encima de ${euros(TOPE_MES * 12)} al año hay una cotización más, que aquí no sumamos.":"";
  }
  document.addEventListener("input",function(e){if(e.target.closest&&e.target.closest("#coste-forma"))calc()});
  document.addEventListener("change",function(e){if(e.target.closest&&e.target.closest("#coste-forma"))calc()});
  document.addEventListener("submit",function(e){if(e.target.id==="coste-forma")e.preventDefault()});
  if(document.readyState!=="loading")calc();else document.addEventListener("DOMContentLoaded",calc);
})();`;

const momentos = [
  { t: "Antes de que empiece", d: "El contrato y el alta en la Seguridad Social. También te damos de alta como empresa si es tu primer trabajador." },
  { t: "Cada mes", d: "La nómina y los seguros sociales." },
  { t: "Cada trimestre y en enero", d: "Las retenciones de las nóminas, con los modelos 111 y 190. Van en tu cuota de autónomo o de sociedad." },
  { t: "Si se va o se pone de baja", d: "La baja, el finiquito y el certificado para el paro. Las bajas médicas, también." },
];

const preguntas = [
  {
    p: "Quiero contratar a alguien. ¿Cuándo os aviso?",
    r: "En cuanto lo tengas decidido. El alta en la Seguridad Social tiene que estar hecha antes de que empiece a trabajar, y se puede pedir hasta 60 días antes.",
  },
  {
    p: "¿Cuándo se pagan los seguros sociales?",
    r: "Al mes siguiente: los de enero se pagan en febrero. Te decimos el importe antes de que se cobre.",
  },
  {
    p: "¿Qué no entra en el precio?",
    r: "Los despidos, los expedientes de regulación y las inspecciones de trabajo. Si llega el caso, te damos el precio por escrito antes de empezar.",
  },
  {
    p: "Tengo una SL. ¿Me hago una nómina a mí?",
    r: "Depende de si cobras por administrar la sociedad, por trabajar en ella o por las dos cosas. Lo vemos contigo antes de hacer la primera.",
  },
];

const datosEstructurados = [
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: preguntas.map((q) => ({ "@type": "Question", name: q.p, acceptedAnswer: { "@type": "Answer", text: q.r } })),
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Asesoría laboral online",
    serviceType: "Nóminas, contratos y seguros sociales",
    url: `${site.url}/asesoria-laboral/`,
    provider: { "@type": "AccountingService", name: site.name, url: site.url },
    areaServed: { "@type": "Country", name: "España" },
    offers: {
      "@type": "Offer",
      name: "Nóminas y seguros sociales, por trabajador",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: prices.nominaMes,
        priceCurrency: "EUR",
        valueAddedTaxIncluded: false,
        unitText: "trabajador y mes",
      },
    },
  },
];

export default function AsesoriaLaboral() {
  return (
    <>
      <Cabecera />
      <main id="contenido">
        <section className="portada portada-corta">
          <div className="contenedor">
            <div>
              <h1 style={{ maxWidth: "16ch" }}>
                Asesoría laboral online <span className="trazo">para tu negocio</span>
              </h1>
              <p className="entradilla">
                Contratos, altas, nóminas y seguros sociales. Con la misma persona que te lleva los impuestos.
              </p>
              <div className="acciones">
                <a className="boton boton-principal" href="#contacto">
                  Quiero contratar
                </a>
                <a
                  className="enlace-sencillo"
                  href={whatsappLink("Hola, quiero que me llevéis las nóminas.")}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                >
                  Escríbenos por WhatsApp
                </a>
              </div>
            </div>
            <ul className="precio-rapido">
              <li>
                <a href="#incluye">Por trabajador</a>
                <span>
                  <strong>{prices.nominaMes}&nbsp;€</strong> al mes + IVA
                </span>
              </li>
              <li>
                <Link href="/autonomos/">Tu cuota de autónomo</Link>
                <span>{prices.autonomoMes} € al mes + IVA</span>
              </li>
              <li>
                <Link href="/sociedades/">O la de tu sociedad</Link>
                <span>desde {prices.sociedadMes} € al mes + IVA</span>
              </li>
            </ul>
          </div>
        </section>

        <section className="seccion seccion-banda" aria-labelledby="coste-contratar">
          <div className="contenedor laboral-coste">
            <div className="cabeza-seccion">
              <h2 id="coste-contratar">Cuánto te cuesta contratar en 2027</h2>
              <p>
                Al sueldo hay que sumarle la Seguridad Social que paga la empresa. Con el salario mínimo a jornada completa,{" "}
                {euros(SMI_ANUAL)} al año, sale por unos {euros(costeSmiMes)} al mes.
              </p>
            </div>
            <div className="calc-guia">
              <form id="coste-forma" noValidate>
                <div className="campo">
                  <label htmlFor="sueldo">Sueldo bruto al año (€)</label>
                  <input id="sueldo" name="sueldo" inputMode="decimal" defaultValue="18.004" />
                </div>
                <div className="campo">
                  <label htmlFor="contrato">Contrato</label>
                  <select id="contrato" name="contrato" defaultValue="indefinido">
                    <option value="indefinido">Indefinido</option>
                    <option value="temporal">Temporal</option>
                  </select>
                </div>
              </form>
              <div className="calc-guia-resultado" aria-live="polite">
                <p>
                  Te cuesta
                  <strong id="ct-mes">{euros(costeSmiMes)}</strong>
                  al mes, <span id="ct-anio">{euros(costeSmiMes * 12)}</span> al año
                </p>
                <p>
                  De ahí, <span id="ct-ss">{euros(costeSmiMes - SMI_ANUAL / 12)}</span> al mes son Seguridad Social.
                </p>
                <p id="ct-aviso" />
              </div>
              <p className="nota-tabla">
                Falta sumar el seguro de accidentes, que cambia según la actividad, y restar las bonificaciones si las hay. Cifras
                del{" "}
                <a href="https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24189" target="_blank" rel="noopener noreferrer">
                  salario mínimo de 2027
                </a>{" "}
                y del{" "}
                <a
                  href="https://participacion.inclusion.gob.es/participacion/downloadFile?blob=Texto+Orden+cotizacion+2027.pdf&norma=2026033"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  proyecto de orden de cotización
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        <section className="seccion" id="incluye" aria-labelledby="incluye-laboral">
          <div className="contenedor">
            <div className="cabeza-seccion">
              <h2 id="incluye-laboral">Qué hacemos nosotros</h2>
            </div>
            <div className="tabla-scroll" tabIndex={0}>
              <table className="tabla tabla-guia">
                <thead>
                  <tr>
                    <th scope="col">Cuándo</th>
                    <th scope="col">Qué</th>
                  </tr>
                </thead>
                <tbody>
                  {momentos.map((m) => (
                    <tr key={m.t}>
                      <th scope="row">{m.t}</th>
                      <td>{m.d}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="seccion seccion-banda" aria-labelledby="preguntas-laboral">
          <div className="contenedor">
            <div className="cabeza-seccion">
              <h2 id="preguntas-laboral">Dudas</h2>
            </div>
            <Preguntas lista={preguntas} />
            <GuiasRelacionadas slugs={["cobrar-de-tu-sociedad", "cuanto-cuesta-una-gestoria", "calendario-fiscal-autonomos-2027"]} />
          </div>
        </section>

        <section className="seccion" id="contacto" aria-labelledby="contacto-laboral">
          <div className="contenedor contacto">
            <div>
              <h2 id="contacto-laboral">Cuéntanos a quién contratas</h2>
              <p style={{ marginTop: "1rem", color: "var(--grafito)" }}>
                Dinos cuántos trabajadores tienes o vas a tener y cuándo empiezan. Te contestamos en 24 horas laborables.
              </p>
            </div>
            <FormularioContacto temaInicial="nominas" />
          </div>
        </section>
      </main>
      <Pie contacto="#contacto" boton="Quiero contratar" botonCorto="Contratar" />
      <script id="coste-trabajador" dangerouslySetInnerHTML={{ __html: script }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datosEstructurados) }} />
    </>
  );
}
