import type { Metadata } from "next";
import Link from "next/link";
import { Articulo } from "@/components/Articulo";
import { TablaAlternativas, fuentesAlternativas } from "@/components/TablaAlternativas";

export const metadata: Metadata = {
  title: "Alternativas a TaxDown para autónomos: precios y qué incluye cada una",
  description: "Qué ofrece TaxDown a autónomos, cuándo encaja y qué otras gestorías online mirar si buscas teléfono, Renta incluida o un asesor fijo.",
  alternates: { canonical: "/guias/alternativas-taxdown/" },
};

const preguntas = [
  { p: "¿TaxDown tiene permanencia en el plan de autónomos?", r: "Su página de autónomos habla de una suscripción mensual y no menciona permanencia. Confírmalo en sus condiciones antes de contratar." },
  { p: "¿Cuál es la alternativa más barata a TaxDown?", r: "Entre las que publican precio, Infoautónomos empieza en 24,95 € al mes en su plan de inicio. Compara qué incluye cada plan: el precio más bajo no siempre presenta todos tus impuestos ni incluye la Renta." },
];

export default function Alternativas() {
  return (
    <Articulo
      slug="alternativas-taxdown"
      titulo="Alternativas a TaxDown para autónomos: precios y qué incluye cada una"
      entradilla="TaxDown cobra desde 29,90 € al mes más IVA y presenta tus impuestos de autónomo con una app y un asesor por chat. Si buscas otra cosa, como hablar por teléfono sin pagar el plan alto, tener la Renta dentro o un asesor que sea siempre el mismo, estas son las alternativas, con los precios que publica cada una."
      tema="Autónomos"
      fecha="diciembre de 2026"
      preguntas={preguntas}
      cta={{
        titulo: "Compáranos con tu gestoría actual",
        texto: "Te decimos por escrito qué incluye tu cuota y qué va aparte, y si te cambias, coordinamos el cambio nosotros.",
        href: "/empezar/?plan=autonomo",
        boton: "Calcula tu cuota",
      }}
      fuentes={fuentesAlternativas("taxdown")}
    >
      <p>
        Somos una de las alternativas de la tabla, así que tómalo como una comparación hecha por un competidor, con las
        fuentes a la vista. Tienes todas juntas en nuestra{" "}
        <Link href="/guias/comparativa-gestorias-online/">comparativa de gestorías online</Link>.
      </p>

      <h2>Qué ofrece TaxDown a autónomos</h2>
      <p>
        Tiene dos planes. <strong>Standard</strong>, 29,90 € al mes más IVA, incluye el alta y la baja en Hacienda y en la
        Seguridad Social, el IVA y los pagos fraccionados trimestrales, las retenciones, los resúmenes anuales, un portal
        con facturación y un lector de gastos de hasta 30 escaneos al mes, con dudas resueltas por chat en menos de 24
        horas. <strong>Premium</strong>, 59,90 €, añade asesoramiento por teléfono, la contabilidad hecha por un experto y
        hasta 100 escaneos.
      </p>
      <p>
        Su página de autónomos no detalla si la declaración de la Renta entra en la cuota. Y deja fuera a quienes viven en
        territorios forales, Canarias, Ceuta y Melilla, y a los autónomos en módulos.
      </p>

      <h2>Cuándo encaja y cuándo buscar otra</h2>
      <p>
        Encaja si facturas poco, te manejas bien con una app y no necesitas llamar. Merece la pena mirar otras si quieres
        hablar por teléfono sin subir a 59,90 €, si quieres la Renta incluida por escrito o si tu caso tiene matices:
        clientes en el extranjero, trabajadores, alquileres o criptomonedas.
      </p>

      <h2>Alternativas, con sus precios</h2>
      <TablaAlternativas sin="taxdown" />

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
