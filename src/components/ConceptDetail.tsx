import React, { useState, useEffect } from "react";
import { TransversalConcept, Subject, Topic } from "../types";
import { Sparkles, Layers, RefreshCw, FileText } from "lucide-react";

interface ConceptDetailProps {
  concept: TransversalConcept;
  subjects: Subject[];
  topics: Topic[];
  savedNotes: string;
  onSaveNotes: (id: string, notes: string) => void;
  onUpdateConcept: (updated: TransversalConcept) => void;
}

export default function ConceptDetail({
  concept,
  subjects,
  topics,
  savedNotes,
  onSaveNotes,
  onUpdateConcept,
}: ConceptDetailProps) {
  const [activeTab, setActiveTab] = useState<"synergy" | "perspectives">("synergy");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);

  // Local state for notes to prevent lag during fast typing
  const [localNotes, setLocalNotes] = useState(savedNotes);

  useEffect(() => {
    setLocalNotes(savedNotes);
  }, [savedNotes, concept.id]);

  const handleNotesChange = (val: string) => {
    setLocalNotes(val);
    onSaveNotes(concept.id, val);
  };

  // Sync internal state when active concept changes
  useEffect(() => {
    setAnalysisError(null);
  }, [concept.id]);

  // Connect visual details of linked topics in chronological flow order (1º Innovación, 2º Diseño, 3º Didáctica)
  const SUBJECT_ORDER = React.useMemo(() => ["sub-ii", "sub-dc", "sub-did"], []);

  const linkedDetails = React.useMemo(() => {
    return concept.relations
      .map((relation) => {
        const subject = subjects.find((s) => s.id === relation.subjectId);
        const topic = topics.find((t) => t.id === relation.topicId);
        return {
          relation,
          subject,
          topic,
        };
      })
      .sort((a, b) => {
        const idxA = SUBJECT_ORDER.indexOf(a.subject?.id || "");
        const idxB = SUBJECT_ORDER.indexOf(b.subject?.id || "");
        return idxA - idxB;
      });
  }, [concept.relations, subjects, topics, SUBJECT_ORDER]);

  const handleAiAnalysis = async () => {
    setIsAnalyzing(true);
    setAnalysisError(null);

    try {
      const payloadRelations = linkedDetails.map((item) => ({
        subjectId: item.subject?.id,
        subjectCode: item.subject?.code,
        subjectName: item.subject?.name,
        topicCode: item.topic?.code,
        topicTitle: item.topic?.title,
        perspective: item.topic?.perspective,
        perspectiveExplanation: item.relation.perspectiveExplanation,
      }));

      const res = await fetch("/api/gemini/analyze-concept", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: concept.name,
          description: concept.description,
          relations: payloadRelations,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Fallo en la comunicación con el servidor de IA.");
      }

      const updatedConcept: TransversalConcept = {
        ...concept,
        aiAnalyzed: true,
        aiSynergySummary: data.synergySummary,
        aiQuizQuestions: data.quiz,
        relations: concept.relations.map((rel) => {
          const matchingFocus = data.differencesInPerspective?.find(
            (p: any) =>
              p.subject === rel.subjectId || p.subject === subjects.find((s) => s.id === rel.subjectId)?.code
          );
          if (matchingFocus) {
            return {
              ...rel,
              perspectiveExplanation: matchingFocus.focus || rel.perspectiveExplanation,
            };
          }
          return rel;
        }),
      };

      onUpdateConcept(updatedConcept);
      setActiveTab("synergy");
    } catch (err: any) {
      console.error(err);
      setAnalysisError(err.message || "No se ha podido contactar con la IA de Gemini. Asegúrate de configurar la clave.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div id="concept-detail" className="bg-white dark:bg-zinc-900 border-2 border-[#0098CD]/20 dark:border-zinc-850 rounded-2xl overflow-hidden shadow-xs font-sans">
      {/* Header Profile - Elegant High-contrast Corporate UNIR Blue Background */}
      <div className="p-6 bg-gradient-to-r from-[#073676] via-[#0098CD] to-[#073676] text-white relative">
        <div className="absolute top-0 right-0 p-8 opacity-[0.05] pointer-events-none">
          <Layers className="w-32 h-32 text-white" />
        </div>
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-[10px] font-sans font-bold bg-white/20 text-white px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Nexo Transversal en Tecnología
          </span>
          {concept.aiSynergySummary && (
            <span className="text-[10px] font-sans font-bold bg-white/10 text-white border border-white/10 px-2.5 py-0.5 rounded-full">
              Sinergia Integrada Mapeada
            </span>
          )}
        </div>
        <h2 className="text-xl md:text-2xl font-black mt-3 leading-tight tracking-tight text-white">
          {concept.name}
        </h2>
        <p className="text-xs md:text-sm text-[#E9E9E9] mt-2 max-w-3xl leading-relaxed font-medium">
          {concept.description}
        </p>

        {/* Connections tags */}
        <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-white/10">
          <span className="text-xs text-[#E9E9E9] self-center font-bold uppercase tracking-wider">Temas Vinculados:</span>
          {linkedDetails.map((item, i) => (
            <span
              key={i}
              className="text-[11px] font-bold px-3 py-1 bg-white/10 border border-white/15 rounded-lg text-white flex items-center gap-1.5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              {item.subject?.name}: {item.topic?.code} {item.topic?.title}
            </span>
          ))}
        </div>
      </div>

      {/* Tabs list selector - Clean and styled with corporate colors */}
      <div className="flex border-b border-gray-200 dark:border-zinc-800 bg-[#E9E9E9]/45 dark:bg-zinc-900/10 p-1.5 gap-1">
        <button
          onClick={() => setActiveTab("synergy")}
          className={`flex-1 md:flex-initial text-center px-5 py-3 text-xs font-black rounded-xl transition-all uppercase tracking-wider shrink-0 cursor-pointer ${
            activeTab === "synergy"
              ? "bg-[#0098CD] text-white shadow-xs"
              : "text-gray-600 dark:text-zinc-400 hover:text-[#073676] hover:bg-white dark:hover:bg-zinc-800"
          }`}
        >
          Resumen y Enlace
        </button>
        <button
          onClick={() => setActiveTab("perspectives")}
          className={`flex-1 md:flex-initial text-center px-5 py-3 text-xs font-black rounded-xl transition-all uppercase tracking-wider shrink-0 cursor-pointer ${
            activeTab === "perspectives"
              ? "bg-[#0098CD] text-white shadow-xs"
              : "text-gray-600 dark:text-zinc-400 hover:text-[#073676] hover:bg-white dark:hover:bg-zinc-800"
          }`}
        >
          Perspectivas Comparadas ({linkedDetails.length})
        </button>
      </div>

      {/* Tab Panel contents */}
      <div className="p-6">
        {activeTab === "synergy" && (
          <div className="space-y-6 animate-fadeIn">
            {concept.aiSynergySummary ? (
              <div className="space-y-4">
                <div className="bg-[#E9E9E9]/20 border-l-4 border-[#0098CD] p-4 rounded-r-xl">
                  <span className="text-xs font-bold text-[#073676] uppercase tracking-wider block mb-1">Análisis de Integración y Sinergia:</span>
                  <div className="prose prose-zinc dark:prose-invert max-w-none text-xs md:text-sm text-gray-800 dark:text-zinc-200 leading-relaxed whitespace-pre-line font-medium">
                    {concept.aiSynergySummary}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-[#E9E9E9]/20 dark:bg-zinc-900/40 rounded-2xl p-6 border border-gray-250 dark:border-zinc-800 text-center font-semibold text-xs text-gray-500">
                Resumen de integración académica complementaria para este nexo transversal.
              </div>
            )}

            {/* Mis Apuntes Docentes */}
            <div className="border border-slate-200 bg-slate-50 dark:bg-zinc-950/40 rounded-xl p-5 space-y-3 shadow-3xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#073676] dark:text-[#E9E9E9] uppercase tracking-wider flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-[#0098CD]" />
                  Mis Apuntes de Planificación / Notas de Aula
                </span>
                <span className="text-[9px] text-[#0098CD] bg-[#0098CD]/10 px-2 py-0.5 rounded-full font-black tracking-wider uppercase border border-[#0098CD]/20">
                  Autoguardado
                </span>
              </div>
              <p className="text-[10px] text-slate-500 dark:text-zinc-400 font-medium leading-relaxed leading-normal">
                Redacta adaptaciones específicas para tus alumnos, concreciones por centro o anotaciones didácticas. Estos apuntes se incluirán automáticamente en tu <strong className="text-[#073676] dark:text-white">informe imprimible de planificación</strong>.
              </p>
              <textarea
                value={localNotes}
                onChange={(e) => handleNotesChange(e.target.value)}
                placeholder="Ejemplo: Diseñar la actividad de 'Taller de Ensamblaje' en Didáctica (3º) aprovechando el marco de normas que aprendidos en Diseño Curricular (2º)..."
                className="w-full text-xs p-3.5 border border-slate-250 dark:border-zinc-850 rounded-xl focus:ring-1 focus:ring-[#0098CD] focus:border-[#0098CD] focus:outline-hidden bg-white dark:bg-zinc-900 text-slate-800 dark:text-zinc-200 min-h-[120px] font-sans font-medium leading-relaxed resize-y transition-colors placeholder:text-slate-400"
              />
            </div>
          </div>
        )}

        {activeTab === "perspectives" && (
          <div className="space-y-6 animate-fadeIn">
            {/* COMPARATIVA DE ENFOQUES & SECUENCIA SIN DUPLICIDAD */}
            <div className="bg-[#E9E9E9]/40 dark:bg-zinc-950/25 p-5 rounded-2xl border border-[#0098CD]/15 space-y-4 shadow-2xs">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <h4 className="text-xs font-black text-[#073676] dark:text-[#0098CD] uppercase tracking-wider font-sans flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-[#0098CD] rounded-full inline-block" />
                    Estudio de Relación sin Solapamiento y Enfoques Comparados
                  </h4>
                  <p className="text-[11px] text-gray-550 dark:text-zinc-400">
                    Verifica de forma clara cómo el temario no se duplica, sino que aporta perspectivas y metodologías complementarias en secuencia ordenada.
                  </p>
                </div>

                {/* Overlap Nature Badge */}
                <div className="px-3 py-1.5 rounded-xl border-2 font-black text-xs flex items-center gap-2 shadow-xs bg-white dark:bg-zinc-900 border-[#0098CD]/30">
                  <span className="flex h-1.5 w-1.5 rounded-full bg-[#0098CD] animate-pulse" />
                  <span className="text-[#073676] dark:text-zinc-200 uppercase tracking-tight text-[10px]">
                    {concept.overlapType === "identical_content" && "Relación Paralela (Enfoques Diferenciados)"}
                    {concept.overlapType === "different_focus" && "Enfoques Diferentes / Complementarios"}
                    {concept.overlapType === "theory_vs_practice" && "Teoría Normativa vs. Aplicación de Aula"}
                    {concept.overlapType === "complementary" && "Sinergia en Complementariedad Temática"}
                    {!concept.overlapType && "Enfoque Teórico-Práctico Específico"}
                  </span>
                </div>
              </div>

              {/* Explaining nature of overlap exactly */}
              <div className="bg-white dark:bg-zinc-900/60 p-4 rounded-xl border-2 border-[#0098CD]/10 text-xs text-gray-800 dark:text-zinc-300 leading-relaxed shadow-3xs">
                <span className="font-extrabold text-[#073676] dark:text-[#0098CD] block mb-1 uppercase tracking-wider text-[10px]">No Duplicado - Enfoques Sucesivos:</span>
                <p className="text-xs font-medium">
                  {concept.overlapNatureExplanation || (
                    "Mientras que las áreas de Diseño Curricular consolidan los aspectos de legislación LOMLOE, marcos y diseño teórico del plan de estudios; el área de Didáctica se enfoca de lleno en la implementación práctica en el taller, promoviendo metodologías activas y la adaptación de recursos tecnológicos reales para la enseñanza."
                  )}
                </p>
              </div>

              {/* Side-by-side Contrast comparison boards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white/95 dark:bg-zinc-900/95 p-4 rounded-xl border-l-[4px] border-[#073676] shadow-3xs space-y-2">
                  <div className="flex items-center gap-1.5 text-[#073676]">
                    <span className="text-[10px] font-sans px-2 py-0.5 rounded-md bg-[#0098CD]/10 font-black">Planificación (2º)</span>
                    <span className="text-xs font-black font-sans uppercase tracking-wider">Diseño Curricular de Tecnología e Informática</span>
                  </div>
                  <p className="text-[11px] text-gray-700 dark:text-zinc-400 leading-relaxed">
                    <strong>Paso fundamental curricular:</strong> Aborda el marco legislativo oficial, niveles de concreción, objetivos de etapa del Máster en Formación del Profesorado, perfil de salida y definición estructurada de competencias.
                  </p>
                  <div className="bg-zinc-50 dark:bg-zinc-950/45 p-2 rounded-lg text-[10px] italic text-[#073676] font-bold">
                    Planificación Normativa Administrativa (Perspectiva de Departamento).
                  </div>
                </div>

                <div className="bg-white/95 dark:bg-zinc-900/95 p-4 rounded-xl border-l-[4px] border-[#0098CD] shadow-3xs space-y-2">
                  <div className="flex items-center gap-1.5 text-[#0098CD]">
                    <span className="text-[10px] font-sans px-2 py-0.5 rounded-md bg-[#0098CD]/10 font-black">Práctica (3º)</span>
                    <span className="text-xs font-black font-sans uppercase tracking-wider font-sans">Didáctica de Tecnología e Informática</span>
                  </div>
                  <p className="text-[11px] text-gray-700 dark:text-zinc-400 leading-relaxed">
                    <strong>Paso fundamental en aula:</strong> Trabaja las metodologías activas en el taller, herramientas didácticas, adaptaciones DUA inclusivas, y el uso instrumental de robótica y simulaciones digitales para dar clase.
                  </p>
                  <div className="bg-zinc-50 dark:bg-zinc-950/45 p-2 rounded-lg text-[10px] italic text-[#0098CD] font-bold">
                    Aplicación Directa / Acción Instructiva con Alumnado.
                  </div>
                </div>
              </div>
            </div>

            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#073676] dark:text-zinc-400 pt-3 border-t border-gray-150 dark:border-zinc-805">
              Desglose de Enfoques por Asignatura (En Orden de Secuencia)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {linkedDetails.map((item, i) => {
                const stepNum = item.subject?.id === "sub-ii" ? "1º Paso" : item.subject?.id === "sub-dc" ? "2º Paso" : "3º Paso";
                const stepColor = item.subject?.id === "sub-ii" ? "bg-amber-500/10 text-amber-800 border-amber-200" : item.subject?.id === "sub-dc" ? "bg-indigo-500/10 text-indigo-800 border-indigo-200" : "bg-teal-500/10 text-teal-850 border-teal-250";
                return (
                  <div
                    key={i}
                    className="border-2 border-gray-100 dark:border-zinc-800 rounded-2xl p-5 bg-[#E9E9E9]/15 dark:bg-zinc-900/20 space-y-3"
                  >
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[8.5px] font-black uppercase tracking-wider border ${stepColor}`}>
                        {stepNum}
                      </span>
                      <span className={`w-2.5 h-2.5 rounded-full ${
                        item.subject?.id === 'sub-dc' ? 'bg-[#073676]' : item.subject?.id === 'sub-did' ? 'bg-[#0098CD]' : 'bg-amber-500'
                      }`} />
                      <span className="text-xs font-sans font-extrabold text-gray-700 dark:text-zinc-400 uppercase tracking-wider">
                        {item.subject?.name}
                      </span>
                    </div>

                    <div className="bg-white dark:bg-zinc-950 p-3 rounded-xl border border-gray-200 dark:border-zinc-850">
                      <div className="text-[10px] font-sans uppercase tracking-wider text-[#073676] font-bold">
                        Tema Académico del Máster
                      </div>
                      <div className="text-xs md:text-sm font-black text-gray-800 dark:text-zinc-200 mt-0.5">
                        {item.topic?.code} | {item.topic?.title}
                      </div>
                      <p className="text-[11px] text-gray-550 dark:text-zinc-400 mt-1 leading-normal">
                        {item.topic?.description}
                      </p>
                    </div>

                    <div>
                      <div className="text-[10px] font-sans uppercase tracking-wider text-[#0098CD] font-black">
                        Perspectiva Específica de esta Materia
                      </div>
                      <p className="text-xs text-gray-750 dark:text-zinc-350 mt-1 italic font-medium leading-relaxed bg-white dark:bg-zinc-900 p-2.5 rounded-lg border border-gray-100 dark:border-zinc-850">
                        "{item.topic?.perspective}"
                      </p>
                    </div>

                    <div className="pt-2 border-t border-dashed border-gray-200 dark:border-zinc-800">
                      <div className="text-[10px] font-sans uppercase tracking-wider text-[#073676] font-bold">
                        Tratamiento didáctico en este nexo
                      </div>
                      <p className="text-xs text-gray-800 dark:text-zinc-200 mt-1 font-bold leading-relaxed">
                        {item.relation.perspectiveExplanation}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
