export type CyclePhaseId = 'menstrual' | 'folicular' | 'ovulatoria' | 'lutea';
export type UserRole = 'patient' | 'nutritionist';
export type TabId = 'hoje' | 'plano' | 'sintomas' | 'guia' | 'elen';
export type PlanSubTab = 'cardapio' | 'compras';
export type SymptomsSubTab = 'checkin' | 'exames';
export type GuideCategory = 'Todos' | 'Receitas' | 'Rótulos' | 'Restaurantes' | 'Intestino';

export interface CyclePhase {
  id: CyclePhaseId;
  short: string;
  name: string;
  days: string;
  themeClass: string;
  tag: string;
  hormones: string;
  focus: string;
  foods: string[];
  elenTip: string;
}

export interface ShoppingEntry {
  item: string;
  cat: string;
}

export interface MealOption {
  id: string;
  name: string;
  portion: string;
  shopping: ShoppingEntry[];
}

export interface MealSlot {
  slotId: string;
  options: MealOption[];
}

export interface MealItem {
  id: string;
  time: string;
  name: string;
  goal: string;
  slots: MealSlot[];
}

export interface SymptomField {
  id: keyof SymptomScores;
  label: string;
  type: 'pain' | 'positive';
  scale: [string, string, string, string];
}

export interface SymptomScores {
  colica: number;
  inchaco: number;
  pernas: number;
  doce: number;
  energia: number;
  sono: number;
  intestino: number;
}

export interface RoutineItem {
  id: string;
  time: string;
  title: string;
  desc: string;
  done: boolean;
  custom?: boolean;
  sortOrder?: number;
}

export interface LabExam {
  id: string;
  code?: string | null;
  name: string;
  category: string;
  value: number;
  unit: string;
  date: string;
  labRange: string;
  idealMin: number;
  idealMax: number;
  scaleMax: number;
  idealLabel: string;
  note: string;
}

export interface GuideSection {
  heading: string;
  items: string[];
}

export interface GuideItem {
  id: string;
  slug?: string;
  category: Exclude<GuideCategory, 'Todos'>;
  readTime: string;
  tag: string;
  title: string;
  summary: string;
  sections: GuideSection[];
  elenNote: string;
}

export interface WeeklyPoint {
  label: string;
  discomfort: number;
  energy: number;
}

export interface PreConsultChecks {
  exames: boolean;
  duvidas: boolean;
  diario: boolean;
}

export interface PatientProfileData {
  id?: string;
  role: UserRole;
  fullName: string;
  email?: string;
  planType: string;
  cycleObjective: string;
  bioactiveFocus: string;
  nextConsultTitle: string;
  nextConsultDate: string;
  nextConsultTime: string;
  nextConsultMode: string;
}

export interface AppState {
  profile: PatientProfileData;
  activeTab: TabId;
  planSubTab: PlanSubTab;
  symptomsSubTab: SymptomsSubTab;
  guideCategory: GuideCategory;
  cyclePhase: CyclePhaseId;
  waterMl: number;
  waterGoalMl: number;
  routine: RoutineItem[];
  exams: LabExam[];
  expandedExamId: string | null;
  mealsDone: Record<string, boolean>;
  selectedOptions: Record<string, string>;
  shoppingChecked: Record<string, boolean>;
  todaySymptoms: SymptomScores;
  symptomNote: string;
  symptomLoggedToday: boolean;
  weeklyHistory: WeeklyPoint[];
  preConsultChecks: PreConsultChecks;
}
