// Sección de ayudas locales en las páginas de ciudad: una tabla corta, cómo tributan y las fuentes oficiales.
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
        <div className="tabla-scroll" style={{ margin: "1.25rem 0" }} tabIndex={0}>
          <table className="tabla">
            <thead>
              <tr>
                <th scope="col">Ayuda</th>
                <th scope="col">Para quién</th>
                <th scope="col">Cuánto</th>
                <th scope="col">Plazo en 2026</th>
              </tr>
            </thead>
            <tbody>
              {filas.map((f) => (
                <tr key={f[0]}>
                  <th scope="row">{f[0]}</th>
                  <td>{f[1]}</td>
                  <td>{f[2]}</td>
                  <td>{f[3]}</td>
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
