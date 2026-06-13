import React, { useMemo, useState } from "react";
import { Subject, Topic, TransversalConcept } from "../types";
import {
  Grid,
  Search,
  Info,
  ChevronRight,
  GitCommit,
  BrainCircuit,
  Lightbulb,
  BookOpen,
  Award,
} from "lucide-react";

interface ConceptMapProps {
  subjects: Subject[];
  topics: Topic[];
  selectedConcept: TransversalConcept | null;
  onSelectConcept: (concept: TransversalConcept) => void;
  onSelectTopic: (topic: Topic) => void;
  concepts: TransversalConcept[];
}

export default function ConceptMap({
  subjects,
  topics,
  selectedConcept,
  onSelectConcept,
  onSelectTopic,
  concepts,
}: ConceptMapProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState<string>("all");

  // Map topics by ID for easy lookup
  const topicsMap = useMemo(() => {
    return new Map<string, Topic>(topics.map((t) => [t.id, t]));
  }, [topics]);

  // Combined text filter & subject filter
  const filteredConcepts = useMemo(() => {
    return concepts.filter((concept) => {
      const lowerSearch = searchTerm.toLowerCase().trim();

      const matchSearch =
        !lowerSearch ||
        concept.name.toLowerCase().includes(lowerSearch) ||
        concept.description.toLowerCase().includes(lowerSearch) ||
        concept.tags.some((tag) => tag.toLowerCase().includes(lowerSearch)) ||
        concept.relations.some((rel) => {
          const linkedTopic = topicsMap.get(rel.topicId);
          if (!linkedTopic) return false;

          return (
            linkedTopic.code.toLowerCase().includes(lowerSearch) ||
            linkedTopic.title.toLowerCase().includes(lowerSearch) ||
            linkedTopic.description.toLowerCase().includes(lowerSearch) ||
            (linkedTopic.subtopics &&
              linkedTopic.subtopics.some((sub) =>
                sub.toLowerCase().includes(lowerSearch)
              )) ||
            rel.perspectiveExplanation.toLowerCase().includes(lowerSearch)
          );
        });

      const matchSubject =
        selectedSubjectFilter === "all" ||
        concept.relations.some((rel) => rel.subjectId === selectedSubjectFilter);

      return matchSearch && matchSubject;
    });
  }, [concepts, searchTerm, selectedSubjectFilter, topicsMap]);

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/40 p-6 md:p-8 space-y-8 animate-fadeIn">
      {/* Refined Header and Description */}
      <div className="border-b border-slate-100 pb-5">
        <h3 className="text-base sm:text-lg font-black text-[#073676] flex items-center gap-2.5 uppercase tracking-tight">
          <Grid className="w-5 h-5 text-[#2081E0]" />
          Matriz de Relaciones de Contenidos
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mt-1 max-w-4xl font-medium">
          Visualiza de forma secuencial y coherente cómo cada nexo transversal se distribuye cronológicamente entre las asignaturas complementarias del Máster, garantizando que no existan duplicidades ni solapamientos curriculares.
        </p>
      </div>

      {/* Modernized Search and Simple Form Options */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Minimalist clean-line input field */}
        <div className="lg:col-span-4 relative flex items-center">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Buscar tema, palabra clave o nexo..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-xs md:text-sm bg-slate-50/50 border border-slate-200/65 rounded-xl text-slate-850 focus:outline-none focus:border-[#2081E0] focus:ring-1 focus:ring-[#2081E0] placeholder-slate-400 transition-all font-semibold"
          />
        </div>

        {/* Simplified sleek form dropdown */}
        <div className="lg:col-span-4 flex items-center gap-2 bg-slate-50/50 px-3 py-1 border border-slate-200/65 rounded-xl">
          <span className="text-xs font-black text-slate-400 uppercase tracking-widest whitespace-nowrap">Asignatura:</span>
          <select
            value={selectedSubjectFilter}
            onChange={(e) => setSelectedSubjectFilter(e.target.value)}
            className="w-full bg-transparent p-1.5 py-2 text-xs text-slate-800 font-extrabold focus:outline-none cursor-pointer"
          >
            <option value="all">Todas las Asignaturas</option>
            {subjects.map((sub) => (
              <option key={sub.id} value={sub.id}>
                {sub.code}
              </option>
            ))}
          </select>
        </div>

        {/* Refined blue-accented panel information box */}
        <div className="lg:col-span-4 flex items-center gap-2.5 px-4 py-2.5 bg-sky-50/50 border border-sky-100 rounded-xl text-xs text-[#073676] font-semibold leading-normal">
          <Info className="w-4 h-4 text-[#2081E0] shrink-0" />
          <span>
            {searchTerm || selectedSubjectFilter !== "all"
              ? `Mostrando ${filteredConcepts.length} de ${concepts.length} relaciones activas.`
              : "Haz clic en cualquier relación de la lista para analizar su detalle curricular."}
          </span>
        </div>
      </div>

      {/* Structured Multi-Card Flow */}
      <div className="space-y-6">
        {filteredConcepts.length > 0 ? (
          filteredConcepts.map((concept) => {
            const isSelected = selectedConcept?.id === concept.id;

            // Dynamically order relations in progressive chronology:
            // 1º Complementos (sub-comp), 2º Innovación e Investigación (sub-ii), 3º Diseño Curricular (sub-dc), 4º Didáctica (sub-did)
            const chronologicalSubjectIds = ["sub-comp", "sub-ii", "sub-dc", "sub-did"];

            return (
              <div
                key={concept.id}
                onClick={() => onSelectConcept(concept)}
                className={`group border rounded-2xl p-5 md:p-6 transition-all duration-300 space-y-4 cursor-pointer relative overflow-hidden ${
                  isSelected
                    ? "bg-[#2081E0]/5 border-[#2081E0]/30 shadow-md shadow-sky-50"
                    : "bg-white border-slate-100 hover:border-slate-200 hover:shadow-md"
                }`}
              >
                {/* Concept Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-slate-100/80">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${isSelected ? "bg-[#2081E0] animate-pulse" : "bg-slate-350"}`} />
                      <h4 className="text-sm font-black text-slate-800 uppercase tracking-tight">
                        {concept.name}
                      </h4>
                    </div>
                    <p className="text-xs text-slate-500 font-medium">
                      {concept.description}
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap gap-1">
                    {concept.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[9px] font-sans px-2 py-0.5 bg-slate-50 text-slate-500 rounded font-bold border border-slate-100"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Sub-cards Multi-Card Flow */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
                  {chronologicalSubjectIds.map((subjectId, stepIdx) => {
                    const rel = concept.relations.find((r) => r.subjectId === subjectId);
                    const sub = subjects.find((s) => s.id === subjectId);
                    const linkedTopic = rel ? topicsMap.get(rel.topicId) : null;

                    if (!sub || !linkedTopic || !rel) {
                      return (
                        <div
                          key={subjectId}
                          className="p-4 border border-dashed border-slate-200 bg-slate-50/20 rounded-xl flex flex-col justify-center items-center text-center py-6 pointer-events-none"
                        >
                          <GitCommit className="w-3.5 h-3.5 text-slate-300 mb-1" />
                          <span className="text-[10px] font-sans text-slate-400 font-bold uppercase tracking-wider">No Vinculado</span>
                        </div>
                      );
                    }

                    // Define highly stylized colored card and modern icon depending on the subject ID
                    let cardStyle = "";
                    let stepNumberLabel = "";
                    let IconComponent = BrainCircuit;

                    if (subjectId === "sub-comp") {
                      // Magenta/Violet Color
                      cardStyle = "bg-violet-50/50 hover:bg-violet-50 border-violet-500/15 hover:border-violet-500/40 text-violet-900";
                      stepNumberLabel = "1º Enfoque • Complementos";
                      IconComponent = BrainCircuit;
                    } else if (subjectId === "sub-ii") {
                      // Amber Color
                      cardStyle = "bg-amber-50/50 hover:bg-amber-50 border-amber-500/15 hover:border-amber-500/40 text-amber-900";
                      stepNumberLabel = "2º Enfoque • Investigación";
                      IconComponent = Lightbulb;
                    } else if (subjectId === "sub-dc") {
                      // Indigo/Blue Color
                      cardStyle = "bg-indigo-50/50 hover:bg-indigo-50 border-indigo-500/15 hover:border-indigo-500/40 text-indigo-900";
                      stepNumberLabel = "3º Enfoque • Currículo";
                      IconComponent = BookOpen;
                    } else if (subjectId === "sub-did") {
                      // Teal/Cyan Color
                      cardStyle = "bg-teal-50/50 hover:bg-teal-50 border-teal-500/15 hover:border-teal-500/40 text-teal-900";
                      stepNumberLabel = "4º Enfoque • Práctica Aula";
                      IconComponent = Award;
                    }

                    return (
                      <div
                        key={subjectId}
                        onClick={(e) => {
                          e.stopPropagation(); // Prevent selection conflicts
                          onSelectConcept(concept);
                          onSelectTopic(linkedTopic);
                        }}
                        className={`p-4 rounded-xl border transition-all duration-300 flex flex-col justify-between h-full hover:-translate-y-0.5 hover:shadow-xs cursor-pointer ${cardStyle}`}
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between border-b border-current/10 pb-2">
                            <span className="text-[9px] font-sans font-black uppercase tracking-wider">
                              {stepNumberLabel}
                            </span>
                            <IconComponent className="w-4 h-4 shrink-0 transition-transform group-hover:scale-105" />
                          </div>
                          
                          <div className="text-[9px] font-black uppercase tracking-widest opacity-80 truncate">
                            {sub.name}
                          </div>
                          <div className="font-extrabold text-[11px] leading-snug tracking-tight">
                            {linkedTopic.code} | {linkedTopic.title}
                          </div>
                        </div>

                        {/* Specific Explanation preview paragraph */}
                        <p className="text-[10px] leading-relaxed mt-2.5 bg-white/95 p-2 rounded-lg border border-slate-100 shadow-3xs font-medium line-clamp-3">
                          {rel.perspectiveExplanation}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })
        ) : (
          <div className="p-12 text-center text-slate-400 border border-dashed border-slate-150 rounded-2xl font-bold">
            No se han encontrado relaciones que coincidan con sus filtros de búsqueda.
          </div>
        )}
      </div>
    </div>
  );
}
