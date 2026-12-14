// Portada: un iPhone de frente con una conversación de ejemplo con tu asesor por WhatsApp.
// Los datos son inventados y así se indica en la propia pantalla.
type Mensaje = { de: "asesor" | "cliente"; texto: React.ReactNode; hora: string };

const mensajes: Mensaje[] = [
  {
    de: "asesor",
    texto: "Hola, Laura. Antes de cerrar el trimestre: nos falta la factura del alquiler del local de septiembre. ¿Me la mandas?",
    hora: "10:02",
  },
  { de: "cliente", texto: "Te la mando ahora", hora: "10:05" },
  {
    de: "asesor",
    texto: (
      <>
        Recibida, gracias. Tu IVA del 3.<sup>er</sup> trimestre sale a <b>412,30 €</b>. Te paso el detalle. ¿Lo presento?
      </>
    ),
    hora: "10:31",
  },
  { de: "cliente", texto: "Perfecto, adelante 👍", hora: "10:40" },
  {
    de: "asesor",
    texto: "Presentado y domiciliado. Te lo cargan el 20 de octubre; asegúrate de tener saldo en la cuenta ese día.",
    hora: "10:52",
  },
  { de: "asesor", texto: "¿Hacemos la reunión del mes el jueves a las 17:00?", hora: "10:53" },
];

function Tics() {
  return (
    <svg className="wa-tics" width="17" height="11" viewBox="0 0 17 11">
      <path d="M1.2 6.1 4.3 9.2 10.6 1.3M7.4 8.7l.6.6 6.3-8" fill="none" stroke="#53bdeb" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MovilChat() {
  return (
    <figure className="movil-portada">
      <figcaption className="visualmente-oculto">
        Ejemplo, con datos inventados, de una conversación por WhatsApp con tu asesor: te pide una factura que falta, te
        dice cuánto sale el IVA antes de presentarlo, te recuerda el día del cargo y te propone la reunión del mes.
      </figcaption>
      <div className="iphone" aria-hidden="true">
        <span className="iphone-boton iphone-accion" />
        <span className="iphone-boton iphone-vol-1" />
        <span className="iphone-boton iphone-vol-2" />
        <span className="iphone-boton iphone-encendido" />
        <span className="iphone-antena iphone-antena-1" />
        <span className="iphone-antena iphone-antena-2" />
        <div className="iphone-bisel">
          <div className="iphone-pantalla">
            <div className="iphone-isla" />
            <div className="iphone-estado">
              <b>9:41</b>
              <span className="iphone-iconos">
                <svg width="18" height="12" viewBox="0 0 18 12">
                  <rect x="0" y="7.5" width="3" height="4.5" rx="0.9" fill="#000" />
                  <rect x="5" y="5" width="3" height="7" rx="0.9" fill="#000" />
                  <rect x="10" y="2.5" width="3" height="9.5" rx="0.9" fill="#000" />
                  <rect x="15" y="0" width="3" height="12" rx="0.9" fill="#000" />
                </svg>
                <svg width="16" height="12" viewBox="0 0 16 12">
                  <path d="M8 2.3c2.4 0 4.6.9 6.3 2.5l1.2-1.3A10.8 10.8 0 0 0 8 .5 10.8 10.8 0 0 0 .5 3.5l1.2 1.3A9 9 0 0 1 8 2.3z" fill="#000" />
                  <path d="M8 5.6c1.5 0 2.9.6 3.9 1.5l1.2-1.3A7.4 7.4 0 0 0 8 3.8a7.4 7.4 0 0 0-5.1 2l1.2 1.3c1-.9 2.4-1.5 3.9-1.5z" fill="#000" />
                  <path d="M8 8.9c.6 0 1.2.2 1.6.6L8 11.3 6.4 9.5c.4-.4 1-.6 1.6-.6z" fill="#000" />
                </svg>
                <svg width="27" height="13" viewBox="0 0 27 13">
                  <rect x="0.5" y="0.5" width="22.5" height="12" rx="3.8" fill="none" stroke="#000" strokeOpacity="0.35" />
                  <rect x="2.2" y="2.2" width="16.8" height="8.6" rx="2.3" fill="#000" />
                  <path d="M24.5 4.3v4.4c.9-.3 1.5-1.2 1.5-2.2s-.6-1.9-1.5-2.2z" fill="#000" fillOpacity="0.4" />
                </svg>
              </span>
            </div>

            <div className="wa-cabecera">
              <svg className="wa-atras" width="12" height="20" viewBox="0 0 12 20">
                <path d="M10 2 2 10l8 8" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <svg className="wa-avatar" viewBox="0 0 40 40">
                <rect width="40" height="40" fill="#1b2a41" />
                <g transform="translate(20 20) scale(1.12) translate(-20 -20)">
                  <rect x="11.5" y="9.5" width="5.5" height="21" rx="0.6" fill="#fcfcfa" />
                  <rect x="11.5" y="9.5" width="17" height="5" rx="0.6" fill="#fcfcfa" />
                  <rect x="11.5" y="18" width="9.5" height="4.6" rx="0.6" fill="#fcfcfa" />
                  <rect x="23.2" y="18" width="4.6" height="4.6" rx="0.8" fill="#ffe86e" />
                </g>
              </svg>
              <span className="wa-nombre">
                <b>Fiscalyx</b>
                <small>en línea</small>
              </span>
              <span className="wa-acciones">
                <svg width="24" height="16" viewBox="0 0 24 16">
                  <rect x="1" y="1.5" width="15" height="13" rx="3.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
                  <path d="m16 6.2 5.6-3.4c.6-.4 1.4 0 1.4.8v8.8c0 .8-.8 1.2-1.4.8L16 9.8" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                </svg>
                <svg width="19" height="19" viewBox="0 0 24 24">
                  <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.6 3.6a1 1 0 0 1-.25 1z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                </svg>
              </span>
            </div>

            <div className="wa-chat">
              <span className="wa-fecha">Hoy · ejemplo con datos inventados</span>
              {mensajes.map((m, i) => {
                const primero = i === 0 || mensajes[i - 1].de !== m.de;
                return (
                  <p
                    key={m.hora}
                    className={`wa-msj ${m.de === "cliente" ? "wa-sale" : "wa-entra"}${primero ? " wa-cola" : ""}`}
                  >
                    {m.texto}
                    <span className="wa-hora">
                      {m.hora}
                      {m.de === "cliente" ? <Tics /> : null}
                    </span>
                  </p>
                );
              })}
            </div>

            <div className="wa-barra">
              <svg className="wa-icono" width="20" height="20" viewBox="0 0 20 20">
                <path d="M10 2.5v15M2.5 10h15" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
              </svg>
              <span className="wa-campo">
                <span>Mensaje</span>
                <svg width="18" height="18" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="9.5" fill="none" stroke="#8696a0" strokeWidth="1.6" />
                  <circle cx="9" cy="10" r="1.1" fill="#8696a0" />
                  <circle cx="15" cy="10" r="1.1" fill="#8696a0" />
                  <path d="M8.2 14.2a4.6 4.6 0 0 0 7.6 0" fill="none" stroke="#8696a0" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </span>
              <svg className="wa-icono" width="22" height="19" viewBox="0 0 24 20">
                <path d="M3 5.5h3.4l1.6-2.4c.3-.4.7-.6 1.2-.6h5.6c.5 0 .9.2 1.2.6l1.6 2.4H21c1.1 0 2 .9 2 2v9.5c0 1.1-.9 2-2 2H3c-1.1 0-2-.9-2-2V7.5c0-1.1.9-2 2-2z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                <circle cx="12" cy="11.8" r="3.9" fill="none" stroke="currentColor" strokeWidth="1.7" />
              </svg>
              <svg className="wa-icono" width="16" height="22" viewBox="0 0 16 22">
                <rect x="4.5" y="1" width="7" height="12" rx="3.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
                <path d="M1.5 10a6.5 6.5 0 0 0 13 0M8 16.5V21" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
            </div>
            <div className="iphone-indicador" />
            <div className="iphone-reflejo" />
          </div>
        </div>
      </div>
      <div className="movil-aviso" aria-hidden="true">
        <span className="movil-aviso-icono">
          <svg width="14" height="11" viewBox="0 0 14 11">
            <path d="M1.5 5.8 5 9.2l7.5-7.7" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span>
          <b>Modelo 303 presentado</b>
          <small>Se carga el 20 de octubre</small>
        </span>
      </div>
    </figure>
  );
}
