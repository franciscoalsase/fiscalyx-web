import { competidores, revisionCompetidores, type Competidor } from "@/lib/competidores";

// Tabla de alternativas a una gestoría online concreta, sin repetirla a ella.
export function TablaAlternativas({ sin }: { sin: Competidor["id"] }) {
  const filas = competidores.filter((c) => c.id !== sin);
  return (
    <>
      <div className="tabla-scroll" tabIndex={0}>
        <table className="tabla tabla-guia">
          <thead>
            <tr>
              <th scope="col">Gestoría</th>
              <th scope="col">Precio publicado, sin IVA</th>
              <th scope="col">En qué se diferencia</th>
            </tr>
          </thead>
          <tbody>
            {filas.map((c) => (
              <tr key={c.id}>
                <th scope="row">{c.nombre}</th>
                <td>{c.precio}</td>
                <td>{c.diferencia}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="nota-tabla">
        Precios de sus webs revisados el {revisionCompetidores}, sin promociones de los primeros meses. Cambian a menudo:
        compruébalos antes de decidir.
      </p>
    </>
  );
}

export function fuentesAlternativas(sin: Competidor["id"]) {
  return competidores
    .filter((c) => c.fuente.startsWith("http"))
    .sort((a, b) => (a.id === sin ? -1 : b.id === sin ? 1 : 0))
    .map((c) => ({ nombre: `${c.nombre}: precios publicados`, url: c.fuente }));
}
