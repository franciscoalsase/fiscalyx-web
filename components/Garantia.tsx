import { prices } from "@/lib/site";

// Garantía publicada: cubre recargos y sanciones causados por un error nuestro.
export function Garantia({ clase = "" }: { clase?: string }) {
  return (
    <p className={`garantia ${clase}`.trim()}>
      <strong>Si un error nuestro te cuesta un recargo o una sanción de Hacienda, lo pagamos nosotros.</strong> Cubre los
      fallos de nuestro trabajo; no los que vengan de datos o documentos que no nos llegaron a tiempo, ni el impuesto que
      ya te correspondía pagar.
    </p>
  );
}

// Garantía del primer mes del plan de autónomos. Si se va, solo se cobra el alta si la hicimos.
export function GarantiaPrimerMes({ clase = "" }: { clase?: string }) {
  return (
    <p className={`garantia garantia-mes ${clase}`.trim()}>
      <strong>Si el primer mes no te convence, no lo pagas.</strong> Te das de baja avisándonos por escrito dentro de ese
      mes. Si ya te habíamos dado de alta en Hacienda y en la Seguridad Social, solo te cobramos ese trámite:{" "}
      {prices.altaSiBajaPrimerMes} € + IVA.
    </p>
  );
}
