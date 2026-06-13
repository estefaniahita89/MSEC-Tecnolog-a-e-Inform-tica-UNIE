export interface Subject {
  id: string;
  name: string;
  code: string;
  description: string;
  color: {
    bg: string;
    border: string;
    text: string;
    accent: string;
    glow: string;
  };
  iconName: string;
}

export interface Topic {
  id: string;
  subjectId: string;
  code: string; // e.g., T1, T2
  title: string;
  description: string;
  subtopics: string[];
  perspective: string; // How this specific subject teaches/confronts this topic
  esoAnalysis?: string;
  fpAnalysis?: string;
  appliedExamples?: string;
}

export interface RelationMapping {
  subjectId: string;
  topicId: string;
  perspectiveExplanation: string; // Dynamic or manual explanation of how it links
}

export interface TransversalConcept {
  id: string;
  name: string;
  description: string;
  tags: string[];
  relations: RelationMapping[];
  aiAnalyzed?: boolean;
  aiSynergySummary?: string;
  aiQuizQuestions?: QuizQuestion[];
  overlapType?: "identical_content" | "different_focus" | "theory_vs_practice" | "complementary";
  overlapNatureExplanation?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface StudySession {
  conceptId: string;
  score?: number;
  completedAt: string;
}

export interface SyllabusState {
  subjects: Subject[];
  topics: Topic[];
  concepts: TransversalConcept[];
  notes: Record<string, string>; // conceptId -> notes content
}
