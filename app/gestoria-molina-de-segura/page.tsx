import type { Metadata } from "next";
import Link from "next/link";
import { PaginaLocal } from "@/components/PaginaLocal";

export const metadata: Metadata = {
  title: "Gestoría en Molina de Segura: gestoría online para autónomos",
  description:
    "Gestoría online en Molina de Segura: asesoría fiscal para sociedades y autónomos de Molina de Segura: tipos del Impuesto sobre Sociedades en 2026 y 2027, empresas nuevas y reserva de capitalización.",
  alternates: { canonical: "/gestoria-molina-de-segura/" },
};

export default function GestoriaMolinaDeSegura() {
  return (
    <PaginaLocal
      zona="Molina de Segura"
      titulo="Gestoría en Molina de Segura para pymes industriales y autónomos"
      entradilla="Llevamos la contabilidad y los impuestos de sociedades y autónomos de Molina de Segura y la Vega Media: industria alimentaria, transporte, talleres, distribución y servicios. Online, con cuota fija y el mismo asesor todo el año."
      municipios={["Alguazas", "Las Torres de Cotillas", "Lorquí", "Ceutí", "Archena", "Alcantarilla"]}
      areaServida={["Molina de Segura", "Vega Media del Segura", "Región de Murcia"]}
      intro={
        <>
          <h2>Una ciudad de polígonos y pequeñas sociedades</h2>
          <p>
            Molina de Segura tiene más de 78.000 habitantes y es uno de los municipios industriales de la Región,
            con tradición en la conserva y la industria alimentaria. Muchas de sus empresas son sociedades limitadas
            pequeñas: proveedores, talleres, transportistas y distribuidores con pocos trabajadores y cuentas
            ajustadas.
          </p>
          <p>
            Para esas sociedades, el Impuesto sobre Sociedades ya no es un 25 % para todos. Desde 2025 el tipo baja cada
            año según lo que facture la empresa, y hay incentivos para las que reinvierten el beneficio en vez de
            repartirlo. Saber en qué tramo estás y planificar el cierre del ejercicio se nota en la cuota.
          </p>
          <p>
            La sede de Fiscalyx está en Alicante. Trabajamos en remoto, por WhatsApp, teléfono y correo, y cuando hace
            falta revisar algo en persona, lo concertamos.
          </p>
        </>
      }
      fiscalTitulo="Lo que paga tu sociedad en 2026 y 2027"
      fiscalFilas={[
        ["Si facturaste menos de 1 millón el año anterior", "En 2026, el 19 % por los primeros 50.000 € de base imponible y el 21 % por el resto. Desde 2027, el 17 % y el 20 %"],
        ["Entre 1 y 10 millones", "El 23 % en 2026 y el 22 % en 2027, hasta llegar al 20 % en 2029"],
        ["Sociedades recién creadas", "El 15 % el primer año con beneficio y el siguiente"],
        ["Si dejas el beneficio en la empresa", "La reserva de capitalización reduce la base en el 20 % de lo que crecen los fondos propios, con un tope del 20 % de la base (25 % si facturas menos de 1 millón). Tienes que mantener ese aumento y una reserva que no puedes repartir durante tres años"],
      ]}
      fiscalNota={
        <p>
          La cifra que manda es la facturación del año anterior, así que una sociedad que pasa del millón cambia de
          tipo al año siguiente. Antes de cerrar el ejercicio revisamos contigo en qué tramo estás, si te conviene
          dotar la reserva de capitalización y cuánto sacar como sueldo o como dividendo. Lo explicamos en la guía de{" "}
          <Link href="/guias/cobrar-de-tu-sociedad/">cómo cobrar de tu sociedad</Link>, y si tu empresa está creciendo,
          mira también las cifras que cambian tus obligaciones en la página de{" "}
          <Link href="/gestoria-alcoy/">Alcoy</Link>.
        </p>
      }
      fuentes={[
        { nombre: "Población de los municipios de la Región de Murcia (CREM)", url: "https://econet.carm.es/inicio/-/crem/sicrem/PM_censo/series/pdf/sec2_sec2.pdf" },
        { nombre: "Tipos de gravamen del Impuesto sobre Sociedades (Agencia Tributaria)", url: "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/manual-sociedades-2025/principales-novedades-impuesto-sobre-sociedades-2025/tipos-gravamen.html" },
        { nombre: "Reserva de capitalización (Agencia Tributaria)", url: "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/manual-sociedades-2025/principales-novedades-impuesto-sobre-sociedades-2025/reserva-capitalizacion.html" },
        { nombre: "Ley 27/2014 del Impuesto sobre Sociedades (artículos 25 y 29)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2014-12328" },
      ]}
      preguntas={[
        {
          p: "Mi sociedad facturó 600.000 € y tuvo 80.000 € de beneficio. ¿Cuánto paga en 2026?",
          r: "Con esos datos, y sin otros ajustes ni deducciones, 50.000 € al 19 % y 30.000 € al 21 %: 9.500 € más 6.300 €, 15.800 € en total. Si dotas la reserva de capitalización, la base baja y la cuota también. Es un ejemplo: con tus cuentas reales lo calculamos antes del cierre.",
        },
        {
          p: "Este año pasaremos del millón de facturación. ¿Qué cambia?",
          r: "El año que viene dejarás de aplicar la escala de las microempresas y pasarás al tipo de las empresas de reducida dimensión. Además, el tope de la reserva de capitalización baja del 25 % al 20 % de la base. Lo tenemos en cuenta para planificar el cierre de este año.",
        },
        {
          p: "Llevo la contabilidad con otra gestoría. ¿Es difícil cambiar?",
          r: "No. Pedimos los libros y las declaraciones presentadas, revisamos que todo cuadre y seguimos desde ahí. Lo explicamos paso a paso en la página de cambiar de gestoría.",
        },
        {
          p: "¿Tenéis oficina en Molina de Segura?",
          r: "No. La sede está en Alicante y trabajamos en remoto, por WhatsApp, teléfono, correo y videollamada. Si necesitas que nos veamos para empezar o revisar algo importante, lo concertamos.",
        },
      ]}
    />
  );
}
