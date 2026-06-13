import React, { useState } from "react";
import { QuizQuestion } from "../types";
import { Check, X, RotateCcw, Award, ChevronRight } from "lucide-react";

interface QuizViewProps {
  conceptName: string;
  questions: QuizQuestion[];
  key?: string | number;
}

export default function QuizView({ conceptName, questions }: QuizViewProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = questions[currentIdx];

  const handleSelectOption = (idx: number) => {
    if (isSubmitted) return;
    setSelectedIdx(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedIdx === null || isSubmitted) return;

    if (selectedIdx === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
    setIsSubmitted(true);
  };

  const handleNextQuestion = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedIdx(null);
      setIsSubmitted(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleReviewReset = () => {
    setCurrentIdx(0);
    setSelectedIdx(null);
    setIsSubmitted(false);
    setScore(0);
    setIsFinished(false);
  };

  if (isFinished) {
    const scorePercentage = Math.round((score / questions.length) * 100);
    return (
      <div className="bg-gradient-to-br from-indigo-50 to-indigo-100/30 dark:from-zinc-950/20 dark:to-zinc-900 border border-indigo-100 dark:border-zinc-850 p-6 md:p-8 rounded-2xl text-center space-y-6">
        <div className="p-4 bg-indigo-600 text-white rounded-full w-fit mx-auto shadow-md">
          <Award className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
            ¡Desafío Técnico Terminado!
          </h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-md mx-auto">
            Has completado las preguntas de examen transversal diseñas por la IA para el nexo: <strong className="font-semibold text-zinc-800 dark:text-zinc-200">{conceptName}</strong>
          </p>
        </div>

        {/* Big Score Box */}
        <div className="bg-white dark:bg-zinc-900 py-6 px-10 rounded-2xl border border-zinc-200/80 dark:border-zinc-800 w-fit mx-auto shadow-sm">
          <div className="text-4xl font-extrabold text-indigo-600 dark:text-indigo-400">
            {score} / {questions.length}
          </div>
          <div className="text-xs font-sans tracking-widest uppercase text-zinc-400 dark:text-zinc-500 mt-1">
            Respuestas Correctas ({scorePercentage}%)
          </div>
        </div>

        <p className="text-xs text-zinc-500 dark:text-zinc-400 italic max-w-sm mx-auto">
          {scorePercentage >= 80
            ? "¡Excelente! Revelas un dominio excelente de las sinergias cruzadas del plan sectorial."
            : scorePercentage >= 50
            ? "Notable. Conecta bien las ideas de persistencia y nubes, repasa los apuntes para el 100%."
            : "Requiere repasar. Escribe algunos resúmenes en la sección 'Mis Apuntes' e inténtalo de nuevo."}
        </p>

        <button
          onClick={handleReviewReset}
          className="px-5 py-2.5 bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-200 dark:hover:bg-zinc-100 text-white dark:text-zinc-900 text-xs font-bold rounded-xl flex items-center gap-1.5 mx-auto transition-colors"
        >
          Reiniciar Desafío
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Progress Header */}
      <div className="flex justify-between items-center bg-zinc-50 dark:bg-zinc-900/40 p-3 px-4 rounded-xl border border-zinc-200/50 dark:border-zinc-855">
        <div className="text-xs text-zinc-500 dark:text-zinc-400">
          Pregunta <span className="font-bold text-zinc-700 dark:text-zinc-300">{currentIdx + 1}</span> de <span className="font-bold">{questions.length}</span>
        </div>
        <div className="w-1/3 bg-zinc-200 dark:bg-zinc-850 h-2 rounded-full overflow-hidden">
          <div
            className="bg-indigo-600 dark:bg-indigo-400 h-full transition-all duration-300"
            style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="space-y-4">
        {/* The Question */}
        <h4 className="text-sm md:text-base font-bold text-zinc-800 dark:text-zinc-200 leading-snug">
          {currentQuestion.question}
        </h4>

        {/* Options List */}
        <div className="space-y-2.5">
          {currentQuestion.options.map((option, idx) => {
            let borderStyle = "border-zinc-200 dark:border-zinc-800 bg-white hover:bg-zinc-50 dark:bg-zinc-900 dark:hover:bg-zinc-900/80";
            let iconElement = null;

            if (selectedIdx === idx) {
              borderStyle = "border-indigo-600 bg-indigo-50/10 dark:border-indigo-400";
            }

            if (isSubmitted) {
              if (idx === currentQuestion.correctIndex) {
                borderStyle = "border-emerald-500 bg-emerald-500/10 dark:border-emerald-400 dark:bg-emerald-500/5 text-emerald-900 dark:text-emerald-300 font-medium";
                iconElement = <Check className="w-4 h-4 text-emerald-500 shrink-0" />;
              } else if (selectedIdx === idx) {
                borderStyle = "border-rose-500 bg-rose-500/10 dark:border-rose-400 dark:bg-rose-500/5 text-rose-900 dark:text-rose-300";
                iconElement = <X className="w-4 h-4 text-rose-500 shrink-0" />;
              } else {
                borderStyle = "border-zinc-200 dark:border-zinc-800 opacity-60 bg-transparent";
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleSelectOption(idx)}
                disabled={isSubmitted}
                className={`w-full p-4 rounded-xl border text-left text-xs md:text-sm transition-all duration-150 flex items-center justify-between gap-3 ${borderStyle}`}
              >
                <span>{option}</span>
                {iconElement}
              </button>
            );
          })}
        </div>
      </div>

      {/* Button controls */}
      <div className="pt-2 flex justify-end">
        {!isSubmitted ? (
          <button
            onClick={handleSubmitAnswer}
            disabled={selectedIdx === null}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-zinc-300 text-white font-bold text-xs rounded-xl transition-all shadow-md cursor-pointer"
          >
            Comprobar Respuesta
          </button>
        ) : (
          <button
            onClick={handleNextQuestion}
            className="px-5 py-2.5 bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-200 dark:hover:bg-zinc-100 text-white dark:text-zinc-900 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
          >
            {currentIdx + 1 === questions.length ? "Finalizar Examen" : "Siguiente Pregunta"}
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Pedagogical Explanation Card */}
      {isSubmitted && (
        <div className="bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-200/70 dark:border-zinc-850 rounded-2xl p-4 md:p-5 space-y-2 animate-fadeIn">
          <div className="text-xs font-sans font-bold uppercase text-indigo-500 tracking-wider">
            Explicación Pedagógica de Gemini:
          </div>
          <p className="text-xs md:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed font-medium">
            {currentQuestion.explanation}
          </p>
        </div>
      )}
    </div>
  );
}
