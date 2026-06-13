import React, { useState, useEffect } from "react";
import { DEFAULT_SUBJECTS, DEFAULT_TOPICS, DEFAULT_CONCEPTS } from "./data";
import { Subject, Topic, TransversalConcept, SyllabusState } from "./types";
import {
  Sparkles,
  BookOpen,
  Network,
  RotateCcw,
  Compass,
  FileText,
  Layers,
  BrainCircuit,
  Award,
  Grid,
  Printer,
  X,
} from "lucide-react";

import ConceptMap from "./components/ConceptMap";
import ConceptDetail from "./components/ConceptDetail";
import SubjectGrid from "./components/SubjectGrid";
import TopicModal from "./components/TopicModal";

const STORAGE_KEY = "syllabus-synergy-state-v3";

export default function App() {
  // --- States ---
  const [subjects, setSubjects] = useState<Subject[]>(DEFAULT_SUBJECTS);
  const [topics, setTopics] = useState<Topic[]>(DEFAULT_TOPICS);
  const [concepts, setConcepts] = useState<TransversalConcept[]>(DEFAULT_CONCEPTS);
  const [notes, setNotes] = useState<Record<string, string>>({});

  const [selectedConcept, setSelectedConcept] = useState<TransversalConcept | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [activeView, setActiveView] = useState<"map" | "subjects">("map");

  // --- Export States ---
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [exportSelectedConceptIds, setExportSelectedConceptIds] = useState<Record<string, boolean>>({});
  const [exportDocenteName, setExportDocenteName] = useState("");
  const [exportCentroCurso, setExportCentroCurso] = useState("");
  const [exportIncludeAi, setExportIncludeAi] = useState(true);
  const [exportIncludeDetails, setExportIncludeDetails] = useState(true);

  // UTC clock state
  const [currentTime, setCurrentTime] = useState("");

  // --- Load persisted state from localStorage ---
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as SyllabusState;
        if (parsed.subjects && parsed.topics && parsed.concepts) {
          setSubjects(parsed.subjects);
          setTopics(parsed.topics);
          
          // Filter out deactivated/removed concepts from stored state
          const defaultIds = new Set(DEFAULT_CONCEPTS.map((c) => c.id));
          const filteredConcepts = parsed.concepts.filter((c) => defaultIds.has(c.id));
          setConcepts(filteredConcepts);
          setNotes(parsed.notes || {});

          // Default selection to first concept
          if (filteredConcepts.length > 0) {
            setSelectedConcept(filteredConcepts[0]);
          }
        }
      } else {
        // First load defaults
        if (DEFAULT_CONCEPTS.length > 0) {
          setSelectedConcept(DEFAULT_CONCEPTS[0]);
        }
      }
    } catch (e) {
      console.error("Error al cargar el estado local:", e);
    }
  }, []);

  // --- Persist state on change ---
  useEffect(() => {
    const stateToStore: SyllabusState = {
      subjects,
      topics,
      concepts,
      notes,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToStore));
  }, [subjects, topics, concepts, notes]);

  // --- UTC Clock loop ---
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format to Spanish locale UTC
      setCurrentTime(
        now.toLocaleDateString("es-ES", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          timeZone: "UTC",
        }) + " UTC"
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // --- Handlers ---
  const handleUpdateConcept = (updated: TransversalConcept) => {
    setConcepts((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
    setSelectedConcept(updated);
  };

  const handleSaveNotes = (conceptId: string, notesContent: string) => {
    setNotes((prev) => ({
      ...prev,
      [conceptId]: notesContent,
    }));
  };

  const handleOpenExportPreview = () => {
    const initialSelections: Record<string, boolean> = {};
    concepts.forEach((c) => {
      initialSelections[c.id] = exportSelectedConceptIds[c.id] !== undefined ? exportSelectedConceptIds[c.id] : true;
    });
    setExportSelectedConceptIds(initialSelections);
    setIsExportModalOpen(true);
  };

  const handleResetToFactory = () => {
    if (window.confirm("¿Seguro que deseas restablecer el temario y perder tus temas/apuntes personalizados?")) {
      setSubjects(DEFAULT_SUBJECTS);
      setTopics(DEFAULT_TOPICS);
      setConcepts(DEFAULT_CONCEPTS);
      setNotes({});
      if (DEFAULT_CONCEPTS.length > 0) {
        setSelectedConcept(DEFAULT_CONCEPTS[0]);
      }
      setSelectedTopic(null);
      setActiveView("map");
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  // --- Dynamic AI Relationship suggestion with Gemini ---
  // --- Stats calculator ---
  const totalNotesCount = Object.values(notes).filter((n: string) => n.trim().length > 0).length;

  return (
    <div className="min-h-screen bg-slate-100 text-[#1F2937] transition-colors duration-350 font-sans pb-12 print:bg-white print:text-black">
      
      {/* Regular visual workflow content - Hidden when printing */}
      <div className="print:hidden">
        {/* Upper Navigation Header - Polished High-contrast Corporate White Academic Header */}
        <header className="sticky top-0 z-40 bg-white border-b-2 border-slate-100 shadow-xs py-4 text-gray-900">
          <div className="max-w-7xl mx-auto px-6 flex flex-row items-center justify-between">
            <div className="flex items-center gap-4">
              {/* UNIR Logo with white padding for corporate look */}
              <a href="https://www.unir.net" target="_blank" rel="noreferrer" className="shrink-0 bg-white p-1 rounded-lg border border-slate-100">
                <img
                  src="https://www.unir.net/wp-content/uploads/2019/11/Unir_2021_logo.svg"
                  alt="Logo UNIR"
                  className="h-8 object-contain"
                  referrerPolicy="no-referrer"
                />
              </a>
              <div className="h-6 w-[1px] bg-slate-200" />
              <div>
                <h1 className="text-xs md:text-sm font-black tracking-wider text-slate-800 leading-none uppercase">
                  Plan Curricular de Especialidad
                </h1>
              </div>
            </div>
            {/* Right side is completely clean and streamlined */}
          </div>
        </header>

        {/* Main Body Grid */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          {/* Welcome Dashboard with modern fluid gradient background */}
          <div className="bg-gradient-to-r from-[#4887F5] to-[#2081E0] p-8 md:p-10 rounded-3xl text-white shadow-lg relative overflow-hidden">
            {/* Subtle premium abstract highlights */}
            <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -left-16 -top-16 w-64 h-64 bg-sky-300/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10 space-y-4 max-w-4xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/15 text-white rounded-full text-[10px] font-black uppercase tracking-wider border border-white/10 shadow-3xs backdrop-blur-md">
                <Award className="w-3.5 h-3.5 text-sky-200" />
                <span>Plan Curricular de Especialidad</span>
              </div>
              
              <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-black text-white tracking-tight leading-snug">
                Máster Universitario en Formación del Profesorado de Educación Secundaria Obligatoria y Bachillerato, Formación Profesional y Enseñanzas de Idiomas
              </h2>
            </div>
          </div>

          {/* Minimalist Tab/View Action Area - High-end Modern Design */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-slate-200">
            <div className="flex flex-wrap items-center gap-6 md:gap-8">
              <button
                onClick={() => setActiveView("map")}
                className={`pb-2.5 text-xs font-black tracking-wider uppercase transition-all flex items-center gap-2 relative cursor-pointer ${
                  activeView === "map"
                    ? "text-[#2081E0]"
                    : "text-slate-400 hover:text-slate-700"
                }`}
              >
                <Grid className="w-4 h-4" />
                <span>Matriz de Relaciones de Contenidos</span>
                {activeView === "map" && (
                  <span className="absolute bottom-[-13px] left-0 right-0 h-[3px] bg-[#2081E0] rounded-full" />
                )}
              </button>
              
              <button
                onClick={() => setActiveView("subjects")}
                className={`pb-2.5 text-xs font-black tracking-wider uppercase transition-all flex items-center gap-2 relative cursor-pointer ${
                  activeView === "subjects"
                    ? "text-[#2081E0]"
                    : "text-slate-400 hover:text-slate-700"
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>Explorar Asignaturas</span>
                {activeView === "subjects" && (
                  <span className="absolute bottom-[-13px] left-0 right-0 h-[3px] bg-[#2081E0] rounded-full" />
                )}
              </button>
            </div>

            <div className="shrink-0">
              <button
                onClick={handleOpenExportPreview}
                className="w-full sm:w-auto px-5 py-2.5 text-xs font-black rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider shadow-md hover:translate-y-[-1px] hover:shadow-lg active:translate-y-0 text-white font-extrabold"
                style={{ backgroundColor: "#14b8a6", border: "1px solid rgba(25px, 200px, 180px, 0.4)" }}
              >
                <FileText className="w-4 h-4" />
                <span>Exportar Informe (PDF)</span>
              </button>
            </div>
          </div>

          {/* Dynamic Panels */}
          <div className="space-y-8 animate-fadeIn">
            {activeView === "map" && (
              <div className="space-y-6">
                {/* Concept Mapping Link Board */}
                <ConceptMap
                  subjects={subjects}
                  topics={topics}
                  selectedConcept={selectedConcept}
                  onSelectConcept={(concept) => setSelectedConcept(concept)}
                  onSelectTopic={(topic) => setSelectedTopic(topic)}
                  concepts={concepts}
                />

                {/* Detail drawer activated upon Selection */}
                {selectedConcept ? (
                  <ConceptDetail
                    concept={selectedConcept}
                    subjects={subjects}
                    topics={topics}
                    savedNotes={notes[selectedConcept.id] || ""}
                    onSaveNotes={handleSaveNotes}
                    onUpdateConcept={handleUpdateConcept}
                  />
                ) : (
                  <div className="p-12 text-center rounded-3xl bg-zinc-50 border border-zinc-200 text-zinc-400 italic text-xs">
                    Selecciona un concepto transversal arriba para analizar sus relaciones.
                  </div>
                )}
              </div>
            )}

            {activeView === "subjects" && (
              <SubjectGrid
                subjects={subjects}
                topics={topics}
                concepts={concepts}
                onSelectTopic={(topic) => setSelectedTopic(topic)}
              />
            )}
          </div>
        </main>

        {/* Persistent global Modal for displaying detailed Topic specific perspectives */}
        <TopicModal
          topic={selectedTopic}
          subjects={subjects}
          onClose={() => setSelectedTopic(null)}
        />

        {/* Clean Global Footer */}
        <footer className="mt-20 border-t border-zinc-205 dark:border-zinc-900 bg-white dark:bg-zinc-950 py-10 transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-sans text-zinc-400">
            <div>
              Acompañamiento pedagógico de especialidad en Ciencias e Ingeniería.
            </div>

            <div className="flex gap-4 items-center">
              <button
                onClick={handleResetToFactory}
                className="text-[10px] font-bold text-rose-500 hover:text-rose-400 flex items-center gap-1 bg-rose-50/50 hover:bg-rose-50 dark:bg-rose-950/20 dark:hover:bg-rose-950/30 px-3 py-1.5 rounded-xl border border-rose-200/30 transition-all cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Restablecer Valores de Fábrica
              </button>
            </div>
          </div>
        </footer>
      </div>

      {/* EXPORT REPORT INTERACTIVE PREVIEW MODAL - Screen only (Hidden during printed outputs) */}
      {isExportModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 print:hidden">
          <div className="bg-white rounded-3xl w-full max-w-6xl h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden animate-fadeIn">
            
            {/* Modal Header */}
            <div className="bg-[#073676] text-white p-5 px-6 flex justify-between items-center shrink-0 border-b-4 border-[#0098CD]">
              <div className="flex items-center gap-3">
                <FileText className="w-6 h-6 text-[#0098CD]" />
                <div>
                  <h3 className="text-xs md:text-sm font-black uppercase tracking-wider text-white">
                    Generador de Informe y Portafolio de Especialidad
                  </h3>
                  <p className="text-[10px] text-slate-200 font-semibold leading-normal mt-0.5">
                    Previsualiza, filtra y descarga el informe oficial en formato PDF para tu planificación educativa
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsExportModalOpen(false)}
                className="p-1.5 px-3 text-xs font-black rounded-xl hover:bg-white/10 text-white flex items-center gap-1 cursor-pointer transition-colors border border-transparent hover:border-white/20"
                title="Cerrar modal"
              >
                <X className="w-4 h-4" />
                <span>Cerrar</span>
              </button>
            </div>

            {/* Modal Content Grid */}
            <div className="flex-1 flex flex-col md:flex-row overflow-hidden bg-slate-50">
              
              {/* Left Column: Filter Sidebar */}
              <div className="w-full md:w-80 bg-white border-r border-slate-200 p-5 overflow-y-auto flex flex-col justify-between shrink-0 space-y-6">
                <div className="space-y-5">
                  
                  {/* Metadata fields */}
                  <div className="space-y-3">
                    <span className="text-[10px] font-black text-[#073676] uppercase tracking-wider block border-b border-slate-100 pb-1.5">
                      Datos de Cabecera (Opcional)
                    </span>
                    
                    <div className="space-y-1">
                      <label className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wide">Nombre del Docente</label>
                      <input
                        type="text"
                        placeholder="Ej: Prof. Estefanía Hita"
                        value={exportDocenteName}
                        onChange={(e) => setExportDocenteName(e.target.value)}
                        className="w-full text-xs p-2.5 bg-slate-50 border-2 border-slate-200 rounded-xl focus:outline-hidden focus:border-[#0098CD] focus:bg-white transition-all font-medium text-slate-750"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wide">Centro Educativo / Curso</label>
                      <input
                        type="text"
                        placeholder="Ej: IES Tecnológico / 2026"
                        value={exportCentroCurso}
                        onChange={(e) => setExportCentroCurso(e.target.value)}
                        className="w-full text-xs p-2.5 bg-slate-50 border-2 border-slate-200 rounded-xl focus:outline-hidden focus:border-[#0098CD] focus:bg-white transition-all font-medium text-slate-750"
                      />
                    </div>
                  </div>

                  {/* Options checkbox */}
                  <div className="space-y-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <span className="text-[10px] font-black text-[#073676] uppercase tracking-wider block border-b border-slate-200 pb-1">
                      Opciones de Diseño
                    </span>

                    <label className="flex items-center gap-2.5 cursor-pointer text-xs font-bold text-slate-700">
                      <input
                        type="checkbox"
                        checked={exportIncludeAi}
                        onChange={(e) => setExportIncludeAi(e.target.checked)}
                        className="rounded accent-[#0098CD] w-4 h-4 cursor-pointer"
                      />
                      <span>Sinergias de IA (Gemini)</span>
                    </label>

                    <label className="flex items-center gap-2.5 cursor-pointer text-xs font-bold text-slate-700">
                      <input
                        type="checkbox"
                        checked={exportIncludeDetails}
                        onChange={(e) => setExportIncludeDetails(e.target.checked)}
                        className="rounded accent-[#0098CD] w-4 h-4 cursor-pointer"
                      />
                      <span>Detalle Desglose Enfoques</span>
                    </label>
                  </div>

                  {/* Filter concept checklist */}
                  <div className="space-y-2.5">
                    <span className="text-[10px] font-black text-[#073676] uppercase tracking-wider block border-b border-slate-100 pb-1.5">
                      Seleccionar Nexos ({concepts.length})
                    </span>
                    <p className="text-[9.5px] text-slate-500 leading-normal">
                      Elige los nexos transversales que deseas incluir en el informe:
                    </p>

                    <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                      {concepts.map((c) => (
                        <label
                          key={c.id}
                          className="flex items-start gap-2.5 p-2 bg-slate-50 hover:bg-slate-100/80 rounded-lg border border-slate-150 transition-all cursor-pointer text-xs font-bold text-slate-750"
                        >
                          <input
                            type="checkbox"
                            checked={!!exportSelectedConceptIds[c.id]}
                            onChange={(e) =>
                              setExportSelectedConceptIds((prev) => ({
                                ...prev,
                                [c.id]: e.target.checked,
                              }))
                            }
                            className="rounded accent-[#0098CD] w-4 h-4 mt-0.5 cursor-pointer"
                          />
                          <span className="leading-snug">{c.name}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Trigger print button */}
                <div className="pt-4 border-t border-slate-200 shrink-0 space-y-2 bg-white">
                  <button
                    onClick={() => {
                      window.print();
                    }}
                    className="w-full bg-emerald-650 hover:bg-emerald-600 text-white p-3.5 rounded-xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-all shadow-md active:scale-98"
                  >
                    <Printer className="w-4 h-4" />
                    Confirmar e Imprimir / PDF
                  </button>
                  <p className="text-[9px] text-center text-slate-550 font-semibold leading-relaxed">
                    Consejo: En las opciones de tu impresora, marca "Gráficos de fondo" para colorear adecuadamente las jerarquías y las etiquetas académicas de UNIR.
                  </p>
                </div>
              </div>

              {/* Right Column: Live Simulated Document Preview Sheet */}
              <div className="flex-1 p-4 md:p-8 overflow-y-auto flex justify-center bg-slate-200/50">
                <div className="bg-white max-w-3xl w-full p-6 md:p-12 shadow-lg border border-slate-300 rounded-lg space-y-8 text-slate-800 font-sans self-start">
                  
                  {/* Paper Title Banner */}
                  <div className="border-b-4 border-[#073676] pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#0098CD]/15 text-[#0098CD] text-[9px] font-black uppercase tracking-wider">
                        Portafolio Oficial de Coherencia Planificada
                      </span>
                      <h4 className="text-base font-black uppercase tracking-tight text-[#073676]">
                        Informe de Coordinación Curricular de Especialidad
                      </h4>
                      <p className="text-[10px] text-slate-500 font-extrabold">
                        Máster en Formación del Profesorado • Especialidad de Tecnología e Informática
                      </p>
                    </div>

                    <div className="shrink-0">
                      <img
                        src="https://www.unir.net/wp-content/uploads/2019/11/Unir_2021_logo.svg"
                        alt="UNIR"
                        className="h-7 object-contain"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>

                  {/* Metadata display */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 border border-slate-200 p-4 rounded-xl text-[10.5px]">
                    <div>
                      <span className="text-slate-400 font-extrabold uppercase tracking-widest block text-[8px]">Docente Planificador:</span>
                      <strong className="text-slate-850 block mt-0.5 italic">
                        {exportDocenteName.trim() || 'Sin especificar'}
                      </strong>
                    </div>
                    <div>
                      <span className="text-slate-400 font-extrabold uppercase tracking-widest block text-[8px]">Centro / Curso:</span>
                      <strong className="text-slate-850 block mt-0.5 italic">
                        {exportCentroCurso.trim() || 'Sin especificar'}
                      </strong>
                    </div>
                    <div>
                      <span className="text-slate-400 font-extrabold uppercase tracking-widest block text-[8px]">Fecha de Emisión:</span>
                      <strong className="text-slate-850 block mt-0.5">
                        {new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}
                      </strong>
                    </div>
                  </div>

                  {/* Metric overview summary */}
                  <div className="space-y-3">
                    <span className="text-[10px] font-black text-[#073676] uppercase tracking-wider block">
                      Resumen General de Cobertura
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <div className="bg-[#E9E9E9]/20 border border-slate-200 rounded-lg p-3 text-center">
                        <div className="text-xs font-black text-[#073676]">
                          {concepts.filter(c => exportSelectedConceptIds[c.id]).length} / {concepts.length}
                        </div>
                        <div className="text-[8.5px] text-[#0098CD] font-black uppercase mt-0.5">Nexos Incluidos</div>
                      </div>
                      <div className="bg-[#E9E9E9]/20 border border-slate-200 rounded-lg p-3 text-center">
                        <div className="text-xs font-black text-[#073676]">
                          {concepts.filter(c => exportSelectedConceptIds[c.id]).reduce((sum, c) => sum + (notes[c.id]?.trim() ? 1 : 0), 0)}
                        </div>
                        <div className="text-[8.5px] text-teal-600 font-black uppercase mt-0.5 font-sans">Apuntes Creados</div>
                      </div>
                      <div className="bg-[#E9E9E9]/20 border border-slate-200 rounded-lg p-3 text-center">
                        <div className="text-xs font-black text-[#073676]">3</div>
                        <div className="text-[8.5px] text-indigo-600 font-black uppercase mt-0.5">Materias Coordinadas</div>
                      </div>
                      <div className="bg-[#E9E9E9]/20 border border-slate-200 rounded-lg p-3 text-center">
                        <div className="text-xs font-black text-slate-800">
                          {Math.round((concepts.filter(c => exportSelectedConceptIds[c.id]).reduce((sum, c) => sum + (notes[c.id]?.trim() ? 1 : 0), 0) / (concepts.filter(c => exportSelectedConceptIds[c.id]).length || 1)) * 100)}%
                        </div>
                        <div className="text-[8.5px] text-emerald-600 font-black uppercase mt-0.5">Porcentaje Apuntes</div>
                      </div>
                    </div>
                  </div>

                  {/* Selected Concept entries detailed listing */}
                  <div className="space-y-6 pt-2">
                    <span className="text-[10px] font-black border-l-4 border-[#073676] pl-2.5 text-[#073676] uppercase tracking-wider block">
                      Desglose Detallado de Saberes Coherentes
                    </span>

                    {concepts.filter(c => exportSelectedConceptIds[c.id]).length === 0 ? (
                      <p className="text-xs italic text-slate-400 text-center py-10">
                        Por favor, marca al menos un nexo transversal en la barra de selección lateral para visualizar el informe de planificación.
                      </p>
                    ) : (
                      concepts
                        .filter(c => exportSelectedConceptIds[c.id])
                        .map((c, idx) => (
                          <div key={c.id} className="border border-slate-200 p-5 rounded-2xl space-y-4 bg-slate-50/40">
                            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-2.5">
                              <div>
                                <span className="text-[9px] font-black text-[#0098CD]">CONCEPTO {idx + 1}</span>
                                <h5 className="text-xs md:text-sm font-black text-[#073676] mt-0.5">{c.name}</h5>
                              </div>
                              <div className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg font-black text-[9px] text-slate-500 uppercase tracking-tight">
                                {c.overlapType === "identical_content" && "Enfoques Diferenciados"}
                                {c.overlapType === "different_focus" && "Enfoques Diferentes"}
                                {c.overlapType === "theory_vs_practice" && "Teoría vs Práctica"}
                                {c.overlapType === "complementary" && "Complementario"}
                                {!c.overlapType && "Enfoque Específico"}
                              </div>
                            </div>

                            <p className="text-xs text-slate-650 leading-relaxed font-semibold">
                              {c.description}
                            </p>

                            <div className="bg-white rounded-xl p-3 border border-slate-200/80 text-[10.5px]">
                              <strong className="text-[#073676] block mb-1 uppercase tracking-wider text-[8px]">Demostración de Coherencia:</strong>
                              <p className="text-slate-600 leading-relaxed italic font-medium">"{c.overlapNatureExplanation}"</p>
                            </div>

                            {/* Chronological sequence items */}
                            {exportIncludeDetails && (
                              <div className="space-y-3 pt-1">
                                <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">Estudio Sucesivo de Asignaturas:</span>
                                
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                  {c.relations.map((rel) => {
                                    const relatedSub = subjects.find(s => s.id === rel.subjectId);
                                    const relatedTop = topics.find(t => t.id === rel.topicId);
                                    const roleLabel = rel.subjectId === "sub-ii" ? "1º Investigación" : rel.subjectId === "sub-dc" ? "2º Planificación" : "3º Práctica Directa";
                                    const roleColor = rel.subjectId === "sub-ii" ? "text-amber-800 bg-amber-50" : rel.subjectId === "sub-dc" ? "text-indigo-800 bg-indigo-50" : "text-teal-900 bg-teal-50";
                                    return (
                                      <div key={rel.subjectId} className="bg-white p-3 rounded-xl border border-slate-200 flex flex-col justify-between space-y-2">
                                        <div className="space-y-1">
                                          <span className={`inline-block px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-wider border border-slate-100 ${roleColor}`}>
                                            {roleLabel}
                                          </span>
                                          <div className="text-[10.5px] font-black text-slate-800">
                                            {relatedSub?.code} &middot; {relatedTop?.code}
                                          </div>
                                          <p className="text-[9.5px] font-bold text-slate-600 line-clamp-2 leading-tight">
                                            {relatedTop?.title}
                                          </p>
                                        </div>
                                        <div className="pt-2 border-t border-dashed border-slate-100">
                                          <span className="text-[8px] text-[#0098CD] uppercase font-black tracking-wider block">Tratamiento didáctico:</span>
                                          <p className="text-[9px] text-slate-700 leading-relaxed mt-0.5 font-bold">
                                            {rel.perspectiveExplanation}
                                          </p>
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            )}

                            {/* Gemini analytical suggestions */}
                            {exportIncludeAi && c.aiSynergySummary && (
                              <div className="bg-[#E9E9E9]/20 border-l-2 border-[#0098CD] p-3 rounded-lg text-xs leading-normal">
                                <span className="text-[8.5px] font-black text-[#073676] uppercase tracking-wider block mb-1">Análisis de Integración (Gemini AI):</span>
                                <p className="text-[10px] text-slate-700 font-medium whitespace-pre-line leading-relaxed">{c.aiSynergySummary}</p>
                              </div>
                            )}

                            {/* User notes card */}
                            <div className="bg-amber-50/20 border border-amber-500/20 rounded-xl p-4 space-y-1">
                              <span className="text-[8.5px] font-black text-amber-800 uppercase tracking-wider block">
                                Mis Apuntes y Directrices
                              </span>
                              {notes[c.id]?.trim() ? (
                                <p className="text-xs text-slate-800 font-medium whitespace-pre-wrap leading-relaxed">
                                  {notes[c.id]}
                                </p>
                              ) : (
                                <p className="text-[10px] italic text-slate-400 font-semibold">
                                  Sin apuntes guardados. Edítalos en el panel del concepto para que aparezcan en el portafolio.
                                </p>
                              )}
                            </div>
                          </div>
                        ))
                    )}
                  </div>

                  {/* Paper Footer */}
                  <div className="border-t border-slate-200 pt-5 text-center text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                    Asistencia de Planificación Curricular &bull; Especialidad de Tecnología e Informática UNIR
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* HIGH-FIDELITY EXCLUSIVELY PRINTABLE PORTFOLIO (Only displayed under printer operations) */}
      <div className="hidden print:block bg-white text-slate-900 p-0 font-sans max-w-full mx-auto leading-relaxed select-text">
        {/* Printable Header */}
        <div className="border-b-4 border-slate-800 pb-4 mb-6 flex items-center justify-between">
          <div>
            <div className="text-[9px] font-black tracking-widest text-slate-500 uppercase">
              PORTAFOLIO DE COHERENCIA PLANIFICADA (CRUZAMIENTO HORIZONTAL)
            </div>
            <h1 className="text-base font-black uppercase tracking-tight text-slate-900 mt-0.5">
              Informe de Planificación Curricular de Especialidad
            </h1>
            <p className="text-xs text-slate-650 mt-0.5 font-bold">
              Especialidad de Tecnología e Informática &bull; Coordinación de Asignaturas Sin Duplicados ni Solapamientos
            </p>
          </div>
          <div>
            <span className="text-sm font-black text-slate-800">UNIR</span>
          </div>
        </div>

        {/* Info row */}
        <div className="grid grid-cols-3 gap-6 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 mb-6 font-medium">
          <div>
            <span className="text-slate-400 font-black uppercase tracking-wider block text-[8px]">Docente Planificador:</span>
            <strong className="text-slate-800 block mt-0.5 italic text-xs">{exportDocenteName.trim() || 'Sin especificar'}</strong>
          </div>
          <div>
            <span className="text-slate-400 font-black uppercase tracking-wider block text-[8px]">Centro / Curso:</span>
            <strong className="text-slate-800 block mt-0.5 italic text-xs">{exportCentroCurso.trim() || 'Sin especificar'}</strong>
          </div>
          <div>
            <span className="text-slate-400 font-black uppercase tracking-wider block text-[8px]">Fecha de Emisión (UTC):</span>
            <strong className="text-slate-800 block mt-0.5 text-xs">
              {new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}
            </strong>
          </div>
        </div>

        {/* Coverage percentages */}
        <div className="mb-6 space-y-1 border-b border-slate-200 pb-3 font-medium">
          <span className="text-[8.5px] font-black text-slate-500 uppercase tracking-widest">Estadísticas de Planificación</span>
          <div className="text-xs text-slate-700 leading-relaxed font-bold">
            Nexos transversales cubiertos: <strong>{concepts.filter(c => exportSelectedConceptIds[c.id]).length} de {concepts.length}</strong> &bull; Total de apuntes guardados: <strong>{concepts.filter(c => exportSelectedConceptIds[c.id]).reduce((sum, c) => sum + (notes[c.id]?.trim() ? 1 : 0), 0)} nexos</strong>.
          </div>
        </div>

        {/* Desglose de conceptos */}
        <div className="space-y-8">
          {concepts
            .filter(c => exportSelectedConceptIds[c.id])
            .map((c, idx) => (
              <div key={c.id} className="break-inside-avoid space-y-4 border-b border-slate-200 pb-6 last:border-0 last:pb-0">
                <div className="flex items-start justify-between pb-1 border-b border-slate-100">
                  <h4 className="text-xs md:text-sm font-black text-slate-900 uppercase">
                    {idx + 1}. {c.name}
                  </h4>
                  <span className="text-[8.5px] font-black text-slate-500 uppercase tracking-wider">
                    {c.overlapType === "identical_content" && "Enfoques Diferenciados"}
                    {c.overlapType === "different_focus" && "Enfoques Diferentes"}
                    {c.overlapType === "theory_vs_practice" && "Teoría vs Práctica"}
                    {c.overlapType === "complementary" && "Complementario"}
                    {!c.overlapType && "Enfoque Específico"}
                  </span>
                </div>

                <p className="text-xs text-slate-700 leading-relaxed font-semibold">
                  {c.description}
                </p>

                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-[10px] leading-relaxed">
                  <strong className="text-slate-800 block text-[7.5px] uppercase tracking-wider mb-0.5">Diagnóstico de No Duplicidad:</strong>
                  <span className="text-slate-650 italic font-bold">"{c.overlapNatureExplanation}"</span>
                </div>

                {exportIncludeDetails && (
                  <div className="space-y-2">
                    <span className="text-[8px] font-black text-slate-400 uppercase tracking-wider block">Asignaturización Secuencial (Curricular):</span>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {c.relations.map((rel) => {
                        const relatedSub = subjects.find(s => s.id === rel.subjectId);
                        const relatedTop = topics.find(t => t.id === rel.topicId);
                        const roleLabel = rel.subjectId === "sub-ii" ? "1º Investigación" : rel.subjectId === "sub-dc" ? "2º Planificación" : "3º Práctica Directa";
                        return (
                          <div key={rel.subjectId} className="bg-white p-3 rounded-xl border border-slate-200 flex flex-col justify-between space-y-2 text-[10px]">
                            <span className="text-[7.5px] font-black uppercase text-slate-500 pb-1 mr-auto">{roleLabel}</span>
                            <div className="text-[9.5px] font-black text-slate-800">
                              {relatedSub?.code} &middot; {relatedTop?.code} | {relatedTop?.title}
                            </div>
                            <div className="pt-1">
                              <span className="text-[7.5px] text-slate-400 uppercase font-black block">Tratamiento didáctico:</span>
                              <p className="text-[8.5px] text-slate-700 leading-snug mt-0.5 font-extrabold">
                                {rel.perspectiveExplanation}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {exportIncludeAi && c.aiSynergySummary && (
                  <div className="border-l-2 border-slate-400 pl-3 py-1 text-[10px] leading-relaxed">
                    <strong className="text-slate-800 block text-[7.5px] uppercase tracking-wider mb-0.5">Análisis de Integración Profesional (Gemini AI):</strong>
                    <p className="text-slate-650 whitespace-pre-line font-bold leading-normal">{c.aiSynergySummary}</p>
                  </div>
                )}

                <div className="bg-white border-2 border-slate-200 rounded-xl p-4 space-y-1">
                  <span className="text-[8px] font-black text-slate-600 uppercase tracking-widest block">Anotaciones del Docente</span>
                  {notes[c.id]?.trim() ? (
                    <p className="text-xs text-slate-850 font-bold whitespace-pre-wrap leading-relaxed">
                      {notes[c.id]}
                    </p>
                  ) : (
                    <p className="text-[9.5px] italic text-slate-450 font-semibold">
                      Sin apuntes redactados para este nexo transversal.
                    </p>
                  )}
                </div>
              </div>
            ))}
        </div>

        <div className="border-t border-slate-300 pt-6 mt-16 text-center text-[9px] text-slate-400 font-bold uppercase tracking-widest bg-white">
          Coordinación Curricular Sin Duplicados ni Solapamientos &bull; Especialidad de Tecnología e Informática &bull; UNIR
        </div>
      </div>

    </div>
  );
}
