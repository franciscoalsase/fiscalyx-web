import type { Metadata } from "next";
import Link from "next/link";
import { Articulo } from "@/components/Articulo";
import { TablaAlternativas, fuentesAlternativas } from "@/components/TablaAlternativas";

export const metadata: Metadata = {
  title: "Alternativas a Declarando para autónomos: precios y qué incluye cada una",
  description: "La diferencia entre los planes de Declarando con y sin presentación de impuestos, y qué otras gestorías online mirar.",
  alternates: { canonical: "/guias/alternativas-declarando/" },
};

const preguntas = [
  { p: "¿Los planes de 29,90 € de Declarando presentan mis impuestos?", r: "No. Según su página de precios, en los planes sin impuestos los presenta tu gestor. Con presentación de impuestos, el plan más barato es de 49,90 € al mes más IVA." },
  { p: "¿Declarando incluye la Renta?", r: "En Básico y Pro, una Renta automatizada solo con ingresos de autónomo. La Renta compleja, presentada por ellos con asesor, va en Premium." },
];

export default function Alternativas() {
  return (
    <Articulo
      slug="alternativas-declarando"
      titulo="Alternativas a Declarando para autónomos: precios y qué incluye cada una"
      entradilla="Declarando anuncia planes desde 29,90 € al mes, pero esos no presentan tus impuestos: con presentación, empieza en 49,90 € más IVA. Si buscas un asesor que haga también tu Renta completa sin pagar el plan de 99,90 €, o un precio cerrado sin plan anual, estas son las alternativas."
      tema="Autónomos"
      fecha="diciembre de 2026"
      preguntas={preguntas}
      cta={{
        titulo: "Compáranos con tu gestoría actual",
        texto: "Te decimos por escrito qué incluye tu cuota y qué va aparte, y si te cambias, coordinamos el cambio nosotros.",
        href: "/empezar/?plan=autonomo",
        boton: "Calcula tu cuota",
      }}
      fuentes={fuentesAlternativas("declarando")}
    >
      <p>
        Somos una de las alternativas de la tabla, así que tómalo como una comparación hecha por un competidor, con las
        fuentes a la vista. Tienes todas juntas en nuestra{" "}
        <Link href="/guias/comparativa-gestorias-online/">comparativa de gestorías online</Link>.
      </p>

      <h2>Qué ofrece Declarando a autónomos</h2>
      <p>
        Tiene dos familias de planes. <strong>Sin presentación de impuestos</strong>, desde 29,90 € al mes en plan anual:
        es su programa, y los modelos los presentas tú o tu gestor. <strong>Con presentación</strong>: Básico, 49,90 € al
        mes más IVA; Pro, 69,90 €, con soporte por chat y teléfono en menos de 2 horas; y Premium, 99,90 €, con revisión
        experta de tus impuestos y las cartas de Hacienda gestionadas por un asesor.
      </p>
      <p>
        En Básico y Pro, la Renta es automatizada y solo con ingresos de autónomo. La Renta completa, con asesor, va en
        Premium. Tiene 7 días de prueba y 14 días de garantía de reembolso.
      </p>

      <h2>Cuándo encaja y cuándo buscar otra</h2>
      <p>
        Encaja si te gusta llevar tú las cuentas en su app y tu Renta es sencilla. Merece la pena mirar otras si en tu
        Renta hay algo más que la actividad, como un alquiler, una nómina o criptomonedas, o si quieres que un asesor
        revise cada trimestre sin pagar 99,90 €.
      </p>

      <h2>Alternativas, con sus precios</h2>
      <TablaAlternativas sin="declarando" />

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
