import type { Metadata } from "next";
import Link from "next/link";
import { Articulo } from "@/components/Articulo";

export const metadata: Metadata = {
  title: "Cierre del año para autónomos: qué hacer antes del 31 de diciembre",
  description:
    "Lo que un autónomo puede revisar antes del 31 de diciembre para pagar lo justo: facturas, gastos, plan de pensiones, base de cotización y plazos de enero.",
  alternates: { canonical: "/guias/cierre-del-ano-autonomos/" },
};

export default function CierreAnoAutonomos() {
  return (
    <Articulo
      slug="cierre-del-ano-autonomos"
      resumen="Antes del 31 de diciembre conviene revisar cuatro cosas: que las facturas y los gastos de diciembre estén en el año que toca, si te compensa aportar a un plan de pensiones (hasta 1.500 €, o 5.750 € con un plan para autónomos), si tu base de cotización encaja con lo que has ganado y qué donativos quieres hacer. En enero llegan el 303, el 130 y el 390, hasta el 1 de febrero de 2027."
      titulo="Cierre del año para autónomos: qué hacer antes del 31 de diciembre"
      entradilla="Lo que hagas o dejes de hacer en las últimas semanas del año se nota en la Renta de 2026 y en la cuota de autónomos. No se trata de gastar por gastar, sino de que nada se quede en el año equivocado y de aprovechar lo que la ley permite."
      tema="Autónomos"
      fecha="diciembre de 2026"
      cta={{
        titulo: "Cerramos tu año contigo",
        texto: "Antes del cuarto trimestre te llamamos, repasamos ingresos, gastos y cotización, y te decimos cuánto vas a pagar en enero y en la Renta.",
        href: "/empezar/?plan=autonomo",
        boton: "Mira tu precio",
      }}
      fuentes={[
        { nombre: "Ley 35/2006 del IRPF, artículos 14, 28, 30, 51 y 52 (BOE)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764" },
        { nombre: "Ley 27/2014 del Impuesto sobre Sociedades, artículo 103: libertad de amortización de elementos de poco valor (BOE)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2014-12328" },
        { nombre: "Real Decreto 1619/2012, artículo 11: plazo para expedir facturas (BOE)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2012-14696" },
        { nombre: "Ley 49/2002, artículo 19: deducción por donativos (BOE)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2002-25039" },
        { nombre: "Seguridad Social: cambio de base de cotización de los autónomos", url: "https://portal.seg-social.gob.es/wps/portal/importass/importass/tramites/cambioBaseCotizacion" },
      ]}
      preguntas={[
        {
          p: "Si emito una factura el 31 de diciembre y me la pagan en enero, ¿a qué año va?",
          r: "A 2026. En el IRPF de los autónomos en estimación directa los ingresos cuentan cuando se devengan, es decir, cuando haces el trabajo, no cuando cobras. En el IVA, igual: va al 303 del cuarto trimestre aunque no la hayas cobrado.",
        },
        {
          p: "¿Me compensa comprar un ordenador en diciembre para pagar menos?",
          r: "Solo si lo ibas a comprar igualmente. Si cuesta más de 300 €, este año solo deduces la parte de amortización de los días que lo has usado. Si cada elemento vale 300 € o menos, puedes deducirlo entero, hasta 25.000 € al año. En ningún caso ahorras más de lo que gastas: como mucho, recuperas tu tipo de IRPF.",
        },
        {
          p: "¿Cuánto puedo aportar a un plan de pensiones como autónomo?",
          r: "Hasta 1.500 € al año a un plan individual, y hasta 4.250 € más a un plan de empleo simplificado para autónomos: 5.750 € en total, con el límite del 30 % de tus rendimientos netos. Lo que aportes antes del 31 de diciembre reduce tu base imponible de 2026.",
        },
        {
          p: "¿Puedo cambiar ya mi base de cotización para 2027?",
          r: "Sí. Puedes cambiarla hasta seis veces al año, y lo que pidas entre el 1 de noviembre y el 31 de diciembre se aplica desde el 1 de enero. Conviene hacerlo si tus ingresos de 2027 van a ser muy distintos de los de este año.",
        },
      ]}
    >
      <h2>Lo esencial, en una tabla</h2>
      <div className="tabla-scroll" tabIndex={0}>
        <table className="tabla tabla-guia">
          <thead>
            <tr>
              <th scope="col">Qué revisar</th>
              <th scope="col">Hasta cuándo</th>
              <th scope="col">Por qué</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Facturas y gastos de diciembre</th>
              <td>31 de diciembre</td>
              <td>Van al cuarto trimestre y a la Renta de 2026</td>
            </tr>
            <tr>
              <th scope="row">Plan de pensiones</th>
              <td>31 de diciembre</td>
              <td>Reduce la base imponible de 2026</td>
            </tr>
            <tr>
              <th scope="row">Donativos</th>
              <td>31 de diciembre</td>
              <td>Deducción del 80 % de los primeros 250 €</td>
            </tr>
            <tr>
              <th scope="row">Base de cotización de 2027</th>
              <td>31 de diciembre para aplicarla en enero</td>
              <td>Evita una regularización grande después</td>
            </tr>
            <tr>
              <th scope="row">Pérdidas de inversiones</th>
              <td>31 de diciembre</td>
              <td>Se compensan con las ganancias del año</td>
            </tr>
            <tr>
              <th scope="row">Modelos 303, 130 y 390</th>
              <td>1 de febrero de 2027, o 27 de enero si domicilias</td>
              <td>Cuarto trimestre y resumen anual del IVA</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Que cada factura vaya a su año</h2>
      <p>
        En el IRPF y en el IVA manda la fecha en que haces el trabajo o entregas el producto, no la del cobro. Lo que
        prestes en diciembre va a 2026 aunque te lo paguen en febrero. Si tu cliente es una empresa o un autónomo, puedes
        expedir la factura hasta el 15 de enero, pero con fecha de la operación y dentro del cuarto trimestre.
      </p>
      <p>
        Al revés, si cobras en diciembre un trabajo que harás en 2027, ese anticipo ya lleva IVA ahora. Revisa también
        que no te falte ninguna factura de gastos: pídelas a tus proveedores antes de que cierren su año.
      </p>

      <h2>Gastos y amortizaciones, sin gastar por gastar</h2>
      <p>
        Comprar algo que necesitas en diciembre en vez de en enero adelanta la deducción un año, pero no la aumenta. Si
        el bien dura años, como un ordenador o un mueble, se deduce poco a poco con la amortización. La excepción son los
        elementos nuevos que valen 300 € o menos cada uno: se pueden deducir enteros en el año, hasta 25.000 €. Lo
        explicamos con más detalle en{" "}
        <Link href="/guias/gastos-deducibles-autonomos/">Gastos deducibles de autónomos</Link>.
      </p>
      <p>
        Por ejemplo, si tu tipo marginal de IRPF es el 30 %, comprar en diciembre una impresora de 250 €
        que ibas a comprar en enero te ahorra 75 € en la Renta de 2026. Comprarla sin necesitarla te cuesta 175 €.
      </p>

      <h2>Plan de pensiones: hasta 1.500&nbsp;€ o 5.750&nbsp;€</h2>
      <p>
        Lo que aportes a un plan de pensiones antes del 31 de diciembre se resta de tu base imponible de 2026. El límite
        general es de 1.500 € al año. Los autónomos pueden aportar hasta 4.250 € más a un plan de empleo simplificado para
        trabajadores por cuenta propia, en total 5.750 €, sin pasar del 30 % de sus rendimientos netos.
      </p>
      <p>
        Lo que te ahorras depende de tu tipo marginal: con un 30 %, aportar 1.500 € reduce la Renta en unos 450 €. Pero el
        dinero queda inmovilizado y tributará como rendimiento del trabajo cuando lo rescates. No es un regalo, es un
        aplazamiento, y compensa más cuanto más alto es tu tipo hoy.
      </p>

      <h2>Tu base de cotización, antes de que la regularicen</h2>
      <p>
        La cuota de autónomos se calcula sobre lo que prevés ganar, y después la Seguridad Social la regulariza con tus
        rendimientos reales. Si en 2026 has ganado bastante más de lo que declaraste al elegir el tramo, te reclamará la
        diferencia; si has ganado menos, te devolverá. Lo vemos en{" "}
        <Link href="/guias/cuota-autonomos-2027/">Cuota de autónomos en 2027</Link>, con nuestra{" "}
        <Link href="/calculadora-cuota-autonomos/">calculadora de la cuota</Link>.
      </p>
      <p>
        Para 2027 puedes cambiar de base hasta seis veces al año. Lo que pidas hasta el 31 de diciembre se aplica desde
        el 1 de enero.
      </p>

      <h2>Donativos: el 80&nbsp;% de los primeros 250&nbsp;€</h2>
      <p>
        Los donativos a ONG acogidas a la Ley 49/2002 no son un gasto de la actividad, pero dan una deducción en la Renta:
        el 80 % de los primeros 250 € y el 40 % del resto, o el 45 % si llevas tres años o más donando a la misma entidad
        al menos lo mismo. Donar 250 € antes del 31 de diciembre te devuelve 200 € en la Renta de 2026. Tu comunidad puede
        tener además su propia deducción.
      </p>

      <h2>Si además inviertes</h2>
      <p>
        Las ganancias y pérdidas de acciones, fondos o criptomonedas que realices hasta el 31 de diciembre se compensan
        entre sí en la Renta de 2026. Si llevas ganancias, mira si tienes pérdidas latentes, y recuerda que las pérdidas de
        2022 que no hayas usado caducan este año. Lo contamos en{" "}
        <Link href="/guias/vender-criptomonedas-fin-de-ano/">Vender criptomonedas antes del 31 de diciembre</Link>.
      </p>

      <h2>Los plazos de enero</h2>
      <ul>
        <li>
          <strong>Hasta el 20 de enero:</strong> modelos 111 y 115 del cuarto trimestre, si tienes trabajadores, pagas
          facturas con retención o alquilas un local.
        </li>
        <li>
          <strong>Hasta el 1 de febrero de 2027:</strong> modelos 303 y 130 del cuarto trimestre, el 390 con el resumen
          del IVA del año, y el 190 y el 180 si presentaste el 111 o el 115. El 30 de enero cae en sábado.
          Si domicilias el pago, el 303 y el 130 se presentan hasta el 27 de enero.
        </li>
        <li>
          <strong>Hasta el 1 de marzo:</strong> el 347, si con un mismo cliente o proveedor pasaste de 3.005,06 € en el
          año. Ver la <Link href="/guias/modelo-347/">guía del 347</Link>.
        </li>
      </ul>
      <p>
        Todas las fechas del año, para descargar en tu calendario, están en el{" "}
        <Link href="/guias/calendario-fiscal-autonomos-2027/">calendario fiscal de 2027</Link>.
      </p>

      <h2>Errores que vemos al cerrar el año</h2>
      <ul>
        <li>Dejar facturas de diciembre para enero «porque no se han cobrado». Van al trimestre en que se hizo el trabajo.</li>
        <li>Comprar equipos en diciembre solo para deducir, sin necesitarlos.</li>
        <li>Aportar al plan de pensiones más del límite: el exceso no reduce la base este año.</li>
        <li>No revisar el tramo de cotización y llevarse una regularización de varios cientos de euros.</li>
        <li>Olvidar el 390 en enero: aunque los cuatro 303 estén bien, hay que presentarlo.</li>
      </ul>
      <p>
        Si el BOE publica antes de fin de año cambios que afecten a 2027, los añadiremos aquí. Mientras una norma no sea
        definitiva, no la damos por hecha.
      </p>
    </Articulo>
  );
}
