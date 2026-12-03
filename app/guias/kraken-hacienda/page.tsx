import type { Metadata } from "next";
import Link from "next/link";
import { Articulo } from "@/components/Articulo";

export const metadata: Metadata = {
  title: "Kraken y Hacienda: qué informa y cómo declararlo",
  description:
    "Qué sabrá Hacienda de tu cuenta de Kraken con DAC8, qué archivos descargar (operaciones y libro mayor) y cómo declarar ventas, staking y futuros.",
  alternates: { canonical: "/guias/kraken-hacienda/" },
};

export default function KrakenHacienda() {
  return (
    <Articulo
      slug="kraken-hacienda"
      resumen="Kraken atiende a Europa desde Irlanda, así que no presenta los modelos 172 y 173 españoles: tus datos llegan a Hacienda por DAC8, los de 2026 en 2027. En la Renta declaras ventas, cambios entre criptomonedas, staking y futuros, y para calcularlo necesitas dos archivos de Kraken: Operaciones y Libro mayor. Si con otras plataformas extranjeras pasas de 50.000 € a 31 de diciembre, presentas además el Modelo 721."
      preguntas={[
        {
          p: "¿Kraken informa a Hacienda?",
          r: "Sí, desde 2026, a través de la directiva europea DAC8: Kraken comunica tus datos a Irlanda, e Irlanda a la Agencia Tributaria. Los de 2026 llegan, como tarde, el 30 de septiembre de 2027. Antes de 2026 no informaba directamente a Hacienda, pero eso no te eximía de declarar.",
        },
        {
          p: "¿Qué archivo de Kraken necesito para la Renta?",
          r: "Dos: el de Operaciones (Trades) y el de Libro mayor (Ledgers), en CSV y desde el día en que abriste la cuenta. Con uno solo falta información: el staking y las transferencias están en el libro mayor, y el detalle de cada venta, en las operaciones.",
        },
        {
          p: "¿El staking de Kraken tributa aunque no venda nada?",
          r: "Sí. Cada recompensa es un rendimiento del capital mobiliario por su valor en euros el día en que la recibes, en la base del ahorro. Ese valor es también su coste cuando más adelante la vendas.",
        },
        {
          p: "¿Tengo que presentar el Modelo 721 por Kraken?",
          r: "Solo si a 31 de diciembre la suma de lo que tienes en Kraken y en el resto de plataformas extranjeras pasa de 50.000 €. Se presenta del 1 de enero al 31 de marzo y no se paga nada.",
        },
      ]}
      titulo="Kraken y Hacienda: qué informa y cómo declararlo"
      entradilla="Kraken da servicio a sus clientes europeos desde Irlanda. Desde 2026 tus operaciones llegan a Hacienda por la vía europea, y declararlas bien empieza por descargar los dos archivos correctos."
      tema="Criptomonedas"
      fecha="noviembre de 2026"
      cta={{
        titulo: "Te pasamos tu Kraken a la Renta, operación por operación",
        texto: "Cruzamos operaciones y libro mayor, aplicamos el método FIFO en euros, incluimos staking y futuros, y te dejamos el informe que lo justifica.",
        href: "/empezar/?plan=cripto",
        boton: "Calcular mi presupuesto",
      }}
      fuentes={[
        { nombre: "Kraken: cómo exportar el historial de tu cuenta", url: "https://support.kraken.com/hc/en-us/articles/208267878-How-to-export-your-account-history" },
        { nombre: "Kraken: licencia MiCA del Banco Central de Irlanda", url: "https://blog.kraken.com/news/mica-license-central-bank-of-ireland" },
        { nombre: "Comisión Europea: DAC8", url: "https://taxation-customs.ec.europa.eu/taxation/tax-transparency-cooperation/administrative-co-operation-and-mutual-assistance/directive-administrative-cooperation-dac/dac8_en" },
        { nombre: "Agencia Tributaria: preguntas frecuentes de los modelos 172 y 173", url: "https://sede.agenciatributaria.gob.es/Sede/todas-gestiones/impuestos-tasas/declaraciones-informativas/modelo-172-declaracion-informativa-sobre-virtuales/preguntas-frecuentes.html" },
      ]}
    >
      <h2>Qué sabe Hacienda de tu cuenta de Kraken</h2>
      <p>
        En junio de 2025 Kraken obtuvo su licencia europea MiCA del Banco Central de Irlanda, y desde esa entidad
        atiende a sus clientes de toda Europa, también a los españoles. No es una plataforma residente en España, así
        que los modelos 172 y 173, que presentan las plataformas españolas, no son la vía por la que llegan tus datos.
      </p>
      <p>
        La vía es la directiva DAC8. Desde el 1 de enero de 2026, Kraken registra la residencia fiscal de cada cliente y
        sus operaciones, las comunica a Irlanda, e Irlanda las envía a la Agencia Tributaria. Las de 2026 se
        intercambian como tarde el 30 de septiembre de 2027, a tiempo para revisar la Renta de 2026. Lo explicamos en{" "}
        <Link href="/guias/dac8-criptomonedas/">DAC8: qué sabrá Hacienda de tus criptomonedas</Link>.
      </p>

      <h2>Qué tienes que declarar</h2>
      <ul>
        <li>
          <strong>Ventas por euros o dólares</strong>: ganancia o pérdida patrimonial en la base del ahorro, del 19 % al
          30 %.
        </li>
        <li>
          <strong>Cambios entre criptomonedas</strong>, incluidas las conversiones a stablecoins: también tributan. Ver{" "}
          <Link href="/guias/permutas-criptomonedas-fifo/">Permutas de criptomonedas y método FIFO</Link>.
        </li>
        <li>
          <strong>Recompensas de staking</strong>: tributan cuando las recibes, por su valor en euros ese día. Ver{" "}
          <Link href="/guias/staking-defi-impuestos/">Staking y DeFi: cómo tributan</Link>.
        </li>
        <li>
          <strong>Margen y futuros</strong>: cada posición que cierras deja una ganancia o una pérdida que también va a
          la Renta. Son operaciones que conviene revisar una a una, porque el archivo de Kraken las separa en varios
          movimientos.
        </li>
      </ul>

      <h2>Los dos archivos que necesitas</h2>
      <p>
        Kraken permite exportar varios tipos de historial, y para la Renta hacen falta dos, porque cada uno cuenta una
        parte:
      </p>
      <ul>
        <li>
          <strong>Operaciones (Trades)</strong>: cada compra y venta ejecutada, con su precio y su comisión.
        </li>
        <li>
          <strong>Libro mayor (Ledgers)</strong>: todos los cambios de saldo, es decir, depósitos, retiradas,
          comisiones, recompensas de staking y movimientos entre tus cuentas.
        </li>
      </ul>
      <p>
        Con solo las operaciones te faltan el staking y las transferencias; con solo el libro mayor, el detalle de
        cada venta. El cálculo bueno cruza los dos.
      </p>
      <ol>
        <li>Inicia sesión, pulsa el icono de tu perfil y entra en Documentos (o Extractos, según la versión).</li>
        <li>Crea una exportación de Operaciones y otra de Libro mayor, en CSV.</li>
        <li>
          Pon como fecha de inicio el día que abriste la cuenta, no el 1 de enero: el método FIFO necesita tus compras
          más antiguas.
        </li>
        <li>Descarga los archivos cuando estén listos y guárdalos junto con los de otras plataformas.</li>
      </ol>

      <h2>Un caso con cifras</h2>
      <p>Ejemplo con datos inventados y sin comisiones. Javier usa Kraken y en 2026 hace esto:</p>
      <ul>
        <li>
          <strong>Cobra staking de DOT</strong> a lo largo del año por un valor total de 300 €, el día en que le llega
          cada recompensa. Es rendimiento del capital mobiliario.
        </li>
        <li>
          <strong>Vende 1 ETH por 3.200 €</strong>, que compró en 2023 por 1.700 €. Ganancia patrimonial de 1.500 €.
        </li>
        <li>
          <strong>A 31 de diciembre tiene en Kraken 18.000 €</strong> y no usa otras plataformas extranjeras: no presenta
          el 721.
        </li>
      </ul>
      <p>
        Declara 1.800 € en la base del ahorro y paga el 19 %: 342 €, si no tiene otras rentas del ahorro. El staking
        aparece en el libro mayor y la venta en el archivo de operaciones: si solo hubiera descargado uno, le faltaría la
        mitad.
      </p>

      <h2>Errores que vemos con Kraken</h2>
      <ul>
        <li>Descargar solo el archivo de operaciones y olvidar el staking, que está en el libro mayor.</li>
        <li>Exportar solo el año de la Renta: el FIFO necesita las compras desde que abriste la cuenta.</li>
        <li>Contar como venta una transferencia entre tus cuentas o a tu wallet, que no tributa.</li>
        <li>Tomar los importes en dólares sin pasarlos a euros con el cambio de cada día.</li>
      </ul>

      <h2>¿Tienes que presentar el Modelo 721?</h2>
      <p>
        Kraken custodia tus criptomonedas desde fuera de España. Si a 31 de diciembre sumabas más de 50.000 € en
        criptomonedas en plataformas extranjeras, presentas el Modelo 721 entre el 1 de enero y el 31 de marzo. No se
        paga nada, pero es obligatorio. Más en{" "}
        <Link href="/guias/modelo-721/">Modelo 721: quién tiene que presentarlo y cuándo</Link>.
      </p>

      <h2>Si hay años sin declarar</h2>
      <p>
        Lo que no declaraste de 2022 en adelante puede regularizarse con complementarias voluntarias: recargo del 1 %
        más otro 1 % por mes completo de retraso, y del 15 % más intereses pasados doce meses, sin sanción. Hacerlo
        antes de que lleguen los primeros datos de DAC8 es lo más barato. Si ya tienes una carta, mira{" "}
        <Link href="/guias/requerimiento-hacienda/">Te ha llegado una carta de Hacienda: qué hacer</Link>.
      </p>
      <p>
        ¿Usas más de una plataforma? Tienes las guías de <Link href="/guias/binance-hacienda/">Binance</Link>, <Link href="/guias/coinbase-hacienda/">Coinbase</Link>, <Link href="/guias/bit2me-hacienda/">Bit2Me</Link> y <Link href="/guias/bitpanda-hacienda/">Bitpanda</Link>, y cómo juntarlo todo en{" "}
        <Link href="/guias/declarar-criptomonedas-renta/">Cómo declarar criptomonedas en la Renta</Link>.
      </p>
    </Articulo>
  );
}
