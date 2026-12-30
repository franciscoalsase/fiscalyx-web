import type { Metadata } from "next";
import Link from "next/link";
import { Articulo } from "@/components/Articulo";

export const metadata: Metadata = {
  title: "VeriFactu: 2027 o 2028, qué fecha te toca",
  description:
    "VeriFactu se retrasa al 6 de octubre de 2028 para sociedades y autónomos: el Congreso convalidó el decreto el 22 de diciembre de 2026. Fechas y qué hacer ya.",
  alternates: { canonical: "/guias/factura-electronica-verifactu/" },
};

export default function FacturaElectronica() {
  return (
    <Articulo
      slug="factura-electronica-verifactu"
      titulo="VeriFactu y factura electrónica: qué cambia y cuándo te toca"
      entradilla="VeriFactu llega el 6 de octubre de 2028, a la vez para sociedades y autónomos. La fecha es firme: el Congreso convalidó el 22 de diciembre de 2026 el real decreto-ley que la retrasaba. Te contamos qué cambia, a quién afecta y qué conviene hacer ya."
      tema="Autónomos"
      fecha="diciembre de 2026"
      cta={{
        titulo: "Llega a tu fecha con todo preparado",
        texto: "Te ayudamos a elegir un programa de facturación adaptado y revisamos tus primeras facturas para que salgan bien desde el primer día.",
        href: "/empezar/?plan=autonomo",
        boton: "Mira tu precio",
      }}
      fuentes={[
        { nombre: "Real Decreto-ley 43/2026, de 24 de noviembre (BOE 25/11/2026)", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24701" },
        { nombre: "Congreso de los Diputados: convalidación del Real Decreto-ley 43/2026 (BOE 24/12/2026)", url: "https://www.boe.es/buscar/doc.php?id=BOE-A-2026-27040" },
        { nombre: "Agencia Tributaria: medidas del Real Decreto-ley 43/2026", url: "https://sede.agenciatributaria.gob.es/Sede/todas-noticias/2026/noviembre/25/medidas-tributarias-introducidas-real-decreto-432026.html" },
        { nombre: "Agencia Tributaria: nota sobre el nuevo plazo, 6 de octubre de 2028", url: "https://sede.agenciatributaria.gob.es/Sede/iva/sistemas-informaticos-facturacion-verifactu/nota-informativa-ampliacion-plazo-adaptacion-facturacion.html" },
        { nombre: "Orden HAC/1028/2026, de 2 de octubre: solución pública de facturación electrónica (BOE)", url: "https://www.boe.es/buscar/doc.php?id=BOE-A-2026-20587" },
        { nombre: "Real Decreto 238/2026, de 25 de marzo: facturación electrónica obligatoria entre empresarios (BOE)", url: "https://www.boe.es/buscar/doc.php?id=BOE-A-2026-7295" },
      ]}
    >
      <h2>Las fechas, de un vistazo</h2>
      <div className="tabla-scroll" tabIndex={0}>
        <table className="tabla tabla-guia">
          <thead>
            <tr>
              <th scope="col">Obligación</th>
              <th scope="col">A quién</th>
              <th scope="col">Desde</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">VeriFactu</th>
              <td>Sociedades (Impuesto sobre Sociedades)</td>
              <td>6 de octubre de 2028</td>
            </tr>
            <tr>
              <th scope="row">VeriFactu</th>
              <td>Autónomos y demás obligados</td>
              <td>6 de octubre de 2028</td>
            </tr>
            <tr>
              <th scope="row">Factura electrónica</th>
              <td>Empresas con más de 8 millones de facturación</td>
              <td>6 de octubre de 2027</td>
            </tr>
            <tr>
              <th scope="row">Factura electrónica</th>
              <td>Resto de empresas y autónomos</td>
              <td>6 de octubre de 2028</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>VeriFactu: el programa con el que facturas</h2>
      <p>
        VeriFactu es el nombre popular del reglamento que regula los sistemas informáticos de facturación. No cambia
        lo que tiene que decir una factura, sino cómo se genera: el programa debe guardar cada factura de forma que
        no se pueda alterar ni borrar sin dejar rastro, encadenarla con la anterior y añadir un código QR que
        cualquier cliente puede comprobar.
      </p>
      <p>
        El programa puede funcionar de dos maneras. En la modalidad VeriFactu, envía cada factura a la Agencia
        Tributaria en el momento en que se emite. En la otra modalidad, guarda los registros con firma electrónica y
        los pone a disposición de Hacienda si los pide. La primera es la más sencilla para un autónomo.
      </p>

      <h3>A quién afecta</h3>
      <p>
        A los contribuyentes del Impuesto sobre Sociedades, a los autónomos en el IRPF que facturan con un programa y
        a los no residentes con establecimiento permanente. Quedan fuera quienes ya llevan sus libros de IVA por el
        Suministro Inmediato de Información, el SII.
      </p>
      <p>
        Si hoy facturas con una hoja de cálculo o un procesador de texto, conviene que te cambies antes de tu fecha:
        no generan los registros que exige el reglamento.
      </p>

      <h3>El retraso a 2028 ya es firme</h3>
      <p>
        El calendario inicial preveía julio de 2025; el Real Decreto 254/2025 lo aplazó a 2026 y el Real Decreto-ley 15/2025 lo llevó al 1 de enero de 2027 para las
        sociedades y al 1 de julio de 2027 para los autónomos. El Real Decreto-ley 43/2026, de 24 de noviembre,
        publicado en el BOE el 25 de noviembre y en vigor desde el día siguiente, fija una sola fecha para todos: los
        programas de facturación tienen que cumplir el reglamento antes del 6 de octubre de 2028.
      </p>
      <p>
        Como todo real decreto-ley, tenía que convalidarlo el Congreso en 30 días. Con las Cortes disueltas por las
        elecciones, lo hizo la Diputación Permanente el 22 de diciembre de 2026, con 36 votos a favor y 6 en contra.
        Las fechas de 2027 ya no se aplican.
      </p>
      <p>
        La nueva fecha coincide con la de la factura electrónica entre empresas, de la que hablamos abajo. Así, la
        mayoría de autónomos y pymes harán un solo cambio de programa para las dos obligaciones.
      </p>

      <h2>Factura electrónica entre empresas: la Ley Crea y Crece</h2>
      <p>
        La segunda obligación viene de la Ley 18/2022, conocida como Ley Crea y Crece. Cuando vendes a otra empresa
        o a otro autónomo, la factura deberá emitirse y recibirse en un formato electrónico estructurado, no en PDF.
        Además, habrá que informar de cuándo se paga cada factura, para medir los plazos de pago y combatir la
        morosidad.
      </p>
      <p>
        El reglamento se aprobó con el Real Decreto 238/2026. La orden ministerial que fija los detalles técnicos se
        publicó en el BOE el 5 de octubre de 2026 y entró en vigor al día siguiente. Desde ahí cuentan los plazos:
      </p>
      <ul>
        <li>
          <strong>Empresas con más de 8 millones de euros</strong> de volumen de operaciones: 6 de octubre de 2027.
        </li>
        <li>
          <strong>El resto de empresas y los autónomos</strong>: 6 de octubre de 2028.
        </li>
        <li>
          <strong>Informar del estado de las facturas</strong>, para personas físicas con menos de 8 millones: 6 de
          octubre de 2029.
        </li>
      </ul>
      <p>
        Las facturas a particulares no entran en esta obligación. Si solo trabajas con consumidores finales, te
        afecta VeriFactu, pero no la factura electrónica entre empresas. Para la mayoría de autónomos y pymes, las dos
        obligaciones llegan a la vez, en octubre de 2028.
      </p>

      <h2>Qué hacer ahora</h2>
      <ol>
        <li>
          <strong>Elige un programa adaptado.</strong> Pregunta a tu proveedor si ya cumple el reglamento y si
          incluye la modalidad VeriFactu. Muchos programas ya lo ofrecen, también
          algunos <Link href="/guias/programas-facturacion-gratis-autonomos/">gratis</Link>.
        </li>
        <li>
          <strong>No lo dejes para septiembre de 2028.</strong> Cambiar de programa a mitad de un trimestre
          complica la numeración y los libros. Lo más limpio es empezar un 1 de enero o al comienzo de un trimestre,
          por ejemplo el 1 de julio de 2028.
        </li>
        <li>
          <strong>Revisa tus series de facturas.</strong> Facturas rectificativas, abonos y facturas simplificadas
          deben tener su propia serie bien configurada.
        </li>
        <li>
          <strong>Piensa ya en la factura electrónica.</strong> Si tu programa nuevo también emite en formato
          estructurado, harás un solo cambio para las dos obligaciones.
        </li>
      </ol>
    </Articulo>
  );
}
