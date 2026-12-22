import type { Metadata } from "next";
import Link from "next/link";
import { Articulo } from "@/components/Articulo";

export const metadata: Metadata = {
  title: "Programas de facturación gratis para autónomos",
  description:
    "Qué programas de facturación son gratis de verdad, hasta cuántas facturas llegan y cuáles cumplen VeriFactu, con los límites comprobados en diciembre de 2026.",
  alternates: { canonical: "/guias/programas-facturacion-gratis-autonomos/" },
};

const gratis: [string, string, string, string][] = [
  ["Agencia Tributaria", "Sin tope de facturas. No hace tickets", "Sí", "Sí, con un apoderamiento"],
  ["FacturaDirecta Gratis", "100 facturas al año, 10 clientes y 10 productos", "Sí", "Sí, sin coste"],
  ["Holded Light", "20 facturas al año y 1 usuario", "Sí", "Sí, sin coste"],
  ["Contasimple Básico", "12 documentos al año y 10 clientes", "No lo dice en su página de precios", "Exportación para el gestor, solo 30 días"],
];

const pago: [string, string, string][] = [
  ["TS Facturas Básico", "6,60 € al mes", "Sin tope de facturas, pero hasta 5 clientes"],
  ["Cuéntica Facturación", "9 € al mes (90 € al año)", "Sin tope de facturas ni de usuarios"],
  ["FacturaDirecta Bronce", "12 € al mes", "2.000 facturas al año y 100 clientes"],
  ["TS Facturas Pro", "14 € al mes", "Sin tope de facturas, hasta 50 clientes"],
];

export default function ProgramasGratis() {
  return (
    <Articulo
      slug="programas-facturacion-gratis-autonomos"
      titulo="Programas de facturación gratis para autónomos: hasta dónde llega cada uno"
      entradilla="Se puede facturar sin pagar un programa. Lo que cambia es cuántas facturas te dejan hacer y qué pasa cuando te quedas corto. Hemos mirado los límites en la web de cada uno."
      tema="Autónomos"
      fecha="diciembre de 2026"
      resumen="Si haces pocas facturas y siempre a clientes con nombre y NIF, te vale la aplicación gratuita de Hacienda. Si quieres algo más cómodo, el plan gratis más amplio de los que hemos comparado es el de FacturaDirecta: 100 facturas al año y 10 clientes. Si pasas de ahí, hay programas de pago sin tope de facturas: desde 6,60 € al mes si tienes hasta cinco clientes y desde 9 € si tienes más, sin IVA."
      cta={{
        titulo: "Te dejamos el programa puesto",
        texto: "Con la cuota de autónomo elegimos el programa contigo, ponemos tu logo y hacemos juntos la primera factura. Después entramos nosotros a por las facturas que emites y tú solo nos mandas las de tus gastos.",
        href: "/empezar/?plan=autonomo",
        boton: "Mira tu precio",
      }}
      preguntas={[
        {
          p: "¿Puedo seguir facturando con Excel o Word?",
          r: "Hasta el 6 de octubre de 2028, sí, si tus facturas llevan todos los datos obligatorios y numeración seguida. Desde esa fecha, el programa con el que factures tiene que cumplir el reglamento VeriFactu, y una hoja de cálculo no genera los registros que exige.",
        },
        {
          p: "¿Necesito también un programa de contabilidad?",
          r: "Si tienes gestoría, no: los libros y los impuestos los lleva ella. A ti te basta con un programa para hacer las facturas y un sitio donde guardar las de tus gastos.",
        },
        {
          p: "¿La aplicación de Hacienda ve todo lo que facturo?",
          r: "Sí. Cada factura que haces en ella se envía a la Agencia Tributaria en el momento. Los programas privados que funcionan en la modalidad VeriFactu hacen lo mismo.",
        },
      ]}
      fuentes={[
        { nombre: "Agencia Tributaria: aplicación gratuita de facturación", url: "https://sede.agenciatributaria.gob.es/Sede/ayuda/consultas-informaticas/presentacion-declaraciones-ayuda-tecnica/aplicacion-gratuita-verifactu-aeat.html" },
        { nombre: "FacturaDirecta: planes y precios", url: "https://www.facturadirecta.com/pequenos-negocios/precios/" },
        { nombre: "Holded: planes y precios", url: "https://www.holded.com/es/precios" },
        { nombre: "Contasimple: planes y precios", url: "https://www.contasimple.com/precios/" },
        { nombre: "Cuéntica: planes y precios", url: "https://cuentica.com/precios/" },
        { nombre: "TS Facturas (antes Billin): planes y precios", url: "https://www.billin.net/precios/" },
      ]}
    >
      <h2>Los que son gratis y su límite</h2>
      <div className="tabla-scroll" tabIndex={0}>
        <table className="tabla tabla-guia">
          <thead>
            <tr>
              <th scope="col">Programa</th>
              <th scope="col">Hasta dónde llega gratis</th>
              <th scope="col">VeriFactu</th>
              <th scope="col">Acceso de tu gestoría</th>
            </tr>
          </thead>
          <tbody>
            {gratis.map(([n, l, v, g]) => (
              <tr key={n}>
                <th scope="row">{n}</th>
                <td>{l}</td>
                <td>{v}</td>
                <td>{g}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="nota-tabla">
        Límites publicados en la web de cada programa y consultados el 22 y el 23 de diciembre de 2026. No cobramos comisión de ninguno.
      </p>

      <h2>Cuál te conviene</h2>
      <ul>
        <li>
          <strong>Haces unas pocas facturas al mes, a empresas.</strong> La aplicación de Hacienda. Entras con Cl@ve o
          certificado, no caduca y no tiene tope. A cambio, cada factura se escribe a mano y no puedes llevarte los
          registros a otro programa.
        </li>
        <li>
          <strong>Quieres presupuestos y facturas que se repiten.</strong> FacturaDirecta Gratis. Si llegas a las 100
          facturas, no puedes crear más hasta el 1 de enero o hasta que pases a un plan de pago.
        </li>
        <li>
          <strong>Vendes al público y das tickets.</strong> Ni la aplicación de Hacienda ni 100 facturas al año te van a
          llegar. Mira un programa con caja, que irá con tu forma de cobrar.
        </li>
        <li>
          <strong>Tienes más de 10 clientes.</strong> Es lo que antes se queda corto en los planes gratis. Pasa a la
          tabla siguiente.
        </li>
      </ul>

      <h2>Si te quedas corto: los de pago más baratos</h2>
      <div className="tabla-scroll" tabIndex={0}>
        <table className="tabla tabla-guia">
          <thead>
            <tr>
              <th scope="col">Programa</th>
              <th scope="col">Precio, sin IVA</th>
              <th scope="col">Límite</th>
            </tr>
          </thead>
          <tbody>
            {pago.map(([n, p, l]) => (
              <tr key={n}>
                <th scope="row">{n}</th>
                <td>{p}</td>
                <td>{l}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="nota-tabla">
        Los precios de TS Facturas y FacturaDirecta son con pago anual. Los cuatro incluyen VeriFactu y dejan entrar a tu
        gestoría. El programa es un{" "}
        <Link href="/guias/gastos-deducibles-autonomos/">gasto deducible</Link>.
      </p>

      <h2>Cuatro cosas que mirar antes de elegir</h2>
      <ol>
        <li>
          <strong>Que puedas descargar tus facturas.</strong> Los planes gratis cambian. Guarda una copia en PDF y en Excel
          cada trimestre.
        </li>
        <li>
          <strong>Que tu gestoría pueda entrar.</strong> Te ahorras mandarle las facturas una a una.
        </li>
        <li>
          <strong>Que cumpla VeriFactu.</strong> Será obligatorio desde el 6 de octubre de 2028. Lo explicamos en{" "}
          <Link href="/guias/factura-electronica-verifactu/">VeriFactu y factura electrónica</Link>.
        </li>
        <li>
          <strong>Que puedas empezar en un trimestre limpio.</strong> Cambiar el día 1 de enero, abril, julio u octubre
          evita líos con la numeración.
        </li>
      </ol>
      <p>
        ¿Solo necesitas saber cuánto poner en una factura? Usa la{" "}
        <Link href="/calculadora-factura-autonomo/">calculadora de factura con IVA y retención</Link>.
      </p>
    </Articulo>
  );
}
