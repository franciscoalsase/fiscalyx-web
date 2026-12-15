import type { Metadata } from "next";
import Link from "next/link";
import { PaginaLocal } from "@/components/PaginaLocal";
import { SeccionAyudas } from "@/components/SeccionAyudas";

export const metadata: Metadata = {
  title: "Gestoría en Lorca: gestoría online para autónomos",
  description:
    "Gestoría online en Lorca: asesoría fiscal para autónomos y empresas familiares de Lorca: cómo pasar el negocio a tus hijos en la Región de Murcia, donaciones, herencias e IRPF.",
  alternates: { canonical: "/gestoria-lorca/" },
};

export default function GestoriaLorca() {
  return (
    <PaginaLocal
      zona="Lorca"
      titulo="Gestoría en Lorca para empresas familiares y autónomos"
      entradilla="Llevamos los impuestos y la contabilidad de autónomos y sociedades de Lorca y el Guadalentín: explotaciones agrícolas y ganaderas, industria alimentaria, transporte, comercio y servicios. Online, con cuota fija y el mismo asesor todo el año."
      municipios={["Puerto Lumbreras", "Águilas", "Totana", "Aledo", "Alhama de Murcia"]}
      areaServida={["Lorca", "Alto y Bajo Guadalentín", "Región de Murcia"]}
      intro={
        <>
          <h2>Negocios que pasan de padres a hijos</h2>
          <p>
            Lorca tiene cerca de 99.000 habitantes y es el segundo municipio más extenso de España. Buena parte de su
            economía está en manos de familias: explotaciones agrícolas y ganaderas, empresas de transporte, talleres,
            comercios e industria alimentaria que llevan una o dos generaciones funcionando.
          </p>
          <p>
            Tarde o temprano llega la pregunta de cómo pasar el negocio a los hijos. Hacerlo en vida o dejarlo en
            herencia, como autónomo o como sociedad, cambia mucho lo que se paga, y en la Región de Murcia la diferencia
            entre cumplir los requisitos y no cumplirlos puede ser casi todo el impuesto.
          </p>
          <p>
            La sede de Fiscalyx está en Alicante. Trabajamos en remoto, por WhatsApp, teléfono y correo, y cuando hace
            falta revisar algo en persona, lo concertamos.
          </p>
        </>
      }
      fiscalTitulo="Si quieres pasar el negocio a tus hijos"
      fiscalFilas={[
        ["Donar la empresa en vida", "La Región de Murcia reduce el 99 % del valor de una empresa, un negocio profesional o las participaciones que se donan, si quien dona tiene 65 años o más, la empresa tiene su domicilio en la Región y quien la recibe la mantiene cinco años"],
        ["Donar dinero o un inmueble", "A hijos, nietos, padres, cónyuge, hermanos y sobrinos se les deduce el 99 % de la cuota, siempre que la donación se haga en escritura pública. Si es dinero, la escritura tiene que decir de dónde sale"],
        ["Heredar", "Hijos, nietos, cónyuge y padres tienen una deducción del 99 % de la cuota del Impuesto de Sucesiones"],
        ["Tu IRPF al donar", "Donar algo que vale más de lo que te costó es una ganancia para quien dona. Si es una empresa familiar que cumple los requisitos de la reducción estatal, esa ganancia no tributa, y tu hijo se queda con tu valor y tu fecha de compra"],
      ]}
      fiscalNota={
        <p>
          La reducción de Murcia y la estatal no se suman: se elige una para los mismos bienes, y cada una tiene sus
          propios requisitos, como la edad de quien dona o, en la estatal, dejar de dirigir la empresa. Antes de ir al notario repasamos contigo qué
          cumples, qué cambiaría si primero pasas el negocio a una sociedad y cuánto pagaría cada uno. Si tu actividad
          es agrícola, mira también lo que explicamos del régimen especial del IVA en la página de{" "}
          <Link href="/gestoria-orihuela/">Orihuela</Link>, y para los impuestos de la Región en general, la de{" "}
          <Link href="/gestoria-murcia/">Murcia</Link>.
        </p>
      }
      fuentes={[
        { nombre: "Población de los municipios de la Región de Murcia (CREM)", url: "https://econet.carm.es/inicio/-/crem/sicrem/PM_censo/series/pdf/sec2_sec2.pdf" },
        { nombre: "Tributos cedidos y propios de la Región de Murcia, versión a 1 de julio de 2026 (Agencia Tributaria de la Región de Murcia)", url: "https://agenciatributaria.carm.es/documents/20632/1675724/TRIBUTOS+CEDIDOS+Y+PROPIOS.pdf/be1014f0-3bcb-4759-9cdf-f3a15d80c2be" },
        { nombre: "Decreto Legislativo 1/2010, texto refundido de tributos cedidos de la Región de Murcia", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2011-10542" },
        { nombre: "Ley 35/2006 del IRPF (artículos 33.3.c y 36)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764" },
      ]}
      ayudas={
        <SeccionAyudas
          id="lorca-ayudas"
          titulo="Ayudas de la Región para autónomos de Lorca en 2026"
          filas={[
            ["Cuota Cero Ampliada (Región de Murcia)", "Quien se da de alta como autónomo en la Región", "1.000 € más 80 € al mes durante 24 meses: 2.920 € en un solo pago", "Del 25 de febrero al 15 de octubre; se pide en el mes siguiente al alta"],
            ["Ayuda por baja médica (Región de Murcia)", "Autónomos sin trabajadores, empadronados en la Región, de baja desde 2026", "La cuota de los dos primeros meses de baja, hasta 700 €", "Hasta el 31 de julio"],
          ]}
          fuentes={[
            { nombre: "SEF Región de Murcia: Cuota Cero Ampliada 2026", url: "https://www.sefcarm.es/web/pagina?IDCONTENIDO=124331&IDTIPO=10&RASTRO=c%24m70707" },
            { nombre: "Región de Murcia: ayudas por incapacidad temporal del autónomo 2026 (BORM n.º 1995)", url: "https://www.borm.es/services/anuncio/ano/2026/numero/1995/pdf" },
          ]}
        >
          <p>
            Si vas a coger el relevo de un negocio familiar en Lorca, el alta del nuevo titular puede dar derecho a la Cuota Cero si la convocatoria está abierta. Conviene mirarlo antes de firmar el traspaso.
          </p>
          <p>
            <strong>Cómo tributan.</strong> Son ingresos de tu actividad del año en que se conceden, y la cuota que cubren sigue siendo gasto deducible.
          </p>
        </SeccionAyudas>
      }
      preguntas={[
        {
          p: "Voy a coger el negocio de mis padres en Lorca. ¿Puedo pedir la Cuota Cero?",
          r: "Depende de que no hayas estado de alta antes en las fechas que marque la convocatoria y de que esté abierta cuando te des de alta. Lo revisamos antes del relevo para no perderla por fechas.",
        },
        {
          p: "Tengo 66 años y una explotación ganadera. ¿Cuánto pagaría mi hijo si se la dono?",
          r: "Si se cumplen los requisitos de la reducción del 99 %, muy poco en Donaciones. Pero hay que mirar también tu IRPF, la plusvalía municipal si hay inmuebles urbanos y el IVA o el régimen agrario. Hacemos el cálculo completo con tus cifras antes de firmar nada.",
        },
        {
          p: "¿Es mejor donar el negocio en vida o dejarlo en herencia?",
          r: "Depende de tu edad, de si sigues trabajando en él y de lo que valga. En vida puedes elegir el momento y ver a tu hijo al frente, pero normalmente tienes que dejar de dirigirlo. En herencia la deducción es más sencilla para hijos y cónyuge. Lo comparamos con números.",
        },
        {
          p: "Quiero dar dinero a mi hijo para que monte su negocio. ¿Hace falta notario?",
          r: "Para tener la deducción del 99 % en Murcia, sí: la donación tiene que hacerse en documento público y, si es dinero, indicar de dónde salen los fondos. Si se hace sin escritura y se arregla después del plazo, se pierde la deducción.",
        },
        {
          p: "¿Tenéis oficina en Lorca?",
          r: "No. La sede está en Alicante y trabajamos en remoto, por WhatsApp, teléfono, correo y videollamada. Si necesitas que nos veamos para empezar o revisar algo importante, lo concertamos.",
        },
      ]}
    />
  );
}
