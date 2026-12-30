import Link from "next/link";
import { prices } from "@/lib/site";

// Tabla de 2027 (Real Decreto-ley 46/2026: mismas bases que en 2026 y MEI del 1 %): límite superior de rendimientos netos mensuales y base mínima.
export const TRAMOS: [number, number, string][] = [
  [670, 653.59, "Reducida 1"],
  [900, 718.95, "Reducida 2"],
  [1166.7, 849.67, "Reducida 3"],
  [1300, 950.98, "General 1"],
  [1500, 960.78, "General 2"],
  [1700, 960.78, "General 3"],
  [1850, 1143.79, "General 4"],
  [2030, 1209.15, "General 5"],
  [2330, 1274.51, "General 6"],
  [2760, 1356.21, "General 7"],
  [3190, 1437.91, "General 8"],
  [3620, 1519.61, "General 9"],
  [4050, 1601.31, "General 10"],
  [6000, 1732.03, "General 11"],
  [1e15, 1928.1, "General 12"],
];

export const scriptCuota = `(function(){
  var T=${JSON.stringify(TRAMOS)};
  var TIPO=0.316, SOCIETARIO=1500.30, PLANA=89.51;
  var eur=function(n,d){return n.toLocaleString("es-ES",{style:"currency",currency:"EUR",minimumFractionDigits:d,maximumFractionDigits:d,useGrouping:"always"})};
  var set=function(id,t){var e=document.getElementById(id);if(e)e.textContent=t};
  function calc(){
    var f=document.getElementById("cuota-forma"); if(!f) return;
    var num=function(n){var v=String(f.elements[n].value).replace(/\\./g,"").replace(",",".").replace(/[^\\d.]/g,"");var x=parseFloat(v);return isFinite(x)&&x>0?x:0};
    var ingresos=num("ingresos"), gastos=num("gastos"), tipo=f.elements.tipo.value;
    var neto=Math.max(0,ingresos-gastos);
    var computable=neto*(tipo==="societario"?0.97:0.93)/12;
    var t=T.find(function(r){return computable<=r[0]})||T[T.length-1];
    var base=tipo==="societario"?Math.max(SOCIETARIO,t[1]):t[1];
    var cuota=tipo==="plana"?PLANA:base*TIPO;
    set("cu-mes",eur(cuota,2));
    set("cu-anio",eur(cuota*12,0));
    set("cu-rend",eur(computable,0));
    set("cu-tramo",tipo==="plana"?"Tarifa plana (primer año)":t[2]);
    set("cu-base",tipo==="plana"?"—":eur(base,2));
    var nota=document.getElementById("cu-nota");
    if(nota)nota.textContent=tipo==="plana"?"Durante los primeros doce meses pagas la tarifa plana. Si en ese año tus rendimientos netos quedan por debajo del salario mínimo, puedes pedir doce meses más.":tipo==="societario"?"Como socio y administrador de tu sociedad, tu base no puede bajar de 1.500,30 € al mes, ganes lo que ganes. Es la cifra del proyecto de orden de cotización para 2027.":"Es la cuota mínima de tu tramo. Puedes elegir una base más alta para mejorar tus prestaciones.";
  }
  function en(e){if(e.target&&e.target.closest&&e.target.closest("#cuota-forma"))calc()}
  document.addEventListener("input",en);document.addEventListener("change",en);
  document.addEventListener("submit",function(e){if(e.target&&e.target.id==="cuota-forma")e.preventDefault()});
  if(document.readyState!=="loading")calc();else document.addEventListener("DOMContentLoaded",calc);
})();`;

// Versión corta para las guías. Usa los mismos nombres y el mismo script que la calculadora completa.
export function CalculadoraCuotaCorta() {
  return (
    <div className="calc-guia">
      <h2 id="calcula-tu-cuota">Calcula la tuya</h2>
      <form id="cuota-forma" noValidate>
        <div className="campo">
          <label htmlFor="ingresos">Facturas al año (€, sin IVA)</label>
          <input id="ingresos" name="ingresos" inputMode="decimal" defaultValue="36.000" />
        </div>
        <div className="campo">
          <label htmlFor="gastos">Gastas al año (€)</label>
          <input id="gastos" name="gastos" inputMode="decimal" defaultValue="6.000" />
        </div>
        <div className="campo calc-guia-ancho">
          <label htmlFor="tipo">Tu situación</label>
          <select id="tipo" name="tipo" defaultValue="general">
            <option value="general">Autónomo</option>
            <option value="plana">Me doy de alta por primera vez</option>
            <option value="societario">Socio y administrador de una sociedad</option>
          </select>
        </div>
      </form>
      <div className="calc-guia-resultado" aria-live="polite">
        <p>
          Tu cuota mínima en 2027
          <strong id="cu-mes">—</strong>
          al mes, <span id="cu-anio">—</span> al año
        </p>
        <p>
          Tramo: <span id="cu-tramo">—</span>
        </p>
      </div>
      <p className="calc-guia-pie">
        <Link className="boton boton-principal" href="/empezar/?plan=autonomo">
          Llevádmelo por {prices.autonomoMes} € al mes + IVA
        </Link>
        <Link href="/calculadora-cuota-autonomos/">Ver el cálculo completo</Link>
      </p>
      <script id="cuota" dangerouslySetInnerHTML={{ __html: scriptCuota }} />
    </div>
  );
}
