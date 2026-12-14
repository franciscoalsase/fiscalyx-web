import { prices } from "@/lib/site";

// El ticket: todo lo que entra en la cuota del plan de autónomos, como un ticket de caja.
const lineas = [
  "Modelo 303 (IVA)",
  "Modelo 130 (IRPF)",
  "Modelos 111 y 115",
  "390, 190, 180 y 347",
  "Tu declaración de la Renta",
  "Asesor asignado",
  "Reunión al mes, si la pides",
  "Hasta 100 facturas/trim.",
];

export function Ticket() {
  return (
    <figure className="ticket">
      <p className="ticket-titulo">FISCALYX · GESTORÍA ONLINE</p>
      <p className="ticket-sub">Plan autónomo · cuota mensual</p>
      <table>
        <caption className="visualmente-oculto">Lo que incluye la cuota del plan de autónomos</caption>
        <tbody>
          {lineas.map((l) => (
            <tr key={l}>
              <th scope="row">{l}</th>
              <td>incluido</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row">TOTAL</th>
            <td>{prices.autonomoMes},00 €</td>
          </tr>
        </tfoot>
      </table>
      <p className="ticket-pie">
        al mes + IVA · sin permanencia
        <br />
        Renta incluida · seguimiento todo el año
      </p>
    </figure>
  );
}
