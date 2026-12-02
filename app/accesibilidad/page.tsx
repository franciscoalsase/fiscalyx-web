import type { Metadata } from "next";
import { PaginaTexto } from "@/components/PaginaTexto";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Accesibilidad",
  description: "Qué hacemos para que la web de Fiscalyx se pueda usar con teclado y con lector de pantalla, y cómo avisarnos de un problema.",
  alternates: { canonical: "/accesibilidad/" },
};

export default function Accesibilidad() {
  return (
    <PaginaTexto titulo="Accesibilidad" actualizado="diciembre de 2026">
      <p>
        Queremos que cualquiera pueda leer nuestras guías, usar las calculadoras y pedirnos presupuesto, también con
        teclado, con lector de pantalla o con el texto ampliado. Tomamos como referencia las pautas WCAG 2.2 en su nivel
        AA.
      </p>

      <h2>Lo que hemos hecho</h2>
      <ul>
        <li>Todo el contenido está en el HTML: se lee sin JavaScript y con cualquier navegador.</li>
        <li>Un enlace al principio de cada página lleva directamente al contenido.</li>
        <li>Los colores del texto cumplen el contraste mínimo y el foco del teclado se ve siempre.</li>
        <li>Los campos de los formularios tienen su etiqueta, y los resultados de las calculadoras se anuncian al cambiar.</li>
        <li>Las tablas tienen título y cabeceras marcadas. En el mapa de comunidades, cada región se anuncia con su nombre y su tipo máximo, y la guía del IRPF por comunidades tiene los mismos datos en una tabla.</li>
        <li>Si tu sistema pide reducir el movimiento, la web no anima nada.</li>
        <li>No usamos imágenes con texto ni vídeos.</li>
      </ul>

      <h2>Lo que sabemos que falta</h2>
      <p>
        Algunas tablas anchas obligan a deslizar en horizontal en el móvil. Las estamos rehaciendo para que se lean sin
        hacerlo.
      </p>

      <h2>Avísanos</h2>
      <p>
        Si algo no te funciona, escríbenos a <a href={`mailto:${site.email}`}>{site.email}</a> o llama al{" "}
        <a href={`tel:+${site.phoneIntl}`}>{site.phoneDisplay}</a>. Te ayudamos por otra vía mientras lo arreglamos.
      </p>
    </PaginaTexto>
  );
}
