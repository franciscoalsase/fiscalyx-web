import type { Metadata } from "next";
import Link from "next/link";
import { Articulo } from "@/components/Articulo";
import plazos from "@/lib/plazos-2027.json";

export const metadata: Metadata = {
  title: "Calendario fiscal 2027 para autónomos y SL",
  description:
    "Todos los plazos de 2027 de autónomos y sociedades: 303, 130, 111, 115, 390, 347, 721, 200 y 202. Descárgalo en tu calendario con aviso 5 días antes.",
  alternates: { canonical: "/guias/calendario-fiscal-autonomos-2027/" },
};

const autonomo = plazos.filter((p) => p.para.includes("autonomo"));
const sociedad = plazos.filter((p) => p.para.includes("sociedad") && !p.para.includes("autonomo"));

export default function Calendario2027() {
  return (
    <Articulo
      slug="calendario-fiscal-autonomos-2027"
      titulo="Calendario fiscal de 2027"
      entradilla="Todos los plazos de 2027 para autónomos y sociedades limitadas, mes a mes, y un calendario para descargar en el móvil con aviso cinco días antes de cada uno."
      tema="Autónomos"
      fecha="diciembre de 2026"
      cta={{
        titulo: "Que los plazos sean cosa nuestra",
        texto: "Te avisamos antes de cada uno, te llamamos para revisar las cifras y presentamos los modelos. Por una cuota fija y sin permanencia.",
        href: "/empezar/",
        boton: "Mira tu precio",
      }}
      fuentes={[
        { nombre: "Real Decreto-ley 43/2026: IVA anual y pagos fraccionados desde 2027 (BOE)", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24701" },
        { nombre: "Agencia Tributaria: calendario del contribuyente", url: "https://sede.agenciatributaria.gob.es/Sede/ayuda/calendario-contribuyente.html" },
        { nombre: "Reglamento del IRPF, artículo 110: plazos de los pagos fraccionados", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2007-6820" },
        { nombre: "Reglamento del IVA, artículo 71: plazos de las autoliquidaciones", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1992-28925" },
      ]}
    >
      <h2>La regla general</h2>
      <p>
        Los trimestrales se presentan del 1 al 20 del mes siguiente al trimestre: abril, julio y octubre. El cuarto
        trimestre es la excepción: se presenta en enero, el 111 y el 115 hasta el día 20, y el 303 y el 130 hasta el 30.
      </p>
      <p>
        Cuando el último día cae en sábado, domingo o festivo, el plazo se alarga al siguiente día hábil. En 2027 pasa
        justo en enero: el 30 es sábado y el 31 es domingo, así que los modelos 303, 130, 390, 190 y 180 pueden
        presentarse hasta el lunes 1 de febrero. Lo que conviene revisar antes de que acabe el año está en{" "}
        <Link href="/guias/cierre-del-ano-autonomos/">Cierre del año para autónomos</Link>.
      </p>

      <h2>Llévalo en tu calendario</h2>
      <p>
        Descarga el calendario y ábrelo: se añade a Google Calendar, Outlook o el calendario del iPhone con cada plazo
        en su último día y un aviso cinco días antes. Si cambia alguna fecha, lo actualizamos aquí.
      </p>
      <div className="descargas-calendario">
        <a className="boton boton-principal" href="/calendario-fiscal-2027-autonomos.ics" download>
          Calendario de autónomo
        </a>
        <a className="boton boton-secundario" href="/calendario-fiscal-2027-sociedades.ics" download>
          Calendario de sociedad
        </a>
      </div>
      <p className="nota-tabla">
        En Google Calendar, desde el ordenador: Configuración, Importar y exportar, y eliges el archivo. En el iPhone y
        en Outlook basta con abrirlo.
      </p>

      <h2>Todos los plazos de 2027 para autónomos</h2>
      <div className="tabla-scroll" tabIndex={0}>
        <table className="tabla tabla-guia">
          <thead>
            <tr>
              <th scope="col">Plazo</th>
              <th scope="col">Qué se presenta</th>
            </tr>
          </thead>
          <tbody>
            {autonomo.map((p, i) => (
              <tr key={i}>
                <th scope="row">{p.cuando}</th>
                <td>
                  <strong>{p.titulo}.</strong> {p.texto}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="nota-tabla">
        Fechas calculadas con las reglas generales y revisadas el 23 de diciembre de 2026, con el calendario de 2027 de la
        Agencia Tributaria ya publicado. Si cambia algo, actualizamos esta tabla.
      </p>

      <h2>Dos decisiones para marzo de 2027</h2>
      <p>
        El Real Decreto-ley 43/2026, convalidado el 22 de diciembre de 2026, abre durante marzo de 2027 dos opciones
        con efectos desde el 1 de enero, que se piden con una declaración censal. A quién le conviene cada una lo contamos en{" "}
        <Link href="/guias/cambios-autonomos-2027/">Qué cambia para los autónomos en 2027</Link>:
      </p>
      <ul>
        <li>
          <strong>IVA anual.</strong> Si eres persona física y tu volumen de operaciones de 2026 no pasó de 85.000 €,
          puedes presentar una sola declaración de IVA al año. En abril, julio y octubre se carga en tu cuenta un pago
          a cuenta de una cuarta parte del IVA del año anterior; si no hubo resultado a ingresar o empiezas ahora, ese
          pago es cero. No pueden elegirlo quienes están en módulos o en criterio de caja.
        </li>
        <li>
          <strong>Pagos fraccionados del IRPF por domiciliación.</strong> Si en tu última Renta te devolvieron todo o
          parte de lo adelantado, puedes pagar cada trimestre una cuarta parte de la cuota del último año, sin
          presentar el 130. Si no lo eliges, el 130 baja al 19 % cuando facturaste menos de 250.000 €. Lo explicamos en
          la <Link href="/guias/modelo-130-retenciones/">guía del 130</Link>.
        </li>
      </ul>
      <p>
        Si quieres renunciar a módulos o al régimen simplificado del IVA para 2027, el plazo acaba el 31 de diciembre
        de 2026.
      </p>

      <h2>Si tienes una sociedad limitada</h2>
      <p>
        La sociedad presenta el IVA y las retenciones en los mismos plazos que un autónomo, pero no el modelo 130. A
        cambio, tiene sus propias fechas:
      </p>
      <div className="tabla-scroll" tabIndex={0}>
        <table className="tabla tabla-guia">
          <thead>
            <tr>
              <th scope="col">Plazo</th>
              <th scope="col">Qué se presenta</th>
            </tr>
          </thead>
          <tbody>
            {sociedad.map((p, i) => (
              <tr key={i}>
                <th scope="row">{p.cuando}</th>
                <td>
                  <strong>{p.titulo}.</strong> {p.texto}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Las fechas de las cuentas anuales, con lo que pasa si no se depositan, están en la{" "}
        <Link href="/guias/cuentas-anuales-sociedad/">guía de cuentas anuales</Link>.{" "}
        Para una pyme, el modelo 202 solo se presenta cuando sale cantidad a pagar, y eso ocurre si el último Impuesto
        sobre Sociedades salió a pagar. Una sociedad recién creada no lo paga en su primer año.
      </p>

      <h2>Si pagas por domiciliación</h2>
      <p>
        Hay que presentar antes: en 2027, el 303 y el 130 se domicilian hasta el <strong>27 de enero</strong>, el{" "}
        <strong>15 de abril</strong>, el <strong>15 de julio</strong> y el <strong>15 de octubre</strong>, según los{" "}
        <a href="https://sede.agenciatributaria.gob.es/Sede/ayuda/calendario-contribuyente/calendario-contribuyente-2027/plazos-presentacion-autoliquidaciones-domiciliacion-bancaria.html">plazos
        de la Agencia Tributaria</a>. El cargo llega a tu cuenta el último día del plazo general. Si no domicilias,
        puedes presentar hasta ese día y pagar con el número de referencia del banco.
      </p>

      <h2>Qué modelos te tocan</h2>
      <ul>
        <li>
          <strong>303 (IVA)</strong>: casi todos los autónomos, salvo actividades exentas como la sanidad o la
          formación reglada. Te lo explicamos en la <Link href="/guias/modelo-303-iva-trimestral/">guía del 303</Link>.
        </li>
        <li>
          <strong>130 (IRPF)</strong>: autónomos en estimación directa, salvo que más del 70 % de tus ingresos ya
          lleven retención, como pasa a muchos profesionales. Más en la{" "}
          <Link href="/guias/modelo-130-retenciones/">guía del 130 y las retenciones</Link>.
        </li>
        <li>
          <strong>111 y 115</strong>: solo si tienes trabajadores, pagas facturas con retención a otros profesionales
          o alquilas un local.
        </li>
        <li>
          <strong>390, 190 y 180</strong>: los resúmenes anuales de los anteriores, en enero.
        </li>
        <li>
          <strong>347</strong>: si con un mismo cliente o proveedor pasaste de 3.005,06 € en el año, en febrero. Los
          detalles, en la <Link href="/guias/modelo-347/">guía del 347</Link>.
        </li>
      </ul>
    </Articulo>
  );
}
