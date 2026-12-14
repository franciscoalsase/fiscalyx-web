import { site } from "@/lib/site";

// Formulario corto para quien prefiere que le llamemos: nombre, teléfono y cuándo.
// Se envía con el script de FormularioContacto, que va siempre en la misma página.
export function FormularioLlamada() {
  return (
    <>
      <form
        id="llamada"
        className="formulario formulario-llamada"
        action={`https://formspree.io/f/${site.formspreeId}`}
        method="POST"
        data-formspree=""
        data-desde="llamada"
        aria-labelledby="llamada-titulo"
      >
        <h3 id="llamada-titulo">¿Prefieres que te llamemos?</h3>
        <div className="fila-campos">
          <div className="campo">
            <label htmlFor="llamada-nombre">Nombre</label>
            <input id="llamada-nombre" name="nombre" autoComplete="name" required />
          </div>
          <div className="campo">
            <label htmlFor="llamada-telefono">Teléfono</label>
            <input id="llamada-telefono" name="telefono" type="tel" autoComplete="tel" inputMode="tel" required />
          </div>
        </div>
        <div className="campo">
          <label htmlFor="llamada-cuando">Cuándo te viene mejor</label>
          <select id="llamada-cuando" name="cuando" defaultValue="cuanto-antes">
            <option value="cuanto-antes">Cuanto antes</option>
            <option value="manana">Por la mañana (9:00 a 14:00)</option>
            <option value="tarde">Por la tarde (16:00 a 19:00)</option>
          </select>
        </div>
        <div className="trampa" aria-hidden="true">
          <label htmlFor="llamada-gotcha">No rellenes este campo</label>
          <input id="llamada-gotcha" name="_gotcha" tabIndex={-1} autoComplete="off" />
        </div>
        <input type="hidden" name="_subject" value="Petición de llamada desde fiscalyx.com" />
        <p className="estado estado-error" role="alert" hidden>
          No se ha podido enviar. Llámanos al <a href={`tel:+${site.phoneIntl}`}>{site.phoneDisplay}</a> o escríbenos a{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <div>
          <button className="boton boton-principal" type="submit">
            Que me llamen
          </button>
        </div>
        <p className="primera-capa">
          Solo usamos tu teléfono para llamarte por esta consulta. Responsable: el titular de Fiscalyx, identificado en el{" "}
          <a href="/aviso-legal/">aviso legal</a>. Más información en la <a href="/privacidad/">política de privacidad</a>.
        </p>
      </form>
    </>
  );
}
