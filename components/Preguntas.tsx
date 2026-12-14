// Preguntas frecuentes en una columna y plegables. El texto de cada respuesta está en la página aunque esté plegado.
export function Preguntas({ lista }: { lista: { p: string; r: React.ReactNode }[] }) {
  return (
    <div className="preguntas-plegables">
      {lista.map((q, i) => (
        <details key={q.p} open={i === 0}>
          <summary>{q.p}</summary>
          <div className="pregunta-respuesta">{q.r}</div>
        </details>
      ))}
    </div>
  );
}
