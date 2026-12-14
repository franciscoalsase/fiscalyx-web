import Link from "next/link";
import { Cabecera } from "@/components/Cabecera";
import { Preguntas } from "@/components/Preguntas";
import { Pie } from "@/components/Pie";
import { Seguimiento } from "@/components/Garantia";
import { Ticket } from "@/components/Ticket";
import { FormularioContacto } from "@/components/FormularioContacto";
import { FichaProfesional } from "@/components/FichaProfesional";
import { ResumenAnio } from "@/components/Documentos";
import { MovilChat } from "@/components/MovilChat";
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
              <p className="portada-credencial">Economistas colegiados · Colaboradores sociales de la Agencia Tributaria</p>
              <h1>Tu gestoría online: sabrás lo que pagas <span className="trazo">antes</span> de pagarlo</h1>
              <p className="entradilla">
                Llevamos los impuestos de autónomos y sociedades de toda España. Te escribe siempre la misma persona, te dice
                cuánto sale antes de presentar y, si quieres, os veis una vez al mes. Autónomos, {prices.autonomoMes} € al
                mes + IVA con la Renta incluida.
              </p>
            </div>
            <MovilChat />
            <div className="portada-acciones">
              <div className="acciones">
                <Link className="boton boton-principal" href="/empezar/">
                  Calcula tu cuota en 1 minuto
                </Link>
                <a className="enlace-sencillo" href={whatsappLink("Hola, vengo de la web de Fiscalyx y quiero saber si podéis llevar mis impuestos.")} target="_blank" rel="nofollow noopener noreferrer">
                  Prefiero hablar por WhatsApp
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
                  N.º {site.colegiado} del Colegio de Economistas de Alicante. 10 años con autónomos y empresas.
                </span>
              </li>
              <li>
                <span>
                  <b>Colaboradores de Hacienda</b>
                  Colaboradores sociales de la Agencia Tributaria.
                </span>
              </li>
              <li>
                <span>
                  <b>Autorizados en el Sistema RED</b>
                  Altas, bajas y nóminas sin ir a ninguna oficina.
                </span>
              </li>
              <li>
                <span>
                  <b>Si nos equivocamos, pagamos</b>
                  Con nuestro seguro de responsabilidad civil.
                </span>
              </li>
            </ul>
          </div>
        </section>

        <section className="seccion seccion-banda" aria-labelledby="trimestre-titulo">
          <div className="contenedor trimestre">
            <div>
              <h2 id="trimestre-titulo">Un trimestre con nosotros</h2>
              <p className="trimestre-intro">
                Así es un trimestre de una diseñadora web. Mira el{" "}
                <a href="/ejemplos/aviso-trimestral-ejemplo.pdf">aviso que recibiría, en PDF</a> o{" "}
                <Link href="/guias/modelo-303-iva-trimestral/">cómo funciona el IVA trimestral</Link>.
              </p>
              <ol className="cronologia">
                <li>
                  <span className="cronologia-cuando">Julio a septiembre</span>
                  <div>
                    <strong>Nos reenvías facturas y tickets cuando los tengas</strong>
                    <p>Una foto o el PDF, por WhatsApp o correo. Sin ordenar.</p>
                  </div>
                </li>
                <li>
                  <span className="cronologia-cuando">Primeros de octubre</span>
                  <div>
                    <strong>Cerramos tus números</strong>
                    <p>Y te pedimos lo que falte, con nombre y fecha.</p>
                  </div>
                </li>
                <li>
                  <span className="cronologia-cuando">Antes del día 15</span>
                  <div>
                    <strong>Te mandamos el aviso con los importes</strong>
                    <p>Lo que pagarás de IVA y de IRPF, y qué puede bajarlo.</p>
                  </div>
                </li>
                <li>
                  <span className="cronologia-cuando">Hasta el 20 de octubre</span>
                  <div>
                    <strong>Presentamos con tu visto bueno</strong>
                    <p>Y te mandamos el justificante de Hacienda.</p>
                  </div>
                </li>
              </ol>
            </div>
            <div className="trimestre-anio">
              <ResumenAnio />
              <p>Y al cerrar el año, todo en una página: lo que has ganado, lo que has pagado y cómo saldrá tu Renta.</p>
            </div>
          </div>
        </section>

        <section className="seccion" aria-labelledby="ticket-titulo">
          <div className="contenedor ticket-bloque">
            <div>
              <h2 id="ticket-titulo">Un precio, todo dentro</h2>
              <p className="trimestre-intro">
                Trimestres, resúmenes del año y tu Renta, por una cuota fija de {prices.autonomoMes} € al mes + IVA. Sin
                «esto va aparte» en mayo y sin permanencia.
              </p>
              <Seguimiento />
              <ul className="otras-tarifas">
                <li>
                  <Link href="/sociedades/">Sociedades</Link>
                  <span>desde {prices.sociedadMes} € al mes + IVA</span>
                </li>
                <li>
                  <Link href="/criptomonedas/">Renta con criptomonedas</Link>
                  <span>desde {prices.cripto[0].tiers[0].price}, IVA incluido</span>
                </li>
                <li>
                  <span>Nóminas</span>
                  <span>{prices.nominaMes} € al mes + IVA por trabajador</span>
                </li>
              </ul>
              <p className="carta-nota">
                <Link href="/precios/">Todos los precios</Link>. Antes de escribirnos puedes calcular{" "}
                <Link href="/calculadora-autonomos/">cuánto pagarás este trimestre</Link>,{" "}
                <Link href="/calculadora-cuota-autonomos/">tu cuota de autónomos</Link> o{" "}
                <Link href="/calculadora-autonomo-o-sociedad/">si te compensa una sociedad</Link>. Sin registrarte.
              </p>
            </div>
            <Ticket />
          </div>
        </section>

        <section className="seccion seccion-banda" aria-labelledby="preguntas-titulo">
          <div className="contenedor">
            <div className="cabeza-seccion">
              <h2 id="preguntas-titulo">Preguntas antes de empezar</h2>
            </div>
            <Preguntas lista={preguntas} />
            <p className="carta-nota">
              Más en nuestras guías: <Link href="/guias/gastos-deducibles-autonomos/">gastos deducibles</Link>,{" "}
              <Link href="/guias/renta-autonomos/">la Renta del autónomo</Link>,{" "}
              <Link href="/guias/requerimiento-hacienda/">qué hacer con una carta de Hacienda</Link> y{" "}
              <Link href="/guias/">todas las guías</Link>.
            </p>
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
              <FichaProfesional conNombre={false} />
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
