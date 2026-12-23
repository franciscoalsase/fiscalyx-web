import Link from "next/link";
import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import { Cabecera } from "@/components/Cabecera";
import { Pie } from "@/components/Pie";
import { prices, site, whatsappLink } from "@/lib/site";
import fechasJson from "@/lib/fechas.json";

const fechas = fechasJson as Record<string, { m: string; p: string }>;

type Fuente = { nombre: string; url: string };

// Texto plano de un trozo de JSX, para el índice y el tiempo de lectura.
function texto(n: ReactNode): string {
  if (typeof n === "string" || typeof n === "number") return String(n);
  if (Array.isArray(n)) return n.map(texto).join(" ");
  if (isValidElement(n)) return texto((n.props as { children?: ReactNode }).children);
  return "";
}

const slug = (t: string) =>
  t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Guías de cripto cuyo servicio no es la Renta y tiene otro precio.
const OTRO_SERVICIO = new Set(["modelo-721", "regularizar-criptomonedas", "informe-origen-fondos-criptomonedas"]);

export function Articulo({
  slug: ruta,
  titulo,
  entradilla,
  tema,
  fecha,
  fuentes,
  cta,
  preguntas,
  resumen,
  children,
}: {
  slug?: string;
  titulo: string;
  entradilla: string;
  tema: string;
  fecha: string;
  fuentes: Fuente[];
  cta: { titulo: string; texto: string; href: string; boton: string };
  preguntas?: { p: string; r: string }[];
  resumen?: string;
  children: React.ReactNode;
}) {
  // En las guías de cripto, el botón dice el precio y abre directamente esa opción.
  const cripto = tema === "Criptomonedas";
  const botonCripto = `Declara tus criptos desde ${prices.cripto[0].tiers[0].price}`;
  const llamada = cripto && !OTRO_SERVICIO.has(ruta ?? "") ? { ...cta, href: "/empezar/?plan=cripto", boton: botonCripto } : cta;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: titulo,
    description: entradilla,
    inLanguage: "es-ES",
    ...(ruta && fechas[`/guias/${ruta}/`]
      ? { datePublished: fechas[`/guias/${ruta}/`].p, dateModified: fechas[`/guias/${ruta}/`].m }
      : {}),
    author: {
      "@type": "Person",
      "@id": `${site.url}/#francisco-seva`,
      name: site.owner,
      jobTitle: "Economista colegiado",
      url: `${site.url}/quienes-somos/`,
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Colegiación profesional",
        name: `Economista colegiado n.º ${site.colegiado}`,
        recognizedBy: { "@type": "Organization", name: site.colegio },
      },
    },
    reviewedBy: { "@id": `${site.url}/#francisco-seva` },
    publisher: { "@id": `${site.url}/#organizacion` },
    citation: fuentes.map((f) => f.url),
  };
  const migas = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name: "Guías", item: `${site.url}/guias/` },
      { "@type": "ListItem", position: 3, name: titulo },
    ],
  };

  // Cada h2 del cuerpo recibe un id y entra en el índice.
  const indice: { id: string; t: string }[] = [];
  const cuerpo = Children.toArray(children).map((n) => {
    if (isValidElement(n) && n.type === "h2") {
      const t = texto(n);
      const id = slug(t);
      indice.push({ id, t });
      return cloneElement(n as ReactElement<{ id?: string }>, { id });
    }
    return n;
  });
  if (preguntas?.length) indice.push({ id: "preguntas-frecuentes", t: "Preguntas frecuentes" });
  const faq = preguntas?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: preguntas.map((q) => ({ "@type": "Question", name: q.p, acceptedAnswer: { "@type": "Answer", text: q.r } })),
      }
    : null;
  const f = ruta ? fechas[`/guias/${ruta}/`] : undefined;
  const actualizado = f
    ? `el ${new Date(f.m).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Madrid" })}`
    : `en ${fecha}`;
  const minutos = Math.max(2, Math.round(texto(children).split(/\s+/).filter(Boolean).length / 220));

  return (
    <>
      <Cabecera actual="/guias/" />
      <main id="contenido">
        <article className="articulo">
          <div className="contenedor">
            <header className="articulo-cabeza">
              <p className="miga">
                <Link href="/guias/">Guías</Link> <span aria-hidden="true">/</span> {tema}
              </p>
              <h1>{titulo}</h1>
              <p className="entradilla">{entradilla}</p>
              <div className="sello">
                <p className="sello-quien">
                  Revisado por <Link href="/quienes-somos/">{site.owner}</Link>
                  <span>Economista colegiado n.º {site.colegiado}, {site.colegio}</span>
                </p>
                <p className="sello-cuando">
                  Actualizado {actualizado}
                  <span>{minutos} minutos de lectura</span>
                </p>
              </div>
            </header>

            <div className="articulo-rejilla">
            {indice.length >= 4 && (
              <nav className="indice" aria-label="En esta guía">
                <p className="indice-titulo">En esta guía</p>
                <ol>
                  {indice.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`}>{h.t}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            <div className="articulo-principal">
            <div className="articulo-cuerpo">
              {resumen ? (
                <div className="respuesta-corta">
                  <p className="respuesta-corta-titulo">La respuesta corta</p>
                  <p>{resumen}</p>
                </div>
              ) : null}
              {cuerpo}
              {preguntas?.length ? (
                <>
                  <h2 id="preguntas-frecuentes">Preguntas frecuentes</h2>
                  <dl className="preguntas-abiertas preguntas-guia">
                    {preguntas.map((q) => (
                      <div key={q.p}>
                        <dt>{q.p}</dt>
                        <dd>{q.r}</dd>
                      </div>
                    ))}
                  </dl>
                </>
              ) : null}
            </div>

            <aside className="articulo-cta" aria-label="Contacto">
              <h2>{llamada.titulo}</h2>
              <p>{llamada.texto}</p>
              <div className="acciones">
                <Link className="boton boton-principal" href={llamada.href}>
                  {llamada.boton}
                  {llamada.boton === "Empezar" && <span className="visualmente-oculto"> con Fiscalyx</span>}
                </Link>
                <a className="enlace-sencillo" href={whatsappLink(`Hola, he leído la guía «${titulo}» y tengo una duda: `)} target="_blank" rel="nofollow noopener noreferrer">
                  Escríbenos por WhatsApp
                </a>
              </div>
            </aside>

            <section className="fuentes" aria-labelledby="fuentes-titulo">
              <h2 id="fuentes-titulo">Fuentes</h2>
              <ul>
                {fuentes.map((f) => (
                  <li key={f.nombre + f.url}>
                    <a href={f.url} target="_blank" rel="noopener noreferrer">
                      {f.nombre}
                    </a>
                  </li>
                ))}
              </ul>
              <p>
                Esta guía es información general y no sustituye al análisis de tu caso. La normativa cambia: revisamos
                las guías cada vez que hay novedades. Si ves un error, avísanos: así{" "}
                <Link href="/como-trabajamos-las-guias/">revisamos las guías y anotamos cada corrección</Link>.
              </p>
            </section>
            </div>
            </div>
          </div>
        </article>
      </main>
      {cripto && llamada !== cta ? (
        <Pie cierre contacto="/empezar/?plan=cripto" boton={botonCripto} botonCorto={`Cripto desde ${prices.cripto[0].tiers[0].price}`} />
      ) : (
        <Pie cierre />
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq ? [schema, migas, faq] : [schema, migas]) }} />
    </>
  );
}
