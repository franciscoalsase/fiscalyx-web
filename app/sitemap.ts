import fechasJson from "@/lib/fechas.json";
import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

import { guias } from "@/lib/guias";

const rutas = [
  "/",
  "/autonomos/",
  "/sociedades/",
  "/declaracion-renta/",
  "/declaraciones-atrasadas/",
  "/asesoria-laboral/",
  "/capitalizar-paro/",
  "/calculadora-criptomonedas/",
  "/criptomonedas/",
  "/calculadora-autonomos/",
  "/calculadora-autonomo-o-sociedad/",
  "/calculadora-cuota-autonomos/",
  "/calculadora-factura-autonomo/",
  "/zonas/",
  "/gestoria-alicante/",
  "/gestoria-vega-baja/",
  "/gestoria-elche/",
  "/gestoria-orihuela/",
  "/gestoria-torrevieja/",
  "/gestoria-benidorm/",
  "/gestoria-alcoy/",
  "/gestoria-elda-petrer/",
  "/gestoria-denia/",
  "/gestoria-san-vicente-del-raspeig/",
  "/gestoria-villena/",
  "/gestoria-xabia/",
  "/gestoria-murcia/",
  "/gestoria-cartagena/",
  "/gestoria-lorca/",
  "/gestoria-molina-de-segura/",
  "/gestoria-mar-menor/",
  "/gestoria-madrid/",
  "/gestoria-andalucia/",
  "/gestoria-cataluna/",
  "/gestoria-galicia/",
  "/gestoria-castilla-y-leon/",
  "/gestoria-castilla-la-mancha/",
  "/gestoria-aragon/",
  "/gestoria-asturias/",
  "/gestoria-baleares/",
  "/gestoria-cantabria/",
  "/gestoria-extremadura/",
  "/gestoria-la-rioja/",
  "/cambiar-de-gestoria/",
  "/empezar/",
  "/precios/",
  "/constituir-sociedad/",
  "/guias/",
  ...guias.map((g) => `/guias/${g.slug}/`),
  "/quienes-somos/",
  "/como-trabajamos-las-guias/",
  "/aviso-legal/",
  "/privacidad/",
  "/condiciones/",
  "/cookies/",
  "/accesibilidad/",
];

const fechas = fechasJson as Record<string, { m: string; p: string }>;

export default function sitemap(): MetadataRoute.Sitemap {
  return rutas.map((ruta) => ({
    url: `${site.url}${ruta}`,
    ...(fechas[ruta] ? { lastModified: new Date(fechas[ruta].m) } : {}),
    changeFrequency: ruta === "/" || ruta === "/criptomonedas/" ? "monthly" : "yearly",
    priority: ruta === "/" ? 1 : ruta === "/criptomonedas/" ? 0.9 : ruta.startsWith("/guias/") ? 0.7 : 0.3,
  }));
}
