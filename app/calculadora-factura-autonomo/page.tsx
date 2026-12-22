import type { Metadata } from "next";
import Link from "next/link";
import { Cabecera } from "@/components/Cabecera";
import { Pie } from "@/components/Pie";

export const metadata: Metadata = {
  title: "Calculadora de factura de autónomo: IVA y retención",
  description:
    "Calcula el IVA, la retención de IRPF y el total de tu factura de autónomo, o cuánto tienes que facturar para cobrar una cantidad limpia.",
  alternates: { canonical: "/calculadora-factura-autonomo/" },
};

const script = `(function(){
  var eur=function(n){return n.toLocaleString("es-ES",{style:"currency",currency:"EUR",minimumFractionDigits:2,maximumFractionDigits:2,useGrouping:"always"})};
  var r2=function(n){return Math.round(n*100)/100};
  var set=function(id,t){var e=document.getElementById(id);if(e)e.textContent=t};
  function calc(){
    var f=document.getElementById("factura-forma"); if(!f) return;
    var v=String(f.elements.importe.value).replace(/\\./g,"").replace(",",".").replace(/[^\\d.]/g,"");
    var x=parseFloat(v); if(!isFinite(x)||x<0) x=0;
    var iva=parseFloat(f.elements.iva.value)/100;
    var cliente=f.elements.cliente.value;
    var ret=cliente==="particular"?0:parseFloat(f.elements.retencion.value)/100;
    f.elements.retencion.disabled=cliente==="particular";
    var modo=f.elements.modo.value;
    var base=modo==="cobrar"?x/(1+iva-ret):x;
    base=r2(base);
    var cuotaIva=r2(base*iva), cuotaRet=r2(base*ret);
    var total=r2(base+cuotaIva), cobras=r2(total-cuotaRet);
    set("fa-base",eur(base)); set("fa-iva",eur(cuotaIva)); set("fa-total",eur(total));
    set("fa-ret",cuotaRet?"− "+eur(cuotaRet):eur(0)); set("fa-cobras",eur(cobras));
    set("fa-tipo-iva",Math.round(iva*100)+" %"); set("fa-tipo-ret",Math.round(ret*100)+" %");
    set("fa-apartar",eur(cuotaIva));
    var nota=document.getElementById("fa-nota");
    nota.textContent=cliente==="particular"?"A un particular no se le aplica retención: cobras el total de la factura.":ret?"Tu cliente ingresa la retención en Hacienda por ti, y te la descuentas en la Renta.":"Sin retención: cobras el total de la factura.";
  }
  function en(e){if(e.target&&e.target.closest&&e.target.closest("#factura-forma"))calc()}
  document.addEventListener("input",en);document.addEventListener("change",en);
  document.addEventListener("submit",function(e){if(e.target&&e.target.id==="factura-forma")e.preventDefault()});
  if(document.readyState!=="loading")calc();else document.addEventListener("DOMContentLoaded",calc);
})();`;

export default function CalculadoraFactura() {
  return (
    <>
      <Cabecera />
      <main id="contenido">
        <section className="portada portada-corta portada-clara">
          <div className="contenedor" style={{ gridTemplateColumns: "1fr" }}>
            <div>
              <h1 style={{ maxWidth: "20ch" }}>
                ¿Cuánto pones en tu <span className="trazo">factura</span>?
              </h1>
              <p className="entradilla">
                Escribe el importe y te decimos el IVA, la retención de IRPF, el total de la factura y lo que cobras. O al
                revés: lo que quieres cobrar limpio y cuánto tienes que facturar.
              </p>
            </div>
          </div>
        </section>

        <section className="seccion" style={{ paddingTop: 0, borderTop: "none" }}>
          <div className="contenedor calculadora">
            <form id="factura-forma" className="calc-formulario" noValidate>
              <fieldset>
                <legend>El importe</legend>
                <div className="campo">
                  <label htmlFor="importe">Importe (€)</label>
                  <input id="importe" name="importe" inputMode="decimal" defaultValue="1.000" />
                </div>
                <div className="opciones opciones-columna">
                  <label className="opcion">
                    <input type="radio" name="modo" value="base" defaultChecked /> Es el precio de mi trabajo, sin IVA
                  </label>
                  <label className="opcion">
                    <input type="radio" name="modo" value="cobrar" /> Es lo que quiero cobrar en la cuenta
                  </label>
                </div>
              </fieldset>
              <fieldset>
                <legend>A quién facturas</legend>
                <div className="opciones opciones-columna">
                  <label className="opcion">
                    <input type="radio" name="cliente" value="empresa" defaultChecked /> A una empresa o a otro autónomo
                  </label>
                  <label className="opcion">
                    <input type="radio" name="cliente" value="particular" /> A un particular
                  </label>
                </div>
              </fieldset>
              <fieldset>
                <legend>Tipos</legend>
                <div className="campo">
                  <label htmlFor="iva">IVA</label>
                  <select id="iva" name="iva" defaultValue="21">
                    <option value="21">21 % (general)</option>
                    <option value="10">10 % (reducido)</option>
                    <option value="4">4 % (superreducido)</option>
                    <option value="0">Exento (sanidad, formación reglada…)</option>
                  </select>
                </div>
                <div className="campo">
                  <label htmlFor="retencion">
                    Retención de IRPF <span className="ayuda">solo si eres profesional y facturas a empresas o autónomos</span>
                  </label>
                  <select id="retencion" name="retencion" defaultValue="15">
                    <option value="15">15 % (general)</option>
                    <option value="7">7 % (tus tres primeros años)</option>
                    <option value="0">Sin retención</option>
                  </select>
                </div>
              </fieldset>
            </form>

            <div className="resultado calc-resultado" aria-live="polite">
              <p className="etiqueta">Cobras en tu cuenta</p>
              <p className="importe-grande" id="fa-cobras">
                —
              </p>
              <table className="tabla desglose">
                <tbody>
                  <tr>
                    <th scope="row">Base imponible</th>
                    <td className="importe" id="fa-base">—</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      IVA (<span id="fa-tipo-iva">—</span>)
                    </th>
                    <td className="importe" id="fa-iva">—</td>
                  </tr>
                  <tr>
                    <th scope="row">Total de la factura</th>
                    <td className="importe" id="fa-total">—</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      Retención (<span id="fa-tipo-ret">—</span>)
                    </th>
                    <td className="importe" id="fa-ret">—</td>
                  </tr>
                </tbody>
              </table>
              <p className="aclaracion" id="fa-nota"></p>
              <p className="aclaracion">
                De lo que cobras, aparta <strong id="fa-apartar">—</strong> de IVA para el trimestre: no es tuyo, lo ingresas
                en el modelo 303 después de restar el IVA de tus gastos.
              </p>
            </div>
          </div>
        </section>

        <section className="seccion" aria-labelledby="factura-como">
          <div className="contenedor texto-estrecho local-texto">
            <h2 id="factura-como">Cómo se calcula una factura con IVA y retención</h2>
            <p>
              El IVA y la retención se calculan los dos sobre la base, el precio de tu trabajo sin impuestos. El IVA se suma y
              la retención se resta. En una factura de 1.000&nbsp;€ a una empresa, con el 21&nbsp;% de IVA y el 15&nbsp;% de
              retención:
            </p>
            <div className="tabla-scroll" style={{ marginTop: "1.25rem" }} tabIndex={0}>
              <table className="tabla">
                <caption>Ejemplo: factura de 1.000 € a una empresa</caption>
                <tbody>
                  <tr>
                    <th scope="row">Base imponible</th>
                    <td>1.000,00 €</td>
                  </tr>
                  <tr>
                    <th scope="row">IVA del 21 %</th>
                    <td>+210,00 €</td>
                  </tr>
                  <tr>
                    <th scope="row">Total de la factura</th>
                    <td>1.210,00 €</td>
                  </tr>
                  <tr>
                    <th scope="row">Retención del 15 %</th>
                    <td>−150,00 €</td>
                  </tr>
                  <tr>
                    <th scope="row">Cobras</th>
                    <td>1.060,00 €</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              La retención solo la aplican los profesionales, como diseñadores, consultores o fisioterapeutas, cuando facturan
              a una empresa o a otro autónomo. Los comercios y los oficios, como una tienda o un fontanero, no retienen. Los
              tres primeros años de actividad puedes aplicar el 7&nbsp;% en vez del 15&nbsp;%.
            </p>
            <p>
              Si tus clientes te retienen casi todo lo que facturas, puede que no tengas que presentar el modelo 130. Lo
              explicamos en <Link href="/guias/modelo-130-retenciones/">el modelo 130 y las retenciones</Link>. Y para ver lo
              que te saldrá a pagar en el trimestre, usa la{" "}
              <Link href="/calculadora-autonomos/">calculadora trimestral</Link>.
            </p>
            <p>
              Para hacer la factura, mira los{" "}
              <Link href="/guias/programas-facturacion-gratis-autonomos/">programas de facturación gratis</Link> y hasta
              dónde llega cada uno.
            </p>
          </div>
        </section>
      </main>
      <Pie cierre />
      <script id="factura" dangerouslySetInnerHTML={{ __html: script }} />
    </>
  );
}
