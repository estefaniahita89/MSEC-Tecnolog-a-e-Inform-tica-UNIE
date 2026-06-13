import { Subject, Topic, TransversalConcept } from "./types";

export const DEFAULT_SUBJECTS: Subject[] = [
  {
    id: "sub-dc",
    name: "Diseño Curricular de Tecnología e Informática",
    code: "DC",
    description: "Estudio del marco normativo (LOMLOE, FP), niveles de concreción, competencias clave, situaciones de aprendizaje, programación didáctica y evaluación de la especialidad.",
    color: {
      bg: "bg-indigo-50 hover:bg-indigo-100/75 dark:bg-indigo-950/20 dark:hover:bg-indigo-950/30",
      border: "border-gray-200 dark:border-zinc-800/60",
      text: "text-indigo-700 dark:text-indigo-300",
      accent: "bg-indigo-600 dark:bg-indigo-500",
      glow: "shadow-indigo-500/10 dark:shadow-indigo-500/5",
    },
    iconName: "BookOpen",
  },
  {
    id: "sub-did",
    name: "Didáctica de Tecnología e Informática",
    code: "DID",
    description: "Metodologías docentes activas, teorías del aprendizaje aplicadas, gamificación, flipped classroom, recursos y herramientas didácticas, y atención inclusiva a la diversidad en tecnología.",
    color: {
      bg: "bg-teal-50 hover:bg-teal-100/75 dark:bg-teal-950/20 dark:hover:bg-teal-950/30",
      border: "border-gray-200 dark:border-zinc-800/60",
      text: "text-teal-700 dark:text-teal-300",
      accent: "bg-teal-600 dark:bg-teal-500",
      glow: "shadow-teal-500/10 dark:shadow-teal-500/5",
    },
    iconName: "Presentation",
  },
  {
    id: "sub-ii",
    name: "Innovación Docente e Iniciación a la Investigación Educativa",
    code: "II",
    description: "Modelos y proyectos de innovación docente, recursos interactivos avanzados, TIC e Inteligencia Artificial, y procesos de investigación-acción formativa en el aula-taller.",
    color: {
      bg: "bg-amber-50 hover:bg-amber-100/75 dark:bg-amber-950/20 dark:hover:bg-amber-950/30",
      border: "border-gray-200 dark:border-zinc-800/60",
      text: "text-amber-700 dark:text-amber-300",
      accent: "bg-amber-600 dark:bg-amber-500",
      glow: "shadow-amber-500/10 dark:shadow-amber-500/5",
    },
    iconName: "Lightbulb",
  },
  {
    id: "sub-comp",
    name: "Complementos para la Formación Disciplinar de Tecnología e Informática",
    code: "COMP",
    description: "Evolución y bases científicas de las tecnologías e informática, protección de datos, metodologías híbridas, de entornos de enseñanza interactivos, curación, y empoderamiento digital.",
    color: {
      bg: "bg-violet-50 hover:bg-violet-100/75 dark:bg-violet-950/20 dark:hover:bg-violet-950/30",
      border: "border-gray-200 dark:border-zinc-800/60",
      text: "text-violet-700 dark:text-violet-300",
      accent: "bg-violet-600 dark:bg-violet-500",
      glow: "shadow-violet-500/10 shadow-violet-500/5",
    },
    iconName: "BrainCircuit",
  },
];

export const DEFAULT_TOPICS: Topic[] = [
  // --- DC (Diseño Curricular) Topics ---
  {
    id: "top-dc-t1",
    subjectId: "sub-dc",
    code: "T1",
    title: "El currículum y su estructura en ESO, Bachillerato y FP",
    description: "Concepto de currículo, niveles de concreción (estatal, autonómico, centro y aula) y su estructura bajo la LOMLOE y la legislación de Formación Profesional.",
    subtopics: ["Concepto y funciones del currículo", "Distribución de competencias Gobierno/CCAA", "Modularidad en Formación Profesional"],
    perspective: "Estudia las bases legislativas del sistema educativo español, definiendo los requisitos jurídicos para la estructuración de las enseñanzas de especialidad.",
    esoAnalysis: "Se trabajan los elementos del currículo LOMLOE en ESO y Bachillerato: objetivos de etapa, competencias clave, perfil de salida, competencias específicas, criterios de evaluación, saberes básicos y situaciones de aprendizaje. También se explica cómo localizar el currículo estatal y autonómico de una materia en EducaGob.",
    fpAnalysis: "Se introduce que FP tiene una estructura curricular diferente. Aparece la idea de que el elemento central en FP son los resultados de aprendizaje, frente a la lógica de competencias específicas, criterios y saberes de ESO/Bachillerato.",
    appliedExamples: "Búsqueda del currículo en EducaGob, localización de Tecnología y Digitalización, análisis del diseño curricular estatal y autonómico, y primera aproximación a la estructura curricular de FP."
  },
  {
    id: "top-dc-t2",
    subjectId: "sub-dc",
    code: "T2",
    title: "Tecnología e Informática en ESO y Bachillerato",
    description: "Organización de las materias en la educación secundaria, flexibilidad de trayectorias formativas (Programas de Diversificación Curricular) y el carácter del área taller.",
    subtopics: ["Características generales para ESO y Bachillerato", "Estudio autonómico y de horarios", "Propuestas didácticas y dimensiones del taller"],
    perspective: "Analiza la presencia de la materia en cada nivel de secundaria, enfatizando la transición desde primaria y las trayectorias de éxito escolar.",
    esoAnalysis: "Es el tema más centrado en ESO y Bachillerato. Explica la organización de materias en los tres primeros cursos de ESO, 4.º ESO y Bachillerato. También recoge programas de diversificación, ciclos de grado básico como salida posible desde ESO, materias comunes y optativas, y presencia de Tecnología e Informática según los cursos.",
    fpAnalysis: "La FP aparece de forma más indirecta, vinculada a la flexibilidad del sistema y a los itinerarios: ciclos de grado básico, paso a grado medio, paso a grado superior y conexiones entre ESO, Bachillerato y FP. No es un tema de diseño curricular de módulos de FP.",
    appliedExamples: "Análisis del desarrollo autonómico, con el ejemplo de Asturias. Se localiza la carga horaria y la presencia de materias como Tecnología y Digitalización o Digitalización Aplicada. También se plantea una secuencia de electrónica analógica en 4.º ESO, con teoría, simulador, montaje de circuitos, diseño de placa y prueba individual."
  },
  {
    id: "top-dc-t3",
    subjectId: "sub-dc",
    code: "T3",
    title: "Tecnología e Informática en FP, adultos y régimen especial",
    description: "La estructura modular y dual de la Formación Profesional actual (grados A, B, C, D, E), educación a distancia y el papel de las tecnologías en enseñanzas artísticas o deportivas.",
    subtopics: ["Módulos de Itinerario Personal y Sostenibilidad", "Enseñanza asistida por ordenador (ELAO)", "Portal TodoFP y Formación Profesional Dual"],
    perspective: "Formula la formación tecnológica en ámbitos de educación a lo largo de la vida, orientada al emprendimiento y las demandas productivas reales.",
    esoAnalysis: "ESO y Bachillerato apenas aparecen como contexto previo del sistema educativo. No es un tema centrado en Secundaria, aunque ayuda a entender itinerarios posteriores y conexiones con otras enseñanzas.",
    fpAnalysis: "Es el tema fuerte de FP dentro del bloque inicial. Explica el papel de la Formación Profesional en el sistema educativo, su organización, legislación, cualificación y recualificación, formación a lo largo de la vida, titulaciones y estructura curricular.",
    appliedExamples: "Uso del portal TodoFP para buscar titulaciones, familias profesionales y normativa. Se trabaja la localización de información curricular de títulos de FP y la interpretación de su estructura."
  },
  {
    id: "top-dc-t4",
    subjectId: "sub-dc",
    code: "T4",
    title: "Las competencias en Tecnología e Informática",
    description: "El perfil de salida, los descriptores operativos y la contribución de la especialidad al desarrollo competencial general bajo un marco cooperativo.",
    subtopics: ["Competencias Clave LOMLOE (STEM, CD, CPSAA)", "Descriptores Operativos del Perfil de Salida", "Resultados de Aprendizaje y Competencias en FP"],
    perspective: "Conecta el saber conceptual con el procedimental y actitudinal, definiendo los desempeños activos que el alumnado debe demostrar ante problemas reales.",
    esoAnalysis: "En ESO/Bachillerato se trabaja la lógica LOMLOE: competencias clave, perfil de salida, descriptores operativos, competencias específicas, criterios de evaluación, saberes básicos y situaciones de aprendizaje. También se analiza cómo Tecnología e Informática contribuyen al perfil de salida.",
    fpAnalysis: "En FP se diferencia la lógica competencial: competencias profesionales, personales y sociales, competencia general del título y resultados de aprendizaje como elemento de conexión con el resto del currículo del módulo.",
    appliedExamples: "Diseño de una secuencia didáctica competencial para 1.º ESO en Tecnología y Digitalización. Se parte del currículo, se seleccionan saberes, criterios y competencias, y se diseña una propuesta coherente."
  },
  {
    id: "top-dc-t5",
    subjectId: "sub-dc",
    code: "T5",
    title: "La Programación Didáctica (I): Fundamentos y Elementos Básicos",
    description: "Definición, funciones y características de la programación didáctica. El análisis del contexto escolar y social, los objetivos de materia y la organización de saberes básicos.",
    subtopics: ["Niveles de Concreción (Tercer Nivel)", "Objetivos de etapa y área", "Saberes básicos and saberes deseables"],
    perspective: "Concibe la planificación educativa completa de un curso, asegurando el realismo, la precisión y la flexibilidad ante las condiciones del centro.",
    esoAnalysis: "En ESO/Bachillerato se explica el guion de la programación didáctica, el contexto, los objetivos de etapa, objetivos de materia y objetivos didácticos, los criterios de evaluación, los saberes básicos y su secuenciación.",
    fpAnalysis: "En FP se explica que la programación del módulo se organiza de forma distinta: resultados de aprendizaje, criterios de evaluación, contenidos del módulo, competencias profesionales y unidades de trabajo. También se diferencia entre saberes básicos en ESO/Bachillerato y contenidos en FP.",
    appliedExamples: "Caso de María Freire en 4.º ESO, con la organización de secuencias de programación. También aparece la propuesta de una casa domótica y la reflexión sobre cómo secuenciar contenidos o saberes de forma coherente. En FP, el caso se orienta más a cómo traducir esa lógica a módulos profesionales."
  },
  {
    id: "top-dc-t6",
    subjectId: "sub-dc",
    code: "T6",
    title: "La Programación Didáctica (II): Metodología y Recursos",
    description: "Directrices metodológicas basadas en el aprendizaje cooperativo, el método de proyectos en el aula taller y el uso de recursos y software de simulación afín.",
    subtopics: ["El método de proyectos tecnológico como eje", "Distribución de zonas en el aula taller", "Software de simulación y herramientas TIC"],
    perspective: "Establece la dinámica activa dentro del taller, diseñando espacios seguros y cooperativos para el modelado, prototipado y experimentación didáctica.",
    esoAnalysis: "En ESO/Bachillerato se profundiza en el mapa de relaciones competenciales, conectando descriptores operativos, competencias específicas y perfil de salida. Se usa como ejemplo Tecnología en 4.º ESO y Tecnología y Digitalización en 3.º ESO. También se trabaja la metodología competencial y el método de proyectos.",
    fpAnalysis: "En FP se explica cómo vincular competencias profesionales, personales y sociales con resultados de aprendizaje, criterios de evaluación, contenidos, actividades y unidades de trabajo.",
    appliedExamples: "Elaboración de un documento puente o mapa curricular en ESO. En FP, análisis del módulo de Electricidad y automatismos eléctricos del ciclo de Técnico en Mantenimiento Electromecánico, relacionando resultados de aprendizaje, criterios y contenidos."
  },
  {
    id: "top-dc-t7",
    subjectId: "sub-dc",
    code: "T7",
    title: "La Programación Didáctica (III): Evaluación y Diversidad",
    description: "Diseño de la evaluación formativa y sumativa. Medidas de refuerzo educativo inmediatas, atención a la diversidad (NEE y NEAE) y herramientas electrónicas de gestión de calificaciones.",
    subtopics: ["Estrategias e instrumentos de evaluación", "Planes personalizados para alumnado repetidor", "Sistemas de gestión Additio / iDoceo"],
    perspective: "Descompone criterios con fines calificadores y de retroalimentación sistemática, asegurando la equidad mediante adaptaciones curriculares específicas.",
    esoAnalysis: "En ESO/Bachillerato se trabaja la evaluación continua, formativa e integradora, tomando como referencia los criterios de evaluación. Se incluyen instrumentos como listas de control, escalas y rúbricas, además de la vinculación entre criterios, evidencias y calificación.",
    fpAnalysis: "En FP la evaluación se articula en torno a los resultados de aprendizaje y sus criterios de evaluación. Se insiste en comprobar desempeños propios del entorno profesional y en la importancia de la formación dual, con coordinación entre docente del centro y tutor de empresa.",
    appliedExamples: "Diseño de la evaluación de una situación o unidad, con criterios, evidencias e instrumentos. Aparece el ejemplo de Pensamiento Computacional y Robótica en Tecnología de 4.º ESO. En FP, se traslada la lógica a tareas profesionales, prácticas supervisadas, proyectos técnicos y evidencias de desempeño."
  },
  {
    id: "top-dc-t8",
    subjectId: "sub-dc",
    code: "T8",
    title: "La Situación de Aprendizaje (I): Delimitación y Saberes",
    description: "Marco conceptual para estructurar situaciones de aprendizaje: establecimiento del contexto motivador diario, selección de saberes y formulación de objetivos didácticos.",
    subtopics: ["Situaciones de Aprendizaje integradas", "La motivación basada en el contexto real", "Redacción de objetivos didácticos en infinitivo"],
    perspective: "Combina elementos del diseño curricular oficial como piezas articulables de un rompecabezas para dar sentido a la práctica del aula.",
    esoAnalysis: "Es un tema claramente centrado en ESO/Bachillerato, porque trabaja la situación de aprendizaje como propuesta de aula vinculada a saberes básicos, competencias específicas y criterios de evaluación. Se insiste en que los elementos curriculares funcionan como piezas que se seleccionan y combinan.",
    fpAnalysis: "La FP no tiene un desarrollo propio fuerte en este tema. La lógica que se explica puede recordar a la planificación de unidades de trabajo, pero el tema está formulado desde la situación de aprendizaje LOMLOE, más propia de ESO/Bachillerato.",
    appliedExamples: "Creación de una situación de aprendizaje sobre materiales plásticos en Tecnología y Digitalización de 3.º ESO. María Freire selecciona elementos curriculares, incorpora materiales de uso técnico y añade un uso significativo de las TIC."
  },
  {
    id: "top-dc-t9",
    subjectId: "sub-dc",
    code: "T9",
    title: "La Unidad Didáctica (II): Actividades y Evaluación Continua",
    description: "Tipología de actividades del proceso (iniciación, desarrollo, síntesis), cronogramas temporales, planificación de recursos físicos y diseño de rúbricas calificadoras con peso porcentual.",
    subtopics: ["Secuenciación de actividades cooperativas", "Criterios de calificación y ponderaciones", "Resultados de Aprendizaje y Unidad de Trabajo en FP"],
    perspective: "Traza el plan temporal detallado de las sesiones lectivas, articulando las evidencias de aprendizaje con instrumentos precisos de valoración.",
    esoAnalysis: "En ESO/Bachillerato se trabajan las unidades didácticas, la organización de actividades de exploración, desarrollo y síntesis, sesiones, cronograma, recursos, atención a la diversidad y evaluación de la unidad.",
    fpAnalysis: "En FP se trabaja la unidad de trabajo como equivalente de la unidad didáctica. Se explica que organiza los elementos del proceso de enseñanza-aprendizaje y se relaciona con perfiles profesionales y unidades de competencia. También se indica que en algunas comunidades puede llamarse unidad formativa y que muchas veces las unidades las define el docente.",
    appliedExamples: "Diseño de actividades y evaluación de una unidad. Se trabaja cómo descomponer criterios en indicadores de logro, cómo vincular actividades con instrumentos y cómo organizar la información de forma clara. En FP, el caso se centra en identificar los elementos propios de una unidad de trabajo."
  },
  {
    id: "top-dc-t10",
    subjectId: "sub-dc",
    code: "T10",
    title: "Diseño y Gestión de Situaciones de Aprendizaje",
    description: "Puesta en marcha del método de proyectos tecnológico. Ejemplos de tareas integradoras bilingües y unidades didácticas interdisciplinares para la resolución de retos.",
    subtopics: ["Fases del proyecto (construcción de puente, casa domótica)", "Unidad Didáctica Integrada (UDI)", "Evaluación de la práctica docente y coevaluación"],
    perspective: "Transforma la teoría curricular en un reto de acción real: guiar al estudiante a través de la investigación, el diseño, el despiece y la difusión final del prototipo.",
    esoAnalysis: "En ESO/Bachillerato se trabaja el método de proyectos tecnológico como eje de las situaciones de aprendizaje. El ejemplo principal es la construcción de un puente levadizo en 3.º ESO, conectado con el contexto cercano del Canal de Castilla. También se trabajan propuestas interdisciplinares.",
    fpAnalysis: "En FP se introducen las unidades de trabajo integradas y el proyecto intermodular. Se explica que las UT integradas pueden articular resultados de aprendizaje, contenidos y criterios de varios módulos en torno a tareas profesionales auténticas, y que el proyecto intermodular actúa como eje vertebrador del ciclo.",
    appliedExamples: "Ejemplo de proyecto de construcción de un puente mecánico en 3.º ESO. En FP, diseño cooperativo de una unidad de trabajo integrada intermodular en torno a servicios de redes integrados."
  },
  // --- DID (Didáctica) Topics ---
  {
    id: "top-did-t1",
    subjectId: "sub-did",
    code: "T1",
    title: "Teorías de aprendizaje aplicadas a las tecnologías y la informática",
    description: "Estudio de las corrientes clásicas (conductismo, cognitivismo y constructivismo), el conectivismo de George Siemens, el modelo TPACK y las comunidades de aprendizaje en línea.",
    subtopics: ["Teorías clásicas aplicadas a la tecnología", "Conectivismo y teoría LaaN", "Modelo TPACK en acción"],
    perspective: "Integra marcos pedagógicos clásicos y de la era digital para justificar el uso de herramientas tecnológicas avanzadas en el flujo formativo diario.",
    esoAnalysis: "Constructivismo de Piaget y aprendizaje social de Vygotsky para construir esquemas lógicos iniciales en secundaria. Uso del modelo TPACK para articular el conocimiento tecnológico, pedagógico y de contenido en clases obligatorias.",
    fpAnalysis: "Conectivismo de Siemens adaptado al flujo de especialización profesional: el aprendizaje como conexión de nodos de información y redes tecnológicas, preparando al alumnado para entornos de actualización tecnológica continua autónoma.",
    appliedExamples: "Comparativa práctica de la secuenciación de una sesión: introducción de un bucle de programación mediante andamiaje (constructivista) ante un grupo de 2.º ESO, frente al uso de foros y repositorios colaborativos técnicos (conectivismo) en un módulo de FP de grado superior."
  },
  {
    id: "top-did-t2",
    subjectId: "sub-did",
    code: "T2",
    title: "Metodologías docentes para la enseñanza de la tecnología e informática: Modelos Activos e Inductivos",
    description: "Revisión profunda del paso del modelo tradicional transmisor hacia el paradigma paidocéntrico interactivo. Integración sistemática de múltiples metodologías complementarias: Aprendizaje Basado en Proyectos (ABP), Aprendizaje Basado en Problemas y Retos (ABP/ABR), Design Thinking (pensamiento de diseño) adaptados al taller-laboratorio de tecnologías, y las metodologías inductivas de indagación científica.",
    subtopics: ["El papel dinamizador del docente en el taller-laboratorio", "Estrategias de Aprendizaje Basado en Proyectos (ABP) de Ingeniería y Programación", "Design Thinking aplicado al prototipado rápido en secundaria", "Métodos inductivos de indagación y retos tecnológicos de impacto social"],
    perspective: "Sustenta teóricamente la pertinencia de las metodologías activas múltiples (ABP, ABR, Design Thinking) frente a la memorización pasiva, justificando la resolución de retos simulados o de impacto real como motor del aprendizaje técnico de hardware y software.",
    esoAnalysis: "Integración combinada de Aprendizaje Basado en Proyectos (ABP) y Design Thinking en secundaria. El alumnado no recibe recetas pasivas, sino que empatiza con problemáticas de su localidad, ideando y prototipando soluciones mecánicas o informáticas grupales, aplicando de manera simultánea el método de proyectos tradicional y la indagación científica guiada por andamiajes cognitivos.",
    fpAnalysis: "Fusión de Aprendizaje Basado en Retos (ABR) auténticos del sector profesional, combinando de forma híbrida simulación técnica avanzada y metodología ágil Scrum. Cada célula de desarrollo del taller aplica Design Thinking para formular la solución óptima y, posteriormente, simula un flujo de trabajo ágil industrial con entregas de código incrementales.",
    appliedExamples: "En ESO, resolver cooperativamente la automatización de la temperatura de un invernadero escolar usando sensores y Micro:bit, combinando ABP con fases de empatía de Design Thinking. En FP, resolver el reto de automatizar una línea de envasado real uniendo ABR con sprints semanales Scrum de programación de PLC y diseño CAD."
  },
  {
    id: "top-did-t3",
    subjectId: "sub-did",
    code: "T3",
    title: "Métodos de aprendizaje cooperativo y gestión ágil en el aula-taller",
    description: "Profundización en las técnicas de aprendizaje cooperativo estructurado (Johnson & Johnson, puzle de Aronson) adaptadas al taller de tecnología. Distribución de roles técnicos responsivos (coordinador, responsable de herramientas, encargado de diseño y planos, jefe de seguridad y calidad, gestor de materiales). Integración pionera de las metodologías ágiles de gestión técnica industrial (Scrum, tableros Kanban, sprints de aula diarios) en proyectos escolares de informática.",
    subtopics: ["Estructura cooperativa formal y distribución de roles del taller-laboratorio", "Gestión ágil de proyectos en el aula: Scrum escolar y tableros Kanban adaptados", "Clima cooperativo de aula y resolución constructiva de conflictos técnicos", "El cono del aprendizaje de Dale y el codiseño de soluciones cooperativas"],
    perspective: "Establece los mecanismos de interacción sociopedagógica para que los grupos de trabajo funcionen como pequeños equipos de ingeniería ágiles, corresponsabilizándose de la seguridad física, el desarrollo del código informático y el montaje de prototipos complejos.",
    esoAnalysis: "Disposición estructurada de aprendizaje cooperativo formal (Johnson & Johnson) combinándolo con tableros Kanban simplificados de aula taller. Se asignan roles de taller tradicionales rotativos (responsable de herramientas, encargada de materiales, jefe de calidad y coordinadora) fusionados con micro-reuniones diarias de pie para coordinar progresos.",
    fpAnalysis: "Modelado de un entorno ágil profesional multi-rol. Se adopta Scrum integrado con tableros Kanban de seguimiento (Jira/Trello/GitHub) y Daily Standups rápidos. El equipo trabaja de manera corresponsable co-diseñando soluciones y ejecutando roles técnicos estructurados (Scrum Master, Product Owner y Developers).",
    appliedExamples: "En 3.º ESO, reparto de roles tradicionales cooperativos y uso de un minitablero Kanban de notas adhesivas para fabricar colectivamente un puente levadizo hidráulico. En FP, ejecución de un Sprint Scrum de 2 semanas de desarrollo cooperativo usando repositorios Git centralizados, dividiendo tareas técnicas según la carga ágil del grupo."
  },
  {
    id: "top-did-t4",
    subjectId: "sub-did",
    code: "T4",
    title: "Aprendizaje basado en juegos (GBL) y gamificación",
    description: "Uso pedagógico de serious games, simulación inmersiva y gamificación. Estudio de componentes, mecánicas de recompensa, dinámicas de comportamiento y método Kirkpatrick.",
    subtopics: ["Diferencias entre gamificación and serious games", "Componentes, mecánicas y dinámicas del juego", "Evaluación mediante el modelo Kirkpatrick"],
    perspective: "Propone incentivar la motivación intrínseca aderezando la estructura docente con misiones, avatares, niveles de dificultad, medallas, rankings y feedback.",
    esoAnalysis: "Gamificación del aula taller para disparar la motivación intrínseca: uso de misiones, barras de progreso y niveles de dificultad que evitan la frustración inicial de la lógica de programación y los circuitos eléctricos en secundaria.",
    fpAnalysis: "Utilización de Serious Games y simuladores avanzados de simulación técnica industrial. El juego se usa para interiorizar protocolos críticos de sistemas informáticos, configuración de redes complejas o simulación de riesgos laborales sin riesgo físico real.",
    appliedExamples: "Dinámicas de cuestionarios gamificados interactivos para repasar conceptos de dibujo técnico en la ESO. En FP, simulación en red de ataques de seguridad informática (CTF - Catch The Flag) para la práctica inmersiva de auditoría de red de sistemas."
  },
  {
    id: "top-did-t5",
    subjectId: "sub-did",
    code: "T5",
    title: "Modelos Pedagógicos Híbridos: Flipped Classroom e Integración Multimetodológica",
    description: "Análisis crítico y diseño del modelo pedagógico de Aula Invertida (Bergmann y Sams). Inversión piramidal de la taxonomía de Bloom (traslado de destrezas memorísticas a casa mediante vídeos enriquecidos interactivos) e integración orgánica con ABP, Gamificación y dinámicas de simulación. Uso técnico de herramientas de analítica reflexiva del vídeo educativo para guiar la planificación presencial inmediata y optimizar el tiempo de aula.",
    subtopics: ["Taxonomía de Bloom invertida", "Preparación previa en casa y práctica activa en clase", "Herramientas de creación de contenidos (Loom, EDpuzzle)"],
    perspective: "Optimiza las horas presenciales de clase de la especialidad minimizando el discurso catedrático y desplazándolo a contenidos web ricos, logrando liberar el 100% de la sesión física para que el alumnado diseñe, codee o solde bajo supervisión experta.",
    esoAnalysis: "Modelo Flipped Classroom (Aula Invertida) donde los alumnos ven videotutoriales interactivos en casa sobre fundamentos de electricidad o bloques de programación. El aula taller se reserva exclusivamente para resolver dudas, dudas de código y prototipar.",
    fpAnalysis: "Flipped Classroom orientado a la instrucción autónoma de sintaxis de lenguajes o manejo de software CAD/CAM complejo en casa. El tiempo de taller o laboratorio del instituto se exprime para la calibración física de maquinaria o la depuración colaborativa.",
    appliedExamples: "Uso de EDpuzzle con cuestionarios incrustados en un vídeo de 5 minutos sobre la Ley de Ohm para 3.º de ESO. En FP, elaboración de píldoras de videotutoriales técnicos de despliegue Docker y testing automático en clase presencial."
  },
  {
    id: "top-did-t6",
    subjectId: "sub-did",
    code: "T6",
    title: "Actividades para el aprendizaje de las tecnologías y la informática",
    description: "Mentoring y coaching en las aulas. Actividades activas e innovadoras basadas en eventos: WebQuest (indagación dirigida), BreakoutEDU y escape rooms educativos.",
    subtopics: ["Mentoring de guía y coaching orientador", "WebQuest de seis partes", "BreakoutEDU y dinámicas de candados"],
    perspective: "Inyecta retos bilingües y tramas narrativas de misterio (candados, códigos ocultos) para profundizar de manera autónoma en conceptos técnicos abstractos.",
    esoAnalysis: "Diseño de WebQuests dirigidas y andamiadas para estructurar proyectos de investigación en secundaria. Uso de BreakoutEDU físicos o digitales y escape rooms para repasar el hardware del computador de manera lúdica y colaborativa.",
    fpAnalysis: "Retos de codiseño bilingües y hackatones ágiles orientados a la especialización técnica extrema. Actividades centradas en eventos que simulan entornos corporativos reales y requieren resolución de fallos críticos del sistema bajo presión de tiempo.",
    appliedExamples: "Un BreakoutEDU guiado en 1.º ESO con candados de código que se abren resolviendo coordenadas de lógica binaria. En FP, una jornada de Bug Bounty o hackatón de 4 horas para detectar y documentar fallos de concurrencia en APIs Node.js creadas por compañeros."
  },
  {
    id: "top-did-t7",
    subjectId: "sub-did",
    code: "T7",
    title: "Recursos didácticos para las tecnologías y la informática (I)",
    description: "Museos científicos virtuales como el MUNCYT como catalizador. Presentaciones interactivas (Genially, Prezi, Powtoon) y normas de orden, higiene y seguridad (5S) en el taller.",
    subtopics: ["MUNCYT y museos científicos interactivos", "Herramientas de presentaciones con zoom y animación", "Normas de seguridad, orden (5S) y prevención de riesgos"],
    perspective: "Establece el aula taller como un entorno de simulación industrial que requiere un comportamiento riguroso para la prevención de riesgos.",
    esoAnalysis: "Visitas virtuales a museos científicos y simuladores digitales lúdicos. Introducción rigurosa de las normas de seguridad del taller de tecnología de ESO e implantación de las 5S de orden industrial (Clasificar, Ordenar, Limpiar, Estandarizar, Disciplina).",
    fpAnalysis: "Elaboración de memorias de prevención de riesgos laborales (PRL) profesionales sobre las tecnologías del aula o laboratorio. Implementación autónoma de la metodología 5S en la gestión física de herramientas informáticas y redes físicas de laboratorio.",
    appliedExamples: "Creación de una infografía interactiva en Genially de normas de seguridad para usar el taladro de columna en la ESO. En FP, un simulacro escolar de auditoría de seguridad 5S donde el alumnado evalúa la ordenación del armario de componentes electrónicos."
  },
  {
    id: "top-did-t8",
    subjectId: "sub-did",
    code: "T8",
    title: "Recursos didácticos para las tecnologías y la informática (II)",
    description: "La integración educativa de la robótica (LEGO Mindstorms), impresión 3D (repositorio Thingiverse), realidad aumentada (MetAClass, Aumentaty) y simuladores.",
    subtopics: ["Robótica educativa y pensamiento computacional", "Diseño 3D e impresión aditiva (Thingiverse)", "Realidad aumentada mediante marcadores y códigos QR"],
    perspective: "Usa prototipos físicos y simulación tridimensional para tangibilizar el código software en comportamiento reactivo de sensores y actuadores mecánicos.",
    esoAnalysis: "Introducción didáctica de la robótica educativa (LEGO Mindstorms, mBot) y placas de microcontrolador sencillas (Micro:bit) para el desarrollo del pensamiento computacional. Modelado 3D básico en Tinkercad con descarga de piezas en Thingiverse.",
    fpAnalysis: "Integración avanzada de robótica industrial (brazos mecánicos programables), microcontroladores Arduino/ESP32, routers reales y diseño CAD 3D avanzado. Programación física e interconexión mediante protocolos IoT y control de actuadores de corriente alterna.",
    appliedExamples: "Programar una barrera de párking automatizada usando Micro:bit escolar en la ESO. En un ciclo de FP superior de Automatización, integrar una placa de adquisición con sensores industriales y PLC reales programados en lenguaje estructurado."
  },
  {
    id: "top-did-t9",
    subjectId: "sub-did",
    code: "T9",
    title: "La evaluación en el proceso de enseñanza-aprendizaje",
    description: "Diferencia de evaluar vs. calificar, evaluación estándar frente a personalizada, evaluación continua formativa/sumativa y evaluación por agentes (coevaluación, autoevaluación).",
    subtopics: ["Diferencias entre evaluar y calificar", "Evaluación formativa y sumativa por rúbricas", "Coevaluación, autoevaluación y heteroevaluación"],
    perspective: "Implementa el flujo de retroalimentación constructiva basando la calificación objetiva en evidencias del taller registradas en diarios de aprendizaje.",
    esoAnalysis: "Evaluación continua y formativa que guía la transición del alumnado. Uso prioritario de rúbricas descriptivas para valorar las competencias específicas LOMLOE y fomento de formularios periódicos de autoevaluación guiada.",
    fpAnalysis: "Evaluación sistemática del logro de Resultados de Aprendizaje (RA) a través de evidencias y rúbricas de desempeño profesional (Checklists técnicas). Fomento de la evaluación del tutor de empresa en escenarios reales de formación técnica dual.",
    appliedExamples: "Coevaluación del alumnado en 3.º ESO de la limpieza y entrega del puente tecnológico usando rúbricas ilustradas. En FP, examen práctico de simulación de avería crítica en red donde se evalúa el tiempo del diagnóstico de mantenimiento y uso de instrumental."
  },
  {
    id: "top-did-t10",
    subjectId: "sub-did",
    code: "T10",
    title: "Atención a la diversidad",
    description: "Dificultades de aprendizaje y su tipología (TEA, discalculia, TDAH). Enfoque inclusivo mediante las Tecnologías de Apoyo a la Diversidad (TAD) y el Diseño Universal de Aprendizaje (DUA).",
    subtopics: ["Teorías de dificultades de aprendizaje en tecnología", "Tecnologías de Apoyo a la Diversidad (TAD)", "Tres Principios del DUA en tecnología de la información"],
    perspective: "Adapta la complejidad, el formato y los estímulos de las misiones prácticas para garantizar la equidad de acceso y el desarrollo del máximo potencial.",
    esoAnalysis: "Aplicación inclusiva del Diseño Universal de Aprendizaje (DUA). Uso de herramientas de apoyo virtual, ampliación de tiempos, andamiajes visuales sencillos y robótica física interactiva para alumnos de secundaria con TEA, TDAH o discalculia.",
    fpAnalysis: "Adaptación ergonómica y de accesibilidad técnica de los puestos de trabajo del laboratorio. Uso de tecnologías de asistencia al desarrollo para garantizar la incorporación de profesionales al mercado laboral, ajustando el ritmo técnico sin rebajar la competencia clave.",
    appliedExamples: "Diseñar guías visuales impresas con pictogramas explicativos de cableado protoboard en la ESO. En FP grado medio, adaptar el entorno de desarrollo IDE con lectores de pantalla, linters y herramientas de asistencia por voz para un estudiante con discapacidad visual."
  },
  // --- II (Innovación e Investigación) Topics ---
  {
    id: "top-ii-t1",
    subjectId: "sub-ii",
    code: "T1",
    title: "La innovación educativa y la mejora en la escuela",
    description: "Concepto de innovación educativa, mejora de la escuela y cambio planificado. Análisis de retos para el docente del siglo XXI, modelos, ámbitos, resistencia al cambio y Programa TEI como buena práctica.",
    subtopics: [
      "Concepto de innovación y mejora escolar",
      "Retos docentes del siglo XXI",
      "Modelos y ámbitos para generar innovación",
      "Programa TEI (Tutoría Entre Iguales)"
    ],
    perspective: "Analiza la innovación como un proceso intencional y planificado de cambio para la mejora escolar, abordando dificultades y resistances en el centro educativo.",
    esoAnalysis: "Estudio de las innovaciones proactivas frente a reactivas de secundaria. El Programa TEI como ejemplo de innovación relacional y convivencia pacífica en ESO.",
    fpAnalysis: "Metodologías de resolución de problemas en el aula taller. Cómo la apertura del centro de Formación Profesional al entorno mediante Aprendizaje-Servicio fomenta el cambio.",
    appliedExamples: "Análisis de la implantación del Aprendizaje Basado en Problemas en el departamento de Tecnología y su repercusión de mejora."
  },
  {
    id: "top-ii-t2",
    subjectId: "sub-ii",
    code: "T2",
    title: "Diseño de prácticas de innovación docente",
    description: "Qué son las buenas prácticas docentes, características generales (multidimensional, artesanal, compleja) y criterios para su desarrollo. El fomento de la creatividad docente mediante brainstorming, bionics, analogías y la técnica de los seis sombreros de Edward de Bono.",
    subtopics: [
      "Criterios de calidad de las buenas prácticas",
      "Creatividad como motor de la innovación",
      "Técnicas creativas: Sombreros para pensar",
      "Método SCAMPER y analogías de Bono"
    ],
    perspective: "Aporta criterios para evaluar la consistencia, sostenibilidad y viabilidad pedagógica de propuestas didácticas innovadoras.",
    esoAnalysis: "El proyecto de réplica de PC y diseño de periféricos para personas con discapacidad motora en 2.º de ESO como buena práctica compleja y artesanal.",
    fpAnalysis: "Diseño cooperativo en ciclos formativos usando la plataforma Moodle. Adaptación de las prácticas industriales a la sostenibilidad de recursos y tiempos del centro.",
    appliedExamples: "Aplicación de la técnica de los 'Seis sombreros para pensar' e ideación con SCAMPER ante un problema real de electrónica en el taller."
  },
  {
    id: "top-ii-t3",
    subjectId: "sub-ii",
    code: "T3",
    title: "Los proyectos de innovación y mejora docente",
    description: "Estructura formal de un proyecto de innovación y sus etapas principales: planteamiento inicial, diseño o planificación, ejecución, evaluación de impacto y difusión formativa bajo la normativa APA.",
    subtopics: [
      "Apartados de un proyecto de innovación",
      "Diagnóstico inicial and justificación",
      "Criterios de evaluación del proyecto",
      "Etapas del diseño instruccional (Decálogo de Fundación Telefónica)"
    ],
    perspective: "Organiza las fases formales desde el diagnóstico inicial hasta la transferencia y difusión en redes educativas de los proyectos de aula.",
    esoAnalysis: "El diseño de situaciones de aprendizaje con retos motivadores. Justificación teórica del proyecto partiendo de necesidades detectadas en ESO.",
    fpAnalysis: "Proyectos de innovación intermodular en Formación Profesional. Aplicación práctica en talleres y el uso del portal TodoFP para guiar los objetivos curriculares.",
    appliedExamples: "Elaboración de una diana de autoevaluación siguiendo el Decálogo de un Proyecto Innovador de la Fundacion Telefónica para estimar su grado de cambio."
  },
  {
    id: "top-ii-t4",
    subjectId: "sub-ii",
    code: "T4",
    title: "Diseños innovadores centrados en el estudiante",
    description: "Estrategias de enseñanza activas y enfoques de aprendizaje (superficial, estratégico y profundo). Teoría de las inteligencias múltiples de Howard Gardner y la taxonomía de Bloom combinadas en paisajes de aprendizaje.",
    subtopics: [
      "Enfoques de aprendizaje superficial frente a profundo",
      "Inteligencias Múltiples de Howard Gardner",
      "Taxonomía de Bloom invertida",
      "Diferenciación y Paisajes de aprendizaje"
    ],
    perspective: "Sitúa al dicente como absoluto protagonista a través de itinerarios personalizados que combinan inteligencias y la taxonomía de Bloom.",
    esoAnalysis: "Aplicación de paisajes de aprendizaje en secundaria. Uso de itinerarios con retos variados según las competencias y estilos de aprendizaje de Bachillerato.",
    fpAnalysis: "Enfoques de aprendizaje técnico profundo mediante simuladores y desafíos laborales simulados. Personalización en ciclos formativos.",
    appliedExamples: "Puesta en práctica de una matriz de 48 casillas que cruza inteligencias múltiples y la taxonomía de Bloom para guiar la autorregulación."
  },
  {
    id: "top-ii-t5",
    subjectId: "sub-ii",
    code: "T5",
    title: "El uso innovador de los recursos y de los medios didácticos",
    description: "La revolución digital y las cinco dimensiones de la alfabetización digital competencial. Oportunidades del Big Data y la Inteligencia Artificial (IA y ChatGPT) en el aula, pedagogías ágiles (Kanban, Scrum) y rutinas de pensamiento.",
    subtopics: [
      "Cinco dimensiones del aprendizaje competencial digital",
      "Inteligencia Artificial y ChatGPT en educación",
      "Pedagogías ágiles: Tablero Kanban de aula",
      "Rutinas de pensamiento (3-2-1 puente, el semáforo)"
    ],
    perspective: "Exprime el potencial educativo de las TIC avanzadas, el análisis de datos e IA, compaginándolas rigurosamente con metodologías ágiles de gestión.",
    esoAnalysis: "Uso escolar de herramientas de IA generativa para diseñar prototipos en ESO. Aplicación de las rutinas de pensamiento como 3-2-1 puente para activar conocimientos.",
    fpAnalysis: "Entornos inteligentes de datos, simuladores de redes (Cisco Packet Tracer) e instrumentación de tableros Kanban técnicos para el trabajo en equipo de desarrollo software.",
    appliedExamples: "Implantación de la rutina del semáforo ante un debate de riesgos en redes sociales o ciberseguridad."
  },
  {
    id: "top-ii-t6",
    subjectId: "sub-ii",
    code: "T6",
    title: "La evaluación como recurso de innovación y aprendizaje",
    description: "Diferencia básica entre evaluación formadora y calificación sumativa. Selección de evidencias de aprendizaje (conocimiento y ejecución), rúbricas de evaluación de desempeño y uso del portafolio digital como instrumento.",
    subtopics: [
      "Evaluación formativa como oportunidad reguladora",
      "Tipos de evidencias: conocimiento y ejecución",
      "Uso didáctico de rúbricas y plantillas",
      "Portafolios digitales de aprendizaje (ePorfolios)"
    ],
    perspective: "Concibe la evaluación como un motor crítico de aprendizaje y andamiaje continuo, proporcionando feedback formativo frente a notas aisladas.",
    esoAnalysis: "Propuesta de coevaluación del alumnado en talleres mediante listas de cotejo sencillas. Uso de portafolios en el área de Tecnología de ESO.",
    fpAnalysis: "La evaluación de resultados de aprendizaje en FP dual mediante simulaciones y evidencias de ejecución en talleres, bajo la mirada del tutor de empresa.",
    appliedExamples: "Diseño de una rúbrica cualitativa de evaluación y estructura de un portafolio de evidencias sobre un proyecto de programación."
  },
  {
    id: "top-ii-t7",
    subjectId: "sub-ii",
    code: "T7",
    title: "Autoevaluación docente. Aprender para innovar",
    description: "La autoevaluación como herramienta fundamental de desarrollo y mejora del desempeño docente. Indicadores de autoevaluación (planificación y práctica de aula), aprendizaje colectivo, coevaluación entre docentes y planes de formación continua.",
    subtopics: [
      "Autoevaluación de la planificación y la práctica",
      "Estrategias de aprendizaje colectivo docente",
      "Coevaluación entre iguales en el centro escolar",
      "Desarrollo profesional y planes de formación continua"
    ],
    perspective: "Apunta a la reflexión crítica constante del docente sobre sus propias metodologías, promoviendo el autodiagnóstico colaborativo.",
    esoAnalysis: "La observación recíproca entre compañeros de departamento al aplicar metodologías en aulas del taller de tecnología de ESO.",
    fpAnalysis: "Análisis de la de competencia digital docente (DigCompEdu). Adaptación pedagógica del profesorado de FP a las innovaciones constantes del sector.",
    appliedExamples: "Uso de la plantilla de autoevaluación docente de CEDEC para registrar fortalezas y debilidades al finalizar un bloque."
  },
  {
    id: "top-ii-t8",
    subjectId: "sub-ii",
    code: "T8",
    title: "De la investigación educativa a la investigación en el aula",
    description: "La investigación educativa como proceso sistemático y riguroso. Metodología de investigación cuantitativa, cualitativa y mixta. La investigación-acción o investigación en el aula dirigida por el docente para la resolución de problemáticas locales.",
    subtopics: [
      "Metodologías de investigación cuantitativa y cualitativa",
      "La investigación-acción como motor de cambio",
      "El protocolo de investigación aplicado",
      "Análisis de datos y recolección de evidencias rigurosas"
    ],
    perspective: "Dota al profesor de herramientas científicas para diagnosticar, registrar datos, intervenir proactivamente y difundir resultados fiables.",
    esoAnalysis: "Investigación sobre la motivación de los estudiantes en educación secundaria antes y después de integrar robots en clase.",
    fpAnalysis: "Análisis técnico de errores de cableado en aulas de redes para diseñar una 'chuleta visual' de soporte y medir el incremento de efectividad.",
    appliedExamples: "Diseño de un protocolo de investigación con encuestas de motivación and análisis estadístico en un aula-taller."
  },
  // --- COMP (Complementos) Topics ---
  {
    id: "top-comp-t1",
    subjectId: "sub-comp",
    code: "T1",
    title: "Importancia de las tecnologías en la sociedad y educación tecnológica",
    description: "Análisis de la sociedad tecnológica mediante la relación interactiva entre ciencia, técnica y tecnología, incentivando vocaciones STEM y comprendiendo el Marco INTEF.",
    subtopics: [
      "Relación interactiva: ciencia, técnica y tecnología",
      "Fomento interdisciplinar de vocaciones STEM/STEAM",
      "Marco de Competencia Digital Docente (DigCompEdu/INTEF)"
    ],
    perspective: "Sustenta los fundamentos epistemológicos del saber tecnológico, explicando por qué y para qué se introduce la informática y la tecnología de especialidad en el sistema escolar actual.",
    esoAnalysis: "Busca la alfabetización tecnológica desde etapas tempranas, promoviendo situaciones de aprendizaje prácticas en el taller que eviten la memorización pasiva o el analfabetismo funcional.",
    fpAnalysis: "Vincula directamente los aprendizajes curriculares con el fomento del talento tecnológico, promoviendo la inserción laboral y el desarrollo de itinerarios adaptados al ecosistema industrial actual.",
    appliedExamples: "Autodiagnóstico inicial utilizando la herramienta gratuita INTEF, análisis detallado de la carga horaria autonómica de la especialidad y el itinerario de progresión desde novato (A1) hasta líder (C2)."
  },
  {
    id: "top-comp-t2",
    subjectId: "sub-comp",
    code: "T2",
    title: "Búsqueda y selección de contenidos digitales",
    description: "Estrategias de refinamiento de búsqueda mediante operadores lógicos en la red, de curación de contenido fiable mediante el método CRAP y el método estructurado de las 3W.",
    subtopics: [
      "Operadores lógicos y tesauros de búsqueda avanzada",
      "El método CRAP de validez científica del contenido",
      "Técnica de las 3W (Qué, Quién, Cuándo), Diigo y Feedly"
    ],
    perspective: "Dota al docente de la capacidad crítica de actuar como content curator o mediador de la información, filtrando el excedente cognitivo de internet antes de llevarlo a su aula taller.",
    esoAnalysis: "Entrena al alumnado de secundaria en la alfabetización informacional crítica para pasar del 'copiar y pegar' pasivo al diseño andamiado de un portafolio de investigación riguroso.",
    fpAnalysis: "Capacita para localizar patentes industriales, fichas técnicas de fabricantes reales, manuales oficiales de telecomunicaciones y bases de datos reguladoras del sector productivo.",
    appliedExamples: "Búsqueda avanzada en Google Scholar, catalogación de recursos REA fiables e implantación del test de las 3W en una guía de clase de 3.º ESO sobre la basura electrónica."
  },
  {
    id: "top-comp-t3",
    subjectId: "sub-comp",
    code: "T3",
    title: "Creación y compartición de contenidos digitales",
    description: "Proceso técnico y ético de generación de contenidos de especialidad, cumplimiento riguroso de la propiedad intelectual, tipos de licencias Creative Commons (CC) y el valor de los REA.",
    subtopics: [
      "Propiedad intelectual y derechos de autor en educación",
      "Las seis licencias Creative Commons (CC BY-SA 4.0, etc.)",
      "Las 5R de la curación REA y uso técnico de Canva, Genially, EDpuzzle"
    ],
    perspective: "Enmarca éticamente la creación digital de recursos pedagógicos complejos, garantizando que el profesorado pueda editar, hibridar y compartir REAs de alta calidad.",
    esoAnalysis: "Aborda el codiseño escolar de infografías comprensivas, lecciones interactivas enriquecidas con videocuestionarios y breakout educacionales que estimulan la creatividad.",
    fpAnalysis: "Fomenta la elaboración grupal de manuales de taller de código abierto, wikis técnicos del módulo y compartición ética de prototipos documentados en Git.",
    appliedExamples: "Diseño por María Freire de un paisaje REA sobre energías renovables: infografía de Canva, vídeo interactivo editado en EDpuzzle y ensamble en Genially bajo licencia CC BY-SA."
  },
  {
    id: "top-comp-t4",
    subjectId: "sub-comp",
    code: "T4",
    title: "Comunicación, participación y desarrollo profesional",
    description: "Planificación didáctica y organizativa de la comunicación de un centro. El papel del docente como community manager, la participación crítica en comunidades de práctica (eTwinning, RedIRIS, Tecnoprofes).",
    subtopics: [
      "Canales formales de comunicación interna y externa",
      "Espacio Procomún Educativo y comunidades eTwinning/RedIRIS",
      "Formación docente continua: Cuestionarios Selfie for Teachers"
    ],
    perspective: "Fomenta el desarrollo reflexivo continuo coordinando la comunicación institucional con la cocración en redes profesionales externas para perfeccionar el desempeño áulico.",
    esoAnalysis: "Establece los puentes para coordinar las misiones interdisciplinares del centro con familias, y facilita contactos bilingües internacionales mediante proyectos online andamiados de eTwinning.",
    fpAnalysis: "Optimiza los canales interactivos entre docentes del centro y tutores reales de empresa para dar coherencia curricular síncrona a la Formación Profesional dual.",
    appliedExamples: "Auditoría integral de la comunicación interna del instituto de María Freire, implementando metodologías ágiles en Teams y valorando metas mediante el portfolio Selfie."
  },
  {
    id: "top-comp-t5",
    subjectId: "sub-comp",
    code: "T5",
    title: "Protección de datos personales, privacidad, seguridad y bienestar digital",
    description: "Legislación del RGPD y LOPDGDD para menores y centros. Ciberseguridad preventiva (sniffing, phishing, malware), ergonomía posicional clásica (túnel carpiano) y bienestar socioemocional digital.",
    subtopics: [
      "RGPD, consentimiento del menor y la política de privacidad",
      "Ciberseguridad del centro: malware, doble factor e INCIBE",
      "Higiene digital, nomofobia, ciberadicción y ergonomía postural"
    ],
    perspective: "Enmarca las responsabilidades legales de la gestión de información y dota al docente de guías precisas de salud física, psíquica y de ciberseguridad escolar.",
    esoAnalysis: "Busca mitigar la sobreexposición en redes, la ciberadicción y la nomofobia en secundaria, fomentando la privacidad de las cuentas y la desconexión protectora del sueño.",
    fpAnalysis: "Se enfoca en la prevención de riesgos laborales del entorno informático (síndrome de túnel carpiano, fatiga visual) y la seguridad física de los datos y servidores de laboratorio.",
    appliedExamples: "Dinámica vivencial de encriptación de datos móviles, taller práctico de ejercicios cervicales de corrección postural de las 5S y simulacro de Phishing interactivo mediante INCIBE."
  },
  {
    id: "top-comp-t6",
    subjectId: "sub-comp",
    code: "T6",
    title: "Enseñanza en entornos virtuales",
    description: "Estructura formal de la formación apoyada por tecnología: e-learning (online), b-learning (formación presencial combinada) y m-learning (aprendizaje ubicuo con dispositivos móviles).",
    subtopics: [
      "Sistemas de Gestión de Cursos (LMS: Moodle vs Classroom)",
      "Modelos híbridos didácticos coordinados (b-learning)",
      "Uso de m-learning, ventajas de movilidad e inconvenientes"
    ],
    perspective: "Concibe el espacio de aprendizaje en línea como un entorno sistemático, dinámico y andamiado para flexibilizar la enseñanza y ofrecer feedback continuo.",
    esoAnalysis: "Organiza las misiones, tableros y retos en Classroom asociando de forma limpia saberes, vídeos y tareas para acompañar el paso del alumnado de secundaria de forma guiada.",
    fpAnalysis: "Exprime la potencia administrativa de Moodle, montando simuladores virtuales hipertextuales y configurando el seguimiento exhaustivo de evidencias y unidades de trabajo de FP.",
    appliedExamples: "Estructura completa de un módulo de SMR en Classroom: banner de bienvenida, bloques de apuntes técnicos por bloques, misiones con checklists y rúbricas de respuesta privadas."
  },
  {
    id: "top-comp-t7",
    subjectId: "sub-comp",
    code: "T7",
    title: "Aprendizaje en entornos virtuales",
    description: "Implementación autónoma del Entorno Personal de Aprendizaje (EPA / PLE) del estudiante, fomentando el aprendizaje autorregulado y las comunidades colaborativas de tutoría.",
    subtopics: [
      "El Entorno Personal de Aprendizaje (EPA / PLE)",
      "Fases del EPA: leer/acceder, reflexionar/modificar, compartir",
      "Estrategias de aprendizaje autorregulado y tutoría entre iguales"
    ],
    perspective: "Transfiere la corresponsabilidad activa al estudiante, dándole las pautas científicas para autoevaluar su progreso, recopilar recursos y crear su propia red de aprendizaje PLN.",
    esoAnalysis: "Introduce al alumnado de secundaria en la organización de su material utilizando tableros andamiados visuales como Symbaloo escolar, Jamboard cooperativo y portafolios.",
    fpAnalysis: "Fomenta la creación de una red PLN profesional extrema conectando al alumnado con repositorios de la industria, foros especializados de desarrollo y manuales continuos.",
    appliedExamples: "Actividad integradora 'Mi EPA en acción' para 4.º ESO: coedición de un ensayo, maquetación de fuentes en Symbaloo, redacción de minirreflexiones y coevaluación del grupo."
  },
  {
    id: "top-comp-t8",
    subjectId: "sub-comp",
    code: "T8",
    title: "Evaluación y retroalimentación",
    description: "Estrategias e instrumentos clave de evaluación digital. Análisis de evidencias cualitativas, analíticas del EVA y diseño de retroalimentación constructiva continua (feedback y feedforward).",
    subtopics: [
      "Pautas de feedback constructivo andamiado y feedforward proactivo",
      "Analíticas del EVA: conexión, entregas de evidencias y participación",
      "Caja de herramientas de evaluación (Kahoot, Socrative, CoRubrics, Mentimeter)"
    ],
    perspective: "Moderniza la recogida de datos y la evaluación convirtiéndolas en mecanismos integrales y transversales de orientación que adaptan en tiempo real la programación didáctica.",
    esoAnalysis: "Utiliza cuestionarios lúdicos inmediatos de aula (Kahoot, Quizizz) para obtener un termómetro colectivo anónimo de ideas previas, detectando confusiones de secundaria al vuelo.",
    fpAnalysis: "Focaliza en checklists técnicas, evidencias de desempeño en simuladores de red, pruebas de depuración de código de software y coordinación interactiva dual de la FP.",
    appliedExamples: "Lanzar nube de palabras interpretativa en Mentimeter sobre conceptos domóticos, analizar confusiones individuales sobre el cableado y reorientar los siguientes 15 minutos presenciales."
  },
  {
    id: "top-comp-t9",
    subjectId: "sub-comp",
    code: "T9",
    title: "Empoderamiento y desarrollo de la competencia digital del estudiantado",
    description: "Métodos compensatorios para mitigar las brechas digitales de acceso, uso y competencias. Enfoque inclusivo mediante DUA, lectores inmersivos y recursos de compromiso activo y creatividad técnica (Tinkercad, Scratch).",
    subtopics: [
      "Estrategias frente a las 3 brechas digitales de la especialidad",
      "DUA y herramientas de accesibilidad (lectores inmersivos, subtitulados)",
      "Creatividad tecnológica (Tinkercad, Scratch, simuladores CAD y robótica)"
    ],
    perspective: "Asegura el diseño universal garantizando que ningún alumno se quede rezagado por barreras de conectividad o de abstracción lógica al trabajar con hardware o código.",
    esoAnalysis: "Se priorizan plantillas guiadas andamiadas, descarga previa de material offline ligero, alternativas analógicas en el aula y fomento lúdico de la robótica educativa física.",
    fpAnalysis: "Fomenta la adaptación de puestos virtuales con linters de código accesibles y el prototipado e industrialización utilizando software de asimilación CAD/CAM profesional.",
    appliedExamples: "Evaluación diagnóstica anónima mediante Forms sobre la conectividad en el hogar y diseño posterior de guías andamiadas con pictogramas impresos de cableado físico."
  }
];

export const DEFAULT_CONCEPTS: TransversalConcept[] = [
  {
    id: "con-2",
    name: "Diferenciación de Metodologías: Método de Proyectos vs. Gamificación",
    description: "Identificación y distinción de dos metodologías independientes de la especialidad: el Método de Proyectos (fases regladas de diseño, presupuestación y construcción técnica) y la Gamificación (dinámicas lúdicas basadas en mecánicas de recompensa y misiones para motivar el aprendizaje).",
    tags: ["Método de Proyectos", "Gamificación", "Metodologías Diferenciadas", "Aula Taller"],
    overlapType: "theory_vs_practice",
    overlapNatureExplanation: "DIFERENCIACIÓN METODOLÓGICA CLARA: El Método de Proyectos y la Gamificación son estrategias totalmente diferentes. El Método de Proyectos (visto en Diseño Curricular) establece las directrices legislativas y constructivas formales para diseñar y fabricar prototipos en el taller. Por el contrario, la Gamificación (estudiada en Didáctica) es una técnica puramente motivacional e independiente que utiliza mecánicas lúdicas complementarias para sostener la curiosidad y cooperación del estudiante, sin alterar las fases de ingeniería.",
    relations: [
      {
        subjectId: "sub-dc",
        topicId: "top-dc-t6",
        perspectiveExplanation: "El Diseño Curricular define de manera rigurosa las fases técnicas del Método de Proyectos Tecnológico: detección del problema, búsqueda, diseño individual, planos, hoja de procesos, construcción física en zonas y memoria técnica.",
      },
      {
        subjectId: "sub-did",
        topicId: "top-did-t4",
        perspectiveExplanation: "La Didáctica introduce por separado el Aprendizaje Basado en Juegos (GBL) y la Gamificación como técnica de estímulo conductual, aplicando misiones secundarias y puntos de experiencia autónomos durante el desarrollo práctico.",
      },
      {
        subjectId: "sub-ii",
        topicId: "top-ii-t2",
        perspectiveExplanation: "El Diseño de prácticas fomenta la creatividad formativa aplicando brainstorming, analogías y la técnica de los seis sombreros de Bono ante retos del taller.",
      },
      {
        subjectId: "sub-comp",
        topicId: "top-comp-t3",
        perspectiveExplanation: "Complementos estudia las herramientas de autor concretas (como Genially o Canva) para maquetar infografías mecánicas o plantillas de juego e implantar de forma segura estas metodologías.",
      },
    ],
    aiAnalyzed: true,
    aiSynergySummary: "Es fundamental entender que el Método de Proyectos regula la secuencia técnica e ingenieril de fabricación, mientras que la Gamificación provee un andamiaje motivacional independiente. Al integrarlas en un mismo grupo de alumnos pero manteniéndolas conceptualmente separadas, el alumno aprende por un lado el rigor del diseño y planos (Método de Proyectos), y por otro lado se beneficia de las misiones e insignias (Gamificación) para mitigar la fatiga asociada a los procesos arduos de producción.",
  },
  {
    id: "con-3",
    name: "Diseño Instruccional Inclusivo y DUA en Prácticas Tecnológicas",
    description: "Aplicación de adaptaciones curriculares y tecnologías de apoyo de la especialidad integradas bajo los principios fundamentales del Diseño Universal de Aprendizaje.",
    tags: ["DUA", "Atención a la Diversidad", "TAD", "Inclusión"],
    overlapType: "complementary",
    overlapNatureExplanation: "ENFOQUES COMPLEMENTARIOS: El contenido técnico se coordina secuencialmente en la búsqueda de equidad sin solaparse. Diseño Curricular (DC) pauta las medidas de departamento y las adaptaciones formales de centro asociadas al expediente de necesidades ordinarias/extraordinarias. Didáctica (DID) provee los recursos interactivos, robótica y software de simulación para materializar la inclusión bajo el marco DUA en las clases reales.",
    relations: [
      {
        subjectId: "sub-dc",
        topicId: "top-dc-t7",
        perspectiveExplanation: "El Diseño Curricular establece por departamento las medidas ordinarias o extraordinarias de refuerzo, adaptaciones metodológicas y accesibilidad técnica.",
      },
      {
        subjectId: "sub-did",
        topicId: "top-did-t10",
        perspectiveExplanation: "La Didáctica implementa los 3 principios del DUA (múltiples formas de implicación, representación y acción), usando software de diseño 3D accesible y robots.",
      },
      {
        subjectId: "sub-ii",
        topicId: "top-ii-t4",
        perspectiveExplanation: "Los Paisajes de Aprendizaje proponen itinerarios personalizados de aula combinando las Inteligencias Múltiples de Gardner y niveles cognitivos.",
      },
      {
        subjectId: "sub-comp",
        topicId: "top-comp-t9",
        perspectiveExplanation: "Complementos analiza las barreras específicas de accesibilidad cognitiva o visual y pauta el uso técnico de lectores inmersivos de pantalla o subtitulados bajo el marco inclusivo del DUA.",
      },
    ],
    aiAnalyzed: true,
    aiSynergySummary: "La equidad defendida por la normativa general (DC) se materializa en el taller a través del DUA (DID). Al ofrecer simuladores virtuales, instrucciones con audiodescripción o códigos QR e impresión 3D como tecnologías de apoyo a la diversidad, eliminamos barreras de abstracción física y lógica para estudiantes con NEE (como TDAH, TEA o discalculia), sin mermar el rigor competencial.",
  },
  {
    id: "con-eval",
    name: "Sistemas Integrados de Evaluación y Calificación",
    description: "Traspaso del marco calificador y normativo (LOMLOE, ponderación de rúbricas) hacia las prácticas cotidianas de autoevaluación, coevaluación indirecta y portafolios de taller.",
    tags: ["Evaluación", "Calificación", "Evidencias", "Rúbricas"],
    overlapType: "identical_content",
    overlapNatureExplanation: "TEORÍA VS. PRÁCTICA: Mientras que Diseño Curricular (DC) formaliza los criterios de evaluación reglamentarios y los pondera porcentualmente por examen/situación, Didáctica (DID) se encarga de diseñar los diarios de aprendizaje, instrumentar las rúbricas de coevaluación e integrar el software didáctico diario.",
    relations: [
      {
        subjectId: "sub-dc",
        topicId: "top-dc-t7",
        perspectiveExplanation: "Establece los criterios de evaluación formales, la diferencia administrativa entre evaluar y calificar de forma ordinaria, y los planes personalizados de recuperación.",
      },
      {
        subjectId: "sub-did",
        topicId: "top-did-t9",
        perspectiveExplanation: "Diseña rúbricas didácticas reales para proyectos, cuestionarios reflexivos de autoevaluación y escalas de observación aplicadas inmediatamente en el taller.",
      },
      {
        subjectId: "sub-ii",
        topicId: "top-ii-t6",
        perspectiveExplanation: "La Evaluación formativa innovadora utiliza portafolios digitales (ePorfolios) y clasificación de evidencias de conocimiento y ejecución.",
      },
      {
        subjectId: "sub-comp",
        topicId: "top-comp-t8",
        perspectiveExplanation: "Complementos clasifica los instrumentos digitales específicos de recogida de información y evidencias (Kahoot, Quizizz, Socrative, etc.) y pauta el feedback e-learning inmediato.",
      },
    ],
    aiAnalyzed: true,
    aiSynergySummary: "Un profesor novel debe comprender que evaluar es guiar el progreso y calificar es registrar una nota administrativa. Al coordinar Diseño Curricular (que define los pesos porcentuales y criterios gubernamentales) con la Didáctica (que elabora rúbricas visuales y utiliza software de feedback inmediato como Additio/iDoceo), se evitan reclamaciones y se garantiza la transparencia formativa para los estudiantes y familias.",
  },
  {
    id: "con-comp",
    name: "Marco Competencial y Perfil de Salida en la Práctica",
    description: "Enlace entre los objetivos legislativos nacionales de etapa y especialidad (descriptores operativos STEM, competencias digitales) con la dinámica colaborativa diaria en el aula taller.",
    tags: ["Competencias", "Desempeños", "Perfil de Salida", "Trabajo Cooperativo"],
    overlapType: "different_focus",
    overlapNatureExplanation: "ENFOQUES COMPLEMENTARIOS: Diseño Curricular (DC) pauta formalmente cómo cada Unidad o Situación de Aprendizaje tributa a las Competencias Clave ministeriales. Didáctica (DID) aporta la metodología de grupos interactivos cooperativos y normas de roles para que la competencia social y personal ocurra de forma natural.",
    relations: [
      {
        subjectId: "sub-dc",
        topicId: "top-dc-t4",
        perspectiveExplanation: "Contiene la definición jurídica de los descriptores operativos del perfil de salida del estudiante (competencia STEM, digital y personal).",
      },
      {
        subjectId: "sub-did",
        topicId: "top-did-t3",
        perspectiveExplanation: "Define la estructura interna del trabajo en equipo, reparto de roles en el taller (coordinador, secretario, portavoz) y el cono de aprendizaje activo.",
      },
      {
        subjectId: "sub-ii",
        topicId: "top-ii-t1",
        perspectiveExplanation: "El programa TEI (Tutoría Entre Iguales) estructura innovadoramente la convivencia, la empatía y la coevaluación de competencias relacionales.",
      },
      {
        subjectId: "sub-comp",
        topicId: "top-comp-t1",
        perspectiveExplanation: "Complementos introduce y pauta las seis áreas y niveles de progresión de la Competencia Digital Docente propuestas por el marco de referencia europeo (DigCompEdu / INTEF).",
      },
    ],
    aiAnalyzed: true,
    aiSynergySummary: "Bajo la LOMLOE, el alumnado no aprueba por memorizar, sino por demostrar desempeños complejos (competencias). Al alinear la definición normativa de competencias de la especialidad (DC) con métodos estructurados de aprendizaje cooperativo guiado (DID), el maestro novel asegura que cada estudiante desarrolle no solo destrezas técnicas individuales sino habilidades interpersonales y de autogobierno esenciales para su futuro laboral.",
  },
  {
    id: "con-metod",
    name: "Sinergia Multimetodológica y Aprendizaje Activo",
    description: "Integración articulada de múltiples metodologías inductivas de aula (Flipped Classroom, ABP de ingeniería, Aprendizaje por Retos, Design Thinking y marcos de gestión ágil como Scrum con roles cooperativos asignados) con la planificación formal del currículo LOMLOE.",
    tags: ["ABP / ABR", "Cooperativo & Scrum", "Flipped Classroom", "Design Thinking", "Roles de Taller"],
    overlapType: "theory_vs_practice",
    overlapNatureExplanation: "NORMATIVA CURRICULAR VS. PRÁCTICA DOCENTE MULTIMETODOLÓGICA: Diseño Curricular (DC) prescribe y pauta temporalmente la metodología general de proyectos de especialidad en el aula-taller dentro de la situación de aprendizaje. Didáctica (DID) dota al profesor de la combinación sincrónica de metodologías activas complementarias: aula invertida (Flipped) para transferir teoría, Scrum para gobernar el cooperativo estructurado con roles asignados y Design Thinking para catalizar el codiseño del prototipo escolar.",
    relations: [
      {
        subjectId: "sub-dc",
        topicId: "top-dc-t6",
        perspectiveExplanation: "Describe la planificación e instrumentación temporal del método de proyectos (diseño técnico de hardware/software, memorias, presupuestos y normas de seguridad) en el aula taller.",
      },
      {
        subjectId: "sub-did",
        topicId: "top-did-t5",
        perspectiveExplanation: "Despliega la combinación táctica de múltiples metodologías docentes a la vez (Aula Invertida para asimilar teoría en casa, cooperativo con roles especializados de ingeniería en clase, y Scrum y tableros Kanban para estructurar las fases de codiseño del prototipo físico).",
      },
      {
        subjectId: "sub-ii",
        topicId: "top-ii-t3",
        perspectiveExplanation: "La planificación e instrumentación del proyecto se evalúa mediante rúbricas del Decálogo de la Fundación Telefónica para medir el cambio.",
      },
      {
        subjectId: "sub-comp",
        topicId: "top-comp-t6",
        perspectiveExplanation: "Complementos define teórica y metodológicamente los modelos combinados b-learning y de aprendizaje móvil m-learning, garantizando que el uso del móvil tenga un propósito didáctico estructurado.",
      },
    ],
    aiAnalyzed: true,
    aiSynergySummary: "La planificación estricta del proyecto tecnológico en el currículo (DC) se optimiza si combinamos simultáneamente múltiples metodologías pedagógicas complementarias (DID). Usar el modelo de Aula Invertida para que los conceptos de electricidad, electrónica o algoritmia se asimilen autónomamente en casa permite que el 100% de la hora lectiva se destine a la práctica de aula taller. Además, organizar la clase presencial bajo estructuras de aprendizaje cooperativo con asignación de roles especializados (directora técnica, encargada de materiales, jefa de seguridad) guiadas por marcos de gestión ágil como Scrum (pizarras con tareas pendientes, en curso, finalizadas) dota al estudiante del realismo funcional de una oficina técnica o fábrica real, transformando el proyecto tecnológico de una simple tarea escolar a una experiencia integradora y altamente motivadora.",
  },
  {
    id: "con-recurs",
    name: "Recursos Tecnológicos, Simuladores y Espacios de Aprendizaje",
    description: "Coordinación entre la dotación prevista o licencias en la programación de departamento (simulación por computadora, CAD) con la gestión física y de seguridad del aula taller y recursos reales de robótica/impresión 3D.",
    tags: ["Simuladores", "Robótica", "Normas 5S", "Aula Taller"],
    overlapType: "complementary",
    overlapNatureExplanation: "ENFOQUE COMPLEMENTARIO: El Diseño Curricular (DC) dictamina los presupuestos, inventario e infraestructura del taller de informática y prevención. La Didáctica (DID) convierte el aula en un taller con metodologías de orden industrial (las 5S) y exprime didácticamente las impresoras 3D, el software CAD y la robótica física.",
    relations: [
      {
        subjectId: "sub-dc",
        topicId: "top-dc-t6",
        perspectiveExplanation: "Organiza la distribución de espacios en el taller (zonas de herramientas, diseño, almacenamiento) e introduce software simulador de circuitos y CAD.",
      },
      {
        subjectId: "sub-did",
        topicId: "top-did-t7",
        perspectiveExplanation: "Aborda la didáctica de la prevención y el orden del taller secundando la metodología de las 5S industriales, complementando con simuladores de robótica e impresión aditiva.",
      },
      {
        subjectId: "sub-ii",
        topicId: "top-ii-t5",
        perspectiveExplanation: "La alfabetización digital aborda dimensiones instrumentales de la Web 3.0, el uso reflexivo de la IA generativa y la gestión ágil Kanban.",
      },
      {
        subjectId: "sub-comp",
        topicId: "top-comp-t5",
        perspectiveExplanation: "Complementos garantiza el uso ético y legal de los recursos del laboratorio, aplicando rigurosamente el RGPD para menores y asegurando la ergonomía y prevención de riesgos físicos habituales.",
      },
    ],
    aiAnalyzed: true,
    aiSynergySummary: "Este nexo capacita al docente novel para diseñar experiencias inmersivas y seguras. Planificar el uso de herramientas de simulación digital (DC) permite al alumnado equivocarse y testear hipótesis de programación o cableado sin riesgos de dañar equipos costosos o sufrir accidentes formativos. Luego, la didáctica del taller bajo la metodología industrial japonesa de las 5S (DID) prepara a los dicentes para una manipulación impecable de la robótica real e impresoras 3D, integrando disciplina virtual y física.",
  },
];
