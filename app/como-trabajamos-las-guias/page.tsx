import type { Metadata } from "next";
import Link from "next/link";
import { PaginaTexto } from "@/components/PaginaTexto";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cómo hacemos y revisamos las guías",
  description:
    "Quién revisa las guías de Fiscalyx, qué fuentes aceptamos, cuándo las actualizamos y la fe de erratas con cada corrección fechada.",
  alternates: { canonical: "/como-trabajamos-las-guias/" },
};

// Fe de erratas: cada corrección de una cifra o de una regla, con su fecha. Lo más reciente, arriba.
const erratas: { fecha: string; iso: string; pagina: string; ruta: string; texto: string }[] = [
  {
    fecha: "14 de diciembre de 2026",
    iso: "2026-12-14",
    pagina: "Comparativa de gestorías online",
    ruta: "/guias/comparativa-gestorias-online/",
    texto:
      "Declarando: decíamos que el plan con presentación de impuestos empezaba en 29,90 € al mes en plan anual. Ese precio es el de su plan sin presentación; con presentación, empieza en 49,90 €. Actualizamos también TaxDown y Taxfix con sus precios de hoy.",
  },
  {
    fecha: "2 de diciembre de 2026",
    iso: "2026-12-02",
    pagina: "Calendario fiscal de 2027",
    ruta: "/guias/calendario-fiscal-autonomos-2027/",
    texto:
      "Cuarto trimestre: decíamos que todos los trimestrales de enero se presentan hasta el día 30. El 111 y el 115 se presentan hasta el 20; el 303 y el 130, hasta el 30 (en 2027, hasta el 1 de febrero). El calendario descargable ya tenía las fechas bien.",
  },
  {
    fecha: "2 de diciembre de 2026",
    iso: "2026-12-02",
    pagina: "Gestoría en Torrevieja",
    ruta: "/gestoria-torrevieja/",
    texto:
      "Modelo 720: decíamos que los bienes se informan cada año. Lo correcto es que se declara cada bloque (cuentas, valores o inmuebles) que pase de 50.000 €, y los años siguientes solo si ese bloque sube más de 20.000 € o si vendes o cancelas algo declarado.",
  },
  {
    fecha: "2 de diciembre de 2026",
    iso: "2026-12-02",
    pagina: "Gestoría para autónomos y calculadora trimestral",
    ruta: "/autonomos/",
    texto:
      "Modelo 130: la regla del 70 % se mira con los ingresos del año anterior. Si ese año al menos el 70 % de tus ingresos profesionales llevó retención, no presentas el 130.",
  },
  {
    fecha: "2 de diciembre de 2026",
    iso: "2026-12-02",
    pagina: "VeriFactu y factura electrónica",
    ruta: "/guias/factura-electronica-verifactu/",
    texto:
      "Calendario: el plan inicial era julio de 2025; el Real Decreto 254/2025 lo aplazó a 2026 y después el Real Decreto-ley 15/2025 lo volvió a mover. Antes lo resumíamos en una sola fecha.",
  },
  {
    fecha: "2 de diciembre de 2026",
    iso: "2026-12-02",
    pagina: "Criptomonedas y portada",
    ruta: "/criptomonedas/",
    texto:
      "DAC8: desde enero de 2026 los exchanges de la UE registran saldos y operaciones de sus clientes; el primer envío a Hacienda llega en 2027. Antes dábamos a entender que ya informaban en 2026.",
  },
  {
    fecha: "2 de diciembre de 2026",
    iso: "2026-12-02",
    pagina: "Comparativa de gestorías online",
    ruta: "/guias/comparativa-gestorias-online/",
    texto: "Actualizados los precios publicados por Declarando y Taxfix, que habían cambiado.",
  },
  {
    fecha: "2 de diciembre de 2026",
    iso: "2026-12-02",
    pagina: "Precios",
    ruta: "/precios/",
    texto:
      "Los precios de criptomonedas, que contratan sobre todo particulares, se muestran ahora con el IVA incluido.",
  },
];

export default function ComoTrabajamos() {
  return (
    <PaginaTexto titulo="Cómo hacemos y revisamos las guías" actualizado="diciembre de 2026">
      <p>
        Las guías de Fiscalyx sirven para que entiendas tu caso antes de decidir. Por eso cada una dice quién la ha
        revisado, cuándo y con qué normas. Así es como trabajamos.
      </p>

      <h2>Quién las revisa</h2>
      <p>
        Cada guía la revisa y la firma {site.owner}, economista colegiado n.º {site.colegiado} del {site.colegio}, antes
        de publicarla y cada vez que cambia algo. Su nombre y la fecha de la última revisión aparecen al principio de cada
        guía. Más sobre él en <Link href="/quienes-somos/">quiénes somos</Link>.
      </p>

      <h2>Qué fuentes aceptamos</h2>
      <p>
        Para una cifra, un plazo o una regla citamos la fuente oficial: el BOE y los boletines autonómicos, la Agencia
        Tributaria, las consultas de la Dirección General de Tributos, la Seguridad Social, el Banco de España, la CNMV o
        el texto oficial de la plataforma de la que hablamos. Al final de cada guía están todas, con su enlace.
      </p>
      <p>
        Cuando hablamos de precios de otras gestorías citamos su web y la fecha en que los revisamos, y guardamos una
        captura de ese día.
      </p>

      <h2>Cuándo las actualizamos</h2>
      <ul>
        <li>Cuando el BOE publica un cambio que afecta a una guía o a una calculadora.</li>
        <li>Antes de cada campaña: los trimestrales en enero, abril, julio y octubre, y la Renta en marzo.</li>
        <li>Cuando un lector o un cliente nos avisa de un error.</li>
      </ul>
      <p>
        Si una norma está anunciada pero aún no es definitiva (por ejemplo, un real decreto-ley pendiente de
        convalidación), lo decimos así y no cambiamos las cifras hasta que lo sea.
      </p>

      <h2>Cómo calculamos los ejemplos</h2>
      <p>
        Los ejemplos con cifras no son casos de clientes: sirven para explicar la cuenta y usan las tablas de la norma vigente en la fecha de la guía. Las
        calculadoras indican con qué tablas trabajan. Son una estimación para orientarte, no sustituyen el estudio de tu
        caso.
      </p>

      <h2>Si ves un error</h2>
      <p>
        Escríbenos a <a href={`mailto:${site.email}`}>{site.email}</a> con la página y lo que crees que está mal. Lo
        revisamos y, si tienes razón, lo corregimos y lo anotamos aquí.
      </p>

      <h2 id="fe-de-erratas">Fe de erratas</h2>
      <p>Cada corrección de una cifra o de una regla, con la fecha en que la hicimos.</p>
      <ul className="erratas">
        {erratas.map((e) => (
          <li key={e.pagina + e.texto.slice(0, 20)}>
            <time dateTime={e.iso}>{e.fecha}</time>. <Link href={e.ruta}>{e.pagina}</Link>. {e.texto}
          </li>
        ))}
      </ul>
    </PaginaTexto>
  );
}
