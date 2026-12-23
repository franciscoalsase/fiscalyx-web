import plazos from "@/lib/plazos-2027.json";

// Las fechas del área de cliente. El mismo código pinta el HTML al compilar y lo actualiza en el navegador
// con el día de hoy y con lo que el cliente elija: autónomo o sociedad.

// Lo que tiene que mandarnos el cliente antes de cada plazo, y si es de los que solo tocan a algunos.
const pide: [RegExp, string, boolean][] = [
  [/^Modelos 111 y 115/, "Las nóminas, las facturas con retención y los recibos del alquiler del local.", true],
  [/^Modelos? 303.*4\.º/, "Las facturas de octubre a diciembre: las que haces y las que pagas.", false],
  [/^Modelos 190 y 180/, "No tienes que mandar nada: sale de los trimestres.", true],
  [/^Modelo 347/, "No tienes que mandar nada: sale de tus facturas.", true],
  [/^Modelos 720 y 721/, "Dinos si tienes cuentas, inversiones, casas o cripto fuera de España.", true],
  [/^Trimestre 1/, "Las facturas de enero a marzo: las que haces y las que pagas.", false],
  [/^Trimestre 2/, "Las facturas de abril a junio: las que haces y las que pagas.", false],
  [/^Trimestre 3/, "Las facturas de julio a septiembre: las que haces y las que pagas.", false],
  [/^Renta de 2026/, "Los cambios del año: casa, hipoteca, alquiler, hijos o donativos.", false],
  [/^Impuesto sobre Sociedades/, "El extracto del banco a 31 de diciembre y las facturas que falten.", false],
  [/^Depósito/, "Tu firma en las cuentas.", false],
  [/^Segundo pago/, "Que haya saldo en la cuenta ese día.", true],
  [/^Tercer pago/, "No tienes que mandar nada: te decimos antes la cifra.", true],
  [/^Cierre de 2027/, "Las facturas de octubre a diciembre: las que haces y las que pagas.", false],
];

const nombres: [RegExp, string][] = [
  [/^Modelos 303 y 130 del 4\.º trimestre y 390/, "IVA e IRPF del cuarto trimestre"],
  [/^Modelo 303 del 4\.º trimestre y 390/, "IVA del cuarto trimestre"],
  [/^Trimestre 1: modelos/, "IVA e IRPF del primer trimestre"],
  [/^Trimestre 1/, "IVA del primer trimestre y pago a cuenta de Sociedades"],
  [/^Trimestre 2: modelos/, "IVA e IRPF del segundo trimestre"],
  [/^Trimestre 2/, "IVA del segundo trimestre"],
  [/^Trimestre 3: modelos/, "IVA e IRPF del tercer trimestre"],
  [/^Trimestre 3/, "IVA del tercer trimestre y pago a cuenta de Sociedades"],
  [/^Modelos 111 y 115/, "Retenciones de nóminas, profesionales y alquiler"],
  [/^Modelos 190 y 180/, "Resumen anual de retenciones"],
  [/^Modelo 347/, "Clientes y proveedores de más de 3.005,06 €"],
  [/^Modelos 720 y 721/, "Bienes y cripto en el extranjero"],
  [/^Renta de 2026/, "Tu Renta de 2026"],
  [/^Impuesto sobre Sociedades/, "Impuesto sobre Sociedades de 2026"],
  [/^Depósito/, "Cuentas anuales en el Registro"],
  [/^Segundo pago/, "Segundo pago de la Renta"],
  [/^Tercer pago/, "Tercer pago a cuenta de Sociedades"],
  [/^Cierre de 2027/, "IVA del cuarto trimestre y resúmenes del año"],
];

const modelos = (titulo: string) => (titulo.match(/\b\d{3}\b/g) ?? []).join(", ").replace(/, (\d+)$/, " y $1");

// Último día para domiciliar el 303 y el 130 (AEAT, plazos de 2027).
const domiciliar: Record<string, string> = {
  "2027-02-01": "2027-01-27",
  "2027-04-20": "2027-04-15",
  "2027-07-20": "2027-07-15",
  "2027-10-20": "2027-10-15",
};

// f: fecha, d: último día para domiciliar, n: nombre, m: modelos, p: qué necesitamos, s: solo a algunos, q: a autónomo, sociedad o ambos, v: fecha prevista
export const fechasArea = plazos.map((x) => {
  const regla = pide.find(([r]) => r.test(x.titulo));
  const nombre = nombres.find(([r]) => r.test(x.titulo));
  if (!regla || !nombre) throw new Error(`Falta el texto de «${x.titulo}» en lib/area.ts`);
  return { f: x.fecha, n: nombre[1], m: modelos(x.titulo), p: regla[1], d: (/303/.test(x.titulo) && domiciliar[x.fecha]) || "", s: regla[2] ? 1 : 0, q: x.para.map((q) => q[0]).join(""), v: /previsto/.test(x.titulo) ? 1 : 0 };
});

const AREA_JS = String.raw`function fiscalyxFechas(hoy,quien,datos){
  var M=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  var D=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
  var dia=new Date(hoy.getFullYear(),hoy.getMonth(),hoy.getDate());
  function fecha(t){var a=t.split("-");return new Date(+a[0],a[1]-1,+a[2])}
  function cuando(x){return x.d&&fecha(x.d)>=dia?fecha(x.d):fecha(x.f)}
  function pide(x){var f=fecha(x.f);return x.p+(x.d&&fecha(x.d)>=dia?" Es el último día para domiciliar; sin domiciliar, hasta el "+f.getDate()+" de "+M[f.getMonth()]+".":"")}
  var v=datos.filter(function(x){return x.q.indexOf(quien)>=0&&fecha(x.f)>=dia});
  if(!v.length)return{grande:"",lista:"",resto:"",n:0};
  var g=v.filter(function(x){return !x.s})[0]||v[0],f=cuando(g),q=Math.round((f-dia)/864e5);
  var faltan=q===0?"Es hoy":q===1?"Es mañana":"Quedan "+q+" días";
  var grande='<p class="area-dia"><span>'+f.getDate()+'</span> '+M[f.getMonth()]+'</p><div class="area-dato"><p class="area-faltan">'+faltan+(g.v?" (fecha prevista)":"")+'</p><h3>'+g.n+'</h3><p><strong>Qué necesitamos de ti.</strong> '+pide(g)+'</p></div>';
  function fila(x){var d=cuando(x);return '<li><span class="area-cuando">'+d.getDate()+' '+M[d.getMonth()].slice(0,3)+(d.getFullYear()!==dia.getFullYear()&&d.getFullYear()>2027?" "+d.getFullYear():"")+'</span><div><strong>'+x.n+'</strong><span class="area-pide">'+(x.s?"Solo si te toca. ":"")+(x.v?"Fecha prevista. ":"")+pide(x)+'</span></div><span class="area-modelo">'+(x.m?(x.m.length>3?"Modelos ":"Modelo ")+x.m:"")+'</span></li>'}
  var o=v.filter(function(x){return x!==g});
  return{grande:grande,lista:o.slice(0,4).map(fila).join(""),resto:o.slice(4).map(fila).join(""),n:o.length-4};
}`;

type Fechas = { grande: string; lista: string; resto: string; n: number };
export const fechasEnServidor: (hoy: Date, quien: string, datos: typeof fechasArea) => Fechas = new Function(`${AREA_JS}; return fiscalyxFechas;`)();

export const AREA_CLIENTE = `${AREA_JS}
(function(){var datos=${JSON.stringify(fechasArea)},$=function(i){return document.getElementById(i)},op=document.querySelectorAll('input[name="quien"]');
function pinta(q){var r=fiscalyxFechas(new Date(),q,datos);$("area-grande").innerHTML=r.grande;$("area-lista").innerHTML=r.lista;$("area-resto").innerHTML=r.resto;$("area-mas").hidden=!r.resto;
$("area-ics").href=q==="s"?"/calendario-fiscal-2027-sociedades.ics":"/calendario-fiscal-2027-autonomos.ics"}
var g="a";try{g=localStorage.getItem("fiscalyx-quien")==="s"?"s":"a"}catch(e){}
[].forEach.call(op,function(o){o.checked=o.value===g;o.addEventListener("change",function(){pinta(o.value);try{localStorage.setItem("fiscalyx-quien",o.value)}catch(e){}})});
pinta(g)})();`;
