import type { Metadata } from "next";
import Link from "next/link";
import { Preguntas } from "@/components/Preguntas";
import { Cabecera } from "@/components/Cabecera";
import { Pie } from "@/components/Pie";
import { FormularioContacto } from "@/components/FormularioContacto";
import { GuiasRelacionadas } from "@/components/GuiasRelacionadas";
import { prices, site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Declaraciones atrasadas de autónomo: 303 y 130",
  description: `Presentamos tus trimestres atrasados de autónomo. Sin actividad, ${prices.trimestreSinActividad} € + IVA por trimestre. El resto, con el precio por escrito antes de empezar.`,
  alternates: { canonical: "/declaraciones-atrasadas/" },
};

const casos = [
  { t: "Te diste de alta y no has facturado", d: "Presentar los trimestres igual, aunque salgan a cero." },
  { t: "Lo dejaste y sigues de alta", d: "Presentar lo que falta y tramitar la baja." },
  { t: "Te piden estar al corriente", d: "Presentar lo que falta. Después te decimos cómo pedir el certificado." },
];

const pasos = [
  { t: "Miramos qué falta", d: "Con tu autorización vemos lo que tienes presentado en Hacienda." },
  { t: "Te damos el precio", d: "Cerrado y por escrito, y lo que te puede costar el retraso." },
  { t: "Lo presentamos", d: "Con tu visto bueno. Te mandamos los justificantes." },
];

const preguntas = [
  {
    p: "¿Hay que presentar el 303 si no he facturado nada?",
    r: "Sí. Mientras sigas de alta en una actividad con IVA se presenta cada trimestre, aunque no haya ventas ni gastos. Se marca la casilla «sin actividad».",
  },
  {
    p: "Necesito el certificado de estar al corriente. ¿Qué hago?",
    r: "Primero, presentar lo que falta. Si además debes dinero, hay que pagarlo o tenerlo aplazado. Después lo pides en la web de Hacienda, y te decimos cómo.",
  },
  {
    p: "¿Cuántos años atrás hay que presentar?",
    r: "Hacienda puede reclamar los últimos cuatro años, contados desde que acabó el plazo de cada declaración. Si en ese tiempo te ha escrito, la cuenta vuelve a empezar.",
  },
  {
    p: "¿Y después me podéis llevar los trimestres?",
    r: `Sí, por ${prices.autonomoMes} € al mes más IVA, con los resúmenes del año y tu Renta incluidos. Sin permanencia.`,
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
    name: "Declaraciones atrasadas de autónomo",
    serviceType: "Presentación de declaraciones fuera de plazo",
    url: `${site.url}/declaraciones-atrasadas/`,
    provider: { "@type": "AccountingService", name: site.name, url: site.url },
    areaServed: { "@type": "Country", name: "España" },
    offers: {
      "@type": "Offer",
      name: "Trimestre sin actividad",
      priceSpecification: { "@type": "PriceSpecification", price: prices.trimestreSinActividad, priceCurrency: "EUR", valueAddedTaxIncluded: false },
    },
  },
];

export default function DeclaracionesAtrasadas() {
  return (
    <>
      <Cabecera />
      <main id="contenido">
        <section className="portada portada-corta">
          <div className="contenedor">
            <div>
              <h1 style={{ maxWidth: "17ch" }}>
                Ponte al día con Hacienda <span className="trazo">antes de que te escriba</span>
              </h1>
              <p className="entradilla">
                Presentamos tus declaraciones atrasadas de autónomo: 303, 130 y resúmenes del año. Cuanto antes, menos cuesta.
              </p>
              <div className="acciones">
                <a className="boton boton-principal" href="#contacto">
                  Ponerme al día
                </a>
                <a
                  className="enlace-sencillo"
                  href={whatsappLink("Hola, tengo declaraciones atrasadas y quiero ponerme al día.")}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                >
                  Escríbenos por WhatsApp
                </a>
              </div>
            </div>
            <ul className="precio-rapido">
              <li>
                <a href="#contacto">Trimestre sin actividad</a>
                <span>
                  <strong>{prices.trimestreSinActividad}&nbsp;€</strong> + IVA
                </span>
              </li>
              <li>
                <a href="#contacto">Con ventas</a>
                <span>presupuesto cerrado</span>
              </li>
              <li>
                <Link href="/autonomos/">Y después</Link>
                <span>
                  <strong>{prices.autonomoMes}&nbsp;€</strong> al mes + IVA
                </span>
              </li>
            </ul>
          </div>
        </section>

        <section className="seccion seccion-banda" aria-labelledby="casos-atrasos">
          <div className="contenedor">
            <div className="cabeza-seccion">
              <h2 id="casos-atrasos">¿Te pasa algo de esto?</h2>
            </div>
            <div className="tabla-scroll" tabIndex={0}>
              <table className="tabla tabla-guia">
                <thead>
                  <tr>
                    <th scope="col">Tu caso</th>
                    <th scope="col">Qué hay que hacer</th>
                  </tr>
                </thead>
                <tbody>
                  {casos.map((c) => (
                    <tr key={c.t}>
                      <th scope="row">{c.t}</th>
                      <td>{c.d}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="seccion" aria-labelledby="coste-atrasos">
          <div className="contenedor">
            <div className="cabeza-seccion">
              <h2 id="coste-atrasos">Lo que cuesta presentar tarde</h2>
              <p>
                Esto lo cobra Hacienda, según los artículos 27, 188 y 198 de la{" "}
                <a href="https://www.boe.es/buscar/act.php?id=BOE-A-2003-23186" target="_blank" rel="noopener noreferrer">
                  Ley General Tributaria
                </a>
                .
              </p>
            </div>
            <div className="tabla-scroll" tabIndex={0}>
              <table className="tabla tabla-guia">
                <thead>
                  <tr>
                    <th scope="col">Tu declaración</th>
                    <th scope="col">Si te adelantas a Hacienda</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Sale a cero</th>
                    <td>Multa de 100 € por cada declaración. Se queda en 60 € si la pagas en plazo y no recurres.</td>
                  </tr>
                  <tr>
                    <th scope="row">Sale a pagar</th>
                    <td>Sin multa. Recargo del 1 % más otro 1 % por cada mes completo de retraso. Pasados doce meses, 15 % más intereses.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="nota-tabla">
              Si Hacienda ya te ha escrito, sale más caro. Mándanos la carta y te decimos qué hacer; aquí explicamos{" "}
              <Link href="/guias/requerimiento-hacienda/">cómo se contesta un requerimiento</Link>.
            </p>
          </div>
        </section>

        <section className="seccion seccion-banda" aria-labelledby="pasos-atrasos">
          <div className="contenedor">
            <div className="cabeza-seccion">
              <h2 id="pasos-atrasos">Cómo lo hacemos</h2>
            </div>
            <ol className="pasos">
              {pasos.map((p) => (
                <li key={p.t}>
                  <h3>{p.t}</h3>
                  <p>{p.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="seccion" aria-labelledby="preguntas-atrasos">
          <div className="contenedor">
            <div className="cabeza-seccion">
              <h2 id="preguntas-atrasos">Dudas</h2>
            </div>
            <Preguntas lista={preguntas} />
            <GuiasRelacionadas slugs={["modelo-303-iva-trimestral", "modelo-130-retenciones", "requerimiento-hacienda"]} />
          </div>
        </section>

        <section className="seccion seccion-banda" id="contacto" aria-labelledby="contacto-atrasos">
          <div className="contenedor contacto">
            <div>
              <h2 id="contacto-atrasos">Ponte al día</h2>
              <p style={{ marginTop: "1rem", color: "var(--grafito)" }}>
                Dinos qué trimestres te faltan, si lo sabes, y si has tenido ventas. Te contestamos en 24 horas laborables.
              </p>
            </div>
            <FormularioContacto temaInicial="atrasos" />
          </div>
        </section>
      </main>
      <Pie contacto="#contacto" boton="Ponerme al día" botonCorto="Ponerme al día" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datosEstructurados) }} />
    </>
  );
}
