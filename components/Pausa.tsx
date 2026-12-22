// Botón para parar los hilos de la portada (WCAG 2.2.2). Hay uno en la cabecera, para pantallas anchas,
// y otro junto a los mandos, para el móvil: el CSS deja visible solo uno.
export function Pausa({ clase }: { clase: string }) {
  return (
    <button type="button" data-pausa="" className={`pausa ${clase}`} aria-pressed="false" aria-label="Parar el movimiento" title="Parar el movimiento">
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
        <path data-icono="" d="M3 2h3.4v12H3zM9.6 2H13v12H9.6z" fill="currentColor" />
      </svg>
    </button>
  );
}
