import type { Metadata } from "next";
import { PaginaTexto } from "@/components/PaginaTexto";
import { prices, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Condiciones de contratación",
  description:
    "Quién presta el servicio, qué incluye, precio, duración y baja, y cómo ejercer el derecho de desistimiento si contratas como particular.",
  alternates: { canonical: "/condiciones/" },
};

export default function Condiciones() {
  return (
    <PaginaTexto titulo="Condiciones de contratación" actualizado="diciembre de 2026">
      <h2>Quién presta el servicio</h2>
      <p>
        {site.owner}, economista colegiado n.º {site.colegiado} del {site.colegio}, que opera con el nombre comercial
        Fiscalyx. NIF {site.nif}. Puedes escribirnos a {site.email} o llamar al {site.phoneDisplay}. El resto de datos
        está en el <a href="/aviso-legal/">aviso legal</a>.
      </p>

      <h2>Cómo se contrata</h2>
      <p>
        Hay dos formas. La primera: nos cuentas tu caso en el formulario o por WhatsApp, te llamamos y te enviamos por
        escrito el presupuesto, con lo que incluye, lo que va aparte y el precio. El contrato se forma cuando lo aceptas
        por escrito, y nada se cobra antes de esa aceptación.
      </p>
      <p>
        La segunda, para las cuotas de autónomo y de sociedad: te das de alta y pagas en línea desde la página{" "}
        <a href="/empezar/">Empezar</a>. El contrato se forma al completar ese pago, con estas condiciones y el precio
        que te mostramos. El cobro es mensual, por adelantado, a través de Stripe, con los medios de pago que te ofrezca la página de pago.
        El importe incluye el 21 % de IVA y descuenta la retención de IRPF que nos practicas como cliente profesional (el
        7 %), que tú ingresas en Hacienda. Cada mes te enviamos la factura con ese desglose.
      </p>

      <h2>Qué incluye y cuánto cuesta</h2>
      <p>
        Lo que incluye cada servicio y su precio están en la página de <a href="/precios/">precios</a> y se concretan en
        tu presupuesto, que prevalece si hay diferencias. Las cuotas de autónomos y de sociedades se anuncian sin IVA,
        porque se contratan para una actividad económica; los servicios de criptomonedas, que contratan sobre todo
        particulares, se anuncian con el IVA incluido. Si contratas por presupuesto, la forma y el momento del pago figuran en él.
      </p>

      <h2>Duración y baja</h2>
      <p>
        Las cuotas de autónomos y sociedades son mensuales y no tienen permanencia: puedes darte de baja cuando quieras
        avisándonos por escrito, y dejamos de cobrarte desde el mes siguiente. Al terminar, te entregamos toda tu
        documentación. Los encargos puntuales, como la Renta con criptomonedas o una regularización, terminan cuando
        entregamos el trabajo presupuestado.
      </p>

      <h2>Qué necesitamos de ti</h2>
      <p>
        Que nos envíes la documentación completa y a tiempo, y que nos avises de los cambios en tu actividad. Te
        decimos cada trimestre qué nos falta y hasta cuándo puedes enviarlo. Si un plazo se pierde porque la
        documentación llegó tarde o incompleta, el recargo no corre de nuestra cuenta.
      </p>

      <h2>Nuestra responsabilidad</h2>
      <p>
        Si por un error nuestro, una vez demostrado, tienes que pagar un recargo o una sanción de Hacienda, los pagamos
        nosotros con nuestro seguro de responsabilidad civil profesional. No cubre los fallos que vengan de datos o
        documentos que no nos llegaron a tiempo, ni el impuesto que ya te correspondía pagar.
      </p>

      <h2>Derecho de desistimiento</h2>
      <p>
        Si contratas como particular, a distancia, tienes 14 días naturales desde la aceptación del presupuesto para
        desistir sin dar explicaciones y sin coste. Basta con que nos lo comuniques por escrito a {site.email}, por
        ejemplo con el modelo de abajo. Te devolvemos lo que hayas pagado en un plazo máximo de 14 días.
      </p>
      <p>
        Si nos pides expresamente que empecemos antes de que acaben esos 14 días, por ejemplo para llegar a un plazo de
        Hacienda, y luego desistes, pagarás la parte del trabajo ya hecho. Si el servicio ya se ha prestado por
        completo con tu consentimiento expreso, por ejemplo porque la declaración ya está presentada, no hay derecho de
        desistimiento.
      </p>

      <h2>Modelo de formulario de desistimiento</h2>
      <p>Rellénalo y envíalo solo si quieres desistir del contrato:</p>
      <blockquote>
        <p>
          A la atención de {site.owner} (Fiscalyx), {site.email}.
          <br />
          Por la presente le comunico que desisto de mi contrato de prestación del siguiente servicio: …
          <br />
          Aceptado el: …
          <br />
          Nombre del consumidor: …
          <br />
          Domicilio del consumidor: …
          <br />
          Firma del consumidor (solo si el formulario se presenta en papel): …
          <br />
          Fecha: …
        </p>
      </blockquote>

      <h2>Reclamaciones y legislación aplicable</h2>
      <p>
        Si algo no te ha gustado, escríbenos a {site.email} y te contestamos en un máximo de un mes. Estas condiciones se
        rigen por la legislación española. Si contratas como particular, puedes acudir a los tribunales de tu domicilio.
      </p>
    </PaginaTexto>
  );
}
