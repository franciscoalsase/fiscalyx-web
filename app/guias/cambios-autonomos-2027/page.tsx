import type { Metadata } from "next";
import Link from "next/link";
import { Articulo } from "@/components/Articulo";

export const metadata: Metadata = {
  title: "Cambios para autónomos en 2027: IVA, IRPF y cuota",
  description:
    "IVA anual hasta 85.000 €, modelo 130 al 19 %, cuota con la tabla de 2027 y VeriFactu en 2028: qué cambia para los autónomos y qué hay que pedir en marzo.",
  alternates: { canonical: "/guias/cambios-autonomos-2027/" },
};

const cambios: [string, string, string][] = [
  ["Pago a cuenta del IRPF (modelo 130)", "20 %", "19 % si facturaste menos de 250.000 €. Y puede que no tengas que presentarlo"],
  ["IVA", "Cuatro modelos 303 al año", "Una sola declaración al año, si la pides y no pasas de 85.000 €"],
  ["Cuota mínima de autónomos", "De 205,88 € a 607,35 € al mes", "De 206,53 € a 609,28 € al mes"],
  ["Tarifa plana", "88,64 € al mes", "Unos 89,51 € al mes"],
  ["Gastos sin factura", "10 %, hasta 3.000 €", "5 %, hasta 2.000 €, si no se prorroga"],
  ["VeriFactu", "Previsto para julio de 2027", "Se retrasa al 6 de octubre de 2028"],
];

const fechas: [string, string][] = [
  ["Hasta el 31 de diciembre de 2026", "Renunciar a módulos o volver a ellos para 2027."],
  ["Hasta el 1 de febrero de 2027", "Presentar el 130 del cuarto trimestre de 2026, aún al 20 %, pero ya con el 10 % de gastos sin factura."],
  ["Del 1 al 31 de marzo de 2027", "Pedir, si te conviene, el IVA anual o el pago del IRPF por domiciliación. Los dos valen desde enero."],
  ["Del 1 al 20 de abril de 2027", "Primer modelo 130 al 19 % o, si pediste el IVA anual, primer pago a cuenta: se carga el día 20."],
  ["Del 6 de abril al 30 de junio de 2027", "Renta de 2026."],
];

export default function Cambios2027() {
  return (
    <Articulo
      slug="cambios-autonomos-2027"
      resumen="En 2027 el modelo 130 baja del 20 % al 19 % para la mayoría de los autónomos, y quien no pasa de 85.000 € puede elegir declarar el IVA una sola vez al año. La cuota sube entre 0,65 € y 1,93 € al mes. VeriFactu se retrasa a octubre de 2028. Lo único que tienes que decidir tú es en marzo."
      titulo="Qué cambia para los autónomos en 2027"
      entradilla="El Congreso convalidó el 22 de diciembre los dos decretos que fijan las reglas de 2027. Esto es lo que cambia en tu IVA, tu IRPF y tu cuota, y las fechas en las que tienes que decidir algo."
      tema="Autónomos"
      fecha="diciembre de 2026"
      cta={{
        titulo: "¿Te conviene el IVA anual?",
        texto: "Lo calculamos con tus cifras de 2026 y, si te sale a cuenta, lo pedimos por ti en marzo.",
        href: "/empezar/?plan=autonomo",
        boton: "Mira tu precio",
      }}
      fuentes={[
        { nombre: "Agencia Tributaria: novedades tributarias del Real Decreto-ley 43/2026 (PDF)", url: "https://sede.agenciatributaria.gob.es/static_files/Sede/Actualidad/Novedades/2026/BOLINFORM_RDL_43_2026.pdf" },
        { nombre: "Real Decreto-ley 43/2026, de 24 de noviembre (BOE)", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24701" },
        { nombre: "Real Decreto-ley 46/2026, de 15 de diciembre: cotización en 2027 (BOE)", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-26373" },
        { nombre: "Agencia Tributaria: calendario de 2027, hasta el 1 de febrero", url: "https://sede.agenciatributaria.gob.es/Sede/ayuda/calendario-contribuyente/calendario-contribuyente-2027/calendario-anual/febrero/hasta-1-febrero.html" },
        { nombre: "Agencia Tributaria: calendario de 2027, campaña de la Renta", url: "https://sede.agenciatributaria.gob.es/Sede/ayuda/calendario-contribuyente/calendario-contribuyente-2027/calendario-anual/abril/6-abril-hasta-30-junio.html" },
      ]}
      preguntas={[
        {
          p: "¿Con el IVA anual dejo de cobrar IVA a mis clientes?",
          r: "No. Tus facturas siguen llevando IVA y sigues deduciendo el de tus gastos. Lo que cambia es que lo declaras una vez al año, en enero, con tres pagos a cuenta por el camino. La franquicia, que permitiría no cobrar IVA, sigue sin aplicarse en España.",
        },
        {
          p: "¿Qué pasa si paso de 85.000 € a mitad de año?",
          r: "Ese año sigues con el IVA anual hasta el final. Quedas fuera desde el 1 de enero siguiente y vuelves al modelo 303 de cada trimestre.",
        },
        {
          p: "Me doy de alta en 2027. ¿Puedo pedir el IVA anual?",
          r: "Sí, en la propia declaración de alta. Como no tienes un año anterior, los tres pagos a cuenta son de cero euros y pagas todo el IVA del año en enero. Conviene que lo vayas apartando.",
        },
        {
          p: "¿El modelo 130 del cuarto trimestre de 2026 ya va al 19 %?",
          r: "No. Se presenta en enero de 2027, pero corresponde a 2026 y se calcula al 20 %. El primero al 19 % es el de abril.",
        },
      ]}
    >
      <h2>Lo que cambia, de un vistazo</h2>
      <div className="tabla-scroll" tabIndex={0}>
        <table className="tabla tabla-guia">
          <thead>
            <tr>
              <th scope="col">Qué</th>
              <th scope="col">En 2026</th>
              <th scope="col">En 2027</th>
            </tr>
          </thead>
          <tbody>
            {cambios.map(([q, a, b]) => (
              <tr key={q}>
                <th scope="row">{q}</th>
                <td>{a}</td>
                <td>{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>IVA una vez al año: cómo funciona</h2>
      <p>
        Puedes pedirlo si eres persona física, o una comunidad de bienes formada solo por personas físicas, y tu volumen
        de operaciones de 2026 no pasó de 85.000 €. No pueden pedirlo las sociedades limitadas, ni quien está en el
        régimen simplificado o en el criterio de caja.
      </p>
      <p>
        En lugar de cuatro modelos 303 presentas una declaración en enero. Durante el año, Hacienda te carga en cuenta
        tres pagos, el 20 de abril, el 20 de julio y el 20 de octubre. Cada uno es una cuarta parte del IVA que pagaste
        el año anterior.
      </p>
      <p>
        <strong>Un ejemplo.</strong> En 2026 tus cuatro 303 sumaron 4.000 € a pagar. En 2027 te cargan tres pagos de
        1.000 €. En enero de 2028 haces la cuenta de verdad: si te salen 4.600 €, pagas los 1.600 € que faltan; si te
        salen 2.500 €, te devuelven 500 € o los compensas.
      </p>

      <h3>Cuándo te conviene y cuándo no</h3>
      <ul>
        <li>
          <strong>Puede convenirte</strong> si facturas más o menos lo mismo cada año y quieres quitarte papeleo, o si
          creces: pagas menos durante el año y ajustas en enero. Eso sí, aparta la diferencia.
        </li>
        <li>
          <strong>No suele convenirte</strong> si vas a facturar menos que en 2026, porque adelantas IVA de más y no lo
          recuperas hasta enero, o si vas a hacer una compra grande y quieres descontar ese IVA cuanto antes.
        </li>
      </ul>
      <p>
        Dos detalles antes de decidir: esos pagos no se pueden aplazar ni fraccionar, y si luego renuncias, no puedes
        volver en tres años.
      </p>

      <h2>El modelo 130 baja, y a veces desaparece</h2>
      <p>Hacienda mira tu Renta de 2025, la última presentada antes de abril de 2027. Según lo que diga:</p>
      <ul>
        <li>
          <strong>Facturaste menos de 250.000 €</strong>, o no tenías actividad: pagas el 19 % en vez del 20 %. Con un
          beneficio de 6.000 € en el trimestre, son 1.140 € en lugar de 1.200 €.
        </li>
        <li>
          <strong>Facturaste menos de 85.000 € y te devolvieron todo lo adelantado</strong>: dejas de presentar el 130.
        </li>
        <li>
          <strong>Te devolvieron todo o parte</strong> y no pasaste de 250.000 €: puedes pedir en marzo que te carguen un
          importe fijo cada trimestre, calculado con esa Renta, sin presentar el modelo.
        </li>
      </ul>
      <p>
        Pagar menos a cuenta no baja el impuesto: lo que no adelantas ahora lo pagas en la Renta. Los detalles están en{" "}
        <Link href="/guias/modelo-130-retenciones/">Modelo 130 y retenciones</Link>.
      </p>

      <h2>La cuota sube, pero poco</h2>
      <p>
        Los tramos y las bases no cambian. Sube una décima el mecanismo de equidad intergeneracional, y con él la cuota
        mínima, entre 0,65 € y 1,93 € al mes según tu tramo. A quien sí le sube más es al autónomo societario: unos 25 €
        al mes, a falta de que se publique la orden definitiva. Tienes los quince tramos en{" "}
        <Link href="/guias/cuota-autonomos-2027/">Cuota de autónomos en 2027</Link> y puedes calcular la tuya con la{" "}
        <Link href="/calculadora-cuota-autonomos/">calculadora</Link>.
      </p>

      <h2>Los gastos sin factura, solo en 2026</h2>
      <p>
        El 10 % de gastos de difícil justificación, con un máximo de 3.000 €, vale para la Renta de 2026. Si nadie lo
        prorroga, en 2027 vuelve al 5 % y 2.000 €. Lo explicamos en{" "}
        <Link href="/guias/gastos-deducibles-autonomos/">Gastos deducibles de autónomos</Link>.
      </p>

      <h2>Lo que se queda como estaba</h2>
      <ul>
        <li>
          <strong>Módulos</strong>: siguen los límites de 250.000 € de ingresos y de compras, y 125.000 € facturados a
          otras empresas.
        </li>
        <li>
          <strong>Facturas</strong>: hasta el 6 de octubre de 2028 no te obligan a usar un programa adaptado a VeriFactu.
          Ver <Link href="/guias/factura-electronica-verifactu/">VeriFactu: qué fecha te toca</Link>.
        </li>
      </ul>

      <h2>Qué tienes que hacer y cuándo</h2>
      <div className="tabla-scroll" tabIndex={0}>
        <table className="tabla tabla-guia">
          <thead>
            <tr>
              <th scope="col">Fecha</th>
              <th scope="col">Qué</th>
            </tr>
          </thead>
          <tbody>
            {fechas.map(([f, q]) => (
              <tr key={f}>
                <th scope="row">{f}</th>
                <td>{q}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        El resto de plazos, con el calendario para el móvil, en{" "}
        <Link href="/guias/calendario-fiscal-autonomos-2027/">Calendario fiscal de 2027</Link>.
      </p>
    </Articulo>
  );
}
