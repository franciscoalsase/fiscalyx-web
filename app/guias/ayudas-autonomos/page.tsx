import type { Metadata } from "next";
import Link from "next/link";
import { Articulo } from "@/components/Articulo";

export const metadata: Metadata = {
  title: "Ayudas para hacerte autónomo: Comunitat Valenciana, Murcia y Madrid",
  description:
    "La tarifa plana estatal y lo que añade cada comunidad: la Tarifa Cero de Madrid, la Cuota Cero Ampliada de Murcia y qué hay en la Comunitat Valenciana.",
  alternates: { canonical: "/guias/ayudas-autonomos/" },
};

const preguntas = [
  {
    p: "¿La tarifa plana y la ayuda de mi comunidad son compatibles?",
    r: "Sí. En Madrid y en Murcia, la ayuda autonómica funciona encima de la tarifa plana: primero pagas la cuota reducida y la comunidad te la devuelve. Lo que no puedes es pedir dos ayudas autonómicas para pagar lo mismo.",
  },
  {
    p: "¿Las ayudas para darse de alta tributan?",
    r: "Sí. Las subvenciones de la comunidad se declaran como ingreso de tu actividad en la Renta del año en que te las conceden. Las tenemos en cuenta al calcular lo que apartas para impuestos.",
  },
  {
    p: "¿Si me doy de alta en enero llego a la ayuda de 2027?",
    r: "Depende de la comunidad. La Tarifa Cero de Madrid está abierta todo el año. La Cuota Cero Ampliada de Murcia se pide en el mes siguiente al alta, pero solo mientras haya una convocatoria abierta: la de 2026 se abrió en febrero.",
  },
];

export default function AyudasAutonomos() {
  return (
    <Articulo
      slug="ayudas-autonomos"
      titulo="Ayudas para hacerte autónomo: Comunitat Valenciana, Murcia y Madrid"
      entradilla="En toda España, tu primer año como autónomo pagas la tarifa plana: 88,64 € al mes en 2026. En Madrid y en Murcia, además, la comunidad te devuelve esa cuota, así que puedes empezar pagando cero. En la Comunitat Valenciana no hay ahora ninguna ayuda autonómica abierta para darte de alta. Aquí tienes cada una, con su importe y cuándo se pide, revisadas el 14 de diciembre de 2026."
      tema="Autónomos"
      fecha="diciembre de 2026"
      preguntas={preguntas}
      cta={{
        titulo: "Te damos de alta y miramos tus ayudas",
        texto: "El alta en Hacienda y en la Seguridad Social va dentro de la cuota. Te decimos qué ayuda te toca y cuándo pedirla.",
        href: "/empezar/?plan=autonomo",
        boton: "Calcula tu cuota",
      }}
      fuentes={[
        { nombre: "SEF Región de Murcia: convocatoria de la Cuota Cero Ampliada 2026", url: "https://www.sefcarm.es/web/pagina?IDCONTENIDO=124331&IDTIPO=10&RASTRO=c%24m70707" },
        { nombre: "Comunidad de Madrid: ayudas a personas trabajadoras autónomas", url: "https://www.comunidad.madrid/servicios/empleo/ayudas-personas-trabajadoras-autonomas-emprendedoras-entidades-economia-social" },
        { nombre: "Comunidad de Madrid: sede electrónica de la Tarifa Cero", url: "https://sede.comunidad.madrid/ayudas-becas-subvenciones/ayudas-tarifa-cero" },
        { nombre: "LABORA: ayudas de fomento de empleo", url: "https://labora.gva.es/" },
      ]}
    >
      <h2>Las ayudas, de un vistazo</h2>
      <div className="tabla-scroll" tabIndex={0}>
        <table className="tabla tabla-guia">
          <thead>
            <tr>
              <th scope="col">Dónde</th>
              <th scope="col">Ayuda</th>
              <th scope="col">Cuánto</th>
              <th scope="col">Cuándo se pide</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Toda España</th>
              <td>Tarifa plana</td>
              <td>Cuota de 88,64 € al mes en 2026, durante 12 meses</td>
              <td>Al darte de alta</td>
            </tr>
            <tr>
              <th scope="row">Comunidad de Madrid</th>
              <td>Tarifa Cero</td>
              <td>Te devuelve el 100 % de la cuota del primer año, ampliable a un segundo</td>
              <td>Abierta todo el año, al terminar cada periodo de 12 meses</td>
            </tr>
            <tr>
              <th scope="row">Región de Murcia</th>
              <td>Cuota Cero Ampliada</td>
              <td>2.920 € en 2026: 1.000 € por empezar y 24 meses de cuota</td>
              <td>En el mes siguiente al alta, con la convocatoria abierta</td>
            </tr>
            <tr>
              <th scope="row">Comunitat Valenciana</th>
              <td>Ninguna abierta para darte de alta</td>
              <td>—</td>
              <td>EMPYME, para gastos de inversión, suele abrir hacia mayo</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>En toda España: la tarifa plana</h2>
      <p>
        Si te das de alta por primera vez, o no has sido autónomo en los dos últimos años, pagas una cuota reducida durante
        12 meses. En 2026 son 80 € más el mecanismo de equidad intergeneracional: 88,64 € al mes. Si ese primer año tus
        rendimientos netos quedan por debajo del salario mínimo, puedes pedir otros 12 meses. La cifra de 2027 cambiará un
        poco cuando se publique la orden de cotización del año.
      </p>
      <p>
        Si cobras el paro, también puedes capitalizarlo o compatibilizarlo con el alta durante unos meses. Lo explicamos en{" "}
        <Link href="/capitalizar-paro/">capitalizar el paro para hacerte autónomo</Link>.
      </p>

      <h2>Comunidad de Madrid: la Tarifa Cero</h2>
      <p>
        La Comunidad de Madrid te devuelve lo que pagas con la tarifa plana, de modo que tu primer año como autónomo no te
        cuesta nada de cuota. En algunos casos se amplía a un segundo año. Puedes pedirla si tu actividad está en la
        Comunidad de Madrid, te has acogido a la cuota reducida estatal y estás al corriente con Hacienda y con la
        Seguridad Social.
      </p>
      <p>
        Está abierta todo el año. Se pide por la sede electrónica de la Comunidad, al terminar cada periodo de 12 meses
        con la cuota reducida. Si estás en paro e inscrito en Madrid, mira también la ayuda al inicio de actividad, que se
        convoca cada año a principios de año.
      </p>

      <h2>Región de Murcia: la Cuota Cero Ampliada</h2>
      <p>
        Murcia te adelanta de una vez dos años de cuota y te da 1.000 € por empezar. En la convocatoria de 2026 eran
        1.000 € más 80 € por 24 meses: 2.920 €, en un solo pago por transferencia. Se pide en el mes siguiente a tu alta
        en la Seguridad Social, así que conviene tenerlo preparado antes de darte de alta.
      </p>
      <p>
        La convocatoria de 2026 estuvo abierta del 25 de febrero al 15 de octubre. La de 2027 todavía no se ha publicado.
        Si vas a darte de alta en los primeros meses del año, consúltanos antes: el plazo de un mes cuenta desde el alta.
      </p>

      <h2>Comunitat Valenciana: qué hay ahora</h2>
      <p>
        A diciembre de 2026 no hay ninguna ayuda autonómica abierta para darte de alta como autónomo. La más útil para
        quien empieza es EMPYME, de la Generalitat, que subvenciona parte de los gastos de inversión de los autónomos y
        pymes de los primeros años. La de 2026 ya cerró y la siguiente se espera para la primavera o el verano de 2027.
        Algunos ayuntamientos, como el de València, tienen ayudas propias que se convocan una vez al año.
      </p>

      <h2>Qué hacemos nosotros</h2>
      <p>
        El alta en Hacienda y en la Seguridad Social va dentro de la cuota de autónomo, con la tarifa plana pedida. Al
        darte de alta te decimos qué ayuda de tu comunidad te corresponde y cuándo pedirla, para que no se te pase el
        plazo. Si quieres saber qué cuota pagarás después del primer año, usa la{" "}
        <Link href="/calculadora-cuota-autonomos/">calculadora de cuota de autónomos</Link>, y si aún no te has dado de
        alta, empieza por <Link href="/guias/darse-de-alta-autonomo/">cómo darse de alta como autónomo</Link>.
      </p>
    </Articulo>
  );
}
