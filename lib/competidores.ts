// Precios publicados por otras gestorías online, sin IVA, revisados el 14 de diciembre de 2026.
// Se usan en las páginas de alternativas. Si cambian, se actualizan aquí y en la comparativa.
export type Competidor = {
  id: "taxdown" | "taxfix" | "declarando" | "finlai" | "infoautonomos" | "fiscalyx";
  nombre: string;
  precio: string;
  diferencia: string;
  fuente: string;
};

export const revisionCompetidores = "14 de diciembre de 2026";

export const competidores: Competidor[] = [
  {
    id: "taxdown",
    nombre: "TaxDown",
    precio: "Desde 29,90 € al mes",
    diferencia: "App con lector de gastos. La llamada con el asesor y la contabilidad hecha por un experto, solo en Premium (59,90 €).",
    fuente: "https://taxdown.es/autonomos",
  },
  {
    id: "taxfix",
    nombre: "Taxfix",
    precio: "Desde 39,90 € al mes",
    diferencia: "Renta incluida desde el año en que te suscribes. Llamadas, desde Premium (59,90 €); nóminas, en Total (99,90 €).",
    fuente: "https://taxfix.com/es-es/precios-gestoria-online/?type=selfEmployed",
  },
  {
    id: "declarando",
    nombre: "Declarando",
    precio: "Desde 49,90 € al mes con presentación de impuestos",
    diferencia: "Sus planes desde 29,90 € no presentan tus impuestos. Renta automatizada salvo en Premium (99,90 €).",
    fuente: "https://declarando.es/precios",
  },
  {
    id: "finlai",
    nombre: "Finlai",
    precio: "Desde 49,90 € al mes",
    diferencia: "App propia con banco y correo conectados y Renta incluida. Un 15 % menos si pagas el año entero.",
    fuente: "https://www.finlai.es/precios",
  },
  {
    id: "infoautonomos",
    nombre: "Infoautónomos",
    precio: "Desde 24,95 € al mes en su plan de inicio",
    diferencia: "Programa propio de facturación y contabilidad. La Renta, según el plan.",
    fuente: "https://www.infoautonomos.com/asesoria/autonomos/",
  },
  {
    id: "fiscalyx",
    nombre: "Fiscalyx (nosotros)",
    precio: "49 € al mes",
    diferencia: "Economista colegiado asignado, Renta incluida, llamada antes de cada trimestre y una reunión al mes si la pides. Sin app propia: usas tu programa.",
    fuente: "/precios/",
  },
];
