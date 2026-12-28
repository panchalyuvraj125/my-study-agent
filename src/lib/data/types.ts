export type DayOfWeek = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";

export type TaskCategory = "class" | "study" | "habit" | "commute";

export interface TimetableSlot {
  id: string;
  day: DayOfWeek;
  startTime: string; // 24h "HH:MM"
  endTime: string;   // 24h "HH:MM"
  title: string;
  category: TaskCategory;
  subjectId?: string;
  isBadDayMinimum?: boolean;
  loseIfSkipped: string;
  suggestedFreeSlot?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface WorkedExample {
  problem: string;
  steps: string[];
  answer: string;
}

export interface SyllabusUnit {
  id: string;
  unitNumber: number;
  title: string;
  notes: string[];
  formulas: string[];
  workedExample: WorkedExample;
  quiz: QuizQuestion[];
}

export interface Subject {
  id: string;
  name: string;
  shortName: string;
  kind: "theory" | "lab";
  isAssumedEditable?: boolean;
  videoUrl: string;
  videoLabel: string;
  bookSuggestion: string;
  marksBreakdown: string;
  units: SyllabusUnit[];
}

export interface DsaProblem {
  id: string;
  title: string;
  difficulty: "Easy" | "Medium";
  hint1: string;
  hint2: string;
  solutionSummary: string;
  pythonCode: string;
  practiceUrl: string;
}

export interface DsaWeek {
  id: string;
  weekLabel: string;
  title: string;
  lessonPoints: string[];
  problems: DsaProblem[];
}

export interface ExamEntry {
  id: string;
  subjectId: string;
  subjectName: string;
  examType: "CA" | "Mid-Sem" | "End-Sem";
  date: string; // YYYY-MM-DD or ""
}

export interface QuizAttempt {
  unitId: string;
  subjectId: string;
  score: number;
  total: number;
  date: string; // YYYY-MM-DD
}

export interface DsaProgress {
  solvedDate: string; // YYYY-MM-DD
  revisedCount: number;
  lastRevisedDate?: string;
}

export interface ProfileConfig {
  name: string;
  program: string;
  semester: string;
  batch: string;
  startDate: string;
  timezone: string;
  targetSgpa: string;
  previousSgpa: string;
  wakeTime: string;
  sleepTime: string;
}

export interface AppState {
  version: number;
  firstUseDate: string; // YYYY-MM-DD
  theme: "dark" | "light";
  ticksByDate: Record<string, Record<string, boolean>>;
  quizAttempts: Record<string, QuizAttempt>;
  dsaProgress: Record<string, DsaProgress>;
  examDates: ExamEntry[];
  customTimetable?: TimetableSlot[];
  customSubjectUnits?: Record<string, { title: string; notes: string[] }[]>;
  lastSyllabusReminderDate?: string;
  daaEquitySyllabusConfirmed?: boolean;
  dismissed10PmDate?: string;
}
