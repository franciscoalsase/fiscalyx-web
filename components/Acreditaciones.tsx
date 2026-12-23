import Link from "next/link";
import { site } from "@/lib/site";

// Acreditaciones con iconos propios. No se usan los logotipos oficiales: la Agencia Tributaria no lo autoriza a los
// colaboradores sociales, ni en su publicidad ni en su web, y puede excluir del convenio a quien lo haga.
const trazo = { fill: "none", stroke: "currentColor", strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const lista = [
  {
    q: "Agencia Tributaria",
    d: "Colaboradores sociales",
    i: <path d="M7 3.5h11l7 7v18H7zM18 3.5v7h7M11.5 19.5l3.2 3.2 6-6.4" />,
  },
  {
    q: "Seguridad Social",
    d: "Autorizados en el Sistema RED",
    i: <path d="M12 14.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM3.5 27c0-5 3.6-8.5 8.5-8.5s8.5 3.5 8.5 8.5M21 6.2a4.5 4.5 0 0 1 0 7.8M23.5 19c3 1.2 5 4.200 5 8" />,
  },
  {
    q: "Economistas de Alicante",
    d: `Colegiados, n.º ${site.colegiado}`,
    i: <path d="M16 19.500a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM11 18l-2.500 10.500L16 24.500l7.500 4L21 18M12.800 11.700l2.300 2.300 4.200-4.600" />,
  },
  {
    q: "Haciendas autonómicas",
    d: "Presentamos con certificado digital",
    i: <path d="M4 12.500 16 5l12 7.500zM7.500 16v8M13 16v8M19 16v8M24.500 16v8M4 28h24" />,
  },
];

export function Acreditaciones() {
  return (
    <div className="acreditaciones">
      <ul aria-label="Ante quién trabajamos">
        {lista.map((a) => (
          <li key={a.q}>
            <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" {...trazo}>
              {a.i}
            </svg>
            <span>
              <strong>{a.q}</strong> {a.d}
            </span>
          </li>
        ))}
      </ul>
      <Link href="/quienes-somos/#comprobar-titulo">Cómo comprobarlo</Link>
    </div>
  );
}
