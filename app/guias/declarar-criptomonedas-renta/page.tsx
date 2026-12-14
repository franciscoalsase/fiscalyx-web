import type { Metadata } from "next";
import Link from "next/link";
import { Articulo } from "@/components/Articulo";

export const metadata: Metadata = {
  title: "Cómo declarar criptomonedas en la Renta",
  description:
    "Qué operaciones con criptomonedas tributan, cómo se calcula la ganancia con FIFO, cuánto se paga y cómo compensar pérdidas. Con ejemplos.",
  alternates: { canonical: "/guias/declarar-criptomonedas-renta/" },
};

const tramos: [string, string][] = [
  ["Hasta 6.000 €", "19 %"],
  ["De 6.000 a 50.000 €", "21 %"],
  ["De 50.000 a 200.000 €", "23 %"],
  ["De 200.000 a 300.000 €", "27 %"],
  ["Más de 300.000 €", "30 %"],
];

const operaciones: [string, string, string][] = [
  ["Comprar con euros", "No", "Fija el coste de lo que compras"],
  ["Mantener sin vender", "No", "Solo el Modelo 721 si superas 50.000 € fuera de España"],
  ["Vender por euros", "Sí", "Ganancia o pérdida patrimonial, base del ahorro"],
  ["Cambiar una cripto por otra (permuta)", "Sí", "Ganancia o pérdida, como si vendieras"],
  ["Pagar con cripto un bien o servicio", "Sí", "Ganancia o pérdida, como si vendieras"],
  ["Recompensas de staking o préstamos", "Sí", "Rendimiento del capital mobiliario al recibirlas"],
  ["Promociones o recompensas del exchange", "Sí", "Ganancia que no viene de una venta, base general"],
  ["Mover entre tus propios monederos", "No", "Guarda el rastro para poder justificarlo"],
];

export default function DeclararCriptoRenta() {
  return (
    <Articulo
      slug="declarar-criptomonedas-renta"
      resumen="Cada venta o cambio de una criptomoneda por otra se declara como ganancia o pérdida patrimonial, calculada con el método FIFO, y tributa en la base del ahorro, del 19 % al 30 %. Las recompensas de staking tributan cuando las recibes. Si ganaste más de 1.000 € con criptomonedas, tienes que presentar la Renta."
      titulo="Cómo declarar criptomonedas en la Renta"
      entradilla="Si en el año vendiste, cambiaste o recibiste criptomonedas, casi seguro tienes algo que declarar, aunque no hayas sacado ni un euro del exchange. Te explicamos qué tributa, cómo se calcula, cuánto se paga y cómo dejarlo todo justificado."
      tema="Criptomonedas"
      fecha="noviembre de 2026"
      cta={{
        titulo: "¿Muchas operaciones o varios exchanges?",
        texto: "Calculamos tus ganancias y pérdidas operación por operación, presentamos tu Renta y te entregamos un informe que la justifica ante Hacienda.",
        href: "/criptomonedas/#presupuesto",
        boton: "Calcular mi precio",
      }}
      fuentes={[
        { nombre: "Agencia Tributaria: Manual práctico de Renta 2025, compra y venta de monedas virtuales", url: "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c11-ganancias-perdidas-patrimoniales/monedas-virtuales/compra-venta-monedas-virtuales-tributacion-inversor.html" },
        { nombre: "Agencia Tributaria: ayuda del modelo 100 de 2025, ganancias y pérdidas por transmisión o permuta de monedas virtuales", url: "https://sede.agenciatributaria.gob.es/Sede/Ayuda/25Presentacion/100/7_6_6_2/ganancias_perdidas_monedas_virtuales.html" },
        { nombre: "Ley 35/2006 del IRPF (escala del ahorro, artículos 66 y 76)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764" },
        { nombre: "Ley 35/2006 del IRPF, artículo 33.5, letras f y g: pérdidas que no se computan si recompras (BOE)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764" },
        { nombre: "Dirección General de Tributos: consulta V1766-22 sobre staking", url: "https://petete.tributos.hacienda.gob.es/consultas/?num_consulta=V1766-22" },
      ]}
      preguntas={[
        {
          p: "¿A partir de cuánto hay que declarar las criptomonedas?",
          r: "No hay un mínimo exento: cualquier ganancia tributa. Pero si ganas más de 1.000 € con criptomonedas en el año, tienes que presentar la Renta aunque por lo demás no estuvieras obligado. Y si pierdes, conviene presentarla para poder compensar la pérdida en los cuatro años siguientes.",
        },
        {
          p: "¿Hay que declarar las criptomonedas si no las he vendido?",
          r: "En la Renta, no: comprar y mantener no tributa. Pero si a 31 de diciembre tienes más de 50.000 € en plataformas extranjeras, presentas el Modelo 721, que es informativo. Y cambiar una criptomoneda por otra sí cuenta como venta.",
        },
        {
          p: "¿Dónde se ponen las criptomonedas en la declaración?",
          r: "En el apartado de ganancias y pérdidas patrimoniales derivadas de la transmisión o permuta de monedas virtuales, con una línea por cada criptomoneda, indicando el valor de venta y el de compra según el método FIFO.",
        },
        {
          p: "¿Puedo compensar pérdidas de criptomonedas con otras ganancias?",
          r: "Sí. Se compensan con otras ganancias patrimoniales del año, como las de acciones o fondos, y si sobra, hasta el 25 % de los rendimientos del capital mobiliario, como intereses o dividendos. Lo que no se compense se arrastra cuatro años.",
        },
      ]}
    >
      <h2>Qué operaciones tributan</h2>
      <p>
        La regla de fondo es sencilla: tributa cada vez que una criptomoneda sale de tu patrimonio a cambio de otra cosa,
        y cada vez que recibes una nueva sin haberla comprado. Comprar y mantener no tributa.
      </p>
      <div className="tabla-scroll" tabIndex={0}>
        <table className="tabla tabla-guia">
          <thead>
            <tr>
              <th scope="col">Operación</th>
              <th scope="col">¿Tributa?</th>
              <th scope="col">Cómo</th>
            </tr>
          </thead>
          <tbody>
            {operaciones.map(([o, t, c]) => (
              <tr key={o}>
                <th scope="row">{o}</th>
                <td>{t}</td>
                <td>{c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        El error más común es pensar que, mientras no se pase el dinero al banco, no hay nada que declarar. Cambiar
        bitcoin por una stablecoin dentro del exchange ya es una permuta, y tributa ese año. Lo explicamos en detalle en{" "}
        <Link href="/guias/permutas-criptomonedas-fifo/">Permutas de criptomonedas y método FIFO</Link>.
      </p>

      <h2>Cómo se calcula la ganancia</h2>
      <p>
        La ganancia o pérdida es la diferencia entre lo que recibes al vender o permutar y lo que te costó lo que
        entregas, con las comisiones sumadas al coste o restadas de lo recibido. Si has comprado la misma criptomoneda
        varias veces a precios distintos, Hacienda exige el método FIFO: se entienden vendidas primero las unidades que
        compraste antes.
      </p>
      <h3>Un ejemplo con FIFO</h3>
      <p>
        Compras 1 ETH en marzo por 2.000 € y otro en septiembre por 3.000 €. En diciembre vendes 1 ETH por 3.500 €. Con
        FIFO, el que vendes es el de marzo: tu ganancia es de 1.500 €, no de 500 €. El ETH de septiembre sigue en tu poder
        con su coste de 3.000 €. Puedes probar con tus operaciones en nuestra{" "}
        <Link href="/calculadora-criptomonedas/">calculadora de criptomonedas con FIFO</Link>.
      </p>
      <p>
        Cuando se mezclan varios exchanges, transferencias entre monederos y cientos de operaciones, el cálculo a mano es
        inviable. Hace falta reconstruir el historial completo, con cada compra en su orden, para que el FIFO salga bien.
      </p>

      <h2>Cuánto se paga</h2>
      <p>
        Las ganancias por vender o permutar criptomonedas van a la base del ahorro, junto con los intereses, los
        dividendos y las ganancias de acciones o fondos. Tributan por tramos:
      </p>
      <div className="tabla-scroll" tabIndex={0}>
        <table className="tabla tabla-guia">
          <thead>
            <tr>
              <th scope="col">Base del ahorro</th>
              <th scope="col">Tipo</th>
            </tr>
          </thead>
          <tbody>
            {tramos.map(([b, t]) => (
              <tr key={b}>
                <th scope="row">{b}</th>
                <td>{t}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Los tipos se aplican por tramos, no a toda la ganancia. Con 10.000 € de ganancia pagas el 19 % de los primeros
        6.000 € y el 21 % de los 4.000 € restantes: 1.980 € en total. Puedes hacer tu cuenta con el estimador de{" "}
        <Link href="/criptomonedas/">nuestra página de criptomonedas</Link>.
      </p>

      <h2>Staking, préstamos y recompensas</h2>
      <p>
        Las recompensas de staking y los intereses por prestar tus criptomonedas son rendimientos del capital mobiliario:
        tributan el día que los recibes, por su valor en euros, también en la base del ahorro. Cuando después vendas esas
        criptomonedas, su coste será el valor que declaraste al recibirlas.
      </p>
      <p>
        Las criptomonedas que te regala una plataforma por promociones o por invitar a otros usuarios tienen otro
        tratamiento: son ganancias que no vienen de una venta y van a la base general, donde el tipo puede ser más alto.
        Lo contamos en <Link href="/guias/staking-defi-impuestos/">Staking y DeFi: cómo tributan las recompensas</Link>.
      </p>

      <h2>Dónde va cada cosa en Renta Web</h2>
      <p>
        Las ventas y los cambios entre criptomonedas tienen su propio apartado dentro de las ganancias y pérdidas
        patrimoniales (epígrafe F2): «Ganancias y pérdidas patrimoniales derivadas de la transmisión o permuta de monedas
        virtuales», casillas 1800 a 1814. Se rellena una entrada por cada moneda distinta, con estos datos:
      </p>
      <ul>
        <li>Qué moneda transmites y a cambio de qué: euros u otra moneda, otra criptomoneda, o bienes y servicios.</li>
        <li>
          El valor de transmisión: lo que recibiste en euros o, en un cambio entre criptomonedas, el valor de mercado de
          lo que recibiste ese día.
        </li>
        <li>El valor de adquisición, calculado con FIFO, y las comisiones de compra y de venta.</li>
      </ul>
      <p>
        El staking, los préstamos y las recompensas no van ahí: son rendimientos del capital mobiliario y se declaran en
        el apartado de «Otros rendimientos del capital mobiliario», también en la base del ahorro. Los airdrops gratuitos
        van como ganancia patrimonial que no deriva de una transmisión, en la base general.
      </p>
      <p>
        Si Hacienda tiene datos tuyos de alguna plataforma, Renta Web te avisa con un mensaje de monedas virtuales
        informadas. Que no salga ese aviso no significa que no tengas que declarar.
      </p>

      <h2>Un caso con cifras, de principio a fin</h2>
      <p>Ejemplo con datos inventados y sin comisiones. Ana hizo esto en 2026:</p>
      <div className="tabla-scroll" tabIndex={0}>
        <table className="tabla tabla-guia">
          <thead>
            <tr>
              <th scope="col">Operación</th>
              <th scope="col">Transmisión</th>
              <th scope="col">Adquisición</th>
              <th scope="col">Resultado</th>
              <th scope="col">Dónde va</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Marzo: cambia 1 ETH, comprado en 2024 por 2.000 €, por USDC que valen 3.000 €</th>
              <td>3.000&nbsp;€</td>
              <td>2.000&nbsp;€</td>
              <td>+1.000&nbsp;€</td>
              <td>Monedas virtuales, ETH a cambio de otra moneda virtual</td>
            </tr>
            <tr>
              <th scope="row">Julio: vende esos USDC por 3.000 €</th>
              <td>3.000&nbsp;€</td>
              <td>3.000&nbsp;€</td>
              <td>0&nbsp;€</td>
              <td>Monedas virtuales, USDC a cambio de euros</td>
            </tr>
            <tr>
              <th scope="row">Todo el año: recompensas de staking por valor de 200 €</th>
              <td>—</td>
              <td>—</td>
              <td>+200&nbsp;€</td>
              <td>Otros rendimientos del capital mobiliario</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Ana declara 1.200 € en la base del ahorro y paga el 19 %: 228 €, si no tiene otras rentas del ahorro. Fíjate en dos
        cosas. La ganancia está en el cambio de ETH a USDC, aunque no tocara los euros hasta julio. Y la venta de los USDC
        se declara aunque dé cero, porque es una transmisión. Los ETH que recibió por staking ya tienen coste: los 200 €
        que declaró, que usará cuando los venda.
      </p>

      <h2>Errores que vemos en las Rentas con cripto</h2>
      <ul>
        <li>Declarar solo las ventas a euros y olvidar los cambios entre criptomonedas.</li>
        <li>Meter el staking como ganancia patrimonial, o no meterlo porque «no se ha vendido».</li>
        <li>Calcular el coste con la media de compra en vez de con FIFO.</li>
        <li>Usar el informe de una sola plataforma cuando has movido monedas entre varias: el FIFO es por moneda, sumando todas.</li>
        <li>No declarar las pérdidas, que se pueden compensar este año y en los cuatro siguientes.</li>
      </ul>

      <h2>Si has perdido dinero</h2>
      <p>
        Las pérdidas también se declaran, y conviene hacerlo. Las pérdidas por vender o permutar se compensan con las
        ganancias del mismo tipo del año, también con las de acciones o fondos. Si sobran, puedes compensar hasta un 25 %
        con los rendimientos del capital mobiliario, como los intereses o el staking, y lo que quede se arrastra cuatro
        años.
      </p>
      <p>
        Ojo con una duda frecuente: la regla de los dos meses que impide computar una pérdida si recompras las mismas
        acciones no se aplica a las criptomonedas, según el criterio de Hacienda, porque no son valores negociados. Pero
        parte de los expertos entiende que sí se aplica otra norma, la que impide computar la pérdida si recompras el
        mismo elemento dentro del año siguiente. Es un punto discutido: si vas a vender con pérdidas para volver a
        comprar, háblalo antes con tu asesor. Lo explicamos en{" "}
        <Link href="/guias/compensar-perdidas-criptomonedas/">Pérdidas con criptomonedas: cómo compensarlas</Link>.
      </p>

      <h2>Qué documentación guardar</h2>
      <ol>
        <li>El historial completo de operaciones de cada exchange, desde la primera compra, no solo el del año.</li>
        <li>Los movimientos de tus monederos propios, con las direcciones y las transacciones en la cadena.</li>
        <li>Los justificantes bancarios de las transferencias con las que compraste y de los retiros a tu cuenta.</li>
        <li>El informe con el cálculo FIFO de cada venta y permuta, y el valor de cada recompensa al recibirla.</li>
        <li>Los saldos a 31 de diciembre de cada plataforma, para la Renta y para el Modelo 721.</li>
      </ol>
      <p>
        Hacienda puede revisar tu declaración durante cuatro años desde el fin del plazo. Si no puedes demostrar lo que te
        costaron tus criptomonedas, el riesgo es que te consideren como ganancia todo lo que recibiste.
      </p>

      <h2>Qué sabe Hacienda</h2>
      <p>
        Cada año más. Las plataformas que operan en España ya informan de los saldos y las operaciones de sus clientes, tu
        banco informa de tus transferencias, y desde 2026 los exchanges de toda la Unión Europea registran las operaciones
        para enviarlas a la administración de cada país. Si además tienes más de 50.000 € en plataformas extranjeras, el{" "}
        <Link href="/guias/modelo-721/">Modelo 721</Link> les da tus saldos. Lo resumimos en{" "}
        <Link href="/guias/dac8-criptomonedas/">DAC8: qué sabrá Hacienda de tus criptomonedas</Link>.
      </p>

      <h2>Si hay años sin declarar</h2>
      <p>
        Lo recomendable es regularizar antes de que llegue una carta (lo explicamos paso a paso en{" "}
        <Link href="/guias/regularizar-criptomonedas/">Regularizar criptomonedas no declaradas</Link>). Presentar por tu cuenta una declaración
        complementaria de cada año afectado evita la sanción: pagas un recargo del 1 % más otro 1 % por cada mes completo
        de retraso, y del 15 % más intereses pasados doce meses. Si lo detecta Hacienda, a la cuota se suma una sanción que
        puede ir del 50 % al 150 %.
      </p>
      <p>
        Y si en esos años tuviste pérdidas, declararlas puede permitirte compensar ganancias posteriores. Si te preocupa
        retirar dinero al banco, mira también{" "}
        <Link href="/guias/retirar-dinero-binance-hacienda/">Retirar dinero de Binance al banco: qué ve Hacienda</Link>.
      </p>
      <p>
        Lo que ya sabe Hacienda depende de dónde operes. Lo explicamos plataforma por plataforma: la española{" "}
        <Link href="/guias/bit2me-hacienda/">Bit2Me</Link> y las extranjeras{" "}
        <Link href="/guias/coinbase-hacienda/">Coinbase</Link>, <Link href="/guias/kraken-hacienda/">Kraken</Link> y{" "}
        <Link href="/guias/bitpanda-hacienda/">Bitpanda</Link>.
      </p>

      <h2>Cuándo se presenta</h2>
      <p>
        Las operaciones de 2026 se declaran en la campaña de la Renta de 2027, que normalmente va de principios de abril
        al 30 de junio. Si tienes muchas operaciones, no lo dejes para junio: reconstruir el historial y revisar las
        transferencias entre plataformas lleva tiempo.
      </p>
    </Articulo>
  );
}
