import type { Metadata } from "next";
import Link from "next/link";
import { Articulo } from "@/components/Articulo";
import { TablaAlternativas, fuentesAlternativas } from "@/components/TablaAlternativas";

export const metadata: Metadata = {
  title: "Alternativas a Taxfix para autónomos: precios y qué incluye cada una",
  description: "Qué ofrece Taxfix a autónomos en sus planes Pro, Premium y Total, y qué otras gestorías online mirar según lo que necesites.",
  alternates: { canonical: "/guias/alternativas-taxfix/" },
};

const preguntas = [
  { p: "¿Taxfix incluye la Renta?", r: "Sí, en los tres planes, desde el año en que te suscribes. La de tu pareja solo entra en el plan Total." },
  { p: "¿Taxfix tiene permanencia?", r: "Su página de precios dice que no hay permanencia. Revisa en sus condiciones cómo se tramita la baja." },
];

export default function Alternativas() {
  return (
    <Articulo
      slug="alternativas-taxfix"
      titulo="Alternativas a Taxfix para autónomos: precios y qué incluye cada una"
      entradilla="Taxfix cobra desde 39,90 € al mes más IVA, con la Renta incluida desde el año en que te suscribes y sin permanencia. Si buscas llamar por teléfono sin pagar 59,90 €, una cuota más baja o un asesor que te conozca, estas son las alternativas, con los precios que publica cada una."
      tema="Autónomos"
      fecha="diciembre de 2026"
      preguntas={preguntas}
      cta={{
        titulo: "Compáranos con tu gestoría actual",
        texto: "Te decimos por escrito qué incluye tu cuota y qué va aparte, y si te cambias, coordinamos el cambio nosotros.",
        href: "/empezar/?plan=autonomo",
        boton: "Calcula tu cuota",
      }}
      fuentes={fuentesAlternativas("taxfix")}
    >
      <p>
        Somos una de las alternativas de la tabla, así que tómalo como una comparación hecha por un competidor, con las
        fuentes a la vista. Tienes todas juntas en nuestra{" "}
        <Link href="/guias/comparativa-gestorias-online/">comparativa de gestorías online</Link>.
      </p>

      <h2>Qué ofrece Taxfix a autónomos</h2>
      <p>
        Tiene tres planes, todos con alta de autónomo, impuestos trimestrales y anuales, la Renta desde el año en que te
        suscribes, chat ilimitado con un asesor y facturas ilimitadas. <strong>Pro</strong>, 39,90 € al mes más IVA, no
        incluye llamadas. <strong>Premium</strong>, 59,90 €, añade llamadas ilimitadas y la contabilidad hecha por el
        asesor. <strong>Total</strong>, 99,90 €, añade la Renta de tu pareja y la gestión laboral de hasta 3 empleados.
      </p>

      <h2>Cuándo encaja y cuándo buscar otra</h2>
      <p>
        Encaja si quieres la Renta dentro y te vale el chat. Merece la pena mirar otras si quieres hablar por teléfono con
        tu asesor sin pasar a 59,90 €, si necesitas la Renta de un año anterior a tu alta o si tienes uno o dos
        trabajadores y no quieres saltar al plan de 99,90 €.
      </p>

      <h2>Alternativas, con sus precios</h2>
      <TablaAlternativas sin="taxfix" />

      <h2>Cómo cambiarte sin dejar nada a medias</h2>
      <ol className="pasos-guia">
        <li>
          <strong>Elige la fecha de corte al final de un trimestre.</strong> Lo más limpio es que tu gestoría actual presente
          el trimestre que está cerrando y la nueva empiece con el siguiente.
        </li>
        <li>
          <strong>Pide tu documentación.</strong> Libros de ingresos y gastos, modelos presentados, tu última Renta y las
          cartas de Hacienda que tengas abiertas. Es tuya y te la tienen que dar.
        </li>
        <li>
          <strong>Autoriza a la nueva gestoría</strong> ante Hacienda y la Seguridad Social, y date de baja en la anterior
          cuando ya haya presentado lo suyo.
        </li>
      </ol>
      <p>
        Si te cambias a nosotros, pedimos la documentación nosotros y coordinamos el cierre con tu gestoría actual. Lo
        explicamos paso a paso en <Link href="/cambiar-de-gestoria/">cómo cambiar de gestoría</Link>.
      </p>
    </Articulo>
  );
}
