// Sección de ayudas locales en las páginas de ciudad: una tabla corta, cómo tributan y las fuentes oficiales.
const COLUMNAS = ["Ayuda", "Para quién", "Cuánto", "Plazo en 2026"];

export function SeccionAyudas({
  id,
  titulo,
  filas,
  children,
  fuentes,
}: {
  id: string;
  titulo: string;
  filas: [string, string, string, string][];
  children: React.ReactNode;
  fuentes: { nombre: string; url: string }[];
}) {
  return (
    <section className="seccion seccion-banda" aria-labelledby={id}>
      <div className="contenedor texto-estrecho local-texto">
        <h2 id={id}>{titulo}</h2>
        {/* En el móvil cada ayuda se apila con su etiqueta delante; los role mantienen la tabla para los lectores de pantalla. */}
        <div className="tabla-scroll tabla-ayudas-caja" tabIndex={0}>
          <table className="tabla tabla-ayudas" role="table">
            <thead role="rowgroup">
              <tr role="row">
                {COLUMNAS.map((c) => (
                  <th key={c} scope="col" role="columnheader">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody role="rowgroup">
              {filas.map((f) => (
                <tr key={f[0]} role="row">
                  <th scope="row" role="rowheader">
                    {f[0]}
                  </th>
                  {f.slice(1).map((v, i) => (
                    <td key={i} role="cell" data-etiqueta={COLUMNAS[i + 1]}>
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {children}
        <p className="nota-fuente">
          Fuentes:{" "}
          {fuentes.map((f, i) => (
            <span key={f.url}>
              {i > 0 ? ", " : ""}
              <a href={f.url} target="_blank" rel="noopener noreferrer">
                {f.nombre}
              </a>
            </span>
          ))}
          .
        </p>
      </div>
    </section>
  );
}
