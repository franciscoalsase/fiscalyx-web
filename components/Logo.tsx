// Símbolo de Fiscalyx: una F hecha con los hilos de la portada. Los de fuera son lo que se queda el cliente;
// los de dentro, lo que va a Hacienda. En pequeño lleva menos líneas para que no se empaste.
export function Simbolo({ alto = 36 }: { alto?: number }) {
  return (
    <svg className="simbolo" width={(alto * 34) / 40} height={alto} viewBox="0 0 34 40" fill="none" strokeWidth="1.9" aria-hidden="true" focusable="false">
      <g stroke="currentColor">
        <path d="M2 40V14A12 12 0 0 1 14 2H34" />
        <path d="M5.2 40V14A8.8 8.8 0 0 1 14 5.2H34" />
        <path d="M8.4 40V14A5.6 5.6 0 0 1 14 8.4H34" />
      </g>
      <g className="simbolo-dentro">
        <path d="M11.6 40V27.6A9.6 9.6 0 0 1 21.2 18H30" />
        <path d="M14.8 40V27.6A6.4 6.4 0 0 1 21.2 21.2H30" />
        <path d="M18 40V27.6A3.2 3.2 0 0 1 21.2 24.4H30" />
      </g>
    </svg>
  );
}

export function Logo() {
  return (
    <span className="logo">
      <Simbolo />
      <span className="logo-texto">Fiscalyx</span>
    </span>
  );
}
