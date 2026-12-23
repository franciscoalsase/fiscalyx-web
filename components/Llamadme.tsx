import { site } from "@/lib/site";

// «Llamadme ahora»: nombre y teléfono, nada más. Sin JavaScript, el botón llama por teléfono.
const script = `(function(){
  var d=document.getElementById("llamadme"); if(!d||!d.showModal) return;
  var f=d.querySelector("form"), cuando=document.getElementById("llamadme-cuando"), err=d.querySelector(".estado-error"), b=f.querySelector("button[type=submit]");
  function plazo(){
    var n=new Date(new Date().toLocaleString("en-US",{timeZone:"Europe/Madrid"})), s=n.getDay(), m=n.getHours()*60+n.getMinutes();
    if(s>0&&s<6&&m<510) return "Te llamamos hoy, a partir de las 8:30.";
    if(s>0&&s<6&&m<990) return "Estamos en horario: te llamamos hoy.";
    return "Ahora no estamos: te llamamos el "+((s===5&&m>=990)||s===6||s===0?"lunes":"próximo día laborable")+" a partir de las 8:30.";
  }
  document.addEventListener("click",function(e){
    var a=e.target.closest&&e.target.closest("[data-llamadme]"); if(!a) return;
    e.preventDefault(); var m=document.querySelector(".menu-movil[open]"); if(m) m.removeAttribute("open");
    cuando.textContent=plazo(); d.showModal();
  });
  d.addEventListener("click",function(e){ if(e.target===d||e.target.closest("[data-cerrar]")) d.close(); });
  f.elements.telefono.addEventListener("input",function(){ this.setCustomValidity(""); });
  f.addEventListener("submit",function(e){
    e.preventDefault(); if(f.elements._gotcha.value) return;
    var t=f.elements.telefono; if(t.value.replace(/\\D/g,"").length<9){ t.setCustomValidity("Escribe un teléfono de 9 cifras."); t.reportValidity(); return; }
    b.disabled=true; b.textContent="Enviando…"; err.hidden=true;
    f.elements.pagina.value=location.pathname;
    fetch(f.action,{method:"POST",body:new FormData(f),headers:{Accept:"application/json"}})
      .then(function(r){ if(!r.ok) throw new Error(); location.href="/gracias/?desde=llamada"; })
      .catch(function(){ b.disabled=false; b.textContent="Llamadme"; err.hidden=false; });
  });
})();`;

export function Llamadme() {
  return (
    <>
      <dialog id="llamadme" className="llamadme" aria-labelledby="llamadme-titulo">
        <form action={`https://formspree.io/f/${site.formspreeId}`} method="POST">
          <button type="button" className="llamadme-cerrar" data-cerrar="">
            Cerrar
          </button>
          <h2 id="llamadme-titulo">Te llamamos nosotros</h2>
          <p id="llamadme-cuando">{site.horario}.</p>
          <div className="campo">
            <label htmlFor="llamadme-nombre">Nombre</label>
            <input id="llamadme-nombre" name="nombre" autoComplete="name" autoFocus required />
          </div>
          <div className="campo">
            <label htmlFor="llamadme-telefono">Teléfono</label>
            <input id="llamadme-telefono" name="telefono" type="tel" autoComplete="tel" inputMode="tel" required />
          </div>
          <div className="trampa" aria-hidden="true">
            <label htmlFor="llamadme-gotcha">No rellenes este campo</label>
            <input id="llamadme-gotcha" name="_gotcha" tabIndex={-1} autoComplete="off" />
          </div>
          <input type="hidden" name="_subject" value="LLAMAR: han pedido una llamada en fiscalyx.com" />
          <input type="hidden" name="pagina" defaultValue="" />
          <p className="estado estado-error" role="alert" hidden>
            No se ha podido enviar. Llámanos al <a href={`tel:+${site.phoneIntl}`}>{site.phoneDisplay}</a>.
          </p>
          <button className="boton boton-principal" type="submit">
            Llamadme
          </button>
          <p className="primera-capa">
            Usamos tu teléfono solo para esta llamada. Responsable: el titular de Fiscalyx (<a href="/aviso-legal/">aviso legal</a>). Más en la{" "}
            <a href="/privacidad/">política de privacidad</a>.
          </p>
        </form>
      </dialog>
      <script id="llamadme-script" dangerouslySetInnerHTML={{ __html: script }} />
    </>
  );
}
