import type { Metadata } from "next";
import Link from "next/link";
import { PaginaLocal } from "@/components/PaginaLocal";
import { SeccionAyudas } from "@/components/SeccionAyudas";

export const metadata: Metadata = {
  title: "Gestoría en Cartagena: gestoría online para autónomos",
  description:
    "Gestoría online en Cartagena: asesoría fiscal para autónomos y empresas de Cartagena que trabajan como subcontrata: IVA en obras, certificado de contratistas, Seguridad Social y REA.",
  alternates: { canonical: "/gestoria-cartagena/" },
};

export default function GestoriaCartagena() {
  return (
    <PaginaLocal
      zona="Cartagena"
      titulo="Gestoría en Cartagena para subcontratas, autónomos y pymes"
      entradilla="Llevamos los impuestos y la contabilidad de autónomos y sociedades de Cartagena y el Campo de Cartagena: montaje, mantenimiento, electricidad, construcción, comercio y servicios. Online, con cuota fija y el mismo asesor todo el año."
      municipios={["La Unión", "Fuente Álamo", "Torre-Pacheco", "Mazarrón", "Los Alcázares", "San Javier"]}
      areaServida={["Cartagena", "Campo de Cartagena", "Región de Murcia"]}
      intro={
        <>
          <h2>Una ciudad que trabaja para la industria</h2>
          <p>
            Cartagena tiene más de 220.000 habitantes y es, después de Murcia, el municipio más poblado de la Región.
            Alrededor del puerto, del astillero y del Valle de Escombreras se mueve una red de pequeñas empresas y
            autónomos que trabajan para otras: montadores, electricistas, caldereros, empresas de mantenimiento,
            reformas y obra.
          </p>
          <p>
            Trabajar como subcontrata tiene sus propias reglas. Hay facturas que van sin IVA, certificados que te
            pedirá el cliente antes de pagarte y registros en los que tienes que estar inscrito para poder entrar en
            una obra. Si algo falla, el problema no es solo tuyo: la empresa que te contrata puede acabar respondiendo
            de tus deudas, y por eso lo revisa.
          </p>
          <p>
            La sede de Fiscalyx está en Alicante. Trabajamos en remoto, por WhatsApp, teléfono y correo, y cuando hace
            falta revisar algo en persona, lo concertamos.
          </p>
        </>
      }
      fiscalTitulo="Si trabajas como subcontrata"
      fiscalFilas={[
        ["IVA en las obras", "Si construyes, urbanizas o rehabilitas edificios para un promotor o como subcontrata de un contratista, facturas sin IVA y con la mención de inversión del sujeto pasivo: el IVA lo declara quien te contrata"],
        ["Certificado de contratistas", "Hacienda lo emite para acreditar que estás al corriente. La empresa que te contrata te lo pide porque, si no lo tiene, responde de tu IVA y tus retenciones. Hay que renovarlo cada doce meses"],
        ["Seguridad Social", "La empresa principal responde también de las cotizaciones de las subcontratas de su propia actividad, así que te pedirá el certificado de estar al corriente con la Seguridad Social"],
        ["Registro de empresas de la construcción", "Para trabajar como subcontrata en una obra de construcción tienes que estar inscrito en el Registro de Empresas Acreditadas (REA) de la comunidad donde tengas el domicilio"],
      ]}
      fiscalNota={
        <p>
          La inversión del sujeto pasivo solo se aplica a obras de construcción, urbanización o rehabilitación de
          edificios. El mantenimiento de una planta, un montaje industrial o una reparación de maquinaria llevan su IVA
          normal. Revisamos tus contratos para que cada factura salga como corresponde y te recordamos cuándo caducan
          tus certificados. Si vendes a clientes de fuera de España, mira la página de{" "}
          <Link href="/gestoria-elche/">Elche</Link>, y si estás decidiendo si te conviene ser autónomo o sociedad,
          usa la <Link href="/calculadora-autonomo-o-sociedad/">calculadora</Link>.
        </p>
      }
      fuentes={[
        { nombre: "Población de los municipios de la Región de Murcia (City Population, con datos del CREM)", url: "https://www.citypopulation.de/en/spain/cities/murcia" },
        { nombre: "Ley 37/1992 del IVA (artículo 84.Uno.2.º f, inversión del sujeto pasivo)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1992-28740" },
        { nombre: "Certificado de contratistas y subcontratistas (Agencia Tributaria)", url: "https://sede.agenciatributaria.gob.es/Sede/procedimientos/G303.shtml" },
        { nombre: "Ley 32/2006 reguladora de la subcontratación en el sector de la construcción", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-18205" },
      ]}
      ayudas={
        <SeccionAyudas
          id="cartagena-ayudas"
          titulo="Ayudas para autónomos de Cartagena en 2026"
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
            En Cartagena, la Oficina de Empresas del Ayuntamiento difunde estas convocatorias regionales, pero se piden en la sede de la Comunidad Autónoma.
          </p>
          <p>
            <strong>Cómo tributan.</strong> Las dos son un ingreso de tu actividad del año en que se conceden. La cuota que pagan sigue siendo gasto deducible, así que el efecto en tu IRPF es pequeño.
          </p>
        </SeccionAyudas>
      }
      preguntas={[
        {
          p: "¿Qué ayuda tiene un autónomo de Cartagena si se pone de baja?",
          r: "En 2026, la Región pagaba la cuota de los dos primeros meses de baja, hasta 700 €, a autónomos sin trabajadores. El plazo acabó el 31 de julio; si vuelve en 2027, te avisamos.",
        },
        {
          p: "Hago reformas en viviendas de particulares. ¿Tengo que facturar sin IVA?",
          r: "No. La inversión del sujeto pasivo solo se aplica cuando trabajas para un promotor o como subcontrata de otro contratista. Si el cliente es un particular, le cobras el IVA: el 10 % en muchas reformas de su vivienda, si se cumplen los requisitos, o el 21 %.",
        },
        {
          p: "Una empresa del Valle de Escombreras me pide un certificado de Hacienda antes de pagarme. ¿Cuál es?",
          r: "El certificado de contratistas y subcontratistas. Se pide en la sede electrónica de la Agencia Tributaria y vale doce meses. Si tienes alguna deuda o una declaración sin presentar, sale negativo, así que lo revisamos antes de pedirlo.",
        },
        {
          p: "¿Me conviene ser autónomo o montar una sociedad para trabajar de subcontrata?",
          r: "Depende de lo que ganes y de cuánto quieras dejar en la empresa. Muchas empresas grandes prefieren contratar con sociedades, pero eso solo no justifica el cambio. Hacemos las cuentas con tus cifras antes de decidir.",
        },
        {
          p: "¿Tenéis oficina en Cartagena?",
          r: "No. La sede está en Alicante y trabajamos en remoto, por WhatsApp, teléfono, correo y videollamada. Si necesitas que nos veamos para empezar o revisar algo importante, lo concertamos.",
        },
      ]}
    />
  );
}
