import React, { useState } from "react";
import { Topic, Subject } from "../types";
import { X, Sparkles, Compass, Lightbulb, ClipboardList, Layers, GraduationCap, Briefcase } from "lucide-react";

interface TopicModalProps {
  topic: Topic | null;
  subjects: Subject[];
  onClose: () => void;
}

export default function TopicModal({ topic, subjects, onClose }: TopicModalProps) {
  const [activeTab, setActiveTab] = useState<"general" | "comparative" | "practice">("general");

  if (!topic) return null;

  const subject = subjects.find((s) => s.id === topic.subjectId);

  // Check if this topic has the enriched comparison data
  const hasComparison = !!(topic.esoAnalysis || topic.fpAnalysis || topic.appliedExamples);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay Background */}
      <div
        className="absolute inset-0 bg-zinc-950/60 backdrop-blur-sm animate-fadeIn"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-2xl max-w-3xl w-full relative z-10 animate-scaleUp max-h-[90vh] flex flex-col">
        {/* Colorful Subject Banner */}
        <div className="p-6 text-white relative bg-[#073676] shrink-0">
          <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
            <Compass className="w-24 h-24" />
          </div>

          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2">
            <span className="text-[10px] font-sans bg-[#0098CD] text-white px-2.5 py-0.5 rounded-full uppercase tracking-wider font-extrabold shadow-3xs">
              {subject?.code || "Asignatura"}
            </span>
            <span className="text-xs text-white/70 font-sans font-bold">
              | Código {topic.code}
            </span>
          </div>

          <h3 className="text-base md:text-lg font-black mt-2 leading-tight uppercase tracking-tight">
            {topic.title}
          </h3>
          <p className="text-xs text-zinc-100 mt-1 font-semibold">
            {subject?.name}
          </p>
        </div>

        {/* Modal Tabs shown only if the comparison data exists */}
        {hasComparison && (
          <div className="bg-gray-50 dark:bg-zinc-950 border-b border-gray-150 dark:border-zinc-800 px-6 py-2.5 flex gap-2 shrink-0 overflow-x-auto">
            <button
              onClick={() => setActiveTab("general")}
              className={`px-4 py-2 rounded-xl text-[11px] font-black uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "general"
                  ? "bg-[#073676] text-white shadow-xs"
                  : "text-gray-500 dark:text-zinc-400 hover:text-[#073676] hover:bg-gray-100 dark:hover:bg-zinc-800"
              }`}
            >
              Foco Curricular
            </button>
            <button
              onClick={() => setActiveTab("comparative")}
              className={`px-4 py-2 rounded-xl text-[11px] font-black uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === "comparative"
                  ? "bg-[#0098CD] text-white shadow-xs"
                  : "text-gray-500 dark:text-zinc-400 hover:text-[#0098CD] hover:bg-gray-100 dark:hover:bg-zinc-800"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              ESO vs FP
            </button>
            <button
              onClick={() => setActiveTab("practice")}
              className={`px-4 py-2 rounded-xl text-[11px] font-black uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === "practice"
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "text-gray-500 dark:text-zinc-400 hover:text-emerald-600 hover:bg-gray-100 dark:hover:bg-zinc-800"
              }`}
            >
              <Lightbulb className="w-3.5 h-3.5" />
              Casos Prácticos
            </button>
          </div>
        )}

        {/* Modal body (Scrollable) */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-white dark:bg-zinc-900">
          {(!hasComparison || activeTab === "general") && (
            <div className="space-y-6 animate-fadeIn">
              {/* Concept summary */}
              <div className="space-y-1.5">
                <h4 className="text-[10px] font-sans font-black text-gray-400 uppercase tracking-widest">
                  ¿Qué abarca el estudio de este tema?
                </h4>
                <p className="text-xs md:text-sm text-gray-700 dark:text-zinc-350 leading-relaxed font-semibold bg-gray-50 dark:bg-zinc-950/40 p-4.5 rounded-2xl border border-gray-150/50 dark:border-zinc-800">
                  {topic.description}
                </p>
              </div>

              {/* Subtopics */}
              {topic.subtopics && topic.subtopics.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-[10px] font-sans font-black text-gray-400 uppercase tracking-widest">
                    Contenidos y Saberes Especiales
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {topic.subtopics.map((sub, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-bold px-3 py-1.5 bg-white dark:bg-zinc-850 text-gray-750 dark:text-zinc-300 rounded-xl border border-gray-200 dark:border-zinc-800 shadow-3xs"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Core Perspective (Requested Concept) */}
              <div className="bg-gradient-to-br from-[#0098CD]/5 to-[#073676]/5 border-2 border-[#0098CD]/15 p-5 rounded-2xl space-y-2.5 shadow-2xs">
                <h4 className="text-[10px] font-sans font-black text-[#0098CD] uppercase tracking-wider flex items-center gap-1.5 leading-none">
                  <Compass className="w-4 h-4 animate-spin-slow" />
                  Perspectiva Particular de la Asignatura {subject?.code}
                </h4>
                <p className="text-xs md:text-sm text-gray-805 dark:text-zinc-200 font-extrabold italic leading-relaxed">
                  "{topic.perspective}"
                </p>
                <div className="text-[9px] font-sans text-gray-450 leading-tight block pt-1.5 border-t border-gray-150/50 border-dashed dark:border-zinc-800">
                  * Directriz Docente: Aunque este tema aparezca en otras materias, la asignatura {subject?.code} ({subject?.name}) se especializa y evalúa bajo el prisma del marco descrito.
                </div>
              </div>
            </div>
          )}

          {hasComparison && activeTab === "comparative" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="p-4 bg-[#0098CD]/5 border border-[#0098CD]/20 rounded-2xl">
                <h4 className="text-xs font-black text-[#073676] dark:text-[#0098CD] uppercase tracking-tight">
                  Evolución Pedagógica Secundaria vs. Técnico Profesional
                </h4>
                <p className="text-[11px] text-gray-600 dark:text-zinc-400 mt-1 leading-relaxed font-medium">
                  La especialidad académica de Tecnología e Informática plantea un reto estructural. Mientras que en Secundaria y Bachillerato se evalúan procesos generales transversales por medio de competencias reguladas bajo LOMLOE, en Formación Profesional el ecosistema gira directamente en torno a la capacitación profesional ligada a Resultados de Aprendizaje evaluables.
                </p>
              </div>

              {/* Split Side-by-Side Comparison Columns */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
                
                {/* ESO / BACHILLERATO COLUMN */}
                <div className="border-2 border-[#073676]/10 dark:border-zinc-800 rounded-2xl p-5 flex flex-col justify-between bg-white dark:bg-zinc-950/20 shadow-3xs hover:border-[#073676]/20 transition-all">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 pb-2.5 border-b border-gray-100 dark:border-zinc-800">
                      <div className="p-2 bg-[#073676]/10 text-[#073676] rounded-xl">
                        <GraduationCap className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[8px] font-sans font-black text-white px-2 py-0.5 bg-[#073676] rounded uppercase tracking-wider">
                          Académico LOMLOE
                        </span>
                        <h4 className="text-xs md:text-sm font-black text-[#073676] dark:text-white uppercase tracking-tight mt-0.5">
                          Secundaria y Bachillerato
                        </h4>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <span className="text-[9px] font-sans font-black text-gray-400 dark:text-zinc-500 uppercase tracking-wider block">
                        Estructuración en ESO/Bachillerato
                      </span>
                      <p className="text-xs text-gray-700 dark:text-zinc-300 leading-relaxed font-semibold">
                        {topic.esoAnalysis}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-gray-100 dark:border-zinc-800 border-dashed text-[10px] text-gray-500 font-semibold flex items-center justify-between">
                    <span>Foco Regulatorio:</span>
                    <span className="bg-[#073676]/10 text-[#073676] dark:bg-zinc-800 dark:text-zinc-300 px-2 py-0.5 rounded font-sans font-black text-[9px] uppercase">
                      Competencias / Saberes
                    </span>
                  </div>
                </div>

                {/* FORMACIÓN PROFESIONAL (FP) COLUMN */}
                <div className="border-2 border-[#0098CD]/10 dark:border-zinc-800 rounded-2xl p-5 flex flex-col justify-between bg-white dark:bg-zinc-950/20 shadow-3xs hover:border-[#0098CD]/20 transition-all">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 pb-2.5 border-b border-gray-100 dark:border-zinc-800">
                      <div className="p-2 bg-[#0098CD]/10 text-[#0098CD] rounded-xl">
                        <Briefcase className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[8px] font-sans font-black text-white px-2 py-0.5 bg-[#0098CD] rounded uppercase tracking-wider">
                          Profesional Dual
                        </span>
                        <h4 className="text-xs md:text-sm font-black text-[#0098CD] uppercase tracking-tight mt-0.5">
                          Formación Profesional (FP)
                        </h4>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <span className="text-[9px] font-sans font-black text-gray-400 dark:text-zinc-500 uppercase tracking-wider block">
                        Estructura en Módulos de FP
                      </span>
                      <p className="text-xs text-gray-750 dark:text-zinc-300 leading-relaxed font-semibold">
                        {topic.fpAnalysis}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-gray-100 dark:border-zinc-800 border-dashed text-[10px] text-gray-500 font-semibold flex items-center justify-between">
                    <span>Foco de Capacitación:</span>
                    <span className="bg-[#0098CD]/10 text-[#0098CD] dark:bg-zinc-800 dark:text-zinc-300 px-2 py-0.5 rounded font-sans font-black text-[9px] uppercase">
                      Resultados de Aprendizaje
                    </span>
                  </div>
                </div>

              </div>
            </div>
          )}

          {hasComparison && activeTab === "practice" && (
            <div className="space-y-5 animate-fadeIn">
              <div className="flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-emerald-600 shrink-0" />
                <h4 className="text-xs font-black uppercase tracking-wider text-gray-700 dark:text-zinc-300 font-sans">
                  Casos Prácticos y Ejemplos de Aula Aplicados
                </h4>
              </div>

              <div className="bg-emerald-50/20 dark:bg-zinc-950/20 border-2 border-emerald-500/10 p-5 rounded-2xl space-y-4 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none">
                  <ClipboardList className="w-32 h-32 text-emerald-600" />
                </div>

                <span className="text-[10px] font-sans bg-emerald-600 text-white px-2 py-0.5 rounded uppercase font-black tracking-wider block w-fit">
                  Propuesta de Aula / Situación Real
                </span>

                <div className="space-y-2">
                  <h5 className="text-xs md:text-sm font-extrabold text-[#073676] dark:text-zinc-100 leading-snug uppercase tracking-tight">
                    Simulación Práctica o Escenario en Centros:
                  </h5>
                  <p className="text-xs md:text-sm text-gray-700 dark:text-zinc-200 leading-relaxed font-semibold">
                    {topic.appliedExamples}
                  </p>
                </div>

                <div className="pt-3 border-t border-emerald-500/10 text-[10px] text-gray-500 dark:text-zinc-400 leading-relaxed">
                  <strong>Recomendación opcional para la oposición:</strong> Citar la dualidad de estas de cara al diseño de secuencias didácticas de tecnología, resaltando cómo los recursos del aula-taller se asocian de distinta forma según el marco docente.
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer controls */}
        <div className="p-4 bg-gray-50 dark:bg-zinc-950/70 border-t border-gray-150 dark:border-zinc-800 flex justify-between items-center shrink-0">
          <span className="text-[10px] font-sans text-gray-400 font-bold hidden sm:inline">
            Plan Curricular de Especialidad • UNIR Profesorado
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-[#073676] hover:bg-[#0098CD] text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-sm shadow-[#073676]/10"
          >
            Cerrar Inspector
          </button>
        </div>
      </div>
    </div>
  );
}
