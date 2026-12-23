import type { Metadata } from "next";
import Link from "next/link";
import { Preguntas } from "@/components/Preguntas";
import { Cabecera } from "@/components/Cabecera";
import { Pie } from "@/components/Pie";
import { GuiasRelacionadas } from "@/components/GuiasRelacionadas";
import { PresupuestoCripto } from "@/components/PresupuestoCripto";
import { ExtractoInforme } from "@/components/ExtractoInforme";
import { prices, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Asesoría fiscal de criptomonedas y Modelo 721",
  description:
    "Calculamos tus ganancias con criptomonedas operación por operación y presentamos tu Renta y el Modelo 721. Economistas colegiados y precio cerrado.",
  alternates: { canonical: "/criptomonedas/" },
};

const calendario = [
  {
    cuando: "Durante 2026",
    que: "Los exchanges de la UE registran tus saldos y operaciones para comunicarlos a Hacienda.",
  },
  {
    cuando: "Del 6 de abril al 30 de junio de 2027",
    que: "Presentas la Renta de 2026, la primera que cubren esos datos.",
    destacado: true,
  },
  {
    cuando: "Hasta 2031",
    que: "Hacienda puede revisar esa declaración y compararla con lo que le han enviado.",
  },
];

const preguntas = [
  {
    p: "El banco me pide justificar el origen del dinero. ¿Me podéis ayudar?",
    r: "Sí. Preparamos el informe de trazabilidad que siguen los bancos y los notarios: de dónde salieron los euros, qué compraste, cómo se movieron tus criptomonedas y qué has declarado. Te damos el precio cerrado antes de empezar.",
  },
  {
    p: "¿Tributa cambiar una criptomoneda por otra?",
    r: "Sí. Para Hacienda, cambiar bitcoin por ether es una permuta: hay ganancia o pérdida aunque no pases a euros. Por eso hay que calcular cada operación, no solo las retiradas al banco.",
  },
  {
    p: "¿Cómo se declara el staking?",
    r: "Las recompensas se consideran rendimientos del capital mobiliario y se valoran en euros el día en que las recibes. Cuando después las vendes o las cambias, generan además su propia ganancia o pérdida.",
  },
  {
    p: "¿Quién tiene que presentar el Modelo 721?",
    r: "Quien a 31 de diciembre tenga más de 50.000 € en criptomonedas custodiadas por plataformas en el extranjero. Los años siguientes solo vuelves a presentarlo si ese saldo sube más de 20.000 € o si dejas de tenerlas. Lo que guardas en tu propio monedero, sin custodio, no entra en este modelo.",
  },
  {
    p: "¿Sirven de algo las pérdidas?",
    r: "Sí. Se compensan con las ganancias del mismo año, como las de acciones o fondos; si sobran, con hasta el 25 % de los intereses y dividendos, y lo que quede, durante los cuatro años siguientes. Pero hay que declararlas para poder usarlas.",
  },
  {
    p: "No declaré bien años anteriores. ¿Qué hago?",
    r: "Lo más barato suele ser regularizar antes de que Hacienda pregunte, con declaraciones complementarias. Revisamos tu caso y te decimos qué conviene y cuánto costaría, antes de hacer nada.",
  },
  {
    p: "¿Qué necesitáis para empezar?",
    r: "Los historiales de tus exchanges en CSV, o un acceso de solo lectura, y las direcciones públicas de tus monederos. Nunca te pediremos claves privadas ni frases de recuperación.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: preguntas.map((q) => ({
    "@type": "Question",
    name: q.p,
    acceptedAnswer: { "@type": "Answer", text: q.r },
  })),
};

export default function Criptomonedas() {
  return (
    <>
      <Cabecera actual="/criptomonedas/" />
      <main id="contenido">
        <section className="portada portada-cripto portada-oscura">
          <div className="contenedor">
            <div>
              <h1 style={{ maxWidth: "18ch" }}>Tus criptomonedas, declaradas <span className="trazo">operación por operación</span></h1>
              <p className="entradilla">
                Calculamos tus ganancias y pérdidas, presentamos tu Renta y el Modelo 721 y te entregamos el archivo
                para justificarlo si Hacienda pregunta. El precio, antes de empezar y por escrito.
              </p>
              <div className="acciones">
                <a className="boton boton-principal" href="#presupuesto">
                  Mira tu precio
                </a>
                <a
                  className="enlace-sencillo"
                  href={whatsappLink("Hola, quiero presupuesto para mi Renta con criptomonedas. Plataformas que uso: ")}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                >
                  Escríbenos por WhatsApp
                </a>
              </div>
              <p className="portada-condiciones">Exchanges, DeFi, staking y NFT. Nunca te pedimos tus claves privadas ni acceso para mover tus fondos.</p>
            </div>
            <ExtractoInforme />
          </div>
        </section>

        <section className="seccion seccion-banda" id="presupuesto" aria-labelledby="presupuesto-titulo">
          <div className="contenedor">
            <div className="cabeza-seccion">
              <h2 id="presupuesto-titulo">Tu precio en tres preguntas</h2>
              <p>Marca lo que hiciste en el año y te decimos qué plan te corresponde. Sin dejar tus datos.</p>
            </div>
            <PresupuestoCripto />
            <p className="carta-nota" style={{ marginTop: "2rem" }}>
              ¿Prefieres hacer números antes? Usa la <Link href="/calculadora-criptomonedas/">calculadora con FIFO</Link> o
              lee <Link href="/guias/declarar-criptomonedas-renta/">cómo declarar criptomonedas en la Renta</Link>.
            </p>
          </div>
        </section>

        <section className="seccion" aria-labelledby="servicios-titulo">
          <div className="contenedor">
            <div className="cabeza-seccion">
              <h2 id="servicios-titulo">Qué hacemos y cuánto cuesta</h2>
              <p>Con el IVA incluido, y por escrito antes de empezar.</p>
            </div>
            <div className="servicios">
              {prices.cripto.map((s) => (
                <div className="servicio" key={s.name}>
                  <div>
                    <h3>{s.name}</h3>
                    <p>{s.detail}</p>
                  </div>
                  <table className="tabla">
                    <tbody>
                      {s.tiers.map((t) => (
                        <tr key={t.label}>
                          <th scope="row">
                            {t.label}
                            {"criterio" in t && t.criterio ? <span className="tier-criterio">{t.criterio}</span> : null}
                          </th>
                          <td className="importe">{t.price}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
            <p style={{ marginTop: "1.25rem", color: "var(--grafito)", fontSize: "1rem" }}>
              Si además eres cliente de nuestro plan de autónomos, tu Renta con cripto lleva un {prices.descuentoCripto} % de descuento. Atendemos a residentes de toda España, también de Canarias; solo quedan fuera el País Vasco y Navarra, que tienen su propio IRPF.
            </p>
          </div>
        </section>

        <section className="seccion seccion-banda" aria-labelledby="dac8-titulo">
          <div className="contenedor">
            <div className="cabeza-seccion">
              <h2 id="dac8-titulo">Por qué la Renta de 2026 es distinta</h2>
              <p>
                Con la directiva DAC8, Hacienda recibe los datos directamente de las plataformas. Lo explicamos en{" "}
                <Link href="/guias/dac8-criptomonedas/">qué sabrá Hacienda de tus criptomonedas</Link>.
              </p>
            </div>
            <ol className="linea-tiempo">
              {calendario.map((h) => (
                <li key={h.cuando} className={h.destacado ? "destacado" : undefined}>
                  <span className="cuando">{h.cuando}</span>
                  <p>{h.que}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="seccion" aria-labelledby="preguntas-cripto">
          <div className="contenedor">
            <div className="cabeza-seccion">
              <h2 id="preguntas-cripto">Dudas frecuentes</h2>
            </div>
            <Preguntas lista={preguntas} />
            <GuiasRelacionadas slugs={["vender-criptomonedas-fin-de-ano", "impuestos-vender-bitcoin", "binance-hacienda", "regularizar-criptomonedas", "permutas-criptomonedas-fifo", "compensar-perdidas-criptomonedas", "modelo-721", "staking-defi-impuestos", "retirar-dinero-binance-hacienda", "coinbase-hacienda", "bit2me-hacienda", "kraken-hacienda", "bitpanda-hacienda"]} />
          </div>
        </section>
      </main>
      <Pie contacto="/empezar/?plan=cripto" cierre />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
