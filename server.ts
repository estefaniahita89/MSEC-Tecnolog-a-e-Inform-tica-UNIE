import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy-initialization helper for Gemini SDK to avoid crashes if the key is missing on startup.
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    throw new Error("GEMINI_API_KEY is not configured or has default placeholder value. Please set your API key in the 'Secrets' panel in Settings.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// 1. API: Analyze a Transversal Concept with related topics
app.post("/api/gemini/analyze-concept", async (req, res) => {
  try {
    const { name, description, relations } = req.body;

    if (!name || !relations || !Array.isArray(relations) || relations.length === 0) {
      res.status(400).json({ error: "Faltan parámetros requeridos o las relaciones están vacías." });
      return;
    }

    const ai = getGeminiClient();

    const relationsText = relations
      .map(
        (r: any) =>
          `- Asignatura (${r.subjectCode}): ${r.subjectName}\n` +
          `  Tema relacionado (${r.topicCode}): ${r.topicTitle}\n` +
          `  Perspectiva del Tema: ${r.perspective}\n` +
          `  Explicación inicial de la relación: ${r.perspectiveExplanation || "No proporcionada"}`
      )
      .join("\n\n");

    const prompt = `Analiza el siguiente concepto transversal académico llamado "${name}".
Descripción del concepto: ${description}

Este concepto conecta las siguientes asignaturas y temas específicos de especialidad:
${relationsText}

Proporciona un análisis académico detallado y estructurado en JSON que desglose:
1. Un resumen exhaustivo de la sinergia (synergySummary) en formato Markdown (máximo 4 párrafos), explicando cómo se integran estas perspectivas.
2. Una lista de puntos de cruce críticos (criticalPoints) o palabras claves conceptuales.
3. El enfoque o énfasis particular que hace cada asignatura (differencesInPerspective), detallando el contraste de conceptos.
4. Un conjunto de 3 preguntas de opción múltiple (quiz) altamente académicas y exigentes sobre esta relación transversal para comprobar el dominio del concepto. Cada pregunta debe tener 4 opciones, el índice correcto (0-3) y una explicación de la respuesta correcta.

Asegúrate de responder en Español.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Eres un experto asesor pedagógico de ingeniería de software y sistemas. Analizas planes de estudio universitarios, identificando nexos transversales dinámicos entre asignaturas y generando cuestionarios de autocomprobación precisos.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            synergySummary: {
              type: Type.STRING,
              description: "Resumen detallado de la sinergia de los temas y perspectivas en formato Markdown.",
            },
            criticalPoints: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Puntos clave de coincidencia o conexión conceptual.",
            },
            differencesInPerspective: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  subject: { type: Type.STRING, description: "Código o nombre de la asignatura." },
                  focus: { type: Type.STRING, description: "Enfoque o énfasis particular que tiene la asignatura sobre el tema." },
                },
                required: ["subject", "focus"],
              },
            },
            quiz: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING, description: "Pregunta del examen." },
                  options: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "Cuatro opciones posibles.",
                  },
                  correctIndex: { type: Type.INTEGER, description: "Índice de la respuesta correcta (0-3)." },
                  explanation: { type: Type.STRING, description: "Explicación de por qué la opción correcta es tal." },
                },
                required: ["question", "options", "correctIndex", "explanation"],
              },
            },
          },
          required: ["synergySummary", "criticalPoints", "differencesInPerspective", "quiz"],
        },
      },
    });

    const resultText = response.text || "{}";
    res.json(JSON.parse(resultText));
  } catch (error: any) {
    console.error("Error en /api/gemini/analyze-concept:", error);
    res.status(500).json({
      error: error.message || "Error al procesar la solicitud con Gemini.",
      isKeyMissing: !process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "MY_GEMINI_API_KEY",
    });
  }
});

// 2. API: Suggest new transversal concepts based on full curriculum (subjects & topics)
app.post("/api/gemini/suggest-relations", async (req, res) => {
  try {
    const { subjects, topics, currentConcepts } = req.body;

    if (!subjects || !topics) {
      res.status(400).json({ error: "Faltan asignaturas o temas del plan de estudios." });
      return;
    }

    const ai = getGeminiClient();

    const subjectsText = subjects.map((s: any) => `- [${s.id}] (${s.code}) ${s.name}: ${s.description}`).join("\n");
    const topicsText = topics
      .map((t: any) => `- [${t.id}] En Asignatura [${t.subjectId}] | (${t.code}) ${t.title}: ${t.description}. Perspectiva: ${t.perspective}`)
      .join("\n");
    const existingConceptsText = currentConcepts
      ? currentConcepts.map((c: any) => `- ${c.name}`).join("\n")
      : "Ninguno";

    const prompt = `Analiza el plan de estudios compuesto por las siguientes ${subjects.length} asignaturas:
${subjectsText}

Y los siguientes temas de cada asignatura:
${topicsText}

Conceptos transversales que ya existen (NO repitas estos temas, busca nuevas conexiones originales):
${existingConceptsText}

Propón exactamente 3 nuevos Conceptos Transversales que interconecten por lo menos de 2 a ${subjects.length} de estas asignaturas en base a sus temas correspondientes.
Para cada concepto sugerido, debes proporcionar:
1. Un nombre atractivo y profesional en español.
2. Una descripción profunda de por qué es transversal.
3. Una lista de tags/etiquetas.
4. Mapeo específico de relaciones (relations) indicando el subjectId y topicId que se interconectan, y explicando detalladamente la perspectiva particular que aporta ese tema específico de esa asignatura a este nuevo concepto de forma integrada.
5. El tipo de solapamiento de contenido (overlapType) que debe ser estrictamente uno de estos cuatro valores: "different_focus" (enfocan el mismo tema desde facetas distintas), "identical_content" (el tema de estudio es exactamente el mismo pero con distinta perspectiva), "theory_vs_practice" (una asignatura ve la parte teórica o normativa y la otra su aplicación en el aula), "complementary" (son nexos complementarios que potencian un concepto común).
6. Una explicación concisa (overlapNatureExplanation) sobre si el contenido formativo es idéntico o difiere en su tratamiento directo, contrastando explícitamente el enfoque normativo curricular frente al enfoque didáctico de aula.

El formato de respuesta debe ser JSON estricto en Español.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Eres un diseñador curricular de nivel de doctorado con excelencia en interconectar asignaturas de ciencias de la computación, informática, diseño curricular y pedagogía. Encuentras relaciones ingeniosas e integradoras de contenidos entre aspectos teóricos, metodologías docentes, didáctica y prácticas tecnológicas del taller.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Nombre representativo del concepto transversal académico." },
              description: { type: Type.STRING, description: "Explicación macro del concepto transversal." },
              tags: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              overlapType: {
                type: Type.STRING,
                description: "Categoría de solapamiento. Debe ser uno de: different_focus, identical_content, theory_vs_practice o complementary.",
              },
              overlapNatureExplanation: {
                type: Type.STRING,
                description: "Explicación de cómo varía el enfoque entre la planificación del currículo y la aplicación real en el aula para este tema.",
              },
              relations: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    subjectId: { type: Type.STRING, description: "ID de la asignatura vinculada (ej. sub-dc)." },
                    topicId: { type: Type.STRING, description: "ID del tema de esa asignatura (ej. top-dc-t1)." },
                    perspectiveExplanation: { type: Type.STRING, description: "Explicación de la perspectiva que aporta este tema concreto al concepto transversal sugerido." },
                  },
                  required: ["subjectId", "topicId", "perspectiveExplanation"],
                },
              },
            },
            required: ["name", "description", "tags", "overlapType", "overlapNatureExplanation", "relations"],
          },
        },
      },
    });

    const resultText = response.text || "[]";
    res.json(JSON.parse(resultText));
  } catch (error: any) {
    console.error("Error en /api/gemini/suggest-relations:", error);
    res.status(500).json({
      error: error.message || "Error al sugerir conceptos transversales con la IA.",
      isKeyMissing: !process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "MY_GEMINI_API_KEY",
    });
  }
});

// Vite & Static assets server configuration setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT} (dev-server/static)`);
  });
}

startServer();
