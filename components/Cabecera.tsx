import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Pausa } from "@/components/Pausa";
import { Llamadme } from "@/components/Llamadme";
import { site } from "@/lib/site";

const enlaces = [
  { href: "/autonomos/", label: "Autónomos" },
  { href: "/sociedades/", label: "Sociedades" },
  { href: "/criptomonedas/", label: "Criptomonedas" },
  { href: "/precios/", label: "Precios" },
  { href: "/guias/", label: "Guías" },
  { href: "/quienes-somos/", label: "Quiénes somos" },
];

export function Cabecera({ actual, portada = false }: { actual?: string; portada?: boolean }) {
  return (
    <>
    <header className={portada ? "cabecera cabecera-portada" : "cabecera"}>
      <div className="contenedor">
        <Link href="/" className="marca" aria-label="Fiscalyx, ir al inicio">
          <Logo />
        </Link>

        <nav className="navegacion" aria-label="Principal">
          {enlaces.map((e) => (
            <Link key={e.href} href={e.href} aria-current={actual === e.href ? "page" : undefined}>
              {e.label}
            </Link>
          ))}
        </nav>

        <div className="cabecera-acciones">
          {portada && <Pausa clase="pausa-ancha" />}
          <Link href="/area-cliente/" className="cabecera-area" aria-current={actual === "/area-cliente/" ? "page" : undefined}>
            Área de cliente
          </Link>
          <a href={site.reservaLlamada} className="boton boton-secundario boton-pequeno cabecera-reserva" target="_blank" rel="noopener noreferrer">
            Reservar llamada
          </a>
          <a href={`tel:+${site.phoneIntl}`} className="boton boton-principal boton-pequeno" data-llamadme="">
            Llamadme ahora
          </a>
          <details className="menu-movil">
            <summary>
              <span className="menu-abrir">Menú</span>
              <span className="menu-cerrar">Cerrar</span>
            </summary>
            <nav aria-label="Principal en móvil">
              {enlaces.map((e) => (
                <Link key={e.href} href={e.href} aria-current={actual === e.href ? "page" : undefined}>
                  {e.label}
                </Link>
              ))}
              <Link href="/area-cliente/" aria-current={actual === "/area-cliente/" ? "page" : undefined}>
                Área de cliente
              </Link>
              <Link href="/empezar/">Mira tu precio</Link>
              <a href={site.reservaLlamada} target="_blank" rel="noopener noreferrer">
                Reservar llamada
              </a>
              <a href={`tel:+${site.phoneIntl}`} data-llamadme="">
                Llamadme ahora
              </a>
            </nav>
          </details>
        </div>
      </div>
    </header>
    <Llamadme />
    </>
  );
}
