// Genera public/llms.txt a partir de las guías y los precios, para que no se quede desfasado.
// Orden: quiénes somos, los tres servicios con su precio, las 15 guías clave y el resto.
import { readFileSync, writeFileSync } from "node:fs";

const U = "https://www.fiscalyx.com";
const guiasTs = readFileSync("lib/guias.ts", "utf8");
const siteTs = readFileSync("lib/site.ts", "utf8");

const guias = [...guiasTs.matchAll(/slug:\s*"([^"]+)",\s*titulo:\s*"([^"]+)",\s*resumen:\s*"([^"]+)"/g)].map((m) => ({
  slug: m[1],
  titulo: m[2],
  resumen: m[3],
}));
const num = (re) => re.exec(siteTs)?.[1];
const autonomo = num(/autonomoMes:\s*(\d+)/);
const sociedad = num(/sociedadMes:\s*(\d+)/);
const precios = [...siteTs.matchAll(/price:\s*"([^"]+)"/g)].map((m) => m[1]);
const renta = num(/rentaSencilla:\s*(\d+)/);
const sinActividad = num(/trimestreSinActividad:\s*(\d+)/);
const nomina = num(/nominaMes:\s*(\d+)/);
const colegiado = num(/colegiado:\s*"(\d+)"/);
const descuento = num(/descuentoCripto:\s*(\d+)/);

const CLAVE = [
  "binance-hacienda",
  "retirar-dinero-binance-hacienda",
  "coinbase-hacienda",
  "declarar-criptomonedas-renta",
  "impuestos-vender-bitcoin",
  "permutas-criptomonedas-fifo",
  "staking-defi-impuestos",
  "modelo-721",
  "regularizar-criptomonedas",
  "dac8-criptomonedas",
  "gastos-deducibles-autonomos",
  "programas-facturacion-gratis-autonomos",
  "modelo-303-iva-trimestral",
  "modelo-130-retenciones",
  "cuanto-cuesta-una-gestoria",
  "autonomo-o-sociedad",
  "cierre-del-ano-autonomos",
];
const linea = (g) => `- [${g.titulo}](${U}/guias/${g.slug}/): ${g.resumen}`;
const clave = CLAVE.map((s) => guias.find((g) => g.slug === s)).filter(Boolean);
const resto = guias.filter((g) => !CLAVE.includes(g.slug));

const locales = [
  ["gestoria-alicante", "Gestoría en Alicante"],
  ["gestoria-elche", "Gestoría en Elche"],
  ["gestoria-torrevieja", "Gestoría en Torrevieja"],
  ["gestoria-orihuela", "Gestoría en Orihuela"],
  ["gestoria-vega-baja", "Gestoría en la Vega Baja"],
  ["gestoria-benidorm", "Gestoría en Benidorm"],
  ["gestoria-denia", "Gestoría en Dénia"],
  ["gestoria-xabia", "Gestoría en Xàbia"],
  ["gestoria-alcoy", "Gestoría en Alcoy"],
  ["gestoria-elda-petrer", "Gestoría en Elda y Petrer"],
  ["gestoria-villena", "Gestoría en Villena"],
  ["gestoria-san-vicente-del-raspeig", "Gestoría en San Vicente del Raspeig"],
  ["gestoria-murcia", "Gestoría en Murcia"],
  ["gestoria-cartagena", "Gestoría en Cartagena"],
  ["gestoria-lorca", "Gestoría en Lorca"],
  ["gestoria-molina-de-segura", "Gestoría en Molina de Segura"],
  ["gestoria-mar-menor", "Gestoría en el Mar Menor"],
];

const txt = `# Fiscalyx

> Gestoría online para autónomos y sociedades de toda España, y fiscalidad de criptomonedas. La dirige Francisco Seva Soriano, economista colegiado n.º ${colegiado} del Colegio de Economistas de Alicante. Sede en Alicante.

## Servicios y precios

- [Gestoría para autónomos](${U}/autonomos/): ${autonomo} € al mes + IVA. Trimestrales (303, 130, 111, 115), resúmenes anuales (390, 190, 180, 347) y la declaración de la Renta del titular, hasta 100 facturas al trimestre. Economista colegiado asignado, seguimiento todo el año con una reunión al mes si el cliente la pide, y sin permanencia.
- [Gestoría para sociedades](${U}/sociedades/): desde ${sociedad} € al mes + IVA. Contabilidad, impuestos trimestrales, Impuesto sobre Sociedades y cuentas anuales incluidos en la cuota.
- [Criptomonedas](${U}/criptomonedas/): Renta con criptomonedas con IVA incluido: ${precios[0]} (hasta 50 operaciones en 1 o 2 plataformas), ${precios[1]} (hasta 200), ${precios[2]} (hasta 2.000), ${precios[3]} con DeFi o NFT; ${descuento} % de descuento para clientes del plan de autónomos. Modelo 721 ${precios[4]}; diagnóstico de regularización ${precios[5]}, descontable. Atendemos a toda España salvo País Vasco y Navarra; en cripto, también Canarias.
- [Todos los precios](${U}/precios/) y [condiciones de contratación](${U}/condiciones/)

## Guías clave

${clave.map(linea).join("\n")}

## Más guías

${resto.map(linea).join("\n")}

## Calculadoras

- [Calculadora trimestral para autónomos](${U}/calculadora-autonomos/): Modelo 303 (IVA) y Modelo 130 (IRPF) de un trimestre.
- [Calculadora de la cuota de autónomos](${U}/calculadora-cuota-autonomos/): tramo y cuota según los rendimientos netos, con la tabla de 2027.
- [Calculadora de factura de autónomo](${U}/calculadora-factura-autonomo/): IVA, retención de IRPF, total de la factura y lo que se cobra, o cuánto facturar para cobrar una cantidad.
- [Calculadora autónomo o SL](${U}/calculadora-autonomo-o-sociedad/): impuestos y cotizaciones en cada caso.
- [Calculadora de criptomonedas con FIFO](${U}/calculadora-criptomonedas/): ganancia o pérdida de cada venta y cuota estimada.

## Otros servicios

- [Constituir una sociedad limitada](${U}/constituir-sociedad/)
- [Declaración de la Renta](${U}/declaracion-renta/): ${renta} € con IVA incluido la sencilla; el resto, presupuesto cerrado por escrito.
- [Declaraciones atrasadas de autónomo](${U}/declaraciones-atrasadas/): ${sinActividad} € + IVA el trimestre sin actividad; el resto, presupuesto cerrado por escrito.
- [Asesoría laboral: nóminas y seguros sociales](${U}/asesoria-laboral/): ${nomina} € al mes + IVA por trabajador.
- [Cambiar de gestoría](${U}/cambiar-de-gestoria/)
- [Capitalizar el paro (pago único)](${U}/capitalizar-paro/)

## Provincia de Alicante y Región de Murcia

${locales.map(([s, n]) => `- [${n}](${U}/${s}/)`).join("\n")}
- [Todas las zonas y comunidades](${U}/zonas/)

## Sobre nosotros

- [Quiénes somos](${U}/quienes-somos/)
- [Cómo hacemos y revisamos las guías](${U}/como-trabajamos-las-guias/)
- Correo: info@fiscalyx.com
`;
writeFileSync("public/llms.txt", txt);
console.log(`llms.txt: ${clave.length} guías clave y ${resto.length} más`);
