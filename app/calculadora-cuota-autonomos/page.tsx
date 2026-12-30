import type { Metadata } from "next";
import Link from "next/link";
import { Cabecera } from "@/components/Cabecera";
import { Pie } from "@/components/Pie";
import { TRAMOS, scriptCuota } from "@/components/CalculadoraCuota";

export const metadata: Metadata = {
  title: "Calculadora de la cuota de autónomos",
  description:
    "Calcula tu tramo y tu cuota de autónomos según tus rendimientos netos, con la tabla de 2027. También para societarios y tarifa plana.",
  alternates: { canonical: "/calculadora-cuota-autonomos/" },
};

export default function CalculadoraCuota() {
  return (
    <>
      <Cabecera />
      <main id="contenido">
        <section className="portada portada-corta portada-clara">
          <div className="contenedor" style={{ gridTemplateColumns: "1fr" }}>
            <div>
              <h1 style={{ maxWidth: "20ch" }}>¿Cuánto pagarás de <span className="trazo">cuota de autónomos</span>?</h1>
              <p className="entradilla">
                Escribe lo que facturas y lo que gastas en un año. Te decimos en qué tramo estás y cuál es tu cuota mínima
                con la tabla de 2027.
              </p>
            </div>
          </div>
        </section>

        <section className="seccion" style={{ paddingTop: 0, borderTop: "none" }}>
          <div className="contenedor calculadora">
            <form id="cuota-forma" className="calc-formulario" noValidate>
              <fieldset>
                <legend>Tu actividad en un año</legend>
                <div className="campo">
                  <label htmlFor="ingresos">Ingresos (€, sin IVA)</label>
                  <input id="ingresos" name="ingresos" inputMode="decimal" defaultValue="36.000" />
                </div>
                <div className="campo">
                  <label htmlFor="gastos">
                    Gastos deducibles (€){" "}
                    <span className="ayuda">sin contar la propia cuota de autónomos</span>
                  </label>
                  <input id="gastos" name="gastos" inputMode="decimal" defaultValue="6.000" />
                </div>
              </fieldset>
              <fieldset>
                <legend>Tu situación</legend>
                <div className="opciones opciones-columna">
                  <label className="opcion">
                    <input type="radio" name="tipo" value="general" defaultChecked /> Autónomo
                  </label>
                  <label className="opcion">
                    <input type="radio" name="tipo" value="societario" /> Socio y administrador de una sociedad
                  </label>
                  <label className="opcion">
                    <input type="radio" name="tipo" value="plana" /> Me doy de alta por primera vez (tarifa plana)
                  </label>
                </div>
              </fieldset>
            </form>

            <div className="resultado calc-resultado" aria-live="polite">
              <p className="etiqueta">Cuota mínima al mes</p>
              <p className="importe-grande" id="cu-mes">
                —
              </p>
              <table className="tabla desglose">
                <tbody>
                  <tr>
                    <th scope="row">Al año</th>
                    <td className="importe" id="cu-anio">
                      —
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Rendimiento neto mensual</th>
                    <td className="importe" id="cu-rend">
                      —
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Tu tramo</th>
                    <td className="importe" id="cu-tramo">
                      —
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Base mínima</th>
                    <td className="importe" id="cu-base">
                      —
                    </td>
                  </tr>
                </tbody>
              </table>
              <p className="aclaracion" id="cu-nota"></p>
              <p className="aclaracion">
                Cálculo orientativo para 2027: rendimiento neto menos un 7 % de gastos genéricos (un 3 % si eres societario),
                dividido entre doce, y cuota del 31,60 % de la base. En 2026 el tipo es del 31,50 %, así que pagas entre 0,65 € y
                1,93 € menos al mes.
              </p>
              <p className="aclaracion parametros">
                Parámetros revisados el 30 de diciembre de 2026, según el Real Decreto-ley 46/2026 y el proyecto de orden de cotización.
              </p>
            </div>
          </div>
        </section>

        <section className="seccion" aria-labelledby="cuota-como">
          <div className="contenedor texto-estrecho local-texto">
            <h2 id="cuota-como">Cómo hace la cuenta la calculadora</h2>
            <p>
              Parte de tus ingresos menos tus gastos del año, que es tu rendimiento neto. A esa cifra le resta un 7&nbsp;%
              de gastos genéricos, o un 3&nbsp;% si eres autónomo societario, y la divide entre doce. El resultado es tu
              rendimiento mensual, y según en qué tramo caiga te corresponde una base mínima de cotización. Tu cuota es
              el 31,6&nbsp;% de esa base.
            </p>
            <div className="tabla-scroll" style={{ marginTop: "1.25rem" }} tabIndex={0}>
              <table className="tabla">
                <caption>Tramos de 2027: rendimiento neto mensual, base mínima y cuota mínima</caption>
                <thead>
                  <tr>
                    <th scope="col">Tramo</th>
                    <th scope="col">Rendimiento mensual hasta</th>
                    <th scope="col">Base mínima</th>
                    <th scope="col">Cuota mínima al mes</th>
                  </tr>
                </thead>
                <tbody>
                  {TRAMOS.map(([hasta, base, nombre]) => (
                    <tr key={nombre}>
                      <th scope="row">{nombre}</th>
                      <td>{hasta > 1e12 ? "Más de 6.000 €" : `${hasta.toLocaleString("es-ES", { minimumFractionDigits: hasta % 1 ? 2 : 0, maximumFractionDigits: 2 })} €`}</td>
                      <td>{base.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €</td>
                      <td>{(Math.round(base * 0.316 * 100) / 100).toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="nota-tabla">
              Fuente: Real Decreto-ley 46/2026, de 15 de diciembre. Si eres socio y administrador de
              tu sociedad, tu base no bajará de 1.500,30&nbsp;€ al mes, según el proyecto de orden; en tu primer año puedes pagar la tarifa plana de
              unos 89,51&nbsp;€.
            </p>
          </div>
        </section>

        <section className="seccion seccion-banda" aria-labelledby="cuota-saber">
          <div className="contenedor texto-estrecho local-texto">
            <h2 id="cuota-saber">La cuota se regulariza con tu Renta</h2>
            <p>
              La cuota se ajusta a lo que ganas en realidad. Durante el año cotizas por una previsión y, cuando Hacienda tiene
              tu Renta, la Seguridad Social regulariza: te devuelve si pagaste de más y te reclama si pagaste de menos.
              Puedes cambiar de base hasta seis veces al año para que no haya sorpresas.
            </p>
            <p>
              Lo explicamos tramo a tramo en{" "}
              <Link href="/guias/cuota-autonomos-2027/">Cuota de autónomos en 2027: tramos y cómo se calcula</Link>. Y si
              estás pensando en crear una sociedad, compara antes con la{" "}
              <Link href="/calculadora-autonomo-o-sociedad/">calculadora de autónomo o sociedad</Link>.
            </p>
          </div>
        </section>
      </main>
      <Pie cierre />
      <script id="cuota" dangerouslySetInnerHTML={{ __html: scriptCuota }} />
    </>
  );
}
