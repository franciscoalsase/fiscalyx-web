import type { Metadata } from "next";
import Link from "next/link";
import { PaginaLocal } from "@/components/PaginaLocal";
import { SeccionAyudas } from "@/components/SeccionAyudas";

export const metadata: Metadata = {
  title: "Gestoría en el Mar Menor: gestoría online para autónomos",
  description:
    "Gestoría online en el Mar Menor: asesoría fiscal para propietarios y negocios del Mar Menor: alquiler turístico en la Región de Murcia, registro, IVA, Renta y propietarios no residentes.",
  alternates: { canonical: "/gestoria-mar-menor/" },
};

export default function GestoriaMarMenor() {
  return (
    <PaginaLocal
      zona="el Mar Menor"
      titulo="Gestoría en el Mar Menor para alquiler turístico y negocios de costa"
      entradilla="Llevamos los impuestos de propietarios, autónomos y sociedades de San Javier, San Pedro del Pinatar, Los Alcázares, La Manga y el resto del Mar Menor: alquiler turístico, hostelería, comercio y servicios. Online, con cuota fija y el mismo asesor todo el año."
      municipios={["San Javier", "San Pedro del Pinatar", "Los Alcázares", "La Manga", "Torre-Pacheco", "Cartagena"]}
      areaServida={["San Javier", "San Pedro del Pinatar", "Los Alcázares", "Mar Menor", "Región de Murcia"]}
      intro={
        <>
          <h2>Segunda residencia, alquiler de verano y muchos propietarios de fuera</h2>
          <p>
            Alrededor del Mar Menor hay miles de viviendas que se usan unas semanas al año y se alquilan el resto. Sus
            dueños son vecinos de Murcia y Madrid, pero también británicos, alemanes o escandinavos que viven fuera de
            España, y cada uno tributa de una manera.
          </p>
          <p>
            Alquilar a turistas en la Región de Murcia exige un registro autonómico, y lo que pagas depende de si solo
            cedes la vivienda o das servicios de hostelería, y de si eres residente o no. En 2026 además ha cambiado el
            registro estatal, y conviene tenerlo claro antes del próximo verano.
          </p>
          <p>
            La sede de Fiscalyx está en Alicante, a una hora. Trabajamos en remoto, por WhatsApp, teléfono y correo, y
            cuando hace falta revisar algo en persona, lo concertamos.
          </p>
        </>
      }
      fiscalTitulo="Si alquilas tu vivienda a turistas"
      fiscalFilas={[
        ["Antes de anunciarla", "Presentas una declaración responsable ante el Instituto de Turismo de la Región de Murcia, y el número de inscripción tiene que aparecer en todos los anuncios"],
        ["El número de registro estatal", "Ya no hace falta: el Tribunal Supremo anuló en mayo de 2026 el registro único estatal de alquileres de corta duración. Sigue siendo obligatorio el registro autonómico"],
        ["IVA", "Si solo cedes la vivienda, el alquiler no lleva IVA. Si das servicios propios de un hotel, como limpieza durante la estancia, cambio de ropa o recepción, lleva el 10 % y pasa a ser una actividad económica"],
        ["En tu Renta", "Lo que cobras, menos los gastos del tiempo que está alquilada, tributa como rendimiento del capital inmobiliario. No tiene la reducción por alquilar una vivienda habitual"],
      ]}
      fiscalNota={
        <p>
          Si vives fuera de España, no presentas la Renta sino el Modelo 210, y desde 2024 puedes agrupar los alquileres
          de todo el año en una sola declaración: lo explicamos en la página de{" "}
          <Link href="/gestoria-torrevieja/">Torrevieja</Link>. Y si vendes la vivienda siendo no residente, mira la
          retención del 3 % en la página de <Link href="/gestoria-denia/">Dénia</Link>.
        </p>
      }
      fuentes={[
        { nombre: "Decreto 256/2019 por el que se regulan las viviendas de uso turístico en la Región de Murcia", url: "https://www.elnotario.es/images/pdf/LAUT-N88-13.pdf" },
        { nombre: "El Tribunal Supremo anula el Registro Único de arrendamientos de corta duración (Poder Judicial)", url: "https://www.poderjudicial.es/cgpj/es/Poder-Judicial/Tribunal-Supremo/Noticias-Judiciales/El-Tribunal-Supremo-anula-el-Registro-Unico-de-arrendamientos-de-corta-duracion-por-considerar-que-el-Estado-carece-de-competencia-para-su-creacion" },
        { nombre: "Ley 37/1992 del IVA (artículo 20.Uno.23.º)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1992-28740" },
        { nombre: "Modelo y plazo de declaración de los no residentes (Agencia Tributaria)", url: "https://sede.agenciatributaria.gob.es/Sede/no-residentes/irnr-sin-establecimiento-permanente/declaracion-irnr-sin-establecimiento-permanente/modelo-plazo-declaracion.html" },
      ]}
      ayudas={
        <SeccionAyudas
          id="mar-menor-ayudas"
          titulo="Ayudas de la Región para autónomos del Mar Menor en 2026"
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
            En negocios de temporada, fíjate en las fechas: la Cuota Cero se pide en el mes siguiente al alta, y la convocatoria tiene que estar abierta. Un alta en noviembre puede quedarse fuera.
          </p>
          <p>
            <strong>Cómo tributan.</strong> Son ingresos de tu actividad, y la cuota que pagan sigue siendo gasto deducible. Si solo alquilas pisos turísticos sin ser autónomo, no te afectan.
          </p>
        </SeccionAyudas>
      }
      preguntas={[
        {
          p: "Abro un negocio de temporada en San Pedro del Pinatar. ¿Me toca la Cuota Cero?",
          r: "Solo si la convocatoria está abierta cuando te das de alta: en 2026 lo estuvo del 25 de febrero al 15 de octubre. Si planificas el alta, te decimos cuándo conviene hacerla.",
        },
        {
          p: "Ya saqué el número de registro estatal. ¿Tengo que hacer algo ahora?",
          r: "No tienes que darlo de baja, pero ya no te lo pueden exigir. Lo que sí tienes que tener es la inscripción en el registro de turismo de la Región de Murcia y su número en los anuncios. Si no la tienes, la tramitamos.",
        },
        {
          p: "Alquilo mi piso de La Manga solo en julio y agosto. ¿Qué gastos me puedo deducir?",
          r: "Los de esos dos meses: la parte proporcional del IBI, la comunidad, el seguro, los suministros, los intereses de la hipoteca y la amortización. El resto del año, si la vivienda está vacía, tributas por una renta imputada. Te lo dejamos calculado en la Renta.",
        },
        {
          p: "Vivo en el Reino Unido y alquilo mi casa de San Pedro del Pinatar. ¿Cuánto pago?",
          r: "Como no residente de fuera de la Unión Europea, el 24 % de lo que cobras, sin poder restar gastos. Si vivieras en otro país de la Unión Europea o del Espacio Económico Europeo, sería el 19 % y sí podrías restarlos. Te presentamos el Modelo 210.",
        },
        {
          p: "¿Tenéis oficina en el Mar Menor?",
          r: "No. La sede está en Alicante y trabajamos en remoto, por WhatsApp, teléfono, correo y videollamada. Si necesitas que nos veamos para empezar o revisar algo importante, lo concertamos.",
        },
      ]}
    />
  );
}
