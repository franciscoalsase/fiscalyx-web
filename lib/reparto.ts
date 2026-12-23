// Reparto de un trimestre de autónomo y fechas del trimestre que toca.
// El mismo JavaScript genera el HTML al compilar y se ejecuta en el navegador de cada visitante,
// para que la portada siga siendo correcta aunque cambie el trimestre sin volver a publicar.
// La fecha del último paso es el último día para domiciliar el pago (AEAT, plazos de 2027: 27 de enero y día 15
// de abril, julio y octubre). Hay que revisar la de enero cada año, cuando la AEAT publica el calendario.
// Desde 2027 el pago a cuenta es del 19 % y la cuota, del 31,6 % de la base (MEI del 1 %).

export const REPARTO_JS = String.raw`function fiscalyxTrimestre(hoy){
  var M=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  var N=["primer","segundo","tercer","cuarto"];
  var dia=new Date(hoy.getFullYear(),hoy.getMonth(),hoy.getDate()),a=dia.getFullYear();
  var l=[[a-1,3,new Date(a,0,27)],[a,0,new Date(a,3,15)],[a,1,new Date(a,6,15)],[a,2,new Date(a,9,15)],[a,3,new Date(a+1,0,27)]];
  var q=l.filter(function(x){return x[2]>=dia})[0],i=q[1]*3,s=M[(i+3)%12];
  return{lleno:"De "+M[i]+" a "+M[i+2],cierre:"Primeros de "+s,aviso:"Antes del 15 de "+s,limite:q[2].getDate()+" de "+M[q[2].getMonth()],nombre:N[q[1]]+" trimestre de "+q[0],pago:q[0]>=2027?0.19:0.2}
}
function fiscalyxReparto(F,G,ret,pago){
  var T=[[670,653.59],[900,718.95],[1166.7,849.67],[1300,950.98],[1500,960.78],[1700,960.78],[1850,1143.79],[2030,1209.15],[2330,1274.51],[2760,1356.21],[3190,1437.91],[3620,1519.61],[4050,1601.31],[6000,1732.03],[1e15,1928.1]];
  var mes=Math.max(0,(F-G)/3*0.93),b=T.filter(function(t){return mes<=t[0]})[0][1];
  var tipo=pago<0.2?0.316:0.315,cuota=Math.round(b*tipo*100)/100*3,iva=Math.max(0,(F-G)*0.21),irpf=ret?F*0.15:Math.max(0,(F-G-cuota)*pago);
  return[G*1.21,iva,irpf,cuota,Math.max(0,F*1.21-G*1.21-iva-irpf-cuota)]
}`;

type Trimestre = { lleno: string; cierre: string; aviso: string; limite: string; nombre: string; pago: number };

const enServidor: {
  trimestre: (hoy: Date) => Trimestre;
  reparto: (f: number, g: number, ret: boolean, pago: number) => number[];
} = new Function(`${REPARTO_JS}; return { trimestre: fiscalyxTrimestre, reparto: fiscalyxReparto };`)();

export const trimestre = enServidor.trimestre;
export const reparto = enServidor.reparto;

export const TRIMESTRE_CLIENTE = `${REPARTO_JS}
(function(){var t=fiscalyxTrimestre(new Date());document.querySelectorAll("[data-tri]").forEach(function(e){
var v=e.getAttribute("data-tri")==="pago"?Math.round(t.pago*100)+" %":t[e.getAttribute("data-tri")];if(e.textContent!==v)e.textContent=v})})();`;
