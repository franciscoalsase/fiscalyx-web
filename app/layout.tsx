import type { Metadata } from "next";
import localFont from "next/font/local";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import "./globals.css";
import { site } from "@/lib/site";

// Dos letras con licencia abierta (OFL): Gloock para los titulares y las cifras, Familjen Grotesk para todo lo demás.
const titular = localFont({
  src: "./fuentes/gloock.woff2",
  weight: "400",
  variable: "--fuente-titular",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

const texto = localFont({
  src: "./fuentes/familjen.woff2",
  weight: "400 700",
  variable: "--fuente-texto",
  display: "swap",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  authors: [{ name: site.owner, url: `${site.url}/quienes-somos/` }],
  title: {
    default: "Gestoría y asesoría online para autónomos y SL | Fiscalyx",
    template: "%s | Fiscalyx",
  },
  description:
    "Gestoría y asesoría online para autónomos y SL, con un economista colegiado asignado. Renta incluida y sin permanencia, desde 49 €/mes + IVA.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Gestoría y asesoría online para autónomos y SL | Fiscalyx",
    description:
      "Economistas colegiados. Impuestos y contabilidad por una cuota fija, con un asesor asignado.",
    url: site.url,
    siteName: "Fiscalyx",
    locale: "es_ES",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Fiscalyx, gestoría y asesoría online para autónomos y sociedades" }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

const datosEstructurados = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  "@id": `${site.url}/#organizacion`,
  name: "Fiscalyx",
  description: "Gestoría y asesoría online para autónomos y sociedades: impuestos, contabilidad, Renta y criptomonedas.",
  url: site.url,
  email: site.email,
  telephone: `+${site.phoneIntl}`,
  areaServed: { "@type": "Country", name: "España" },
  priceRange: "Desde 49 € al mes",
  logo: `${site.url}/logo-512.png`,
  image: `${site.url}/og.png`,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:30",
      closes: "17:30",
    },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Alicante",
    addressRegion: "Comunitat Valenciana",
    addressCountry: "ES",
  },
  founder: {
    "@type": "Person",
    "@id": `${site.url}/#francisco-seva`,
    name: site.owner,
    jobTitle: "Economista colegiado",
    url: `${site.url}/quienes-somos/`,
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Colegiación profesional",
        name: `Economista colegiado n.º ${site.colegiado}`,
        recognizedBy: { "@type": "Organization", name: site.colegio },
      },
      { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: "Grado en Economía" },
    ],
  },
  knowsAbout: [
    "Gestoría para autónomos",
    "Gestoría para sociedades limitadas",
    "Impuesto sobre Sociedades",
    "IVA",
    "IRPF",
    "Declaración de la Renta",
    "Fiscalidad de criptomonedas",
    "Modelo 721",
  ],
};

const efectos = `document.documentElement.classList.add("js");
addEventListener("DOMContentLoaded",function(){
  var els=document.querySelectorAll("[data-revelar]");
  // La cabecera de la portada deja ver los hilos y se vuelve blanca al bajar.
  var cp=document.querySelector(".cabecera-portada");
  if(cp){var pg=function(){cp.classList.toggle("pegada",scrollY>12)};addEventListener("scroll",pg,{passive:true});pg()}
  document.addEventListener("keydown",function(e){var m=e.key==="Escape"&&document.querySelector(".menu-movil[open]");if(m){m.removeAttribute("open");m.querySelector("summary").focus()}});
  if(location.hash==="#contacto"){var ca=document.querySelector(".fx-caso");if(ca)ca.open=true}
  var pa=document.querySelector(".portada .acciones, .fx-entrada .fx-boton"),bm=document.querySelector(".barra-movil");
  if(pa&&bm&&("IntersectionObserver" in window)){new IntersectionObserver(function(es){bm.classList.toggle("oculta",es[0].isIntersecting)}).observe(pa)}
  if(!("IntersectionObserver" in window)){els.forEach(function(e){e.classList.add("visible")});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("visible");io.unobserve(e.target)}})},{threshold:0.35});
  els.forEach(function(e){io.observe(e)});
});`;

// Vercel Web Analytics: sin cookies y sin datos personales. Carga el script de forma diferida.
const analitica = `window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};if(/fiscalyx\\.com$/.test(location.hostname)){var s=document.createElement("script");s.defer=true;s.src="/_vercel/insights/script.js";document.head.appendChild(s)}`;

// El nombre cambia con el contenido, para que nadie se quede con una copia vieja en la caché.
const cinta = `/cinta.js?v=${createHash("md5").update(readFileSync("public/cinta.js")).digest("hex").slice(0, 8)}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${titular.variable} ${texto.variable}`} suppressHydrationWarning>
      <head>
        <script id="efectos" dangerouslySetInnerHTML={{ __html: efectos }} />
        <script id="analitica" dangerouslySetInnerHTML={{ __html: analitica }} />
      </head>
      <body>
        <a className="saltar" href="#contenido">
          Saltar al contenido
        </a>
        {children}
        <script id="cinta" src={cinta} defer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(datosEstructurados) }}
        />
      </body>
    </html>
  );
}
