import type { Metadata } from "next";
import { Cabecera } from "@/components/Cabecera";
import { Pie } from "@/components/Pie";
import { prices, site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Calcula tu cuota y empieza con Fiscalyx",
  description:
    "Contesta tres preguntas y mira al momento lo que pagarías al mes y al año, con IVA. Si te encaja, te llamamos en 24 horas laborables.",
  alternates: { canonical: "/empezar/" },
};

const planes = [
  { v: "autonomo", t: "Autónomo", p: `${prices.autonomoMes} € al mes + IVA`, d: "Trimestrales, anuales y tu Renta, con un asesor asignado." },
  { v: "sociedad", t: "Sociedad limitada", p: `desde ${prices.sociedadMes} € al mes + IVA`, d: "Contabilidad, impuestos, Impuesto sobre Sociedades y cuentas anuales." },
  { v: "cripto", t: "Renta con criptomonedas", p: `desde ${prices.cripto[0].tiers[0].price}`, d: "Cálculo con FIFO, presentación y un informe que lo justifica." },
];

const datos = {
  autonomo: prices.autonomoMes,
  sociedad: prices.sociedadMes,
  nomina: prices.nominaMes,
  dto: prices.descuentoCripto,
  cripto: prices.cripto[0].tiers.map((t) => ({ l: t.label, p: t.total, desde: t.price.startsWith("desde") })),
};

const script = `(function(){
  var D=${JSON.stringify(datos)};
  var eur=function(n,dec){return n.toLocaleString("es-ES",{minimumFractionDigits:dec?2:0,maximumFractionDigits:dec?2:0,useGrouping:true})+" €"};
  function fila(t,v,c){return '<li'+(c?' class="'+c+'"':'')+'><span>'+t+'</span><span class="presu-puntos" aria-hidden="true"></span><strong>'+v+'</strong></li>'}
  function calcula(){
    var f=document.getElementById("alta"); if(!f) return;
    var plan=(f.querySelector("input[name=plan]:checked")||{}).value||"autonomo";
    var periodico=plan!=="cripto";
    var cripto=plan==="cripto"||(f.elements.tambien_cripto&&f.elements.tambien_cripto.checked);
    document.getElementById("fila-cripto").hidden=!periodico;
    document.getElementById("fila-facturas").hidden=!periodico;
    document.getElementById("fila-trabajadores").hidden=!periodico;
    document.getElementById("fila-operaciones").hidden=!cripto;
    var trab=Math.max(0,Math.min(99,parseInt(f.elements.trabajadores&&f.elements.trabajadores.value,10)||0));
    var muchas=f.elements.facturas&&f.elements.facturas.value==="mas100";
    var tier=D.cripto[parseInt((f.elements.operaciones||{}).value||"0",10)]||D.cripto[0];
    var h="", mes=0, notas=[];
    if(periodico){
      var base=plan==="sociedad"?D.sociedad:D.autonomo;
      h+=fila(plan==="sociedad"?"Cuota de tu sociedad":"Cuota de autónomo, con la Renta",(plan==="sociedad"?"desde ":"")+eur(base)+" al mes");
      mes+=base;
      if(trab>0){h+=fila("Nóminas de "+trab+(trab===1?" trabajador":" trabajadores"),eur(trab*D.nomina)+" al mes");mes+=trab*D.nomina;}
      h+=fila("Total al mes, sin IVA",(plan==="sociedad"?"desde ":"")+eur(mes),"presu-total");
      var d=plan==="sociedad"?"desde ":"";
      h+=fila("Con el 21 % de IVA",d+eur(mes*1.21,true)+" al mes");
      h+=fila("Al año, sin IVA",d+eur(mes*12));
      if(plan==="sociedad") notas.push("La cuota de una SL depende de su volumen; te la confirmamos por escrito antes de empezar.");
      if(muchas) notas.push("Con más de 100 facturas al trimestre te damos una cuota cerrada antes de empezar.");
    }
    if(cripto){
      var dto=plan==="autonomo"?D.dto:0, pc=Math.round(tier.p*(100-dto))/100;
      h+=fila("Renta con criptomonedas, "+tier.l.charAt(0).toLowerCase()+tier.l.slice(1)+(dto?", con un "+dto+" % de descuento":""),(tier.desde?"desde ":"")+eur(pc,true)+(periodico?" al año":""),periodico?"":"presu-total");
      notas.push("La Renta con criptomonedas se paga una vez por ejercicio y su precio ya lleva el IVA.");
    }
    document.getElementById("presu-lineas").innerHTML=h;
    document.getElementById("presu-notas").textContent=notas.join(" ");
    var txt=[].map.call(document.querySelectorAll("#presu-lineas li"),function(li){return li.firstChild.textContent+": "+li.lastChild.textContent}).join(" | ");
    f.elements.presupuesto.value=txt;
  }
  document.addEventListener("input",function(e){if(e.target&&e.target.closest&&e.target.closest("#alta"))calcula()});
  document.addEventListener("change",function(e){if(e.target&&e.target.closest&&e.target.closest("#alta"))calcula()});
  document.addEventListener("submit",function(e){
    var f=e.target; if(!f||f.id!=="alta") return;
    e.preventDefault();
    if(f.elements._gotcha&&f.elements._gotcha.value) return;
    var b=f.querySelector("button[type=submit]"), err=f.querySelector(".estado-error");
    b.disabled=true; b.textContent="Enviando…"; err.hidden=true;
    fetch(f.action,{method:"POST",body:new FormData(f),headers:{Accept:"application/json"}})
      .then(function(r){ if(!r.ok) throw new Error();
        location.href="/gracias/?desde=alta"; })
      .catch(function(){ b.disabled=false; b.textContent="Quiero este presupuesto"; err.hidden=false; });
  });
  function inicio(){
    var q=(location.search.match(/[?&]plan=(autonomo|sociedad|cripto)/)||[])[1];
    var r=q&&document.querySelector("#alta input[name=plan][value="+q+"]"); if(r) r.checked=true;
    var tr=(location.search.match(/[?&]tramo=([0-3])/)||[])[1]; if(q==="cripto"&&tr) document.getElementById("operaciones").value=tr;
    var ex=[]; if(/[?&]m721=1/.test(location.search)) ex.push("presentar el Modelo 721"); if(/[?&]anios=/.test(location.search)) ex.push("revisar años anteriores sin declarar");
    if(ex.length){ var te="También necesitas "+ex.join(" y ")+"."; document.getElementById("alta-reparto").value=te; document.getElementById("traido-texto").textContent=te; document.getElementById("traido").hidden=false; }
    var h=location.hash.match(/^#f=(\\d{1,6})&g=(\\d{1,6})(&r=1)?$/);
    if(h){
      var t="Facturas "+eur(+h[1])+" y gastas "+eur(+h[2])+" al trimestre"+(h[3]?", con retención del 15 %":"")+".";
      document.getElementById("alta-reparto").value=t; document.getElementById("traido-texto").textContent=t; document.getElementById("traido").hidden=false;
      history.replaceState(null,"",location.pathname+location.search);
    }
    document.getElementById("traido-quitar").addEventListener("click",function(){document.getElementById("alta-reparto").value="";document.getElementById("traido").hidden=true;document.querySelector("#alta input[name=plan]:checked").focus()});
    calcula();
  }
  if(document.readyState!=="loading")inicio();else document.addEventListener("DOMContentLoaded",inicio);
})();`;

export default function Empezar() {
  return (
    <>
      <Cabecera />
      <main id="contenido">
        <section className="portada portada-corta">
          <div className="contenedor" style={{ gridTemplateColumns: "1fr" }}>
            <div>
              <h1 style={{ maxWidth: "18ch" }}>Calcula tu cuota <span className="trazo">y empieza</span></h1>
              <p className="entradilla">
                Contesta tres preguntas y verás al momento lo que pagarías, al mes y al año. Si te encaja, nos dejas
                tus datos y te llamamos en 24 horas laborables. No pagas nada hasta que aceptes.
              </p>
            </div>
          </div>
        </section>

        <section className="seccion" style={{ paddingTop: 0, borderTop: "none" }}>
          <div className="contenedor calculadora alta">
            <form id="alta" className="calc-formulario" action={`https://formspree.io/f/${site.formspreeId}`} method="POST">
              <div className="traido" id="traido" hidden>
                <p>
                  <strong id="traido-texto" /> Lo recibimos con tu solicitud, para llamarte con los números mirados.
                </p>
                <button type="button" className="traido-quitar" id="traido-quitar">
                  Quitarlo
                </button>
              </div>

              <fieldset>
                <legend>1. ¿Qué necesitas?</legend>
                <div className="opciones opciones-columna">
                  {planes.map((p, i) => (
                    <label className="opcion opcion-plan" key={p.v}>
                      <input type="radio" name="plan" value={p.v} defaultChecked={i === 0} />
                      <span>
                        <strong>{p.t}</strong> <span className="opcion-precio">{p.p}</span>
                        <br />
                        <span className="opcion-detalle">{p.d}</span>
                      </span>
                    </label>
                  ))}
                </div>
                <div id="fila-cripto" style={{ marginTop: "0.75rem" }}>
                  <label className="opcion">
                    <input type="checkbox" name="tambien_cripto" value="sí" /> Además tengo criptomonedas que declarar
                  </label>
                </div>
                <div className="campo" id="fila-operaciones" hidden style={{ marginTop: "0.9rem" }}>
                  <label htmlFor="operaciones">Operaciones con cripto en el año</label>
                  <select id="operaciones" name="operaciones" defaultValue="0">
                    {prices.cripto[0].tiers.map((t, i) => (
                      <option value={i} key={t.label}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>
              </fieldset>

              <fieldset>
                <legend>2. Tu situación</legend>
                <div className="campo">
                  <label htmlFor="situacion">Ahora mismo…</label>
                  <select id="situacion" name="situacion" defaultValue="cambiar">
                    <option value="cambiar">Tengo gestoría y quiero cambiarme</option>
                    <option value="yo">Lo llevo yo y quiero delegarlo</option>
                    <option value="alta">Voy a darme de alta o a crear la sociedad</option>
                    <option value="otro">Otra situación</option>
                  </select>
                </div>
                <div className="campo" id="fila-trabajadores">
                  <label htmlFor="trabajadores">¿Cuántos trabajadores tienes?</label>
                  <input id="trabajadores" name="trabajadores" type="number" min={0} max={99} defaultValue={0} inputMode="numeric" />
                </div>
                <div className="campo" id="fila-facturas">
                  <label htmlFor="facturas">Facturas emitidas y recibidas al trimestre</label>
                  <select id="facturas" name="facturas" defaultValue="hasta30">
                    <option value="hasta30">Hasta 30</option>
                    <option value="30a100">De 30 a 100</option>
                    <option value="mas100">Más de 100</option>
                    <option value="nose">No lo sé todavía</option>
                  </select>
                </div>
                <div className="campo">
                  <label htmlFor="actividad">
                    ¿A qué te dedicas? <span className="ayuda">(opcional)</span>
                  </label>
                  <input id="actividad" name="actividad" placeholder="Por ejemplo, diseño web para empresas" />
                </div>
              </fieldset>

              <fieldset>
                <legend id="tus-datos">3. Tus datos</legend>
                <div className="fila-campos">
                  <div className="campo">
                    <label htmlFor="alta-nombre">Nombre</label>
                    <input id="alta-nombre" name="nombre" autoComplete="name" required />
                  </div>
                  <div className="campo">
                    <label htmlFor="alta-telefono">
                      Teléfono <span className="ayuda">(opcional si prefieres correo)</span>
                    </label>
                    <input id="alta-telefono" name="telefono" type="tel" autoComplete="tel" />
                  </div>
                </div>
                <div className="campo">
                  <label htmlFor="alta-email">Correo electrónico</label>
                  <input id="alta-email" name="email" type="email" autoComplete="email" required />
                </div>
                <div className="campo">
                  <label htmlFor="franja">¿Cuándo te llamamos?</label>
                  <select id="franja" name="franja" defaultValue="manana">
                    <option value="manana">Por la mañana, de 8:30 a 14:00</option>
                    <option value="tarde">Por la tarde, de 14:00 a 17:30</option>
                    <option value="whatsapp">Prefiero que me escribáis por WhatsApp</option>
                    <option value="correo">Prefiero que me escribáis por correo</option>
                  </select>
                </div>
              </fieldset>

              <div className="trampa" aria-hidden="true">
                <label htmlFor="alta-gotcha">No rellenes este campo</label>
                <input id="alta-gotcha" name="_gotcha" tabIndex={-1} autoComplete="off" />
              </div>
              <input type="hidden" name="_subject" value="Nueva solicitud de alta desde fiscalyx.com" />
              <input type="hidden" name="tema" value="alta" />
              <input type="hidden" name="presupuesto" defaultValue="" />
              <input type="hidden" id="alta-reparto" name="reparto" defaultValue="" />

              <p className="estado estado-error" role="alert" hidden>
                No se ha podido enviar. Revisa tu conexión y vuelve a intentarlo, o escríbenos a{" "}
                <a href={`mailto:${site.email}`}>{site.email}</a>.
              </p>

              <div className="alta-enviar">
                <button className="boton boton-principal" type="submit">
                  Quiero este presupuesto
                </button>
              </div>
              <p className="primera-capa">
                Responsable: {site.owner} (Fiscalyx). Finalidad: prepararte el presupuesto y contactarte. Base: tu solicitud. Puedes pedir acceso,
                supresión y otros derechos en {site.email}. Más información en la{" "}
                <a href="/privacidad/">política de privacidad</a>. Si aceptas el presupuesto, se aplican nuestras{" "}
                <a href="/condiciones/">condiciones de contratación</a>.
              </p>
            </form>

            <aside className="resultado calc-resultado presupuesto" aria-live="polite">
              <div className="presu-cabeza">
                <p className="presu-titulo">Tu presupuesto</p>
                <p>Precios sin permanencia</p>
              </div>
              <ul className="presu-lineas" id="presu-lineas">
                <li className="presu-total">
                  <span>Cuota de autónomo, con la Renta</span>
                  <span className="presu-puntos" aria-hidden="true" />
                  <strong>{prices.autonomoMes} € al mes</strong>
                </li>
              </ul>
              <p className="presu-notas" id="presu-notas" />
              <h2 className="alta-subtitulo">Si te encaja</h2>
              <ol className="alta-pasos">
                <li>Nos dejas tus datos abajo y te llamamos en 24 horas laborables.</li>
                <li>Te enviamos el presupuesto y el contrato por escrito.</li>
                <li>Nos autorizas ante Hacienda y la Seguridad Social; te guiamos.</li>
                <li>Si vienes de otra gestoría, pedimos nosotros tu documentación.</li>
              </ol>
              <p className="aclaracion">No pagas nada hasta que aceptes el presupuesto.</p>
              <p className="presu-whatsapp">
                <a className="boton boton-secundario" href={whatsappLink("Hola, he calculado mi cuota en la web de Fiscalyx y quiero empezar.")} target="_blank" rel="nofollow noopener noreferrer">
                  O dínoslo por WhatsApp
                </a>
              </p>
              <p className="presu-whatsapp">
                <a className="enlace-sencillo" href={site.reservaLlamada} target="_blank" rel="noopener noreferrer">
                  O reserva una llamada de 15 minutos
                </a>
              </p>
            </aside>
          </div>
        </section>
      </main>
      <Pie contacto="#tus-datos" />
      <script id="alta-script" dangerouslySetInnerHTML={{ __html: script }} />
    </>
  );
}
