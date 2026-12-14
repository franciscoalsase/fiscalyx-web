import Link from "next/link";
import { Cabecera } from "@/components/Cabecera";
import { Pie } from "@/components/Pie";
import { Garantia, Seguimiento } from "@/components/Garantia";
import { Ticket } from "@/components/Ticket";
import { GuiasRelacionadas } from "@/components/GuiasRelacionadas";
import { FormularioContacto } from "@/components/FormularioContacto";
import { FormularioLlamada } from "@/components/FormularioLlamada";
import { FichaProfesional } from "@/components/FichaProfesional";
import { ResumenAnio } from "@/components/Documentos";
import { MovilChat } from "@/components/MovilChat";
import { MapaIrpf } from "@/components/MapaIrpf";
import { prices, site, whatsappLink } from "@/lib/site";

const preguntas = [
  {
    p: "Ya tengo gestoría. ¿Es complicado cambiarse?",
    r: "No. Nos autorizas y pedimos la documentación a tu gestoría actual. Lo habitual es empezar a llevarte desde el trimestre siguiente, sin dejar nada a medias.",
  },
  {
    p: "¿Tengo que ir a alguna oficina?",
    r: "No. Trabajamos por WhatsApp, correo y videollamada con autónomos de toda España. Para presentar en tu nombre basta con un apoderamiento o tu certificado digital.",
  },
  {
    p: "¿Qué programa de facturación tengo que usar?",
    r: "El que ya uses, si cumple con la normativa de facturación de Hacienda. Si no tienes ninguno, te recomendamos uno sencillo y te ayudamos a configurarlo.",
  },
  {
    p: "¿Y si Hacienda me envía un requerimiento?",
    r: "Nos lo reenvías y te explicamos qué piden. Si hay que contestar por escrito o regularizar algo, te decimos el precio por escrito antes de empezar.",
  },
  {
    p: "¿Hay permanencia?",
    r: "No. Pagas mes a mes y puedes darte de baja cuando quieras. Te entregamos toda tu documentación.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: preguntas.map((q) => ({
    "@type": "Question",
    name: q.p,
    acceptedAnswer: { "@type": "Answer", text: q.r },
  })),
};

export default function Inicio() {
  return (
    <>
      <Cabecera actual="/" />
      <main id="contenido">
        <section className="portada portada-inicio portada-clara">
          <div className="contenedor">
            <div className="portada-texto">
              <p className="portada-credencial">Economista colegiado n.º {site.colegiado} y colaboradores sociales de la Agencia Tributaria</p>
              <h1>Tu gestoría online: sabrás lo que pagas <span className="trazo">antes</span> de que llegue el trimestre</h1>
              <p className="entradilla">
                Llevamos los impuestos de autónomos y sociedades de toda España. Te escribe siempre la misma persona: antes de
                presentar, te dice cuánto sale y, si quieres, os veis una vez al mes para repasar tus números. Autónomos,{" "}
                {prices.autonomoMes} € al mes + IVA con la Renta incluida.
              </p>
            </div>
            <MovilChat />
            <div className="portada-acciones">
              <div className="acciones">
                <Link className="boton boton-principal" href="/empezar/">
                  Calcula tu cuota<span className="visualmente-oculto"> con Fiscalyx</span>
                </Link>
                <a className="enlace-sencillo" href={whatsappLink("Hola, vengo de la web de Fiscalyx y quiero saber si podéis llevar mis impuestos.")} target="_blank" rel="nofollow noopener noreferrer">
                  Escríbenos por WhatsApp
                </a>
                <a className="enlace-sencillo" href="#llamada">
                  o te llamamos
                </a>
              </div>
              <p className="portada-condiciones">
                Sin permanencia. Si un error nuestro te cuesta un recargo, lo pagamos nosotros (está en nuestras{" "}
                <Link href="/condiciones/">condiciones</Link>).
              </p>
            </div>
          </div>
        </section>

        <section className="franja-sellos" aria-label="Quién lleva tus impuestos">
          <div className="contenedor">
            <ul className="sellos">
              <li>
                <span>
                  <b>Economista colegiado</b>
                  N.º {site.colegiado} del Colegio de Economistas de Alicante, graduado en Economía y con 10 años con los
                  impuestos de autónomos y empresas.
                </span>
              </li>
              <li>
                <span>
                  <b>Colaboradores de Hacienda</b>
                  Presentamos tus impuestos por el convenio del Colegio con la Agencia Tributaria, y ante las haciendas
                  autonómicas con certificado digital.
                </span>
              </li>
              <li>
                <span>
                  <b>Autorizados en el Sistema RED</b>
                  Tus altas, bajas y nóminas en la Seguridad Social, sin que tengas que ir a ninguna oficina.
                </span>
              </li>
              <li>
                <span>
                  <b>Si nos equivocamos, pagamos</b>
                  Recargos y sanciones por un error nuestro demostrado, cubiertos por nuestro seguro de responsabilidad civil.
                </span>
              </li>
            </ul>
          </div>
        </section>

        <section className="franja-puntos" aria-label="Lo que incluye trabajar con nosotros">
          <div className="contenedor puntos-fuertes">
            <div>
              <h2>
                <span className="trazo">La Renta</span>, dentro
              </h2>
              <p>Va en la cuota del autónomo. No te la cobramos aparte en mayo.</p>
            </div>
            <div>
              <h2>
                Un asesor, <span className="trazo">siempre el mismo</span>
              </h2>
              <p>Economistas colegiados. Te contesta en 24 horas laborables.</p>
            </div>
            <div>
              <h2>
                Una reunión <span className="trazo">al mes</span>
              </h2>
              <p>Si la pides, vemos tus números por videollamada. Y te vas cuando quieras.</p>
            </div>
            <div>
              <h2>
                ¿Inviertes en <span className="trazo">cripto</span>?
              </h2>
              <p>Tu Renta con cripto la hace el mismo asesor, con un {prices.descuentoCripto}&nbsp;% menos.</p>
            </div>
          </div>
        </section>

        <section className="seccion seccion-banda" aria-labelledby="trimestre-titulo">
          <div className="contenedor trimestre">
            <div>
              <h2 id="trimestre-titulo">Un trimestre con nosotros</h2>
              <p className="trimestre-intro">
                Con el ejemplo de arriba: una diseñadora web en estimación directa, tercer trimestre de 2026. Puedes{" "}
                <a href="/ejemplos/aviso-trimestral-ejemplo.pdf">descargar el aviso completo en PDF</a>, tal como lo
                recibiría, con datos ficticios.
              </p>
              <ol className="cronologia">
                <li>
                  <span className="cronologia-cuando">Julio a septiembre</span>
                  <div>
                    <strong>Nos reenvías facturas y tickets cuando los tengas</strong>
                    <p>Por WhatsApp o por correo, una foto o el PDF. No hace falta ordenarlos ni esperar a fin de mes.</p>
                  </div>
                </li>
                <li>
                  <span className="cronologia-cuando">Primeros de octubre</span>
                  <div>
                    <strong>Cerramos tus números</strong>
                    <p>Cuadramos ingresos y gastos, y te pedimos lo que falte con nombre y fecha, no un «mándame todo».</p>
                  </div>
                </li>
                <li>
                  <span className="cronologia-cuando">Antes del día 15</span>
                  <div>
                    <strong>Te mandamos el aviso con los importes</strong>
                    <p>
                      Lo que vas a pagar de IVA y de IRPF, y si hay algo que lo baje legalmente, como esa factura de la
                      impresora que aún no nos habías pasado.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="cronologia-cuando">Hasta el 20 de octubre</span>
                  <div>
                    <strong>Presentamos con tu visto bueno</strong>
                    <p>Y te mandamos el justificante de Hacienda, con su código seguro de verificación para que lo compruebes.</p>
                  </div>
                </li>
              </ol>
            </div>
            <div className="trimestre-anio">
              <ResumenAnio />
              <p>
                Al cerrar el año hacemos lo mismo en una página: lo que has ganado, lo que ya has pagado y cómo saldrá tu
                Renta, que también presentamos nosotros.
              </p>
            </div>
          </div>
        </section>

        <section className="seccion" aria-labelledby="ticket-titulo">
          <div className="contenedor ticket-bloque">
            <div>
              <h2 id="ticket-titulo">
                Un precio. <span className="trazo">Todo dentro.</span>
              </h2>
              <p className="trimestre-intro">
                Trimestres, resúmenes del año y tu Renta, por una cuota fija de {prices.autonomoMes} € al mes + IVA. Sin
                «esto va aparte» en mayo y sin permanencia.
              </p>
              <Seguimiento />
            </div>
            <Ticket />
          </div>
        </section>

        <section className="seccion seccion-banda" aria-labelledby="lineas-titulo">
          <div className="contenedor">
            <div className="cabeza-seccion">
              <h2 id="lineas-titulo">Servicios y precios</h2>
            </div>
            <div className="precios-mesa">
            <div className="honorarios">
              <div className="honorarios-cabeza">
                <p className="honorarios-titulo">Honorarios</p>
                <p>Cuotas mensuales, sin permanencia. IVA aparte, salvo en criptomonedas.</p>
              </div>
              <ul className="honorarios-lista">
                <li>
                  <div className="honorarios-linea">
                    <h3>
                      <Link href="/autonomos/">Autónomos</Link>
                    </h3>
                    <span className="honorarios-puntos" aria-hidden="true" />
                    <p className="honorarios-importe">
                      {prices.autonomoMes} €<small> al mes</small>
                    </p>
                  </div>
                  <p>
                    Trimestrales, resúmenes anuales y tu Renta, con un asesor que conoce tu actividad.{" "}
                    <mark>La Renta va dentro de la cuota</mark>; en algunas gestorías se cobra aparte.
                  </p>
                </li>
                <li>
                  <div className="honorarios-linea">
                    <h3>
                      <Link href="/sociedades/">Sociedades</Link>
                    </h3>
                    <span className="honorarios-puntos" aria-hidden="true" />
                    <p className="honorarios-importe">
                      <span>desde </span>
                      {prices.sociedadMes} €<small> al mes</small>
                    </p>
                  </div>
                  <p>
                    Contabilidad, impuestos, Impuesto sobre Sociedades y cuentas anuales de tu SL.{" "}
                    <mark>En noviembre te decimos cuánto saldrá el Impuesto sobre Sociedades.</mark>
                  </p>
                </li>
                <li>
                  <div className="honorarios-linea">
                    <h3>
                      <Link href="/criptomonedas/">Criptomonedas</Link>
                    </h3>
                    <span className="honorarios-puntos" aria-hidden="true" />
                    <p className="honorarios-importe">
                      <span>desde </span>
                      {prices.cripto[0].tiers[0].price}
                      <small> IVA incluido</small>
                    </p>
                  </div>
                  <p>
                    Renta con cripto, Modelo 721 y regularizaciones; el precio va por número de operaciones.{" "}
                    <mark>Con el informe que justifica cada operación si Hacienda pregunta.</mark>
                  </p>
                </li>
                <li>
                  <div className="honorarios-linea">
                    <h3>Nóminas</h3>
                    <span className="honorarios-puntos" aria-hidden="true" />
                    <p className="honorarios-importe">
                      {prices.nominaMes} €<small> al mes</small>
                    </p>
                  </div>
                  <p>Por trabajador, con sus seguros sociales.</p>
                </li>
              </ul>
              <p className="honorarios-pie">
                Para <Link href="/capitalizar-paro/">capitalizar el paro</Link> te damos presupuesto antes de empezar.{" "}
                <Link href="/precios/">Ver todos los precios</Link>
              </p>
            </div>
            <Garantia clase="garantia-destacada" />
            </div>
            <p className="carta-nota">
              Antes de escribirnos puedes calcular{" "}
              <Link href="/calculadora-autonomos/">cuánto pagarás este trimestre</Link>,{" "}
              <Link href="/calculadora-cuota-autonomos/">tu cuota de autónomos</Link>,{" "}
              <Link href="/calculadora-autonomo-o-sociedad/">si te compensa una sociedad</Link> o{" "}
              <Link href="/calculadora-criptomonedas/">tus ganancias con cripto por FIFO</Link>, y añadir{" "}
              <Link href="/guias/calendario-fiscal-autonomos-2027/">los plazos de 2027 a tu calendario</Link>. Sin
              registrarte.
            </p>
            <div className="donde">
              <MapaIrpf compacto />
              <div>
                <h3>Para casi toda España</h3>
                <p>
                  Trabajamos en remoto con autónomos y sociedades de todas las comunidades de régimen común. Lo que cambia
                  según dónde vivas es la mitad de tu IRPF: el tipo máximo va del 45&nbsp;% de Madrid al 53,85&nbsp;% de la
                  Comunitat Valenciana, y cada comunidad tiene sus propias deducciones.
                </p>
                <p>
                  <Link href="/guias/irpf-por-comunidades-2026/">Compara tu comunidad</Link> o mira{" "}
                  <Link href="/zonas/">qué cambia en tu zona</Link>.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="seccion" aria-labelledby="equipo-titulo">
          <div className="contenedor equipo equipo-ficha">
            <FichaProfesional conNombre={false} />
            <div className="carta-texto">
              <h2 id="equipo-titulo">Por qué existe Fiscalyx</h2>
              <p>
                Hay gestorías online que llevan bien tu negocio pero no saben qué hacer con un cambio de ETH por SOL.
                Y hay asesorías de cripto que hacen tu Renta pero no te llevan el IVA. Si eres autónomo y además
                inviertes, acabas con dos asesores que no se hablan.
              </p>
              <p>
                Nosotros somos economistas colegiados y hacemos las dos cosas; quien dirige Fiscalyx lleva diez años con los impuestos de autónomos y empresas. Cada cliente tiene un asesor asignado,
                de modo que quien te contesta es siempre la misma persona y no tienes que explicar tu caso dos veces.
              </p>
              <p className="firma-carta">El equipo de Fiscalyx</p>
              <p className="posdata">
                <span>P. D.</span> Desde enero de 2026 los exchanges de la Unión Europea registran tus operaciones para enviarlas a Hacienda en 2027. Si tienes
                cripto sin declarar de otros años, <Link href="/criptomonedas/">mira cómo lo regularizamos</Link>.
              </p>
            </div>
          </div>
        </section>

        <section className="seccion" aria-labelledby="no-pasara-titulo">
          <div className="contenedor no-pasara">
            <h2 id="no-pasara-titulo">Lo que no te va a pasar con nosotros</h2>
            <ul>
              <li>Enterarte de lo que pagas el mismo día del cargo.</li>
              <li>Explicar tu caso a una persona distinta cada vez.</li>
              <li>Una factura extra por la Renta o por un modelo «que no entraba».</li>
              <li>
                Un recargo por un error nuestro: si pasa, lo pagamos nosotros. Está en nuestras{" "}
                <Link href="/condiciones/">condiciones</Link>.
              </li>
            </ul>
          </div>
        </section>

        <section className="seccion seccion-banda" aria-labelledby="preguntas-titulo">
          <div className="contenedor">
            <div className="cabeza-seccion">
              <h2 id="preguntas-titulo">Preguntas antes de empezar</h2>
            </div>
            <dl className="preguntas-abiertas">
              {preguntas.map((q) => (
                <div key={q.p}>
                  <dt>{q.p}</dt>
                  <dd>{q.r}</dd>
                </div>
              ))}
            </dl>
            <GuiasRelacionadas slugs={["gastos-deducibles-autonomos", "renta-autonomos", "requerimiento-hacienda", "declarar-criptomonedas-renta", "autonomo-o-sociedad"]} />
          </div>
        </section>

        <section className="seccion" id="contacto" aria-labelledby="contacto-titulo">
          <div className="contenedor contacto">
            <div>
              <h2 id="contacto-titulo">Cuéntanos tu caso</h2>
              <p style={{ marginTop: "1rem", color: "var(--grafito)" }}>
                Te contestamos en 24 horas laborables. La primera conversación es gratuita y sin compromiso.
              </p>
              <ul className="vias">
                <li>
                  <span className="via-nombre">Teléfono y WhatsApp</span>
                  <a href={`tel:+${site.phoneIntl}`}>{site.phoneDisplay}</a>
                  <span className="via-extra">
                    o <a href={whatsappLink()} target="_blank" rel="nofollow noopener noreferrer">escríbenos por WhatsApp</a>
                  </span>
                </li>
                <li>
                  <span className="via-nombre">Correo</span>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </li>
                <li>
                  <span className="via-nombre">Horario</span>
                  <span>{site.horario}</span>
                </li>
              </ul>
              <FormularioLlamada />
            </div>
            <FormularioContacto />
          </div>
        </section>
      </main>
      <Pie contacto="/empezar/" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
