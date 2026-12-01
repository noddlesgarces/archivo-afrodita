// src/app/buenas-practicas/page.tsx
import type { Metadata } from "next";
import { Download } from "lucide-react";
import Navigation from "@/components/navigation";
import { BUENAS_PRACTICAS_PDF } from "@/lib/documentos";

export const metadata: Metadata = {
  title: "Buenas prácticas | Archivo Sindicato Afrodita",
  description:
    "Criterios para un trabajo respetuoso y colaborativo con el Sindicato Afrodita, dirigidos a investigadorxs, tesistas, estudiantes en práctica y otras personas interesadas.",
};

const introduccion = [
  "El Sindicato Afrodita es una organización histórica formada en el año 2000 que ha impulsado la defensa de los derechos de las trabajadoras sexuales y de la comunidad travesti-trans en la V región de Valparaíso, Chile. Es también una organización autogestionada que no cuenta con subvenciones ni financiamiento permanente de ningún organismo público ni privado. Actualmente se encuentra compuesto principalmente por personas mayores trans y de las diversidades sexo-genéricas y sitúa como su trabajo prioritario el rescate de las memorias junto al acompañamiento y la atención de las necesidades y problemáticas de las vejeces trans.",
  "En los últimos años el Sindicato ha recibido a investigadorxs, tesistas, estudiantes en práctica y otras personas interesadas en conocer y trabajar con la organización. Estos acercamientos pueden involucrar distintas modalidades de trabajo: por una parte iniciativas que implican la participación de las integrantes del sindicato a través de entrevistas, talleres, capacitaciones y otras actividades de intercambio y producción de saber; por otra, investigaciones y proyectos vinculados con la recuperación y preservación de las memorias trans y con la consulta y utilización de los fondos del Archivo Sindicato Afrodita. Éste último es un archivo autónomo creado y gestionado por la propia organización en su sede y que aún se encuentra en proceso de organización y puesta en acceso.",
  "El Sindicato ha estado abierto a recibir a compañeras travestis-trans y acompañar a activistas de otras generaciones, además de estudiantes, investigadores y personas que quieran colaborar con la organización, siempre en la medida de sus posibilidades. Sin embargo, esta apertura debe comprenderse en el marco de las prioridades y capacidades de la organización, cuya labor cotidiana está orientada principalmente al acompañamiento y trabajo con las compañeras mayores. Tanto el trabajo con sus integrantes como el acceso y utilización de los materiales del archivo suponen el establecimiento de una relación en el tiempo con el Sindicato y requieren por ello una ética del acceso que implica responsabilidad, respeto por sus formas de trabajo, sus tiempos y prioridades, además del compromiso con la organización y las personas que la integran.",
];

const presentacionCriterios =
  "Por todo lo expuesto, se proponen las siguientes buenas prácticas para investigadorxs, tesistas, estudiantes en prácticas y otras personas interesadas en desarrollar iniciativas de investigación, formación o producción de saber que involucren al Sindicato, a sus integrantes y a su archivo:";

const criterios = [
  {
    titulo: "Contacto previo con el sindicato",
    texto:
      "Antes de comprometer una investigación, tesis, publicación u otro proyecto que contemple al Sindicato, a sus integrantes o a su archivo, deberá ser conversado y acordado previamente con el sindicato. Este intercambio permitirá conocer el proyecto, evaluar conjuntamente sus posibilidades y acordar las condiciones de acceso y trabajo. El Sindicato presupone que para la co-construcción de conocimiento es necesario generar un vínculo previo para evitar prácticas extractivas y de sobreexposición de compañeras y materiales.",
  },
  {
    titulo: "Claridad sobre los objetivos de la investigación",
    texto:
      "Presentar la propuesta de trabajo a la directiva del sindicato, al equipo técnico y a la asamblea de socias, quienes tienen la última palabra para decidir participar o no, y decidir ser parte de una investigación.",
  },
  {
    titulo: "Consentimientos informados",
    texto:
      "Para toda investigación deberán trabajarse distintos consentimientos informados los que deberán ser firmados y chequeados durante el proceso de la investigación y hasta el cierre de la misma.",
  },
  {
    titulo: "Acuerdos sobre tareas y formas de reciprocidad",
    texto:
      "Se pedirá firmar un acuerdo de colaboración donde se establecerán las tareas a cumplir por parte de quien investiga y las formas de reciprocidad hacia la organización.",
  },
  {
    titulo: "Consultas al Archivo de la organización",
    texto:
      "Las consultas al archivo se realizan, por ahora, a través de los materiales disponibles en la Web (https://www.archivoafrodita.cl/). La consulta presencial se encuentra restringida a quienes son parte de procesos investigativos y/o formativos que ya hayan firmado acuerdos de trabajo con la organización, bajo coordinación previa con el equipo del sindicato. Es importante recalcar que cuando se aprueba una investigación, se abre un proceso investigativo conjunto en beneficio del investigador y el sindicato.",
  },
  {
    titulo: "Cuidado de materiales",
    texto:
      "Debido a que el archivo se encuentra en proceso de organización y descripción, quienes lo consulten deberán respetar especialmente el orden y las indicaciones de quienes están a cargo de su cuidado. Los documentos no deberán ser alterados, reordenados, retirados de la sede ni reproducidos sin autorización.",
  },
  {
    titulo: "Tiempos",
    texto:
      "El Sindicato se reserva el derecho de definir los tiempos y modalidades en que puede recibir y acompañar a investigadorxs, tesistas, estudiantes en práctica y otras personas externas de acuerdo con sus propias prioridades, capacidades y necesidades de trabajo. Esto incluye la posibilidad de establecer, periódicamente, etapas o momentos del año destinados exclusivamente al trabajo interno, durante los cuales se suspenda temporalmente la recepción de nuevas investigaciones, consultas al archivo, entrevistas, talleres u otras actividades que involucren a sus integrantes. Finalizados estos periodos, el sindicato podrá volver a abrir estas instancias de acuerdo con su disponibilidad. Los tiempos de las investigaciones y proyectos externos deberán, por lo tanto, adecuarse a los tiempos de la organización y no a la inversa. La existencia de un vínculo previo o de un trabajo ya iniciado no supone una disponibilidad permanente por parte del sindicato ni de sus integrantes.",
  },
  {
    titulo: "Uso responsable de la información",
    texto:
      "Tanto el archivo como el trabajo con las socias de la organización contiene información sensible por lo que se exige un uso responsable que implica anonimización cuando corresponda, protección de datos sensibles, evitar la sobre exposición y la revictimización de sus integrantes.",
  },
  {
    titulo: "Devolución de resultados",
    texto:
      "Quien realice un trabajo de investigación o formación con el Sindicato Afrodita tendrá la obligación ética de dar cuenta de los resultados de su proceso tanto al equipo técnico como a la asamblea de socias. Además, los informes, tesis, artículos o cualquier producto deben ser entregados en copia al sindicato para ser incorporado a su repositorio y archivo.",
  },
  {
    titulo: "Divulgación",
    texto:
      "Toda divulgación del material resultante del trabajo con Afrodita debe contar con la autorización explícita de la organización y de cada una de las socias implicadas. Se debe resguardar contar con el consentimiento y el permiso del uso de imagen.",
  },
  {
    titulo: "Revisión y actualización",
    texto:
      "Estos criterios y condiciones no son estáticos. El Sindicato se reserva la posibilidad de revisarlos y modificarlos periódicamente, de acuerdo con sus procesos internos, las experiencias surgidas del trabajo con personas externas y las necesidades y prioridades de la organización. Estas revisiones buscan que las formas de acceso, investigación y colaboración puedan adecuarse a las distintas etapas que atraviesa el Sindicato y contribuir a relaciones de trabajo justas, respetuosas y sostenibles.",
  },
];

const cierre =
  "Estos criterios buscan ofrecer un marco para orientar las relaciones de trabajo y colaboración entre el Sindicato Afrodita y quienes se acerquen con interés en desarrollar investigaciones, proyectos u otras iniciativas junto a la organización. Buscan favorecer formas de relación basadas en el diálogo, el cuidado, la reciprocidad y el respeto por los tiempos, procesos y saberes del Sindicato.";

export default function BuenasPracticasPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <Navigation />

      <main className="mx-auto max-w-3xl px-6 lg:px-8 py-12">
        <div className="mb-12 fade-in">
          <h1 className="text-4xl lg:text-5xl font-serif font-bold text-neutral-900 mb-6">
            Buenas prácticas
          </h1>
          <p className="text-xl font-serif text-neutral-700 leading-relaxed mb-8">
            Criterios para un trabajo respetuoso y colaborativo con el Sindicato Afrodita
          </p>
          <a
            href={BUENAS_PRACTICAS_PDF}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-neutral-50 bg-neutral-900 hover:bg-neutral-700 transition-colors"
          >
            <Download className="h-4 w-4" />
            Descargar PDF
          </a>
        </div>

        <div className="space-y-6 text-neutral-700 leading-relaxed">
          {introduccion.map((parrafo, i) => (
            <p key={i}>{parrafo}</p>
          ))}
          <p>{presentacionCriterios}</p>
        </div>

        <ol className="mt-10 space-y-8">
          {criterios.map((criterio, i) => (
            <li key={criterio.titulo} className="flex gap-5">
              <span className="font-serif text-2xl font-semibold text-neutral-400 leading-none pt-1 w-8 flex-shrink-0">
                {i + 1}
              </span>
              <div>
                <h2 className="text-xl font-serif font-semibold text-neutral-900 mb-2">
                  {criterio.titulo}
                </h2>
                <p className="text-neutral-700 leading-relaxed">{criterio.texto}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-12 pt-8 border-t border-neutral-200 text-neutral-700 leading-relaxed">
          {cierre}
        </p>
      </main>
    </div>
  );
}