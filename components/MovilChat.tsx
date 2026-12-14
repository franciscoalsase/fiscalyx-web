// Portada: un iPhone de frente con una conversación de ejemplo con tu asesor por WhatsApp.
// Los datos son inventados y así se indica en la propia pantalla.
const mensajes: { de: "asesor" | "cliente"; texto: React.ReactNode; hora: string }[] = [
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
        Recibida, gracias. Tu IVA del 3.er trimestre sale a <b>412,30 €</b>. Te paso el detalle. ¿Lo presento?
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

export function MovilChat() {
  return (
    <figure className="movil-portada">
      <figcaption className="visualmente-oculto">
        Ejemplo, con datos inventados, de una conversación por WhatsApp con tu asesor: te pide una factura que falta, te
        dice cuánto sale el IVA antes de presentarlo, te recuerda el día del cargo y te propone la reunión del mes.
      </figcaption>
      <div className="iphone" aria-hidden="true">
        <span className="iphone-boton" style={{ left: -3, top: 150, height: 30 }} />
        <span className="iphone-boton" style={{ left: -3, top: 205, height: 58 }} />
        <span className="iphone-boton" style={{ left: -3, top: 275, height: 58 }} />
        <span className="iphone-boton" style={{ right: -3, top: 230, height: 92 }} />
        <div className="iphone-pantalla">
          <div className="iphone-isla" />
          <div className="iphone-estado">
            <b>9:41</b>
            <span className="iphone-iconos">
              <svg width="18" height="12" viewBox="0 0 18 12">
                <rect x="0" y="8" width="3.2" height="4" rx="1" fill="#000" />
                <rect x="4.9" y="5.5" width="3.2" height="6.5" rx="1" fill="#000" />
                <rect x="9.8" y="3" width="3.2" height="9" rx="1" fill="#000" />
                <rect x="14.7" y="0" width="3.2" height="12" rx="1" fill="#000" />
              </svg>
              <svg width="16" height="12" viewBox="0 0 16 12">
                <path d="M8 2.3c2.4 0 4.6.9 6.3 2.5l1.2-1.3A10.8 10.8 0 008 .5 10.8 10.8 0 00.5 3.5l1.2 1.3A9 9 0 018 2.3z" fill="#000" />
                <path d="M8 5.6c1.5 0 2.9.6 3.9 1.5l1.2-1.3A7.4 7.4 0 008 3.8a7.4 7.4 0 00-5.1 2l1.2 1.3c1-.9 2.4-1.5 3.9-1.5z" fill="#000" />
                <path d="M8 8.9c.6 0 1.2.2 1.6.6L8 11.3 6.4 9.5c.4-.4 1-.6 1.6-.6z" fill="#000" />
              </svg>
              <svg width="27" height="13" viewBox="0 0 27 13">
                <rect x="0.5" y="0.5" width="22.5" height="12" rx="3.6" fill="none" stroke="#000" strokeOpacity="0.35" />
                <rect x="2.2" y="2.2" width="16.5" height="8.6" rx="2.2" fill="#000" />
                <path d="M24.5 4.3v4.4c.9-.3 1.5-1.2 1.5-2.2s-.6-1.9-1.5-2.2z" fill="#000" fillOpacity="0.4" />
              </svg>
            </span>
          </div>
          <div className="wa-cabecera">
            <svg className="wa-atras" width="12" height="20" viewBox="0 0 12 20">
              <path d="M10 2L2 10l8 8" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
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
              <svg width="22" height="16" viewBox="0 0 24 16">
                <rect x="1" y="2" width="15" height="12" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <path d="M16 7l6-4v10l-6-4z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
              </svg>
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path
                  d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.6 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.6 3.6a1 1 0 01-.25 1z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
              </svg>
            </span>
          </div>
          <div className="wa-chat">
            <span className="wa-fecha">Hoy · ejemplo con datos inventados</span>
            {mensajes.map((m) => (
              <p key={m.hora} className={`wa-msj ${m.de === "cliente" ? "wa-sale" : "wa-entra"}`}>
                {m.texto}
                <span className="wa-hora">
                  {m.hora}
                  {m.de === "cliente" ? (
                    <svg className="wa-tics" width="16" height="11" viewBox="0 0 16 11">
                      <path d="M1 6l3 3 6-8M6.5 9l1 1 6-9" fill="none" stroke="#53bdeb" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : null}
                </span>
              </p>
            ))}
          </div>
          <div className="wa-barra">
            <svg className="wa-mas" width="18" height="18" viewBox="0 0 18 18">
              <path d="M9 2v14M2 9h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span className="wa-campo">Mensaje</span>
            <svg className="wa-mic" width="16" height="22" viewBox="0 0 16 22">
              <rect x="4.5" y="1" width="7" height="12" rx="3.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <path d="M1.5 10a6.5 6.5 0 0013 0M8 16.5V21" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </div>
          <div className="iphone-indicador" />
        </div>
      </div>
      <div className="movil-aviso" aria-hidden="true">
        <span className="movil-aviso-icono">✓</span>
        <span>
          <b>Modelo 303 presentado</b>
          <small>Se carga el 20 de octubre</small>
        </span>
      </div>
    </figure>
  );
}
