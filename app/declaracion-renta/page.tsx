import type { Metadata } from "next";
import Link from "next/link";
import { Preguntas } from "@/components/Preguntas";
import { Cabecera } from "@/components/Cabecera";
import { Pie } from "@/components/Pie";
import { FormularioContacto } from "@/components/FormularioContacto";
import { GuiasRelacionadas } from "@/components/GuiasRelacionadas";
import { prices, site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: `Declaración de la Renta con asesor: desde ${prices.rentaSencilla} €`,
  description: `Economistas colegiados hacen tu declaración de la Renta online. La sencilla, ${prices.rentaSencilla} € con IVA. Si tiene más cosas, el precio por escrito antes de empezar.`,
  alternates: { canonical: "/declaracion-renta/" },
};

const cripto = prices.cripto[0].tiers[0].price;

const pasos = [
  { t: "Nos cuentas tu caso", d: "Por WhatsApp, por correo o en una llamada. Te decimos el precio y qué papeles hacen falta." },
  { t: "La preparamos", d: "Con las deducciones que te tocan, también las de tu comunidad. Te enseñamos el resultado." },
  { t: "La presentamos", d: "Cuando nos das el visto bueno. Te mandamos el justificante." },
];

// Calendario del contribuyente 2027 de la Agencia Tributaria.
const fechas = [
  { cuando: "6 de abril de 2027", que: "Empieza la campaña de la Renta de 2026." },
  { cuando: "25 de junio", que: "Último día si te sale a pagar y quieres domiciliarlo.", destacado: true },
  { cuando: "30 de junio", que: "Último día para presentarla." },
];

const preguntas = [
  {
    p: "¿Estoy obligado a hacer la Renta?",
    r: "En general, con un solo pagador, si cobras más de 22.000 € brutos al año. Con dos o más pagadores el límite puede ser más bajo, y si has estado de alta como autónomo algún día del año, siempre. Aunque no te obliguen, puede salirte a devolver.",
  },
  {
    p: "¿Y la de mi pareja?",
    r: "Miramos si os sale mejor juntos o por separado. Os decimos el precio de las dos antes de empezar.",
  },
  {
    p: "¿Qué papeles necesitáis?",
    r: "Para una sencilla, pocos: tus datos fiscales, que se descargan de la web de Hacienda, y los justificantes de lo que quieras deducir. Te decimos cómo sacarlos.",
  },
  {
    p: "¿Podéis corregir la de otro año?",
    r: "Sí. Si hubo un error o te dejaste una deducción, se puede corregir durante cuatro años. Te damos el precio antes de empezar.",
  },
  {
    p: "¿Trabajáis en toda España?",
    r: "Sí, también en Canarias. Solo quedan fuera el País Vasco y Navarra, que tienen su propio IRPF.",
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
    name: "Declaración de la Renta",
    serviceType: "Declaración del IRPF",
    url: `${site.url}/declaracion-renta/`,
    provider: { "@type": "AccountingService", name: site.name, url: site.url },
    areaServed: { "@type": "Country", name: "España" },
    offers: {
      "@type": "Offer",
      name: "Renta sencilla",
      priceSpecification: { "@type": "PriceSpecification", price: prices.rentaSencilla, priceCurrency: "EUR", valueAddedTaxIncluded: true },
    },
  },
];

export default function DeclaracionRenta() {
  return (
    <>
      <Cabecera />
      <main id="contenido">
        <section className="portada portada-corta">
          <div className="contenedor">
            <div>
              <h1 style={{ maxWidth: "18ch" }}>
                Tu declaración de la Renta, hecha por <span className="trazo">economistas colegiados</span>
              </h1>
              <p className="entradilla">
                La sencilla cuesta {prices.rentaSencilla} €, con el IVA incluido. Si tiene más cosas, te damos el precio por escrito antes de empezar.
              </p>
              <div className="acciones">
                <a className="boton boton-principal" href="#contacto">
                  Pedir mi Renta
                </a>
                <a
                  className="enlace-sencillo"
                  href={whatsappLink("Hola, quiero que me hagáis la declaración de la Renta.")}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                >
                  Escríbenos por WhatsApp
                </a>
              </div>
            </div>
            <ul className="precio-rapido">
              <li>
                <a href="#precio">Sencilla</a>
                <span>
                  <strong>{prices.rentaSencilla}&nbsp;€</strong> con IVA
                </span>
              </li>
              <li>
                <a href="#precio">Con más cosas</a>
                <span>presupuesto cerrado</span>
              </li>
              <li>
                <Link href="/criptomonedas/">Con criptomonedas</Link>
                <span>
                  desde <strong>{cripto.replace(" ", "\u00a0")}</strong>
                </span>
              </li>
            </ul>
          </div>
        </section>

        <section className="seccion seccion-banda" id="precio" aria-labelledby="precio-titulo">
          <div className="contenedor">
            <div className="cabeza-seccion">
              <h2 id="precio-titulo">Cuál es la tuya y cuánto cuesta</h2>
            </div>
            <div className="tabla-scroll" tabIndex={0}>
              <table className="tabla tabla-guia">
                <thead>
                  <tr>
                    <th scope="col">Renta</th>
                    <th scope="col">Precio</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">
                      Sencilla
                      <span className="tier-criterio">Nóminas, paro o pensión, tu vivienda habitual, hijos y deducciones</span>
                    </th>
                    <td>{prices.rentaSencilla} €, IVA incluido</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      Con más cosas
                      <span className="tier-criterio">Alquileres que cobras, venta de un piso, acciones o fondos, herencias, autónomo o bienes fuera de España</span>
                    </th>
                    <td>Presupuesto cerrado</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <Link href="/criptomonedas/">Con criptomonedas</Link>
                      <span className="tier-criterio">Ventas, cambios entre monedas o staking</span>
                    </th>
                    <td>Desde {cripto}, IVA incluido</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <Link href="/autonomos/">Cliente de autónomos</Link>
                      <span className="tier-criterio">Pagas la cuota de {prices.autonomoMes} € al mes + IVA</span>
                    </th>
                    <td>Va dentro de la cuota</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="nota-tabla">
              «Presupuesto cerrado» quiere decir que te damos el precio por escrito antes de empezar, y no cambia.
            </p>
          </div>
        </section>

        <section className="seccion" aria-labelledby="pasos-renta">
          <div className="contenedor">
            <div className="cabeza-seccion">
              <h2 id="pasos-renta">Cómo la hacemos</h2>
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

        <section className="seccion seccion-banda" aria-labelledby="fechas-renta">
          <div className="contenedor">
            <div className="cabeza-seccion">
              <h2 id="fechas-renta">Fechas de la Renta de 2026</h2>
              <p>
                Según el{" "}
                <a href="https://sede.agenciatributaria.gob.es/Sede/ayuda/calendario-contribuyente/calendario-contribuyente-2027/calendario-anual/abril/6-abril-hasta-30-junio.html" target="_blank" rel="noopener noreferrer">
                  calendario de la Agencia Tributaria
                </a>
                . Puedes dejarla pedida ya.
              </p>
            </div>
            <ol className="linea-tiempo">
              {fechas.map((h) => (
                <li key={h.cuando} className={h.destacado ? "destacado" : undefined}>
                  <span className="cuando">{h.cuando}</span>
                  <p>{h.que}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="seccion" aria-labelledby="preguntas-renta">
          <div className="contenedor">
            <div className="cabeza-seccion">
              <h2 id="preguntas-renta">Dudas sobre la Renta</h2>
            </div>
            <Preguntas lista={preguntas} />
            <GuiasRelacionadas slugs={["renta-autonomos", "deducciones-comunitat-valenciana-renta", "irpf-por-comunidades-2026"]} />
          </div>
        </section>

        <section className="seccion seccion-banda" id="contacto" aria-labelledby="contacto-renta">
          <div className="contenedor contacto">
            <div>
              <h2 id="contacto-renta">Pide tu Renta</h2>
              <p style={{ marginTop: "1rem", color: "var(--grafito)" }}>
                Dinos si solo tienes nómina o hay algo más: un alquiler, una venta, bienes fuera. Te contestamos con el
                precio en 24 horas laborables.
              </p>
            </div>
            <FormularioContacto temaInicial="renta" />
          </div>
        </section>
      </main>
      <Pie contacto="#contacto" boton="Pedir mi Renta" botonCorto="Pedir mi Renta" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datosEstructurados) }} />
    </>
  );
}
