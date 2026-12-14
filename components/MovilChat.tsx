// Portada: un iPhone de frente con una conversación de ejemplo con tu asesor por WhatsApp.
// Los datos son inventados y así se indica en la propia pantalla.
const mensajes: { de: "asesor" | "cliente"; texto: React.ReactNode; hora: string }[] = [
  {
    de: "asesor",
    texto: (
      <>
        Hola, Laura. Tu IVA del 4.º trimestre sale a <b>412,30 €</b>. Te mando el detalle. ¿Lo presento?
      </>
    ),
    hora: "10:02",
  },
  { de: "cliente", texto: "Perfecto, adelante 👍", hora: "10:15" },
  { de: "asesor", texto: "Presentado. Te lo cargan el 20 de enero, ya lo tienes apartado.", hora: "10:31" },
  { de: "asesor", texto: "No nos ha llegado la factura de tu asesoría de octubre. ¿Me la mandas?", hora: "10:32" },
  { de: "cliente", texto: "Te la mando ahora", hora: "10:33" },
  { de: "asesor", texto: "¿Hacemos la reunión del mes el jueves a las 17:00?", hora: "10:34" },
];

export function MovilChat() {
  return (
    <figure className="movil-portada">
      <figcaption className="visualmente-oculto">
        Ejemplo, con datos inventados, de una conversación por WhatsApp con tu asesor: te dice cuánto sale el IVA antes de
        presentarlo, te avisa de una factura que falta y te propone la reunión del mes.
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
              <i className="iphone-barras" />
              <i className="iphone-wifi" />
              <i className="iphone-bateria" />
            </span>
          </div>
          <div className="wa-cabecera">
            <span className="wa-atras">‹</span>
            <span className="wa-avatar">
              f<span>yx</span>
            </span>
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
            <span className="wa-fecha">Hoy</span>
            <span className="wa-ejemplo">Ejemplo con datos inventados</span>
            {mensajes.map((m) => (
              <p key={m.hora} className={`wa-msj ${m.de === "cliente" ? "wa-sale" : "wa-entra"}`}>
                {m.texto}
                <span className="wa-hora">
                  {m.hora}
                  {m.de === "cliente" ? <i className="wa-tics">✓✓</i> : null}
                </span>
              </p>
            ))}
          </div>
          <div className="wa-barra">
            <span className="wa-mas">+</span>
            <span className="wa-campo">Mensaje</span>
            <span className="wa-mic" />
          </div>
          <div className="iphone-indicador" />
        </div>
      </div>
      <div className="movil-aviso" aria-hidden="true">
        <span className="movil-aviso-icono">✓</span>
        <span>
          <b>Modelo 303 presentado</b>
          <small>Te lo cargan el 20 de enero</small>
        </span>
      </div>
    </figure>
  );
}
