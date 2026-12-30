import type { Metadata } from "next";
import Link from "next/link";
import { Preguntas } from "@/components/Preguntas";
import { Cabecera } from "@/components/Cabecera";
import { Pie } from "@/components/Pie";
import { Garantia } from "@/components/Garantia";
import { GuiasRelacionadas } from "@/components/GuiasRelacionadas";
import { ProximoPlazo } from "@/components/ProximoPlazo";
import { Check } from "@/components/Iconos";
import { prices, site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Asesoría y gestoría online para autónomos, con la Renta",
  description: `Trimestrales, resúmenes anuales y tu Renta por ${prices.autonomoMes} € al mes, con un economista colegiado asignado y sin permanencia.`,
  alternates: { canonical: "/autonomos/" },
};

const modelos = [
  { t: "IVA de cada trimestre (303)", d: "Te enseñamos la cifra antes de presentarlo." },
  { t: "Pago a cuenta del IRPF (130)", d: "Si el 70 % de tus ingresos lleva retención, no te toca." },
  { t: "Retenciones (111 y 115)", d: "Si tienes trabajadores, pagas a profesionales o alquilas un local." },
  { t: "Resúmenes del año (390, 190, 180 y 347)", d: "En enero y febrero, con el año ya cuadrado." },
  { t: "Tu declaración de la Renta", d: "Con el año revisado, no con el borrador." },
];

const trato = [
  { t: "Una llamada antes de cada trimestre", d: "Quince minutos para saber cuánto vas a pagar." },
  { t: "WhatsApp con tu asesor", d: "La misma persona, en 24 horas laborables. Y una reunión al mes, si la pides." },
  { t: "Tu programa de facturas, puesto", d: "Lo elegimos contigo y hacemos juntos la primera." },
  { t: "Tu área de cliente", d: "Tus facturas, tus documentos y tus próximas fechas, en una página." },
  { t: "Altas y cuota de autónomo", d: "Las gestionamos y revisamos tu cuota para evitar regularizaciones." },
  { t: "Cartas de Hacienda explicadas", d: "Nos la reenvías y te decimos qué hacer." },
];

const preguntas = [
  {
    p: "¿Hay un límite de facturas?",
    r: "La cuota incluye hasta 100 facturas al trimestre, sumando las que emites y las que recibes. Si pasas de 100, te damos una cuota cerrada por escrito antes de empezar.",
  },
  {
    p: "¿Tengo que estar en Alicante o en Murcia?",
    r: "No. Todo se hace en remoto, por WhatsApp, teléfono, correo y videollamada. Atendemos a toda España salvo el País Vasco, Navarra, Canarias, Ceuta y Melilla, que tienen otros impuestos (en Canarias sí hacemos la Renta con criptomonedas).",
  },
  {
    p: "Me he retrasado con un trimestre. ¿Qué hago?",
    r: "Presentarlo cuanto antes, sin esperar a que Hacienda te escriba. Si sale a pagar y te adelantas a Hacienda, no hay multa: hay un recargo del 1 % más otro 1 % por cada mes completo de retraso, y pasados doce meses, del 15 % más intereses. Si sale a cero, la multa es de 100 € por declaración, o 60 € si la pagas en plazo y no recurres. Lo revisamos contigo y lo presentamos.",
  },
  {
    p: "¿Qué programa de facturación tengo que usar?",
    r: "El que ya uses, si cumple la normativa. Y si no tienes, te dejamos uno puesto: lo elegimos contigo, ponemos tu logo y hacemos juntos la primera factura. Si haces pocas facturas, hay opciones gratis. Con acceso a tu programa, cogemos nosotros las facturas que emites y tú solo nos mandas los gastos.",
  },
  {
    p: "¿Y la Renta de mi pareja?",
    r: "La del titular va en la cuota. Si queréis que hagamos también la de tu pareja, o la conjunta, te damos el precio por adelantado.",
  },
  {
    p: "¿Cuánto dinero tengo que apartar cada trimestre?",
    r: "Todo el IVA que cobras, porque no es tuyo: lo ingresas en el 303 después de restar el de tus gastos. Y una parte del beneficio para el pago a cuenta del IRPF o, si tus clientes ya te retienen, para lo que salga en la Renta. Antes de cada trimestre te mandamos la cifra para que no te pille por sorpresa.",
  },
  {
    p: "¿Qué gastos me puedo deducir?",
    r: "Los que están relacionados con tu actividad y tienen factura a tu nombre: material, programas, el alquiler del local, la cuota de autónomos, seguros, asesoría. Si trabajas desde casa, una parte de los suministros. Lo explicamos con ejemplos en la guía de gastos deducibles, y cada trimestre revisamos contigo los que no estés aprovechando.",
  },
  {
    p: "Trabajo por cuenta ajena y quiero darme de alta como autónomo. ¿Puedo?",
    r: "Sí. Cotizas en los dos regímenes a la vez, presentas los modelos de tu actividad y en la Renta se suman la nómina y lo que ganas como autónomo. Al empezar puedes aplicar la retención reducida del 7 % en tus facturas a empresas. Te explicamos qué te conviene antes del alta.",
  },
];

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Asesoría y gestoría online para autónomos",
    serviceType: "Asesoría fiscal y contable para autónomos",
    provider: { "@id": `${site.url}/#organizacion` },
    areaServed: { "@type": "Country", name: "España" },
    offers: {
      "@type": "Offer",
      price: String(prices.autonomoMes),
      priceCurrency: "EUR",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: String(prices.autonomoMes),
        priceCurrency: "EUR",
        unitText: "MONTH",
        valueAddedTaxIncluded: false,
      },
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: preguntas.map((q) => ({ "@type": "Question", name: q.p, acceptedAnswer: { "@type": "Answer", text: q.r } })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: site.url + "/" },
      { "@type": "ListItem", position: 2, name: "Autónomos", item: site.url + "/autonomos/" },
    ],
  },
];

function Lista({ items }: { items: { t: string; d: string }[] }) {
  return (
    <ul className="lista-incluye">
      {items.map((i) => (
        <li key={i.t}>
          <Check />
          <div>
            <strong>{i.t}</strong>
            <br />
            <span>{i.d}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function Autonomos() {
  return (
    <>
      <Cabecera actual="/autonomos/" />
      <main id="contenido">
        <section className="portada portada-oscura">
          <div className="contenedor">
            <div>
              <h1 style={{ maxWidth: "16ch" }}>Tus impuestos de autónomo, presentados y <span className="trazo">explicados</span></h1>
              <p className="entradilla">
                Asesoría online para autónomos: trimestrales, resúmenes anuales y tu Renta por {prices.autonomoMes} € al mes. Con un
                economista colegiado que conoce tu actividad y te dice cuánto vas a pagar antes de pagarlo.
              </p>
              <div className="acciones">
                <Link className="boton boton-principal" href="/empezar/?plan=autonomo">
                  Mira tu precio<span className="visualmente-oculto"> como autónomo</span>
                </Link>
                <a
                  className="enlace-sencillo"
                  href={whatsappLink("Hola, soy autónomo/a y quiero información sobre la cuota de 49 €. Me dedico a: ")}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                >
                  Escríbenos por WhatsApp
                </a>
              </div>
              <p className="portada-condiciones">La Renta va dentro de la cuota y no hay permanencia.</p>
            </div>
            <div className="plazo-breve">
              <ProximoPlazo />
            </div>
          </div>
        </section>

        <section className="seccion seccion-banda" id="incluye" aria-labelledby="incluye-aut">
          <div className="contenedor">
            <div className="cabeza-seccion">
              <h2 id="incluye-aut">Todo lo que presenta un autónomo, dentro de la cuota</h2>
            </div>
            <div className="dos-columnas">
              <div>
                <h3>Lo que presentamos</h3>
                <Lista items={modelos} />
                <p className="ayuda-campo" style={{ marginTop: "1rem" }}>
                  Cada modelo, explicado: <Link href="/guias/modelo-303-iva-trimestral/">el 303</Link>,{" "}
                  <Link href="/guias/modelo-130-retenciones/">el 130 y las retenciones</Link> y{" "}
                  <Link href="/guias/modelo-347/">el 347</Link>.
                </p>
              </div>
              <div>
                <h3>Cómo te atendemos</h3>
                <Lista items={trato} />
              </div>
            </div>
          </div>
        </section>

        <section className="seccion" aria-labelledby="comparar-aut">
          <div className="contenedor">
            <div className="cabeza-seccion">
              <h2 id="comparar-aut">Incluido aquí, cobrado aparte en otras asesorías</h2>
            </div>
            <div className="tabla-scroll" tabIndex={0}>
              <table className="tabla comparar">
                <thead>
                  <tr>
                    <th scope="col">
                      <span className="visualmente-oculto">Concepto</span>
                    </th>
                    <th scope="col">Otras asesorías online</th>
                    <th scope="col" className="comparar-nos">Fiscalyx</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Trimestrales y resúmenes anuales</th>
                    <td>En la cuota</td>
                    <td className="comparar-nos">En la cuota</td>
                  </tr>
                  <tr>
                    <th scope="row">Declaración de la Renta</th>
                    <td>Según el plan</td>
                    <td className="comparar-nos">En la cuota</td>
                  </tr>
                  <tr>
                    <th scope="row">Llamadas con tu asesor</th>
                    <td>En planes altos, o por chat</td>
                    <td className="comparar-nos">Antes de cada trimestre</td>
                  </tr>
                  <tr>
                    <th scope="row">Quién te atiende</th>
                    <td>Depende del plan</td>
                    <td className="comparar-nos">Siempre la misma persona</td>
                  </tr>
                  <tr>
                    <th scope="row">Precio</th>
                    <td>De 25 a 80 € al mes</td>
                    <td className="comparar-nos">{prices.autonomoMes} € al mes</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="nota-fuente">
              Según las tarifas publicadas por otras asesorías el 2 de diciembre de 2026. Mira la{" "}
              <Link href="/guias/comparativa-gestorias-online/">comparativa de gestorías online</Link> y{" "}
              <Link href="/guias/cuanto-cuesta-una-gestoria/">cuánto cuesta una gestoría para autónomos</Link>.
            </p>
          </div>
        </section>

        <section className="seccion" aria-labelledby="empezar-aut">
          <div className="contenedor">
            <div className="cabeza-seccion">
              <h2 id="empezar-aut">Cómo empezamos</h2>
            </div>
            <ol className="cronologia cronologia-ancha">
              <li>
                <span className="cronologia-cuando">Hoy</span>
                <div>
                  <strong>Nos cuentas tu caso</strong>
                </div>
              </li>
              <li>
                <span className="cronologia-cuando">En 24 horas laborables</span>
                <div>
                  <strong>Te llamamos y te confirmamos la cuota por escrito</strong>
                </div>
              </li>
              <li>
                <span className="cronologia-cuando">Cuando aceptas</span>
                <div>
                  <strong>Nos autorizas ante Hacienda y la Seguridad Social</strong>
                  <p>Te guiamos. Si tienes asesoría, le pedimos nosotros tus papeles.</p>
                </div>
              </li>
              <li>
                <span className="cronologia-cuando">Desde el siguiente plazo</span>
                <div>
                  <strong>Llevamos tus impuestos y te avisamos antes de pagar</strong>
                </div>
              </li>
            </ol>
            <p style={{ marginTop: "2rem" }}>
              ¿Ya tienes gestoría o asesoría? Te explicamos <Link href="/cambiar-de-gestoria/">cómo cambiarte sin dejar nada a medias</Link>.
              ¿Cobras el paro? <Link href="/capitalizar-paro/">Puedes capitalizarlo para empezar</Link>.
            </p>
            <p className="carta-nota">
              Haz tus números: <Link href="/calculadora-autonomos/">cuánto pagarás este trimestre</Link>,{" "}
              <Link href="/calculadora-cuota-autonomos/">tu cuota de autónomos</Link>,{" "}
              <Link href="/calculadora-autonomo-o-sociedad/">si te compensa una sociedad</Link>,{" "}
              <Link href="/guias/calendario-fiscal-autonomos-2027/">los plazos de 2027</Link> y{" "}
              <Link href="/guias/cierre-del-ano-autonomos/">qué hacer antes del 31 de diciembre</Link>.
            </p>
          </div>
        </section>

        <section className="seccion seccion-verde" aria-labelledby="precio-aut">
          <div className="contenedor precio">
            <div>
              <h2 id="precio-aut">Una cuota, sin letra pequeña</h2>
              <p className="cifra" aria-label={`${prices.autonomoMes} euros al mes más IVA`}>
                {prices.autonomoMes} €<small>al mes + IVA</small>
              </p>
              <p className="precio-nota">Sin permanencia. Si te vas, te entregamos toda tu documentación.</p>
              <Garantia clase="garantia-destacada" />
              <p style={{ marginTop: "1.5rem" }}>
                <Link className="boton boton-claro" href="/empezar/?plan=autonomo">
                  Empezar con este plan
                </Link>
              </p>
            </div>
            <div className="tarjeta-blanca">
              <table className="tabla">
                <caption>Lo único que va aparte</caption>
                <tbody>
                  <tr>
                    <th scope="row">
                      <Link href="/asesoria-laboral/">Nóminas y seguros sociales</Link>, por trabajador
                    </th>
                    <td className="importe">{prices.nominaMes} € al mes</td>
                  </tr>
                  <tr>
                    <th scope="row">Renta con criptomonedas</th>
                    <td className="importe">Desde {prices.cripto[0].tiers[0].price}, IVA incluido</td>
                  </tr>
                  <tr>
                    <th scope="row">Requerimientos e inspecciones</th>
                    <td className="importe">Presupuesto cerrado</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="seccion" aria-labelledby="preguntas-aut">
          <div className="contenedor">
            <div className="cabeza-seccion">
              <h2 id="preguntas-aut">Dudas de autónomos antes de empezar</h2>
            </div>
            <Preguntas lista={preguntas} />
            <GuiasRelacionadas slugs={["darse-de-alta-autonomo", "cambios-autonomos-2027", "gastos-deducibles-autonomos", "renta-autonomos", "cuota-autonomos-2027", "programas-facturacion-gratis-autonomos", "factura-electronica-verifactu", "requerimiento-hacienda"]} />
            <p style={{ marginTop: "2rem" }}>
              ¿Tienes una sociedad? <Link href="/sociedades/">Mira el plan de sociedades</Link>.
            </p>
          </div>
        </section>
      </main>
      <Pie contacto="/empezar/?plan=autonomo" cierre />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}
