import type { Metadata } from "next";
import Link from "next/link";
import { Articulo } from "@/components/Articulo";

export const metadata: Metadata = {
  title: "Vender criptomonedas antes del 31 de diciembre",
  description:
    "Lo que cambia en tu Renta si vendes en diciembre o en enero: compensar pérdidas, repartir ganancias entre años, pérdidas que caducan y el caso Binance.",
  alternates: { canonical: "/guias/vender-criptomonedas-fin-de-ano/" },
};

export default function VenderFinDeAno() {
  return (
    <Articulo
      slug="vender-criptomonedas-fin-de-ano"
      resumen="Una venta del 31 de diciembre va a la Renta de 2026 y la del 2 de enero, a la de 2027. Antes de cerrar el año conviene compensar ganancias con pérdidas, aprovechar las pérdidas de años anteriores y, si te sale a cuenta, repartir las ventas grandes entre dos años para tributar en tramos más bajos."
      titulo="Vender criptomonedas antes del 31 de diciembre: lo que cambia en tu Renta"
      entradilla="Unos días de diferencia pueden cambiar mucho lo que pagas. Una venta del 31 de diciembre va a la Renta de 2026; la misma venta el 2 de enero, a la de 2027. Esto es lo que conviene revisar antes de fin de año, sin trucos y dentro de la ley."
      tema="Criptomonedas"
      fecha="noviembre de 2026"
      cta={{
        titulo: "Revisamos tu cartera antes del 31 de diciembre",
        texto: "Calculamos con tus compras reales qué pagarías vendiendo ahora o en enero, qué pérdidas puedes aprovechar y cuáles caducan este año.",
        href: "/empezar/?plan=cripto",
        boton: "Calcular mi presupuesto",
      }}
      fuentes={[
        { nombre: "Ley 35/2006 del IRPF, artículos 14, 33, 48, 49 y 76 (BOE)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764" },
        { nombre: "PwC: la Agencia Tributaria y la fiscalidad de las criptomonedas", url: "https://periscopiofiscalylegal.pwc.es/wp-content/uploads/2022/02/La-Agencia-Tributaria-y-la-fiscalidad-de-las-criptomonedas-1.pdf" },
      ]}
    >
      <h2>La fecha que cuenta</h2>
      <p>
        Una venta o un cambio de criptomonedas se declara en el año en que se hace. Lo que vendas hasta el 31 de
        diciembre de 2026 va a la Renta de 2026, que presentas entre abril y junio de 2027. Lo que vendas desde el 1
        de enero, a la de 2027, que no pagarás hasta 2028.
      </p>
      <p>
        Por eso fin de año es el momento de mirar la cartera entera: qué ganancias llevas en 2026, qué pérdidas
        tienes sin realizar y qué pérdidas antiguas te quedan por aprovechar.
      </p>

      <h2>1. Si este año has ganado, mira tus pérdidas</h2>
      <p>
        Las pérdidas que realices antes del 31 de diciembre se restan de las ganancias del mismo año. Si llevas 8.000 €
        ganados con bitcoin y tienes una criptomoneda que vale 3.000 € menos de lo que te costó, venderla antes de fin
        de año deja tu ganancia en 5.000 €: pagarías 950 € en lugar de 1.560 €.
      </p>
      <p>
        Lo que no sirve es vender con pérdidas y volver a comprar enseguida lo mismo pensando que la pérdida cuenta
        seguro. La regla de los dos meses de las acciones no se aplica a las criptomonedas según el criterio de
        Hacienda, pero parte de los expertos entiende que sí se aplica otra norma, la que impide computar la pérdida si
        recompras el mismo bien dentro del año siguiente. Es un punto discutido: consúltalo antes. Lo explicamos en{" "}
        <Link href="/guias/compensar-perdidas-criptomonedas/">Pérdidas con criptomonedas: cómo compensarlas</Link>.
      </p>

      <h2>2. Pérdidas de 2022: este es su último año</h2>
      <p>
        Las pérdidas de la base del ahorro que no pudiste compensar se arrastran cuatro años. Las de 2022, el año de la
        gran caída de las criptomonedas, solo se pueden usar hasta la Renta de 2026. Si las declaraste y todavía te
        quedan, conviene tener ganancias este año para aprovecharlas: si no, se pierden.
      </p>
      <p>
        Y si no las declaraste, aún puedes corregir la Renta de 2022 hasta el 30 de junio de 2027 para que consten. Ver{" "}
        <Link href="/guias/regularizar-criptomonedas/">Regularizar criptomonedas no declaradas</Link>.
      </p>

      <h2>3. Si vas a ganar mucho, reparte entre dos años</h2>
      <p>
        La escala del ahorro es progresiva: el 19 % hasta 6.000 €, el 21 % hasta 50.000 €, el 23 % hasta 200.000 €, el
        27 % hasta 300.000 € y el 30 % por encima. Partir una venta grande entre diciembre y enero mantiene más
        ganancia en los tramos bajos de cada año.
      </p>
      <ul>
        <li>12.000 € de ganancia en un solo año: 2.400 €. Repartidos en 6.000 € y 6.000 €: 2.280 €.</li>
        <li>60.000 € en un solo año: 12.680 €. Repartidos en 30.000 € y 30.000 €: 12.360 €.</li>
      </ul>
      <p>
        El ahorro es moderado con ganancias pequeñas y crece en las grandes. Ten en cuenta también lo que esperas ganar
        en 2027 con otras inversiones, porque se suma.
      </p>

      <h2>4. Si este año has perdido, no hay prisa por vender lo que gana</h2>
      <p>
        Al revés: si en 2026 tienes pérdidas, una ganancia realizada antes del 31 de diciembre se compensa con ellas y
        sale sin coste. Esperar a enero puede hacer que la pagues entera en 2027 si ese año no tienes pérdidas.
      </p>

      <h2>5. Si tienes cuenta en Binance</h2>
      <p>
        Binance cierra las cuentas afectadas en España el 31 de diciembre de 2026. Convertir a euros o a USDC antes de
        esa fecha es una venta de 2026; enviar las criptomonedas a tu wallet o a otra plataforma no tributa y te deja
        decidir cuándo vender. Lo explicamos en{" "}
        <Link href="/guias/binance-hacienda/">Binance y Hacienda: qué declarar si cierras tu cuenta</Link>.
      </p>

      <h2>Antes de vender, haz la cuenta</h2>
      <ol>
        <li>Suma lo que ya has ganado y perdido en 2026, en criptomonedas y en otras inversiones.</li>
        <li>Mira qué pérdidas de años anteriores te quedan y cuándo caducan.</li>
        <li>Calcula cada venta posible con el método FIFO, con tus precios de compra reales.</li>
        <li>Guarda el historial de todo lo que vendas.</li>
      </ol>
      <p>
        Para una primera estimación tienes la{" "}
        <Link href="/calculadora-criptomonedas/">calculadora de impuestos de criptomonedas</Link> y los ejemplos de{" "}
        <Link href="/guias/impuestos-vender-bitcoin/">cuánto pagas por vender bitcoin</Link>.
      </p>
    </Articulo>
  );
}
