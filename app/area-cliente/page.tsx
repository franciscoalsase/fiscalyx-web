import type { Metadata } from "next";
import Link from "next/link";
import { Cabecera } from "@/components/Cabecera";
import { Pie } from "@/components/Pie";
import { AREA_CLIENTE, fechasArea, fechasEnServidor } from "@/lib/area";
import { prices, site, whatsappLink } from "@/lib/site";
import "./area.css";

export const metadata: Metadata = {
  title: "Área de cliente",
  description: "Entra en tu programa de facturas, mándanos documentos y mira tus próximas fechas con Hacienda.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/area-cliente/" },
};

const PROGRAMA = "https://3.facturadirecta.com/";

export default function AreaCliente() {
  const r = fechasEnServidor(new Date(), "a", fechasArea);
  return (
    <>
      <Cabecera actual="/area-cliente/" />
      <main id="contenido" className="area">
        <section className="portada portada-oscura area-cabeza">
          <div className="contenedor">
            <div>
              <h1>Tu área de cliente</h1>
              <p className="entradilla">Tus facturas, tus documentos y tus fechas, siempre a mano.</p>
            </div>
          </div>
        </section>

        <section className="area-puertas" aria-label="Accesos">
          <div className="area-puerta area-puerta-facturas">
            <h2>Mis facturas</h2>
            <p>
              Haz una factura y apunta tus gastos. Si usas otro programa, sigue con el tuyo. ¿No tienes?{" "}
              <a href={whatsappLink("Hola, soy cliente y quiero que me pongáis el programa de facturas.")} target="_blank" rel="nofollow noopener noreferrer">
                Te lo ponemos
              </a>
            </p>
            <a className="boton" href={PROGRAMA} target="_blank" rel="noopener noreferrer">
              Entrar en mi programa
            </a>
          </div>
          <div className="area-puerta area-puerta-documentos">
            <h2>Mis documentos</h2>
            <p>Mándanos lo que haga falta y descarga tus impuestos ya presentados.</p>
            <details>
              <summary className="boton">Abrir mis documentos</summary>
              <p>
                Entra con tu enlace personal, el que te mandamos al empezar: es solo tuyo y siempre el mismo. ¿No lo tienes?{" "}
                <a href={whatsappLink("Hola, soy cliente y necesito mi enlace de documentos.")} target="_blank" rel="nofollow noopener noreferrer">
                  Pídenoslo por WhatsApp
                </a>{" "}
                o manda los documentos a <a href={`mailto:${site.email}`}>{site.email}</a>.
              </p>
            </details>
          </div>
          <div className="area-puerta area-puerta-carta">
            <h2>Me ha llegado una carta</h2>
            <p>De Hacienda o de la Seguridad Social. Mándanosla hoy, que el plazo ya cuenta.</p>
            <a
              className="boton"
              href={whatsappLink("Hola, soy cliente y me ha llegado una carta. Os la mando ahora: ")}
              target="_blank"
              rel="nofollow noopener noreferrer"
            >
              Mandar la carta
            </a>
          </div>
        </section>

        <section className="seccion area-fechas" aria-labelledby="fechas-titulo">
          <div className="contenedor">
            <div className="area-fechas-cabeza">
              <h2 id="fechas-titulo">Tus próximas fechas</h2>
              <fieldset className="area-quien">
                <legend className="visualmente-oculto">¿Eres autónomo o tienes una sociedad?</legend>
                <label>
                  <input type="radio" name="quien" id="quien-a" value="a" defaultChecked />
                  <span>Autónomo</span>
                </label>
                <label>
                  <input type="radio" name="quien" id="quien-s" value="s" />
                  <span>Sociedad</span>
                </label>
              </fieldset>
            </div>
            <div id="area-grande" className="area-grande" aria-live="polite" dangerouslySetInnerHTML={{ __html: r.grande }} />
            <h3 className="area-ademas">Y además</h3>
            <ul id="area-lista" className="area-lista" dangerouslySetInnerHTML={{ __html: r.lista }} />
            <details id="area-mas" className="area-mas">
              <summary>Ver el resto del año</summary>
              <ul id="area-resto" className="area-lista" dangerouslySetInnerHTML={{ __html: r.resto }} />
            </details>
            <div className="area-acciones">
              <a id="area-ics" className="boton boton-secundario" href="/calendario-fiscal-2027-autonomos.ics">
                Ponerlas en mi calendario
              </a>
              <a className="enlace-sencillo" href={site.reservaLlamada} target="_blank" rel="noopener noreferrer">
                Reservar una llamada de 15 minutos
              </a>
            </div>
          </div>
        </section>

        <section className="area-venta" aria-labelledby="venta-titulo">
          <div className="contenedor">
            <h2 id="venta-titulo">¿Todavía no eres cliente?</h2>
            <p>
              Esta área va dentro de la cuota: {prices.autonomoMes} € al mes + IVA con tus impuestos y tu Renta. Te dejamos puesto el
              programa de facturas y siempre te atiende la misma persona.
            </p>
            <Link className="boton" href="/empezar/">
              Mira tu precio
            </Link>
          </div>
        </section>
        <script id="area" dangerouslySetInnerHTML={{ __html: AREA_CLIENTE }} />
      </main>
      <Pie />
    </>
  );
}
