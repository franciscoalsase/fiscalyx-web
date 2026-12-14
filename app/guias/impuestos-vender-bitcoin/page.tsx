import type { Metadata } from "next";
import Link from "next/link";
import { Articulo } from "@/components/Articulo";

export const metadata: Metadata = {
  title: "Cuánto pagas a Hacienda por vender bitcoin",
  description:
    "Pagas por la ganancia, no por lo que vendes: del 19 % al 30 % según cuánto ganes. Ejemplos en euros, cómo se calcula la ganancia y cuándo se paga.",
  alternates: { canonical: "/guias/impuestos-vender-bitcoin/" },
};

const ejemplos: [string, string, string][] = [
  ["1.000 €", "190 €", "19 %"],
  ["3.000 €", "570 €", "19 %"],
  ["10.000 €", "1.980 €", "19,8 %"],
  ["30.000 €", "6.180 €", "20,6 %"],
  ["60.000 €", "12.680 €", "21,1 %"],
  ["150.000 €", "33.380 €", "22,3 %"],
  ["400.000 €", "101.880 €", "25,5 %"],
];

export default function ImpuestosVenderBitcoin() {
  return (
    <Articulo
      slug="impuestos-vender-bitcoin"
      resumen="No pagas por lo que vendes, sino por lo que ganas: el precio de venta menos lo que te costó, con el método FIFO. Esa ganancia tributa al 19 % los primeros 6.000 €, al 21 % hasta 50.000 €, al 23 % hasta 200.000 €, al 27 % hasta 300.000 € y al 30 % a partir de ahí."
      titulo="Cuánto pagas a Hacienda por vender bitcoin (con ejemplos)"
      entradilla="La primera duda de casi todos: si vendo bitcoin por 20.000 €, ¿cuánto se lleva Hacienda? La respuesta corta es que no pagas por lo que vendes, sino por lo que ganas, y en tramos que van del 19 % al 30 %. Aquí tienes la cuenta con ejemplos en euros."
      tema="Criptomonedas"
      fecha="noviembre de 2026"
      cta={{
        titulo: "Calculamos tu venta antes de que la hagas",
        texto: "Te decimos cuánto pagarías con tus precios de compra reales, con el método FIFO, y si te conviene vender ahora, repartir la venta o compensar pérdidas.",
        href: "/empezar/?plan=cripto",
        boton: "Calcular mi presupuesto",
      }}
      fuentes={[
        { nombre: "Ley 35/2006 del IRPF, artículos 33 a 37, 46, 49, 66 y 76 (BOE)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764" },
        { nombre: "Dirección General de Tributos: consulta V1604-18 (método FIFO en criptomonedas)", url: "https://petete.tributos.hacienda.gob.es/consultas/?num_consulta=V1604-18" },
      ]}
    >
      <h2>Pagas por la ganancia, no por la venta</h2>
      <p>
        Cuando vendes bitcoin, Hacienda no grava lo que cobras, sino la diferencia entre lo que cobras y lo que te costó:
      </p>
      <p>
        <strong>Ganancia = precio de venta − comisiones de la venta − lo que pagaste por esos bitcoins (con sus
        comisiones de compra)</strong>
      </p>
      <p>
        Si vendes por 20.000 € unos bitcoins que te costaron 12.000 €, tributas por 8.000 €, no por 20.000 €. Y si te
        costaron más de lo que cobras, tienes una pérdida que te sirve para pagar menos.
      </p>
      <p>
        Si compraste en varias veces a precios distintos, Hacienda obliga a usar el método FIFO: las primeras unidades
        que compraste son las primeras que vendes. Lo explicamos en{" "}
        <Link href="/guias/permutas-criptomonedas-fifo/">Permutas de criptomonedas y método FIFO</Link>.
      </p>

      <h2>Los tipos: del 19 % al 30 %, por tramos</h2>
      <p>
        La ganancia va a la base del ahorro, que en 2026 tributa por tramos, igual que el resto del IRPF: cada tramo de
        ganancia paga su porcentaje, no toda la ganancia al más alto.
      </p>
      <div className="tabla-scroll" tabIndex={0}>
        <table className="tabla tabla-guia">
          <thead>
            <tr>
              <th scope="col">Parte de la ganancia</th>
              <th scope="col">Tipo</th>
            </tr>
          </thead>
          <tbody>
            <tr><th scope="row">Hasta 6.000&nbsp;€</th><td>19 %</td></tr>
            <tr><th scope="row">De 6.000&nbsp;€ a 50.000&nbsp;€</th><td>21 %</td></tr>
            <tr><th scope="row">De 50.000&nbsp;€ a 200.000&nbsp;€</th><td>23 %</td></tr>
            <tr><th scope="row">De 200.000&nbsp;€ a 300.000&nbsp;€</th><td>27 %</td></tr>
            <tr><th scope="row">Más de 300.000&nbsp;€</th><td>30 %</td></tr>
          </tbody>
        </table>
      </div>
      <p>Son los mismos en toda España, salvo País Vasco y Navarra, que tienen sus propias normas.</p>

      <h2>Ejemplos en euros</h2>
      <p>
        Lo que pagarías por la ganancia de vender, suponiendo que en el año no tienes otras ganancias, intereses ni
        dividendos que se sumen:
      </p>
      <div className="tabla-scroll" tabIndex={0}>
        <table className="tabla tabla-guia">
          <thead>
            <tr>
              <th scope="col">Ganancia</th>
              <th scope="col">Impuesto</th>
              <th scope="col">Tipo medio</th>
            </tr>
          </thead>
          <tbody>
            {ejemplos.map(([g, i, t]) => (
              <tr key={g}>
                <th scope="row">{g}</th>
                <td>{i}</td>
                <td>{t}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Por ejemplo, con 10.000 € de ganancia: los primeros 6.000 € pagan el 19 % (1.140 €) y los 4.000 € restantes,
        el 21 % (840 €). Total, 1.980 €. Si quieres hacer la cuenta con tus propias compras, usa la{" "}
        <Link href="/calculadora-criptomonedas/">calculadora de impuestos de criptomonedas</Link>.
      </p>

      <h2>Lo que se suma a tu ganancia</h2>
      <ul>
        <li>
          <strong>Otras ventas del año</strong>: todas tus ventas y cambios de criptomonedas, y también las de acciones o
          fondos, se suman o se restan entre sí antes de aplicar la escala.
        </li>
        <li>
          <strong>Intereses, dividendos y staking</strong> van a la misma base del ahorro, así que pueden empujar tu
          ganancia a un tramo más alto.
        </li>
        <li>
          <strong>Cambiar bitcoin por otra criptomoneda</strong> también cuenta como venta, aunque no pases por euros.
        </li>
      </ul>

      <h2>Cuándo se paga</h2>
      <p>
        Vender bitcoin no tiene retención: no pagas nada en el momento de la venta. Lo pagas en la declaración de la
        Renta del año siguiente, entre abril y junio. Puedes fraccionarlo en dos pagos, el 60 % en junio y el 40 % en
        noviembre, sin intereses.
      </p>
      <p>
        Eso tiene una trampa: si vendes en enero y gastas todo, en junio del año siguiente tendrás que pagar a Hacienda.
        Aparta lo que corresponda nada más vender.
      </p>

      <h2>Cómo pagar menos, legalmente</h2>
      <ul>
        <li>
          <strong>Compensar pérdidas</strong>: las pérdidas del mismo año, y las que no hayas podido compensar en los
          cuatro anteriores, se restan de la ganancia. Ver{" "}
          <Link href="/guias/compensar-perdidas-criptomonedas/">Pérdidas con criptomonedas: cómo compensarlas</Link>.
        </li>
        <li>
          <strong>Repartir la venta entre dos años</strong>: como la escala es progresiva, vender 12.000 € de ganancia
          en un año cuesta 2.400 €, y repartirlo en dos ventas de 6.000 € en años distintos, 2.280 €. La diferencia
          crece cuanto más ganas. Lo vemos en{" "}
          <Link href="/guias/vender-criptomonedas-fin-de-ano/">Vender criptomonedas antes del 31 de diciembre</Link>.
        </li>
        <li>
          <strong>No olvidar las comisiones</strong> de compra y de venta, que reducen la ganancia.
        </li>
      </ul>
    </Articulo>
  );
}
