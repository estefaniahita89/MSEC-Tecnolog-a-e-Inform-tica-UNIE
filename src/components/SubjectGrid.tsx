import React, { useState } from "react";
import { Subject, Topic, TransversalConcept } from "../types";
import { BookOpen, FolderOpen, Target, ChevronRight, Hash, Network, Info, Table, List, Eye, AlertCircle, Lightbulb, GraduationCap, Briefcase } from "lucide-react";

interface SubjectGridProps {
  subjects: Subject[];
  topics: Topic[];
  concepts: TransversalConcept[];
  onSelectTopic: (topic: Topic) => void;
}

export default function SubjectGrid({ subjects, topics, concepts, onSelectTopic }: SubjectGridProps) {
  const [selectedSubId, setSelectedSubId] = useState<string | null>(subjects[0]?.id || null);
  const [viewMode, setViewMode] = useState<"table" | "cards">("table");

  const activeSubject = subjects.find((s) => s.id === selectedSubId);
  const activeTopics = topics.filter((t) => t.subjectId === selectedSubId);

  // Helper stats builder
  const getSubjectStats = (subId: string) => {
    const subTopics = topics.filter((t) => t.subjectId === subId);
    let linkedRelationsCount = 0;
    concepts.forEach((concept) => {
      concept.relations.forEach((rel) => {
        if (rel.subjectId === subId) {
          linkedRelationsCount++;
        }
      });
    });

    return {
      topicsCount: subTopics.length,
      relationsCount: linkedRelationsCount,
    };
  };

  return (
    <div id="subject-syllabus-explorer" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Subject Deck (Left Column) */}
      <div className="space-y-4 lg:col-span-1">
        <h3 className="text-xs font-black uppercase tracking-wider text-gray-500 flex items-center gap-1.5 px-1 font-sans">
          <BookOpen className="w-4 h-4 text-[#0098CD]" />
          Asignaturas de Especialidad
        </h3>

        <div className="space-y-3">
          {subjects.map((sub) => {
            const isSelected = selectedSubId === sub.id;
            const stats = getSubjectStats(sub.id);

            return (
              <button
                key={sub.id}
                onClick={() => setSelectedSubId(sub.id)}
                className={`w-full text-left p-4.5 rounded-2xl border transition-all duration-300 relative overflow-hidden group cursor-pointer ${
                  isSelected
                    ? "bg-[#073676] border-[#073676] text-white shadow-md shadow-indigo-950/5"
                    : "bg-white border-2 border-[#0098CD]/15 text-gray-750 hover:bg-gray-50"
                }`}
              >
                {/* Visual Accent Glow */}
                <span className={`absolute top-0 left-0 w-1.5 h-full ${
                  sub.id === 'sub-dc' ? 'bg-[#073676]' : sub.id === 'sub-did' ? 'bg-[#0098CD]' : 'bg-amber-500'
                }`} />

                <div className="flex justify-between items-start gap-2 pl-2">
                  <div className="space-y-1">
                    <span className={`text-[9px] font-sans font-bold uppercase px-2 py-0.5 rounded-md ${
                      isSelected
                        ? "bg-white/15 text-white"
                        : "bg-gray-100 text-gray-400"
                    }`}>
                      {sub.code}
                    </span>
                    <h4 className="font-extrabold text-xs md:text-sm tracking-tight mt-1 group-hover:text-[#0098CD] leading-tight transition-colors">
                      {sub.name}
                    </h4>
                  </div>
                  <ChevronRight className={`w-3.5 h-3.5 mt-1 opacity-50 transition-transform ${isSelected ? "translate-x-1 text-white" : ""}`} />
                </div>

                <p className={`text-xs mt-2 pl-2 leading-relaxed line-clamp-2 ${
                  isSelected ? "text-gray-100" : "text-gray-550"
                }`}>
                  {sub.description}
                </p>

                {/* mini statistics row */}
                <div className="mt-4 pt-3.5 border-t border-gray-150 pl-2 flex gap-4 text-[9px] font-sans opacity-80 border-dashed">
                  <span className={`flex items-center gap-1 font-bold ${isSelected ? 'text-white' : 'text-gray-500'}`}>
                    <Hash className="w-3 h-3 text-[#0098CD]" />
                    {stats.topicsCount} Temas
                  </span>
                  <span className={`flex items-center gap-1 font-bold ${isSelected ? 'text-white' : 'text-gray-500'}`}>
                    <Network className="w-3 h-3 text-emerald-500" />
                    {stats.relationsCount} Enlaces
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Topics sequence deck (Right Column) */}
      <div className="lg:col-span-2 space-y-4">
        {activeSubject ? (
          <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-2xl p-6 shadow-sm space-y-5">
            {/* Subject Profile Banner */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-gray-250 dark:border-zinc-800">
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${activeSubject.color.accent}`} />
                  <span className="text-[10px] font-sans font-bold tracking-widest text-gray-400">
                    TEMARIO COMPLETO - {activeSubject.code}
                  </span>
                </div>
                <h3 className="text-base md:text-lg font-bold text-gray-950 dark:text-zinc-100">
                  {activeSubject.name}
                </h3>
                <p className="text-xs text-gray-550 dark:text-zinc-400 mt-1 max-w-2xl leading-relaxed">
                  {activeSubject.description}
                </p>
              </div>

              {/* View Mode Switching controls */}
              <div className="flex items-center gap-1 p-1 bg-gray-100 dark:bg-zinc-950 rounded-xl border border-gray-200/50 shrink-0 self-end md:self-auto">
                <button
                  type="button"
                  onClick={() => setViewMode("table")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                    viewMode === "table"
                      ? "bg-[#073676] text-white shadow-xs"
                      : "text-gray-500 hover:text-gray-900 dark:hover:text-zinc-200"
                  }`}
                  title="Vista Tabla Comparativa"
                >
                  <Table className="w-3.5 h-3.5" />
                  Tabla Comparativa
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("cards")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                    viewMode === "cards"
                      ? "bg-[#073676] text-white shadow-xs"
                      : "text-gray-500 hover:text-gray-900 dark:hover:text-zinc-200"
                  }`}
                  title="Vista Tarjetas Detalladas"
                >
                  <List className="w-3.5 h-3.5" />
                  Tarjetas
                </button>
              </div>
            </div>

            {/* List of Topic Blocks */}
            <div className="space-y-3">
              {activeTopics.length > 0 ? (
                viewMode === "table" ? (
                  /* COMPARATIVE TABLE VIEW */
                  <div className="w-full border border-gray-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-xs">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse table-fixed min-w-[950px]">
                        <thead>
                          <tr className="bg-gray-50 dark:bg-zinc-950 border-b border-gray-200 dark:border-zinc-800 text-[10px] font-sans font-black text-gray-500 uppercase tracking-wider">
                            <th className="p-4 w-[16%]">Tema</th>
                            <th className="p-4 w-[240px]">Contenidos generales</th>
                            <th className="p-4 w-[23%] bg-[#073676]/5 text-[#073676]">
                              <span className="flex items-center gap-1">
                                <GraduationCap className="w-3.5 h-3.5" />
                                Parte ESO / Bachillerato
                              </span>
                            </th>
                            <th className="p-4 w-[23%] bg-[#0098CD]/5 text-[#0098CD]">
                              <span className="flex items-center gap-1">
                                <Briefcase className="w-3.5 h-3.5" />
                                Parte de FP
                              </span>
                            </th>
                            <th className="p-4 w-[14%] bg-emerald-50/50 text-emerald-700">
                              <span className="flex items-center gap-1">
                                <Lightbulb className="w-3.5 h-3.5" />
                                Casos Prácticos
                              </span>
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-150">
                          {activeTopics.map((topic) => (
                            <tr
                              key={topic.id}
                              className="hover:bg-gray-50/40 transition-colors group align-top"
                            >
                              {/* 1. Tema Column */}
                              <td className="p-4 text-xs font-bold space-y-1 border-r border-gray-100">
                                <span className="inline-block px-2 py-0.5 bg-gray-100 text-gray-500 dark:bg-zinc-800 dark:text-zinc-400 text-[9px] font-sans font-bold rounded">
                                  {topic.code}
                                </span>
                                <h5 className="font-extrabold text-[#073676] uppercase tracking-tight group-hover:text-[#0098CD] leading-snug">
                                  {topic.title}
                                </h5>
                                <button
                                  type="button"
                                  onClick={() => onSelectTopic(topic)}
                                  className="mt-2 text-[9px] font-sans font-bold text-[#0098CD] flex items-center gap-1 opacity-80 hover:opacity-100 group-hover:translate-x-0.5 transition-all text-left uppercase"
                                >
                                  Ver Foco
                                  <ChevronRight className="w-3 h-3" />
                                </button>
                              </td>

                              {/* 2. Contenidos Generales Column */}
                              <td className="p-4 text-[11px] text-gray-600 leading-relaxed space-y-2 border-r border-gray-100">
                                <p className="font-medium text-gray-700">{topic.description}</p>
                                {topic.subtopics && topic.subtopics.length > 0 && (
                                  <div className="space-y-1 pt-1.5 border-t border-gray-100 border-dashed">
                                    <span className="text-[8px] font-sans font-bold text-gray-400 uppercase tracking-widest block">Saberes Clave:</span>
                                    <div className="flex flex-wrap gap-1">
                                      {topic.subtopics.map((sub, i) => (
                                        <span
                                          key={i}
                                          className="text-[9px] font-semibold px-1.5 py-0.5 bg-gray-100 text-gray-500 rounded font-sans"
                                        >
                                          • {sub}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </td>

                              {/* 3. ESO / Bachillerato Column */}
                              <td className="p-4 text-[11px] font-medium text-gray-700 bg-[#073676]/2 border-r border-gray-100 leading-relaxed">
                                {topic.esoAnalysis ? (
                                  <p className="pl-2 border-l-2 border-[#073676]/30">{topic.esoAnalysis}</p>
                                ) : (
                                  <span className="italic text-gray-400">No especificado</span>
                                )}
                              </td>

                              {/* 4. FP Column */}
                              <td className="p-4 text-[11px] font-medium text-gray-700 bg-[#0098CD]/2 border-r border-gray-100 leading-relaxed">
                                {topic.fpAnalysis ? (
                                  <p className="pl-2 border-l-2 border-[#0098CD]/30">{topic.fpAnalysis}</p>
                                ) : (
                                  <span className="italic text-gray-400">No especificado</span>
                                )}
                              </td>

                              {/* 5. Applied Examples Column */}
                              <td className="p-4 text-[10.5px] font-medium text-gray-600 bg-emerald-50/10 leading-relaxed">
                                {topic.appliedExamples ? (
                                  <div className="p-2 bg-emerald-50/30 rounded-xl border border-emerald-500/10 text-emerald-850 font-semibold pl-2 border-l-2 border-emerald-500/40">
                                    {topic.appliedExamples}
                                  </div>
                                ) : (
                                  <span className="italic text-gray-400">No especificado</span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : (
                  /* ORIGINAL CARD VIEW */
                  activeTopics.map((topic) => (
                    <div
                      key={topic.id}
                      id={`topic-item-${topic.id}`}
                      onClick={() => onSelectTopic(topic)}
                      className="group border border-gray-200 hover:border-[#0098CD] p-4 rounded-xl cursor-pointer bg-zinc-50/15 hover:bg-[#E9E9E9]/40 transition-all duration-300 flex items-start justify-between gap-4"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-sans font-bold text-gray-400">
                            {topic.code}
                          </span>
                          <h4 className="text-xs md:text-sm font-black text-[#073676] group-hover:text-[#0098CD] transition-colors uppercase tracking-tight">
                            {topic.title}
                          </h4>
                        </div>

                        <p className="text-xs text-gray-600 leading-relaxed pr-2">
                          {topic.description}
                        </p>

                        {/* Display subtopics bullet tags */}
                        {topic.subtopics && topic.subtopics.length > 0 && (
                          <div className="flex flex-wrap gap-1">
                            {topic.subtopics.map((sub, i) => (
                              <span
                                key={i}
                                className="text-[9px] font-sans px-2 py-0.5 bg-gray-100 text-gray-500 rounded-md font-semibold"
                              >
                                {sub}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="h-fit py-1.5 px-3 bg-white border border-[#0098CD]/20 rounded-lg text-[9px] font-black text-[#0098CD] uppercase tracking-wider flex items-center gap-1 shadow-xs shrink-0">
                        Ver Foco
                        <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </div>
                  ))
                )
              ) : (
                <div className="p-8 text-center text-gray-400 dark:text-zinc-500 text-xs italic">
                  Aún no hay temas registrados para esta asignatura.
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="p-8 text-center text-gray-405 text-xs italic">
            Selecciona una asignatura de la izquierda para ver su temario.
          </div>
        )}
      </div>
    </div>
  );
}
