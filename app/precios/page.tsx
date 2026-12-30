import type { Metadata } from "next";
import Link from "next/link";
import { Preguntas } from "@/components/Preguntas";
import { Cabecera } from "@/components/Cabecera";
import { Pie } from "@/components/Pie";
import { Garantia } from "@/components/Garantia";
import { prices } from "@/lib/site";

export const metadata: Metadata = {
  title: `Tarifas de asesoría y gestoría: autónomos a ${prices.autonomoMes} € al mes`,
  description: `Autónomos, ${prices.autonomoMes} € al mes con la Renta. Sociedades, desde ${prices.sociedadMes} €. Criptomonedas, precio por caso. Todo lo que incluye cada cuota, por escrito.`,
  alternates: { canonical: "/precios/" },
};

const preguntas = [
  {
    p: "¿Los precios llevan IVA?",
    r: "Las cuotas de autónomos, sociedades y nóminas, no: hay que sumarles el 21 % de IVA, que normalmente te puedes deducir. Los de criptomonedas y los de la Renta ya lo llevan.",
  },
  {
    p: "¿Trabajáis con clientes de cualquier comunidad?",
    r: "Trabajamos con toda España salvo el País Vasco y Navarra, que tienen haciendas forales propias, y Canarias, Ceuta y Melilla, que tienen otro sistema de impuestos indirectos. Si tu domicilio fiscal está en una de esas zonas, te lo decimos antes de empezar para que busques un asesor de allí. La Renta con criptomonedas y el Modelo 721 sí los hacemos para residentes en Canarias, porque su IRPF es el común.",
  },
  {
    p: "¿Por qué no sois la asesoría más barata?",
    r: "Porque cada cliente tiene un asesor asignado, economista colegiado, que le llama antes de cada trimestre. Hay asesorías online más baratas que atienden sobre todo por chat; nosotros preferimos conocer tu caso y hablar contigo.",
  },
  {
    p: "¿Hay costes de alta o de salida?",
    r: "No. El alta como autónomo está incluida y puedes darte de baja cuando quieras. Te entregamos toda tu documentación.",
  },
  {
    p: "¿Qué pasa si tengo muchas facturas?",
    r: "La cuota de autónomo incluye hasta 100 facturas al trimestre, sumando las que emites y las que recibes, que cubren la actividad de casi todos los profesionales y pequeños negocios. Si pasas de 100, te damos una cuota cerrada por escrito antes de empezar.",
  },
];

const eur = (n: number) => `${n.toLocaleString("es-ES", { useGrouping: "always" } as Intl.NumberFormatOptions)} €`;

const puntuales: [string, string, string][] = [
  ["Cambiarte desde otra gestoría", "/cambiar-de-gestoria/", "Sin coste si contratas una cuota"],
  ["Declaración de la Renta", "/declaracion-renta/", `${prices.rentaSencilla} € la sencilla, IVA incluido; el resto, presupuesto cerrado`],
  ["Declaraciones atrasadas", "/declaraciones-atrasadas/", `${prices.trimestreSinActividad} € + IVA el trimestre sin actividad; el resto, presupuesto cerrado`],
  ["Renta con criptomonedas", "/criptomonedas/", `Desde ${prices.cripto[0].tiers[0].price}`],
  ["Modelo 721", "/guias/modelo-721/", `${prices.cripto[1].tiers[0].price.replace(/^d/, "D")}, según el número de plataformas`],
  ["Regularizar años anteriores de cripto", "/criptomonedas/", `Diagnóstico de ${prices.cripto[2].tiers[0].price}, descontable`],
  ["Capitalizar el paro", "/capitalizar-paro/", "Presupuesto cerrado"],
  ["Constituir una sociedad limitada", "/constituir-sociedad/", "Presupuesto cerrado; notaría y Registro aparte"],
  ["Responder a un requerimiento de Hacienda", "/guias/requerimiento-hacienda/", "Presupuesto cerrado"],
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: preguntas.map((q) => ({ "@type": "Question", name: q.p, acceptedAnswer: { "@type": "Answer", text: q.r } })),
};

export default function Precios() {
  return (
    <>
      <Cabecera />
      <main id="contenido">
        <section className="portada portada-corta">
          <div className="contenedor">
            <div>
              <h1 style={{ maxWidth: "20ch" }}>Precios de asesoría y gestoría, <span className="trazo">por escrito</span> y sin permanencia</h1>
              <p className="entradilla">
                Cuotas más IVA. Criptomonedas, un precio por caso con el IVA ya incluido.
              </p>
            </div>
            <ul className="precio-rapido">
              <li>
                <a href="#plan-autonomo">Autónomo</a>
                <span>
                  <strong>{prices.autonomoMes}&nbsp;€</strong> al mes
                </span>
              </li>
              <li>
                <a href="#plan-sociedad">Sociedad</a>
                <span>
                  desde <strong>{prices.sociedadMes}&nbsp;€</strong> al mes
                </span>
              </li>
              <li>
                <Link href="/declaracion-renta/">Renta sencilla</Link>
                <span>
                  <strong>{prices.rentaSencilla}&nbsp;€</strong> con IVA
                </span>
              </li>
              <li>
                <a href="#plan-cripto">Renta con cripto</a>
                <span>
                  desde <strong>{prices.cripto[0].tiers[0].price.replace(" ", "\u00a0")}</strong>
                </span>
              </li>
            </ul>
          </div>
        </section>

        <section className="seccion seccion-verde" aria-labelledby="planes-titulo" style={{ paddingTop: "3.5rem" }}>
          <div className="contenedor">
            <h2 id="planes-titulo" className="visualmente-oculto">
              Planes
            </h2>
            <div className="precios-mesa">
            <div className="honorarios">
              <div className="honorarios-cabeza">
                <p className="honorarios-titulo">Honorarios</p>
                <p>Cuotas sin permanencia. IVA aparte, salvo en criptomonedas.</p>
              </div>
              <ul className="honorarios-lista">
                <li id="plan-autonomo">
                  <div className="honorarios-linea">
                    <h3>Autónomo</h3>
                    <span className="honorarios-puntos" aria-hidden="true" />
                    <p className="honorarios-importe">
                      {prices.autonomoMes} €<small> al mes</small>
                    </p>
                  </div>
                  <p>
                    <mark>La Renta va dentro.</mark> En algunas gestorías online se paga aparte; mira cuánto en nuestra <Link href="/guias/comparativa-gestorias-online/">comparativa</Link>. Son {eur(prices.autonomoMes * 12)} al año sin IVA.
                  </p>
                  <ul className="honorarios-incluye">
                    <li>Modelos 303, 130, 111 y 115</li>
                    <li>Resúmenes 390, 190, 180 y 347</li>
                    <li>Declaración de la Renta del titular</li>
                    <li>Alta en Hacienda y Seguridad Social</li>
                    <li>Asesor asignado, WhatsApp y llamada trimestral</li>
                    <li>Hasta 100 facturas al trimestre</li>
                    <li>Tu programa de facturas, configurado</li>
                    <li>Seguimiento y reunión al mes, si la pides</li>
                  </ul>
                  <Link className="honorarios-enlace" href="/empezar/?plan=autonomo">Calcular y empezar como autónomo</Link>
                </li>
                <li id="plan-sociedad">
                  <div className="honorarios-linea">
                    <h3>Sociedad limitada</h3>
                    <span className="honorarios-puntos" aria-hidden="true" />
                    <p className="honorarios-importe">
                      <span>desde </span>
                      {prices.sociedadMes} €<small> al mes</small>
                    </p>
                  </div>
                  <p>
                    <mark>Las cuentas anuales van dentro</mark>, y en noviembre te decimos cuánto saldrá el impuesto. Son desde {eur(prices.sociedadMes * 12)} al año sin IVA, más las tasas del Registro.
                  </p>
                  <ul className="honorarios-incluye">
                    <li>Contabilidad y libros oficiales</li>
                    <li>Modelos 303, 111, 115 y 202</li>
                    <li>Impuesto sobre Sociedades</li>
                    <li>Cuentas anuales, acta y depósito</li>
                    <li>Asesor asignado, WhatsApp y llamada trimestral</li>
                    <li>Seguimiento y reunión al mes, si la pides</li>
                  </ul>
                  <Link className="honorarios-enlace" href="/empezar/?plan=sociedad">Calcular y empezar con tu SL</Link>
                </li>
                <li id="plan-cripto">
                  <div className="honorarios-linea">
                    <h3>Criptomonedas</h3>
                    <span className="honorarios-puntos" aria-hidden="true" />
                    <p className="honorarios-importe">
                      <span>desde </span>
                      {prices.cripto[0].tiers[0].price}
                      <small> por ejercicio, IVA incluido</small>
                    </p>
                  </div>
                  <p>
                    <mark>Con el informe que justifica cada operación</mark> si Hacienda pregunta.
                  </p>
                  <ul className="honorarios-incluye">
                    {prices.cripto[0].tiers.map((t) => (
                      <li key={t.label}>
                        Renta, {t.label.charAt(0).toLowerCase() + t.label.slice(1)}: {t.price}
                        {"criterio" in t && t.criterio ? ` (${t.criterio.charAt(0).toLowerCase() + t.criterio.slice(1).replace(/\.$/, "")})` : ""}
                      </li>
                    ))}
                    <li>Modelo 721: {prices.cripto[1].tiers[0].price}</li>
                    <li>Un {prices.descuentoCripto} % menos en la Renta si eres cliente del plan de autónomos</li>
                    <li>Regularización: diagnóstico de {prices.cripto[2].tiers[0].price}, descontable</li>
                  </ul>
                  <Link className="honorarios-enlace" href="/empezar/?plan=cripto">Calcular y empezar con cripto</Link>
                </li>
                <li>
                  <div className="honorarios-linea">
                    <h3>Nóminas</h3>
                    <span className="honorarios-puntos" aria-hidden="true" />
                    <p className="honorarios-importe">
                      {prices.nominaMes} €<small> al mes</small>
                    </p>
                  </div>
                  <p>Por trabajador, con el contrato, el alta, los seguros sociales y el finiquito. Aparte en todos los planes.</p>
                  <Link className="honorarios-enlace" href="/asesoria-laboral/">Qué incluye y cuánto cuesta contratar</Link>
                </li>
              </ul>
              <p className="honorarios-pie">
                Los requerimientos e inspecciones van aparte, con el precio por escrito antes de empezar.
              </p>
            </div>
            <Garantia clase="garantia-destacada" />
            </div>
          </div>
        </section>

        <section className="seccion" aria-labelledby="puntuales-precios">
          <div className="contenedor">
            <div className="cabeza-seccion">
              <h2 id="puntuales-precios">Trámites sueltos</h2>
            </div>
            <div className="tabla-scroll" tabIndex={0}>
              <table className="tabla tabla-guia">
                <thead>
                  <tr>
                    <th scope="col">Trámite</th>
                    <th scope="col">Precio</th>
                  </tr>
                </thead>
                <tbody>
                  {puntuales.map(([t, href, pr]) => (
                    <tr key={t}>
                      <th scope="row">
                        <Link href={href}>{t}</Link>
                      </th>
                      <td>{pr}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="nota-tabla">
              «Presupuesto cerrado» quiere decir que te damos el precio por escrito antes de empezar, y no cambia.
            </p>
          </div>
        </section>

        <section className="seccion seccion-banda" aria-labelledby="preguntas-precios">
          <div className="contenedor">
            <div className="cabeza-seccion">
              <h2 id="preguntas-precios">Dudas sobre los precios</h2>
            </div>
            <Preguntas lista={preguntas} />
            <p style={{ marginTop: "2rem" }}>
              ¿Comparando? Mira <Link href="/guias/cuanto-cuesta-una-gestoria/">cuánto cuesta una gestoría en un año completo</Link> y la{" "}
              <Link href="/guias/comparativa-gestorias-online/">comparativa de gestorías online</Link>.
            </p>
          </div>
        </section>
      </main>
      <Pie cierre />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
