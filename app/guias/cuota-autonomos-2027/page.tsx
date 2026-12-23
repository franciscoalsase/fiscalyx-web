import type { Metadata } from "next";
import Link from "next/link";
import { Articulo } from "@/components/Articulo";

export const metadata: Metadata = {
  title: "Cuota de autónomos 2027: tramos y tabla",
  description:
    "Cuánto pagarás de cuota de autónomos en 2027: los 15 tramos por rendimientos, la tarifa plana, la cuota del autónomo societario y la regularización anual.",
  alternates: { canonical: "/guias/cuota-autonomos-2027/" },
};

const tramos: [string, string, string, string, string][] = [
  ["Reducida 1", "Hasta 670 €", "653,59 €", "205,88 €", "206,53 €"],
  ["Reducida 2", "670 € a 900 €", "718,95 €", "226,47 €", "227,19 €"],
  ["Reducida 3", "900 € a 1.166,70 €", "849,67 €", "267,65 €", "268,50 €"],
  ["General 1", "1.166,70 € a 1.300 €", "950,98 €", "299,56 €", "300,51 €"],
  ["General 2", "1.300 € a 1.500 €", "960,78 €", "302,65 €", "303,61 €"],
  ["General 3", "1.500 € a 1.700 €", "960,78 €", "302,65 €", "303,61 €"],
  ["General 4", "1.700 € a 1.850 €", "1.143,79 €", "360,29 €", "361,44 €"],
  ["General 5", "1.850 € a 2.030 €", "1.209,15 €", "380,88 €", "382,09 €"],
  ["General 6", "2.030 € a 2.330 €", "1.274,51 €", "401,47 €", "402,75 €"],
  ["General 7", "2.330 € a 2.760 €", "1.356,21 €", "427,21 €", "428,56 €"],
  ["General 8", "2.760 € a 3.190 €", "1.437,91 €", "452,94 €", "454,38 €"],
  ["General 9", "3.190 € a 3.620 €", "1.519,61 €", "478,68 €", "480,20 €"],
  ["General 10", "3.620 € a 4.050 €", "1.601,31 €", "504,41 €", "506,01 €"],
  ["General 11", "4.050 € a 6.000 €", "1.732,03 €", "545,59 €", "547,32 €"],
  ["General 12", "Más de 6.000 €", "1.928,10 €", "607,35 €", "609,28 €"],
];

export default function CuotaAutonomos2027() {
  return (
    <Articulo
      slug="cuota-autonomos-2027"
      resumen="Tu cuota depende de tu rendimiento neto: se suma lo que ganas en el año, se resta un 7 % de gastos genéricos (un 3 % si eres autónomo societario) y el resultado mensual te sitúa en uno de los 15 tramos. En 2027 la tabla es la misma que en 2026 y la cuota mínima sube entre 0,65 € y 1,93 € al mes: va de 206,53 € a 609,28 €."
      titulo="Cuota de autónomos en 2027: tramos y cómo se calcula"
      entradilla="Desde 2023 la cuota depende de tu rendimiento neto. Aquí tienes la tabla de 2027, ya aprobada, cómo saber en qué tramo estás, cuánto pagan los autónomos societarios y qué pasa cuando la Seguridad Social regulariza el año."
      tema="Autónomos"
      fecha="diciembre de 2026"
      cta={{
        titulo: "¿Estás en el tramo que te toca?",
        texto: "Revisamos tus rendimientos cada trimestre y te avisamos de cuándo conviene cambiar de base, para que la regularización no te pille por sorpresa.",
        href: "/empezar/?plan=autonomo",
        boton: "Mira tu precio",
      }}
      fuentes={[
        { nombre: "Seguridad Social: simulador de cuotas de autónomos", url: "https://portal.seg-social.gob.es/wps/portal/importass/importass/tramites/simuladorRETAPublico/inicio/" },
        { nombre: "Real Decreto-ley 46/2026, de 15 de diciembre: cotización en 2027 (BOE)", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-26373" },
        { nombre: "Wolters Kluwer: cuotas de autónomos en 2027", url: "https://www.wolterskluwer.com/es-es/expert-insights/cuotas-autonomos-2027" },
        { nombre: "Proyecto de orden de cotización para 2027: base mínima del autónomo societario", url: "https://www.hoyaragon.es/bolsillo/seguridad-social-474-euros-cuota-autonomo-societario/20261222083507156352.html" },
        { nombre: "Orden PJC/297/2026, de 30 de marzo: normas de cotización para 2026 (BOE)", url: "https://www.boe.es/buscar/doc.php?id=BOE-A-2026-7296" },
      ]}
    >
      <h2>La tabla de 2027, tramo a tramo</h2>
      <p>
        El Real Decreto-ley 46/2026, publicado en el BOE el 16 de diciembre y convalidado por el Congreso el 22,
        mantiene en 2027 los tramos y las bases mínimas de 2026. Lo que sube es el mecanismo de equidad
        intergeneracional (MEI), del 0,90 % al 1 %, y con él tu cuota. El resto de novedades están en{" "}
        <Link href="/guias/cambios-autonomos-2027/">Qué cambia para los autónomos en 2027</Link>.
      </p>
      <div className="tabla-scroll" tabIndex={0}>
        <table className="tabla tabla-guia">
          <thead>
            <tr>
              <th scope="col">Tramo</th>
              <th scope="col">Rendimientos al mes</th>
              <th scope="col">Cuota mínima 2027</th>
              <th scope="col">En 2026</th>
              <th scope="col">Base mínima</th>
            </tr>
          </thead>
          <tbody>
            {tramos.map(([t, r, b, c, d]) => (
              <tr key={t}>
                <th scope="row">{t}</th>
                <td>{r}</td>
                <td>
                  <strong>{d}</strong>
                </td>
                <td>{c}</td>
                <td>{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        La cuota es el 31,60 % de la base que elijas dentro de tu tramo: un 28,30 % de contingencias comunes, un 1,30 % de
        contingencias profesionales, un 0,90 % de cese de actividad, un 0,10 % de formación profesional y el 1 % del MEI.
        Cotizar por encima de la mínima cuesta más cada mes, pero mejora la baja por enfermedad, el cese de actividad y,
        sobre todo, la jubilación.
      </p>

      <h2>Cómo saber en qué tramo estás</h2>
      <p>
        El tramo depende de tus <strong>rendimientos netos mensuales</strong>, que no son lo mismo que lo que
        facturas. Se calculan así:
      </p>
      <ol>
        <li>Tomas tus ingresos del año y restas tus gastos deducibles, sin contar la propia cuota de autónomos.</li>
        <li>
          A esa cifra le restas un 7 % en concepto de gastos genéricos. Si eres autónomo societario, el descuento es
          del 3 %.
        </li>
        <li>Divides el resultado entre doce.</li>
      </ol>
      <p>
        Por ejemplo, si facturas 40.000 € al año y tienes 8.000 € de gastos, tu rendimiento es de 32.000 €. Tras el
        7 %, quedan 29.760 €, es decir, 2.480 € al mes. Estarías en el tramo 7 de la tabla general.
      </p>
      <p>
        Haz tu cuenta en un minuto con nuestra{" "}
        <Link href="/calculadora-cuota-autonomos/">calculadora de la cuota de autónomos</Link>.
      </p>

      <h2>Si te das de alta por primera vez: la tarifa plana</h2>
      <p>
        Los nuevos autónomos pagan una cuota reducida de 80 € al mes durante los primeros doce meses. En 2027
        no cambia, pero hay que sumarle el MEI: en total, unos 89,51 € al mes (88,64 € en 2026). Si en el primer año tus
        rendimientos netos quedan por debajo del salario mínimo, 18.004 € en 2027, puedes pedir doce meses más.
      </p>
      <p>
        No puedes acogerte si has estado de alta como autónomo en los dos años anteriores, o en los tres anteriores
        si ya disfrutaste de una bonificación.
      </p>

      <h2>El autónomo societario paga más</h2>
      <p>
        Si eres socio y administrador de tu propia sociedad, eres autónomo societario. Tu base no
        puede bajar de la mínima del grupo 7 del régimen general, que sube con el salario mínimo. En 2026 es de
        1.424,40 € y la cuota mínima, de 448,69 € al mes. Para 2027, el proyecto de orden de cotización la sube a
        1.500,33 €, con una cuota mínima de 474,10 € al mes, unos 5.689 € al año. Falta que se publique la orden
        definitiva.
      </p>
      <p>
        Es uno de los costes que hay que tener en cuenta antes de pasar de autónomo a sociedad. Lo explicamos con
        números en{" "}
        <Link href="/guias/autonomo-o-sociedad/">¿Autónomo o sociedad limitada?</Link> y puedes probar tu caso en
        nuestra <Link href="/calculadora-autonomo-o-sociedad/">calculadora de autónomo o sociedad</Link>.
      </p>

      <h2>La regularización: cuándo te devuelven o te reclaman</h2>
      <p>
        Durante el año cotizas por una previsión. Cuando Hacienda tiene tu Renta, la Seguridad Social compara lo que
        cotizaste con lo que te correspondía según tus rendimientos reales:
      </p>
      <ul>
        <li>
          <strong>Si cotizaste de menos</strong>, te reclama la diferencia. Si la pagas en plazo, no hay recargo.
        </li>
        <li>
          <strong>Si cotizaste de más</strong>, te devuelve la diferencia de oficio, normalmente en la primavera
          del segundo año.
        </li>
      </ul>
      <p>
        Puedes cambiar de base hasta seis veces al año. Si ves a mitad de año que vas a ganar mucho más o mucho menos
        de lo previsto, cambiarla a tiempo evita un pago grande de golpe.
      </p>

      <h2>La cuota es gasto deducible</h2>
      <p>
        Lo que pagas a la Seguridad Social como autónomo resta en tu IRPF como gasto de la actividad. Por eso, en el
        pago trimestral del Modelo 130 y en la Renta, la cuota reduce lo que pagas de impuesto.
      </p>
    </Articulo>
  );
}
