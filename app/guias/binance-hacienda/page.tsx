import type { Metadata } from "next";
import Link from "next/link";
import { Articulo } from "@/components/Articulo";

export const metadata: Metadata = {
  title: "Binance cierra en España: qué declarar a Hacienda",
  description:
    "Binance cierra sus cuentas en España el 31 de diciembre de 2026 y ya no envía euros al banco. Qué tributa al salir, qué no y qué tienes que guardar.",
  alternates: { canonical: "/guias/binance-hacienda/" },
};

export default function BinanceHacienda() {
  return (
    <Articulo
      slug="binance-hacienda"
      resumen="Sacar tus criptomonedas de Binance a tu propio monedero o a otra plataforma no tributa. Lo que tributa es venderlas o cambiarlas por otra, incluso por USDC: la ganancia va a la Renta de 2026, del 19 % al 30 %. Las cuentas se cierran el 31 de diciembre de 2026: si te queda saldo dentro, sácalo cuanto antes, y descarga el historial completo, porque lo vas a necesitar."
      titulo="Binance y Hacienda: qué declarar si cierras tu cuenta"
      entradilla="Binance no obtuvo la autorización europea para seguir operando en España y ha anunciado el cierre de las cuentas afectadas el 31 de diciembre de 2026. Antes de mover nada, conviene saber qué paga impuestos y qué no, y guardar los datos que te van a hacer falta para la Renta."
      tema="Criptomonedas"
      fecha="diciembre de 2026"
      cta={{
        titulo: "Sal de Binance sin sorpresas en la Renta",
        texto: "Calculamos lo que vas a declarar antes de que muevas nada, guardamos tu historial y, si hay años anteriores sin declarar, los regularizamos.",
        href: "/empezar/?plan=cripto",
        boton: "Calcular mi presupuesto",
      }}
      fuentes={[
        { nombre: "CNMV: MiCA, fin del periodo transitorio el 1 de julio de 2026", url: "https://www.cnmv.es/portal/mica/regulacion-criptoactivos?lang=es" },
        { nombre: "crypto.news: Binance confirma el cierre de las cuentas afectadas el 31 de diciembre y las comisiones desde el 29 de noviembre", url: "https://crypto.news/binance-europe-account-closures-december-31-mica/" },
        { nombre: "BilbaoHiria: el correo de Binance a sus clientes en España, con las transferencias SEPA suspendidas y la comisión adelantada al 22 de diciembre", url: "https://bilbaohiria.com/actualidad/binance-espana-cierra-cuentas-retirar-dinero-sepa/" },
        { nombre: "Finanzas24: fechas del cierre y conversión a USDC desde el 26 de diciembre", url: "https://www.finanzas24.com/cierre-de-cuentas-de-binance-en-espana-fechas-y-como-retirar/" },
        { nombre: "Agencia Tributaria: preguntas frecuentes de los modelos 172 y 173", url: "https://sede.agenciatributaria.gob.es/Sede/todas-gestiones/impuestos-tasas/declaraciones-informativas/modelo-172-declaracion-informativa-sobre-virtuales/preguntas-frecuentes.html" },
        { nombre: "Ley 58/2003 General Tributaria, artículo 27 (recargos)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23186" },
      ]}
      preguntas={[
        {
          p: "¿Binance informa a Hacienda?",
          r: "Mientras operó en España con su entidad española, presentó los modelos 172 y 173 con los saldos a 31 de diciembre y las operaciones de sus clientes. Y con la directiva DAC8, las operaciones de 2026 en plataformas europeas autorizadas llegarán a Hacienda en 2027. Da por hecho que tiene tus datos de Binance de los últimos años.",
        },
        {
          p: "¿Tengo que pagar impuestos por sacar mi dinero de Binance al banco?",
          r: "La transferencia no tributa; además, desde principios de diciembre Binance ya no envía euros al banco y hay que sacarlos como USDC. Lo que tributa es la venta que haces antes, al pasar tus criptomonedas a euros: la diferencia entre lo que te costaron y lo que obtienes va a la Renta de 2026 como ganancia o pérdida patrimonial.",
        },
        {
          p: "¿Qué pasa si dejo el saldo dentro y Binance lo convierte después del cierre?",
          r: "Si Binance vende o convierte tus criptomonedas, para Hacienda es una venta o una permuta tuya, con su ganancia o pérdida, aunque no la hayas decidido tú. Además, Binance no ha explicado a dónde irá ese saldo ni cómo se recupera. Es mejor que decidas tú qué vendes y qué te llevas antes del cierre.",
        },
        {
          p: "¿Sirve el informe fiscal de Binance para la declaración de la Renta?",
          r: "Sirve como punto de partida, pero no para presentarlo tal cual. No siempre aplica el método FIFO por cada criptomoneda que exige Hacienda, no incluye lo que tengas en otras plataformas y falla con depósitos de los que no conoce el precio de compra. Necesitas el historial completo para calcularlo bien.",
        },
        {
          p: "¿Cómo descargo el extracto de Binance para Hacienda?",
          r: "Desde la web de Binance, en el apartado de órdenes e historial de transacciones, puedes generar informes de operaciones, de depósitos y retiradas y de Earn. En Billetera, Estado de cuenta, puedes exportar además tus saldos. Pídelos desde que abriste la cuenta, año a año, descárgalos el mismo día, porque el enlace caduca, y guarda una copia fuera del ordenador.",
        },
      ]}
    >
      <h2>Qué está pasando con Binance en España</h2>
      <p>
        El periodo transitorio del reglamento europeo MiCA terminó en España el 1 de julio de 2026: desde entonces solo
        pueden prestar servicios con criptomonedas las plataformas autorizadas por la CNMV o por otro supervisor
        europeo. Binance no consiguió esa autorización y, desde esa fecha, los usuarios españoles no pueden hacer
        depósitos ni abrir nuevas operaciones; solo pueden convertir a euros o a la stablecoin USDC y retirar criptomonedas.
      </p>
      <p>Estas son las fechas, según los correos que ha enviado a sus clientes en España y ha recogido la prensa:</p>
      <div className="tabla-scroll" tabIndex={0}>
        <table className="tabla tabla-guia">
          <thead>
            <tr>
              <th scope="col">Fecha</th>
              <th scope="col">Qué pasa</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Desde principios de diciembre</th>
              <td>
                Las transferencias SEPA están suspendidas: no puedes mandar euros de Binance a tu banco. Binance propone
                pasarlos a USDC y enviarlos a otra plataforma o a tu wallet.
              </td>
            </tr>
            <tr>
              <th scope="row">22 de diciembre</th>
              <td>
                Se calcula la segunda comisión: el 0,025 % del saldo o 10 USDC, lo que sea mayor. Se cobra en los tres
                días siguientes.
              </td>
            </tr>
            <tr>
              <th scope="row">Desde el 26 de diciembre</th>
              <td>Binance empieza a convertir en USDC los saldos que ya no se pueden retirar, como los euros.</td>
            </tr>
            <tr>
              <th scope="row">31 de diciembre de 2026</th>
              <td>Cierre de las cuentas. Lo que quede dentro pasa a estar inactivo y Binance podrá convertirlo o transferirlo.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Es lo publicado a 23 de diciembre de 2026. Mira siempre el aviso que te haya llegado a ti dentro de la
        aplicación, comprueba que la red que vas a usar admite retiradas y desconfía de cualquier enlace que te llegue
        por correo o por mensaje.
      </p>

      <h2>Lo primero: descarga tu historial completo</h2>
      <p>
        Cuando la cuenta se cierre, puede que ya no tengas acceso a tus datos. Y los vas a necesitar durante años: para
        la Renta de 2026, para calcular futuras ventas de lo que te lleves a otra plataforma y para contestar si
        Hacienda pregunta.
      </p>
      <ol>
        <li>
          Descarga desde la web el historial de operaciones, de depósitos y retiradas y de Earn, desde que abriste la
          cuenta, no solo el último año.
        </li>
        <li>Guarda también los extractos de los productos que hayas usado: P2P, Convert, staking o futuros.</li>
        <li>Haz una copia fuera del ordenador. Si algún día te piden justificar una compra de 2019, saldrá de aquí.</li>
      </ol>

      <h2>Qué paga impuestos al salir y qué no</h2>
      <ul>
        <li>
          <strong>Convertir a euros</strong>: es una venta. Genera una ganancia o una pérdida patrimonial que va a la
          Renta de 2026, en la base del ahorro, del 19 % al 30 %.
        </li>
        <li>
          <strong>Convertir a USDC u otra criptomoneda</strong>: también tributa, aunque no pases por euros, porque es
          una permuta. Ver <Link href="/guias/permutas-criptomonedas-fifo/">Permutas de criptomonedas y método FIFO</Link>.
        </li>
        <li>
          <strong>Enviar tus criptomonedas a tu propia wallet o a otra plataforma</strong>: no tributa, porque siguen
          siendo tuyas. Guarda el justificante del envío para poder demostrarlo.
        </li>
        <li>
          <strong>Pasar tus euros a USDC</strong> para poder sacarlos: es una compra, así que en ese momento no tributa.
          Apunta cuántos euros te costaron, porque al cambiarlos otra vez a euros puede haber una pequeña ganancia o
          pérdida.
        </li>
        <li>
          <strong>Llevar euros al banco</strong>: no tributa por sí mismo; lo que tributa es la venta de antes. Lo
          contamos en <Link href="/guias/retirar-dinero-binance-hacienda/">Retirar dinero de Binance al banco</Link>.
        </li>
        <li>
          <strong>Recompensas de Earn o staking</strong> que te devuelvan: tributan cuando las recibes, por su valor en
          euros. Ver <Link href="/guias/staking-defi-impuestos/">Staking y DeFi: cómo tributan</Link>.
        </li>
      </ul>
      <p>
        Si vas a vender, calcula antes el resultado: según tus precios de compra, puede convenirte llevarte las
        criptomonedas a otra plataforma en vez de venderlas todas este año, o compensar ganancias con pérdidas. Lo vemos en{" "}
        <Link href="/guias/vender-criptomonedas-fin-de-ano/">Vender criptomonedas antes del 31 de diciembre</Link>.
      </p>

      <h2>Un caso con cifras</h2>
      <p>
        Pongamos un caso, sin contar comisiones. Laura compró en 2021 0,2 BTC por 8.000 €, en una sola
        compra, y en 2023 3 ETH por 4.500 €. En diciembre de 2026, antes del cierre, hace tres cosas:
      </p>
      <div className="tabla-scroll" tabIndex={0}>
        <table className="tabla tabla-guia">
          <thead>
            <tr>
              <th scope="col">Qué hace</th>
              <th scope="col">Coste (FIFO)</th>
              <th scope="col">Valor ese día</th>
              <th scope="col">Resultado en la Renta</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Vende 0,1 BTC por euros</th>
              <td>4.000&nbsp;€</td>
              <td>8.500&nbsp;€</td>
              <td>Ganancia de 4.500&nbsp;€</td>
            </tr>
            <tr>
              <th scope="row">Cambia los 3 ETH por USDC</th>
              <td>4.500&nbsp;€</td>
              <td>7.200&nbsp;€</td>
              <td>Ganancia de 2.700&nbsp;€</td>
            </tr>
            <tr>
              <th scope="row">Envía el otro 0,1 BTC a su wallet</th>
              <td>4.000&nbsp;€</td>
              <td>—</td>
              <td>Nada: no tributa</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Laura declara 7.200 € de ganancia en la Renta de 2026. Si no tiene otras rentas del ahorro, paga el 19 % de los
        primeros 6.000 € (1.140 €) y el 21 % de los 1.200 € restantes (252 €): 1.392 € en total. El BTC que se llevó a
        su wallet conserva su coste de 4.000 €, y lo usará cuando lo venda. Por eso tiene que guardar el historial de
        Binance aunque ya no tenga la cuenta.
      </p>

      <h2>Errores que vemos al salir de Binance</h2>
      <ul>
        <li>Pensar que pasar a USDC no tributa porque no has llegado a los euros. Es una permuta y sí tributa.</li>
        <li>Presentar el informe fiscal de Binance tal cual, sin el resto de plataformas ni el FIFO de cada moneda.</li>
        <li>Olvidar las recompensas de Earn o staking de todo el año, que tributan aparte.</li>
        <li>
          No guardar el justificante del envío a la wallet propia. Sin él, cuando vendas, no podrás demostrar cuánto te
          costó.
        </li>
        <li>Dejar criptomonedas dentro: si Binance las convierte en USDC, para Hacienda es una permuta tuya y también tributa.</li>
      </ul>

      <h2>Qué sabe ya Hacienda de tu Binance</h2>
      <p>
        Las plataformas registradas en España presentan cada año los modelos 172 y 173, con tus saldos a 31 de
        diciembre y tus operaciones, y según publicó la prensa especializada, Binance los presentó mientras operó aquí
        con su entidad española. Así que es muy probable que la Agencia Tributaria ya tenga tus
        datos de Binance de los últimos ejercicios. Si no los declaraste, mira{" "}
        <Link href="/guias/regularizar-criptomonedas/">Regularizar criptomonedas no declaradas</Link>: hacerlo antes de
        una carta cuesta un recargo, no una sanción.
      </p>

      <h2>¿Y el Modelo 721?</h2>
      <p>
        Si a 31 de diciembre de 2026 sigues teniendo criptomonedas en plataformas extranjeras por más de 50.000 € en
        total, tendrás que presentar el Modelo 721 entre el 1 de enero y el 31 de marzo de 2027. Si te queda saldo en
        Binance a esa fecha, revisa qué entidad lo custodia, porque de eso depende que cuente. Ver{" "}
        <Link href="/guias/modelo-721/">Modelo 721</Link>.
      </p>

      <h2>A dónde llevar tus criptomonedas</h2>
      <p>
        Comprueba que la plataforma nueva esté autorizada en el registro de la CNMV o de la autoridad europea ESMA. Y
        según dónde esté, cambia lo que Hacienda recibe de ti: lo explicamos para una plataforma española en{" "}
        <Link href="/guias/bit2me-hacienda/">Bit2Me y Hacienda</Link> y para otras europeas en{" "}
        <Link href="/guias/coinbase-hacienda/">Coinbase</Link>, <Link href="/guias/kraken-hacienda/">Kraken</Link> y{" "}
        <Link href="/guias/bitpanda-hacienda/">Bitpanda</Link>.
      </p>
    </Articulo>
  );
}
