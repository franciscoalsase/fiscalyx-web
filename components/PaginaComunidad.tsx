import Link from "next/link";
import { PaginaLocal } from "@/components/PaginaLocal";
import { comunidades, ESTATAL_MAX, pct } from "@/lib/comunidades";

const FUENTE = {
  nombre: "Ministerio de Hacienda: Tributación Autonómica, medidas 2026",
  url: "https://www.hacienda.gob.es/es-ES/Areas%20Tematicas/Financiacion%20Autonomica/Paginas/Tributacion-Autonomica-2026.aspx",
};

export function tituloComunidad(slug: string) {
  const c = comunidades.find((x) => x.slug === slug)!;
  return {
    title: `Asesoría y gestoría online en ${c.corto}`,
    description: (() => {
      const larga = `Asesoría y gestoría para autónomos y sociedades de ${c.ciudades[0]}, ${c.ciudades[1]} y toda ${c.corto}, con la escala del IRPF de 2026 aplicada. Economistas colegiados.`;
      return larga.length <= 160
        ? larga
        : `Asesoría y gestoría para autónomos y sociedades de ${c.ciudades[0]} y toda ${c.corto}, con la escala del IRPF de 2026 aplicada. Economistas colegiados.`;
    })(),
    alternates: { canonical: `/gestoria-${c.slug}/` },
  };
}

export function PaginaComunidad({ slug }: { slug: string }) {
  const c = comunidades.find((x) => x.slug === slug)!;
  const maxTotal = Math.round((c.max + ESTATAL_MAX) * 100) / 100;
  const otra = (nombre: string) => {
    const o = comunidades.find((x) => x.slug === nombre)!;
    return Math.round((o.max + ESTATAL_MAX) * 100) / 100;
  };
  // Lo que cambia el tipo máximo frente a la comunidad que menos cobra (Madrid) y la que más (la Comunitat Valenciana).
  const VALENCIANA = 53.85;
  const masQueMadrid = Math.round((maxTotal - otra("madrid")) * 100) / 100;
  const menosQueValencia = Math.round((VALENCIANA - maxTotal) * 100) / 100;
  // «Escala del 8 % al 10 % según el valor» → «8 % a 10 %»; «8 % hasta cierto valor y 10 % por encima» → «8 % o 10 %».
  const tipos = c.itp.match(/[\d,]+\s%/g) ?? [];
  const itpCorto = tipos.length > 1 ? tipos.slice(0, 2).join(c.itp.startsWith("Escala") ? " a " : " o ") : (tipos[0] ?? c.itp);
  const puntos = (n: number) => `${n.toLocaleString("es-ES")} ${n === 1 ? "punto" : "puntos"}`;
  return (
    <PaginaLocal
      zona={c.corto}
      titulo={`Asesoría y gestoría online en ${c.corto}`}
      entradilla={`Impuestos y contabilidad de autónomos y sociedades de ${c.ciudades[0]}, ${c.ciudades[1]} y toda la comunidad. Online, con cuota fija y con las deducciones de tu comunidad en la Renta.`}
      municipios={c.ciudades}
      servicios={false}
      formulario={false}
      ficha={[
        ["Tipo máximo del IRPF", pct(maxTotal)],
        ["Tipo mínimo autonómico", pct(c.min)],
        ["Tramos de la escala", String(c.tramos)],
        ["Compra de vivienda usada", itpCorto],
      ]}
      areaServida={[c.nombre, ...c.ciudades.slice(0, 3)]}
      intro={
        <>
          <h2>Tributar {c.en}: qué cambia</h2>
          <p>{c.intro[0]}</p>
          <p>{c.intro[1]}</p>
          <p>Trabajamos con clientes de {c.ciudades.slice(0, -1).join(", ")} y {c.ciudades[c.ciudades.length - 1]}, entre otros municipios.</p>
        </>
      }
      fiscalTitulo={`Tus impuestos ${c.en} en 2026`}
      fiscalFilas={[
        ["Escala autonómica del IRPF", `${c.tramos} tramos, del ${pct(c.min)} al ${pct(c.max)} (con la estatal, hasta el ${pct(maxTotal)})`],
        ["Mínimo personal y familiar", c.minimo],
        ["Impuesto sobre el Patrimonio", c.patrimonio],
        ["Sucesiones y donaciones", c.sucesiones],
        ["Transmisiones patrimoniales (compra de vivienda usada)", c.itp],
        ["Sucesiones y Transmisiones se presentan ante", c.agencia],
      ]}
      fiscalNota={
        <p>
          {masQueMadrid > 0
            ? `El tipo más alto del IRPF ${c.en} está ${puntos(masQueMadrid)} por encima del de Madrid y ${puntos(menosQueValencia)} por debajo del de la Comunitat Valenciana.`
            : `Es el tipo máximo más bajo de las comunidades que atendemos: ${puntos(menosQueValencia)} menos que en la Comunitat Valenciana.`}{" "}
          Compáralo con el resto en <Link href="/guias/irpf-por-comunidades-2026/">el mapa del IRPF por comunidades</Link> o mira{" "}
          <Link href="/zonas/">todas las zonas donde trabajamos</Link>.
        </p>
      }
      fuentes={[FUENTE]}
      extra={
        <section className="seccion" aria-labelledby="comunidad-deducciones">
          <div className="contenedor texto-estrecho local-texto">
            <h2 id="comunidad-deducciones">Deducciones autonómicas de {c.corto}</h2>
            <ul className="lista-simple">
              {c.deducciones.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </section>
      }
      preguntas={c.preguntas}
    />
  );
}
