import Link from "next/link";
import { site, whatsappLink } from "@/lib/site";
import { Logo } from "@/components/Logo";
import { Acreditaciones } from "@/components/Acreditaciones";

export function Pie({
  contacto = "/empezar/",
  cierre = false,
  boton,
  botonCorto,
}: {
  contacto?: string;
  cierre?: boolean;
  boton?: string; // texto del botón del cierre, si no es el general
  botonCorto?: string; // el mismo, para la barra del móvil
}) {
  const general = contacto === "#tus-datos" ? "Dejar mis datos" : contacto.startsWith("/empezar") ? "Mira tu precio" : "Pedir presupuesto";
  return (
    <>
    {cierre && (
      <section className="cierre" aria-labelledby="cierre-titulo">
        <div className="contenedor">
          <div>
            <h2 id="cierre-titulo">Cuéntanos tu caso y te decimos cuánto te costaría</h2>
            <p>
              Te contestamos en 24 horas laborables. La primera conversación es gratuita y, si cambias de asesoría, nos
              encargamos del traspaso.
            </p>
          </div>
          <div className="cierre-acciones">
            <a className="boton boton-principal" href={contacto}>
              {boton ?? general}
            </a>
            <a className="enlace-sencillo" href={whatsappLink()} target="_blank" rel="nofollow noopener noreferrer">
              Escríbenos por WhatsApp
            </a>
            <a className="cierre-telefono" href={`tel:+${site.phoneIntl}`}>
              o llámanos al {site.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    )}
    <nav className="barra-movil" aria-label="Contacto rápido">
      <a className="boton boton-principal" href={contacto}>
        {botonCorto ?? general}
      </a>
      <a className="boton boton-secundario" href={whatsappLink()} target="_blank" rel="nofollow noopener noreferrer">
        WhatsApp
      </a>
      <a className="boton boton-secundario" href={`tel:+${site.phoneIntl}`}>
        Llamar
      </a>
    </nav>
    <footer className="pie">
      <Acreditaciones />
      <div className="contenedor">
        <div>
          <Link href="/" className="marca" aria-label="Fiscalyx, ir al inicio">
            <Logo />
          </Link>
          <p>
            Asesoría y gestoría online para autónomos y sociedades, y fiscalidad de criptomonedas. Economistas colegiados, con sede
            en {site.city}.
          </p>
          <p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <br />
            <a href={`tel:+${site.phoneIntl}`}>{site.phoneDisplay}</a>, también por{" "}
            <a href={whatsappLink()} target="_blank" rel="nofollow noopener noreferrer">
              WhatsApp
            </a>
            <br />
            {site.horario}
          </p>
        </div>

        <div>
          <h2>Servicios</h2>
          <ul>
            <li>
              <Link href="/autonomos/">Asesoría de autónomos</Link>
            </li>
            <li>
              <Link href="/sociedades/">Asesoría de sociedades</Link>
            </li>
            <li>
              <Link href="/criptomonedas/">Criptomonedas</Link>
            </li>
            <li>
              <Link href="/declaracion-renta/">Declaración de la Renta</Link>
            </li>
            <li>
              <Link href="/declaraciones-atrasadas/">Declaraciones atrasadas</Link>
            </li>
            <li>
              <Link href="/asesoria-laboral/">Asesoría laboral</Link>
            </li>
            <li>
              <Link href="/precios/">Precios</Link>
            </li>
            <li>
              <Link href="/constituir-sociedad/">Constituir una SL</Link>
            </li>
            <li>
              <Link href="/cambiar-de-gestoria/">Cambiar de gestoría</Link>
            </li>
            <li>
              <Link href="/capitalizar-paro/">Capitalizar el paro</Link>
            </li>
            <li>
              <Link href="/gestoria-alicante/">Asesoría en Alicante</Link>
            </li>
            <li>
              <Link href="/zonas/">Asesoría y gestoría en tu zona</Link>
            </li>
          </ul>
        </div>

        <div>
          <h2>Recursos</h2>
          <ul>
            <li>
              <Link href="/calculadora-autonomos/">Calculadora trimestral</Link>
            </li>
            <li>
              <Link href="/calculadora-autonomo-o-sociedad/">¿Autónomo o sociedad?</Link>
            </li>
            <li>
              <Link href="/calculadora-cuota-autonomos/">Calculadora de cuota de autónomos</Link>
            </li>
            <li>
              <Link href="/calculadora-factura-autonomo/">Calculadora de factura</Link>
            </li>
            <li>
              <Link href="/calculadora-criptomonedas/">Calculadora de criptomonedas</Link>
            </li>
            <li>
              <Link href="/guias/">Guías</Link>
            </li>
            <li>
              <Link href="/guias/calendario-fiscal-autonomos-2027/">Calendario fiscal 2027</Link>
            </li>
            <li>
              <Link href="/quienes-somos/">Quiénes somos</Link>
            </li>
            <li>
              <Link href="/area-cliente/">Área de cliente</Link>
            </li>
          </ul>
        </div>

        <div>
          <h2>Legal</h2>
          <ul>
            <li>
              <Link href="/aviso-legal/">Aviso legal</Link>
            </li>
            <li>
              <Link href="/privacidad/">Privacidad</Link>
            </li>
            <li>
              <Link href="/cookies/">Cookies</Link>
            </li>
            <li>
              <Link href="/condiciones/">Condiciones de contratación</Link>
            </li>
            <li>
              <Link href="/como-trabajamos-las-guias/">Cómo hacemos las guías</Link>
            </li>
            <li>
              <Link href="/accesibilidad/">Accesibilidad</Link>
            </li>
          </ul>
        </div>

        <p className="legal">
          © {new Date().getFullYear()} Fiscalyx. Despacho de economista colegiado n.º {site.colegiado}. Titular y datos legales en el <Link href="/aviso-legal/">aviso legal</Link>.
        </p>
      </div>
    </footer>
    </>
  );
}
