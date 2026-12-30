import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import Link from "next/link";
import { Cabecera } from "@/components/Cabecera";
import { Pausa } from "@/components/Pausa";
import { Preguntas } from "@/components/Preguntas";
import { Pie } from "@/components/Pie";
import { FormularioContacto } from "@/components/FormularioContacto";
import { reparto, trimestre, TRIMESTRE_CLIENTE } from "@/lib/reparto";
import { prices, site, whatsappLink } from "@/lib/site";
import "./portada.css";

const preguntas = [
  {
    p: "¿Sois asesoría o gestoría?",
    r: "Las dos cosas. Como asesoría te decimos antes cuánto vas a pagar, qué puedes deducir y qué te conviene. Como gestoría presentamos tus impuestos, tus altas y tus cuentas. Todo online, con un economista colegiado y por la misma cuota.",
  },
  {
    p: "Ya tengo asesoría o gestoría. ¿Es complicado cambiarse?",
    r: "No. Nos autorizas y pedimos la documentación a tu asesoría actual. Lo habitual es empezar a llevarte desde el trimestre siguiente, sin dejar nada a medias.",
  },
  {
    p: "¿Tengo que ir a alguna oficina?",
    r: "No. Trabajamos por WhatsApp, correo y videollamada con autónomos de toda España. Para presentar en tu nombre basta con un apoderamiento o tu certificado digital.",
  },
  {
    p: "¿Qué programa de facturación tengo que usar?",
    r: "El que ya uses, si cumple la normativa. Y si no tienes, te dejamos uno puesto: lo elegimos contigo, ponemos tu logo y hacemos juntos la primera factura. Si haces pocas facturas, hay opciones gratis.",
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

const FACTURA = 12000;
const GASTA = 1500;
const euro = (n: number) => `${Math.round(n).toLocaleString("es-ES", { useGrouping: "always" as unknown as boolean })} €`;

// El nombre cambia con el contenido, para que nadie se quede con una copia vieja en la caché.
const guion = `/hilo.js?v=${createHash("md5").update(readFileSync("public/hilo.js")).digest("hex").slice(0, 8)}`;

export default function Inicio() {
  const t = trimestre(new Date());
  const c = reparto(FACTURA, GASTA, false, t.pago);
  const columnas = ["Gastos", "IVA", "IRPF", "Cuota"];
  return (
    <>
      <div className="fx" data-hilo="">
        <Cabecera actual="/" portada />
        <main id="contenido">
          <section className="fx-hero" data-tramo="hero" aria-label="Lo que te queda cada trimestre">
            <canvas aria-hidden="true" />
            <p className="fx-aval">Economistas colegiados y colaboradores sociales de la Agencia Tributaria</p>
            <h1>Tu asesoría y gestoría online, siempre con la misma persona</h1>
            <div className="fx-entrada">
              <p>
                Antes de cada trimestre te llamamos y te decimos cuánto vas a pagar.
                <br />
                <strong>{prices.autonomoMes}&nbsp;€ al mes + IVA</strong>, con la Renta incluida y sin permanencia.
              </p>
              <Link className="fx-boton" href="/empezar/">
                Quiero empezar
              </Link>
            </div>

            <div className="fx-mandos" data-mandos="">
              <div className="fx-mando">
                <label htmlFor="fx-factura">
                  <span>
                    Facturas<span className="fx-ancho-solo"> al trimestre</span>
                  </span>{" "}
                  <strong data-ver="factura">{euro(FACTURA)}</strong>
                </label>
                <input id="fx-factura" type="range" min={3000} max={45000} step={500} defaultValue={FACTURA} autoComplete="off" />
              </div>
              <div className="fx-mando">
                <label htmlFor="fx-gasta">
                  Gastas <strong data-ver="gasta">{euro(GASTA)}</strong>
                </label>
                <input id="fx-gasta" type="range" min={0} max={15000} step={250} defaultValue={GASTA} autoComplete="off" />
              </div>
              <div className="fx-retencion">
                <label>
                  <input id="fx-ret" type="checkbox" autoComplete="off" />
                  Facturo con retención del 15&nbsp;%
                </label>
                <Pausa clase="pausa-movil" />
              </div>
            </div>

            <div className="fx-reparto">
              {columnas.map((nombre, i) => (
                <div data-col={i} key={nombre} className={`fx-c${i}`}>
                  <p>{nombre}</p>
                  <p data-ver={`c${i}`}>{euro(c[i])}</p>
                </div>
              ))}
              <div data-col="4" className="fx-tuyo">
                <p>
                  De <span data-ver="cobras">{euro(FACTURA * 1.21)}</span> con IVA al trimestre, tuyos son
                </p>
                <p data-ver="c4">{euro(c[4])}</p>
                <a className="fx-boton" data-lleva="" href="/empezar/">
                  Llevádmelo por {prices.autonomoMes}&nbsp;€ al mes + IVA
                </a>
              </div>
            </div>
            <p className="visualmente-oculto" data-voz="" aria-live="polite" />
          </section>

          <section className="fx-noche" data-tramo="noche" aria-labelledby="fx-trimestre">
            <canvas aria-hidden="true" />
            <div className="fx-dentro fx-pasos">
              <h2 id="fx-trimestre">Así va un trimestre con nosotros</h2>
              <p className="fx-quien">
                Asesoría y gestoría online para autónomos y sociedades de toda España.
              </p>
              <ol>
                <li className="fx-paso fx-paso-1" data-paso="1">
                  <h3 data-tri="lleno">{t.lleno}</h3>
                  <p>Nos mandas facturas y tickets por WhatsApp. Sin ordenar.</p>
                </li>
                <li className="fx-paso fx-paso-2" data-paso="2">
                  <h3 data-tri="cierre">{t.cierre}</h3>
                  <p>Cerramos tus números y te pedimos lo que falte.</p>
                </li>
                <li className="fx-paso fx-paso-3" data-paso="3">
                  <h3 data-tri="aviso">{t.aviso}</h3>
                  <p>
                    Te decimos cuánto vas a pagar y por qué sale eso.{" "}
                    <a href="/ejemplos/aviso-trimestral-ejemplo.pdf">Mira cómo es el aviso</a>.
                  </p>
                </li>
                <li className="fx-fecha" data-fecha="">
                  <h3 data-tri="limite">{t.limite}</h3>
                  <p>Último día para domiciliar. Lo presentamos antes, con tu visto bueno, y te mandamos el justificante.</p>
                </li>
              </ol>
            </div>
          </section>

          <section className="fx-precio" data-tramo="precio" aria-labelledby="fx-precio">
            <canvas aria-hidden="true" />
            <div className="fx-dentro">
              <h2 id="fx-precio" className="fx-lema">
                <span className="visualmente-oculto">Asesoría para autónomos, </span>
                <span className="fx-cifra">{prices.autonomoMes}&nbsp;€</span> al mes más IVA, con tu Renta dentro.
              </h2>
              <div className="fx-estrecho">
                <p className="fx-texto">
                  Para <Link href="/autonomos/">autónomos</Link>. Trimestres, resúmenes del año y una persona que te conoce. Sin
                  permanencia.
                </p>
                <ul className="fx-lista">
                  <li>
                    <Link href="/sociedades/">Sociedades</Link>
                    <span>desde {prices.sociedadMes} € al mes + IVA</span>
                  </li>
                  <li>
                    <Link href="/declaracion-renta/">Declaración de la Renta</Link>
                    <span>desde {prices.rentaSencilla} €, IVA incluido</span>
                  </li>
                  <li>
                    <Link href="/criptomonedas/">Renta con criptomonedas</Link>
                    <span>desde {prices.cripto[0].tiers[0].price}, IVA incluido</span>
                  </li>
                  <li>
                    <Link href="/asesoria-laboral/">Nóminas</Link>
                    <span>{prices.nominaMes} € al mes por trabajador + IVA</span>
                  </li>
                </ul>
                <p className="fx-texto">
                  <Link href="/precios/">Todos los precios</Link>
                </p>
              </div>
            </div>
          </section>

          <section className="fx-garantia" data-tramo="garantia" aria-labelledby="fx-garantia">
            <canvas aria-hidden="true" />
            <div className="fx-dentro fx-estrecho">
              <h2 id="fx-garantia">Si nos equivocamos, lo pagamos nosotros</h2>
              <p className="fx-texto">
                El recargo de un error nuestro lo cubre nuestro seguro de responsabilidad civil profesional. Está en
                nuestras <Link href="/condiciones/">condiciones</Link>.
              </p>
              <ul className="fx-lista fx-lista-fuerte">
                <li>Economistas colegiados en Alicante, n.º {site.colegiado}, con 10 años de experiencia</li>
                <li>Colaboradores sociales de la Agencia Tributaria</li>
                <li>Autorizados en el Sistema RED de la Seguridad Social</li>
              </ul>
              <p className="fx-texto">
                <Link href="/quienes-somos/">Quiénes somos y cómo comprobarlo</Link>
              </p>

              <h2 className="fx-segundo">Antes de empezar</h2>
              <Preguntas lista={preguntas} />

              <h2 className="fx-segundo">Haz tus números</h2>
              <ul className="fx-lista fx-enlaces">
                <li>
                  <Link href="/calculadora-autonomos/">Cuánto pagarás este trimestre</Link>
                </li>
                <li>
                  <Link href="/calculadora-cuota-autonomos/">Tu cuota de autónomos</Link>
                </li>
                <li>
                  <Link href="/calculadora-autonomo-o-sociedad/">Si te compensa una sociedad</Link>
                </li>
                <li>
                  <Link href="/guias/gastos-deducibles-autonomos/">Qué gastos puedes deducir</Link>
                </li>
                <li>
                  <Link href="/guias/programas-facturacion-gratis-autonomos/">Programas para facturar gratis</Link>
                </li>
                <li>
                  <Link href="/guias/modelo-303-iva-trimestral/">Cómo funciona el IVA trimestral</Link>
                </li>
                <li>
                  <Link href="/guias/renta-autonomos/">La Renta del autónomo</Link>
                </li>
                <li>
                  <Link href="/guias/requerimiento-hacienda/">Qué hacer con una carta de Hacienda</Link>
                </li>
                <li>
                  <Link href="/guias/">Todas las guías</Link>
                </li>
              </ul>
            </div>
          </section>

          <section className="fx-final" data-tramo="final" id="contacto" aria-label="Contacto">
            <canvas aria-hidden="true" />
            <div className="fx-dentro">
              <details className="fx-caso">
                <summary data-enchufe="">Cuéntanos tu caso</summary>
                <div className="fx-formulario">
                  <p className="fx-texto">Te contestamos en 24 horas laborables. La primera conversación es gratuita.</p>
                  <FormularioContacto />
                </div>
              </details>
              <ul className="fx-vias">
                <li>
                  <a href={whatsappLink("Hola, vengo de la web de Fiscalyx y quiero saber si podéis llevar mis impuestos.")} target="_blank" rel="nofollow noopener noreferrer">
                    WhatsApp {site.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={site.reservaLlamada} target="_blank" rel="noopener noreferrer">
                    Reserva una llamada de 15 minutos
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </li>
              </ul>
              <p className="fx-nota">
                Reparto estimado del <span data-tri="nombre">{t.nombre}</span>: IVA al 21 %, modelo 130 al{" "}
                <span data-tri="pago">{Math.round(t.pago * 100)} %</span> o retención del 15 %, y cuota de autónomos según tu
                tramo. Lo tuyo es antes de la declaración de la Renta.
              </p>
            </div>
          </section>
        </main>
      </div>
      <Pie contacto="/empezar/" />
      <script id="trimestre" dangerouslySetInnerHTML={{ __html: TRIMESTRE_CLIENTE }} />
      <script id="hilo" src={guion} defer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
