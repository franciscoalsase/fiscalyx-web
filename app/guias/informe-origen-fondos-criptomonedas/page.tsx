import type { Metadata } from "next";
import Link from "next/link";
import { Articulo } from "@/components/Articulo";

export const metadata: Metadata = {
  title: "Informe de origen de fondos de criptomonedas",
  description:
    "Cómo justificar ante el banco o el notario el dinero que viene de criptomonedas: qué documentos piden, qué debe llevar el informe de trazabilidad y qué hacer si te retienen una transferencia.",
  alternates: { canonical: "/guias/informe-origen-fondos-criptomonedas/" },
};

export default function InformeOrigenFondos() {
  return (
    <Articulo
      slug="informe-origen-fondos-criptomonedas"
      resumen="Es un informe que sigue tu dinero desde las transferencias con las que compraste criptomonedas hasta la venta que llega a tu banco, con los justificantes de cada paso y lo que has declarado. Lo piden bancos y notarios por la normativa de prevención del blanqueo de capitales."
      titulo="Informe de origen de fondos de criptomonedas: cómo justificarlo ante el banco"
      entradilla="Cuando sacas una cantidad importante de un exchange o la usas para comprar una vivienda, el banco o el notario te van a preguntar de dónde sale ese dinero. La respuesta es un informe de trazabilidad que siga tus euros desde que entraron hasta que vuelven a tu cuenta. Te contamos qué debe llevar y cómo se prepara."
      tema="Criptomonedas"
      fecha="diciembre de 2026"
      cta={{
        titulo: "Te preparamos el informe de origen de fondos",
        texto: "Reconstruimos tus operaciones en cada exchange y monedero, comprobamos qué has declarado y te entregamos un informe firmado por un economista colegiado. Precio cerrado antes de empezar, según plataformas y operaciones.",
        href: "/empezar/?plan=cripto",
        boton: "Calcular mi presupuesto",
      }}
      fuentes={[
        { nombre: "Banco de España: los bancos pueden bloquear una transferencia relacionada con criptomonedas", url: "https://clientebancario.bde.es/pcb/es/blog/puede-bloquear-mi-banco-una-transferencia-para-comprar-criptomonedas-.html" },
        { nombre: "Ley 10/2010 de prevención del blanqueo de capitales y de la financiación del terrorismo", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2010-6737" },
        { nombre: "Real Decreto 304/2014, reglamento de la Ley 10/2010 (artículo 20, medidas reforzadas)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2014-4742" },
        { nombre: "Agencia Tributaria: tributación de la compraventa de monedas virtuales", url: "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c11-ganancias-perdidas-patrimoniales/monedas-virtuales/compra-venta-monedas-virtuales-tributacion-inversor.html" },
      ]}
      preguntas={[
        {
          p: "¿Es obligatorio tener un informe de origen de fondos?",
          r: "No hay un modelo oficial ni una ley que te obligue a tenerlo. Pero el banco sí está obligado a conocer el origen del dinero que recibe y puede retener una transferencia o limitar tu cuenta hasta que lo justifiques. El informe es la forma ordenada de darle esa justificación.",
        },
        {
          p: "¿Qué documentos pide el banco para justificar dinero de criptomonedas?",
          r: "Lo habitual es el historial de operaciones de cada exchange, los extractos de las transferencias con las que compraste, los movimientos entre monederos y tus declaraciones de la Renta de los años con ventas. Muchos bancos lo aceptan antes si va ordenado en un informe de trazabilidad firmado por un profesional.",
        },
        {
          p: "¿Quién puede hacer el informe de trazabilidad?",
          r: "Puedes reunir tú los documentos, pero un informe preparado y firmado por un profesional suele aceptarse antes, porque explica cada paso, cuadra las cifras con tus declaraciones y deja claro qué está documentado y qué no.",
        },
        {
          p: "¿Sirve el informe para comprar una vivienda con dinero de criptomonedas?",
          r: "Sí, es justo uno de los casos en que más se pide. El notario identifica los medios de pago de la compraventa y el banco que concede la hipoteca o recibe la entrada revisa su origen. Conviene tenerlo listo antes de firmar las arras, no la semana de la escritura.",
        },
        {
          p: "Compré criptomonedas en un exchange que ya no existe. ¿Puedo justificarlo?",
          r: "Muchas veces, sí. Se reconstruye con los extractos del banco que muestran la transferencia de entrada, los correos de confirmación, los movimientos en la cadena de bloques hacia tus monederos y el historial de las plataformas que siguen abiertas. El informe dice qué parte está documentada y cuál se reconstruye.",
        },
        {
          p: "¿Cuánto se tarda en preparar?",
          r: "Depende de cuántas plataformas, monederos y años haya. Con dos o tres exchanges y el historial descargado, unos días. Si hay que reconstruir plataformas cerradas o muchas operaciones en DeFi, más. Te damos el plazo y el precio antes de empezar.",
        },
      ]}
    >
      <h2>Por qué te lo piden</h2>
      <p>
        Los bancos, los notarios y otras profesiones están obligados por la Ley 10/2010 de prevención del blanqueo de
        capitales a conocer a sus clientes y el origen del dinero con el que operan. Cuando una operación les parece de
        más riesgo, el reglamento les obliga a pedir documentación adicional sobre el origen de los fondos y del
        patrimonio del cliente. Las criptomonedas, por su naturaleza, entran a menudo en esa categoría.
      </p>
      <p>
        El Banco de España explica que el banco puede bloquear una transferencia relacionada con criptomonedas o pedir
        controles adicionales, y que debe darte al menos una explicación genérica citando esa ley. En la práctica, el
        dinero se queda retenido hasta que aportas lo que te piden.
      </p>

      <h2>Cuándo suele pasar</h2>
      <ul>
        <li>
          Al <Link href="/guias/retirar-dinero-binance-hacienda/">retirar una cantidad importante de un exchange</Link> a
          tu cuenta, sobre todo si es la primera vez o si viene de una plataforma que cierra, como{" "}
          <Link href="/guias/binance-hacienda/">Binance en España</Link>.
        </li>
        <li>Al usar ese dinero para dar la entrada de una vivienda o pagarla entera.</li>
        <li>Al abrir una cuenta en otra entidad y declarar que tu patrimonio viene de criptomonedas.</li>
        <li>Cuando el banco revisa periódicamente tu perfil y ve movimientos que no encajan con tus ingresos.</li>
      </ul>

      <h2>Cómo justificar ante el banco el dinero de tus criptomonedas, paso a paso</h2>
      <ol className="pasos-guia">
        <li>
          <strong>Pregunta qué te piden exactamente.</strong> Cada banco lo formula a su manera: un formulario de origen de
          fondos, un informe, extractos o una declaración firmada. Pide que te lo digan por escrito y con plazo.
        </li>
        <li>
          <strong>Descarga el historial completo de cada plataforma.</strong> Depósitos, compras, ventas, envíos y
          retiradas, desde el primer día, en CSV o PDF. Hazlo antes de que una plataforma cierre o limite tu cuenta.
        </li>
        <li>
          <strong>Junta los extractos de tus bancos</strong> con las transferencias que mandaste a cada exchange y la que
          ahora quieres recibir.
        </li>
        <li>
          <strong>Añade tus declaraciones de la Renta</strong> de los años en que vendiste, y el Modelo 721 si lo
          presentaste.
        </li>
        <li>
          <strong>Ordénalo en un informe que una todo sin huecos</strong>, del primer euro a la retirada, con un anexo de
          justificantes. Es lo que se explica en el apartado siguiente.
        </li>
      </ol>
      <p>
        Si el banco <strong>ya te ha retenido una transferencia</strong>, no la canceles ni la mandes a otra cuenta tuya:
        eso suele empeorar la sospecha. Contesta dentro del plazo que te den, con la documentación ordenada, y guarda
        copia de todo lo que envíes. Si no te dan ninguna explicación, el Banco de España recuerda que al menos deben
        darte una genérica que cite la ley de prevención del blanqueo, y que puedes reclamar a su servicio de atención
        al cliente.
      </p>

      <h2>Qué tiene que demostrar el informe</h2>
      <p>
        Un buen informe de trazabilidad sigue el rastro completo, sin saltos, desde el dinero que pusiste hasta el que
        vuelve a tu banco:
      </p>
      <ol>
        <li>
          <strong>Los euros de partida.</strong> Las transferencias o pagos con tarjeta desde tus cuentas a cada
          exchange, con sus extractos. Si ese dinero venía de tu nómina o de tus ahorros, ya está justificado.
        </li>
        <li>
          <strong>Las compras.</strong> Qué compraste, cuándo y a qué precio, según el historial de cada plataforma.
        </li>
        <li>
          <strong>Los movimientos entre plataformas y monederos.</strong> Cada envío, con su identificador en la
          cadena de bloques, para demostrar que las criptomonedas siguieron siendo tuyas.
        </li>
        <li>
          <strong>Las ventas y la retirada.</strong> La venta que genera los euros y la transferencia que llega a tu
          cuenta.
        </li>
        <li>
          <strong>Lo que has declarado.</strong> El resultado fiscal de cada año y las declaraciones de la Renta
          presentadas, para que se vea que la ganancia ha tributado.
        </li>
      </ol>

      <h2>Un ejemplo</h2>
      <p>Con datos inventados, así se resume el recorrido de un cliente que quiere dar la entrada de un piso:</p>
      <div className="tabla-scroll" tabIndex={0}>
        <table className="tabla tabla-guia">
          <caption className="visualmente-oculto">Ejemplo ficticio de trazabilidad de unos fondos procedentes de criptomonedas</caption>
          <thead>
            <tr>
              <th scope="col">Fecha</th>
              <th scope="col">Qué pasa y cómo se justifica</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Marzo de 2019</th>
              <td>
                Transfiere 6.000&nbsp;€ de su cuenta nómina a un exchange y compra bitcoin
                <span className="tabla-justifica">Se justifica con: extracto bancario e historial del exchange</span>
              </td>
            </tr>
            <tr>
              <th scope="row">Junio de 2021</th>
              <td>
                Envía sus bitcoin a un monedero propio
                <span className="tabla-justifica">Se justifica con: historial de retiradas e identificador de la operación en la cadena</span>
              </td>
            </tr>
            <tr>
              <th scope="row">Octubre de 2026</th>
              <td>
                Los envía a una plataforma autorizada, los vende por 48.000&nbsp;€ y los retira a su banco
                <span className="tabla-justifica">Se justifica con: historial de depósitos, venta y retirada, y extracto bancario</span>
              </td>
            </tr>
            <tr>
              <th scope="row">Junio de 2027</th>
              <td>
                Declara una ganancia de 42.000&nbsp;€ en la Renta de 2026
                <span className="tabla-justifica">Se justifica con: cálculo FIFO y declaración presentada</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Cada fila va acompañada de sus documentos en un anexo. Lo que el banco quiere ver es que no hay ningún hueco
        entre el dinero de la nómina de 2019 y la transferencia de 2026.
      </p>

      <h2>Si faltan piezas</h2>
      <p>
        Es habitual: un exchange que cerró, compras en P2P, un monedero cuyo historial no se exportó. Muchas veces se
        puede reconstruir con los extractos del banco, los correos de confirmación de las plataformas y los
        movimientos públicos de la cadena de bloques. Lo importante es que el informe diga con claridad qué está
        documentado y qué se ha reconstruido, en vez de presentar como seguro algo que no lo es.
      </p>

      <h2>Y antes del banco, Hacienda</h2>
      <p>
        El informe no sustituye a declarar. Si la ganancia de esas ventas no está en tu Renta, justificar el origen ante
        el banco con un informe que la muestra solo adelanta el problema. Lo primero es poner los años en orden: si no
        declaraste, mira <Link href="/guias/regularizar-criptomonedas/">cómo regularizar criptomonedas</Link>, que
        hacerlo antes de una carta de Hacienda cuesta un recargo y no una sanción. Y para calcular bien lo que tienes
        que declarar, la guía de <Link href="/guias/declarar-criptomonedas-renta/">criptomonedas en la Renta</Link>.
      </p>
    </Articulo>
  );
}
