export type CyclePhaseId = 'menstrual' | 'folicular' | 'ovulatoria' | 'lutea';
export type UserRole = 'patient' | 'nutritionist';
export type PatientSection =
  | 'inicio'
  | 'plano'
  | 'saude'
  | 'exames'
  | 'biblioteca'
  | 'consultas';

export type GuideCategory =
  | 'Todos'
  | 'Receitas'
  | 'Rótulos'
  | 'Restaurantes'
  | 'Intestino';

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
  shopping?: ShoppingEntry[];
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

export interface MealPlanRecord {
  id?: string;
  userId?: string;
  title: string;
  phaseFocus: string;
  notes: string;
  meals: MealItem[];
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

export interface SymptomField {
  id: keyof SymptomScores;
  label: string;
  type: 'pain' | 'positive';
  scale: [string, string, string, string];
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
  date: string;
  label: string;
  discomfort: number;
  energy: number;
  waterMl?: number;
  note?: string;
}

export interface PreConsultChecks {
  exames: boolean;
  duvidas: boolean;
  diario: boolean;
}

export interface AnamnesisData {
  // Bloco 1: Histórico & Objetivos
  age: string;
  occupation: string;
  main_complaint: string;
  goal_90_days: string;
  conditions: string[];
  family_history: string;

  // Bloco 2: Saúde Hormonal & Ciclo Menstrual
  menstruates: string;
  contraceptive_method: string;
  cycle_duration_days: string;
  flow_duration_days: string;
  flow_intensity: string;
  cramp_intensity: string;
  pms_symptoms: string[];
  hormonal_diagnoses_notes: string;

  // Bloco 3: Saúde Intestinal & Digestiva
  bowel_frequency: string;
  bristol_scale: string;
  digestive_symptoms: string[];
  trigger_foods: string;

  // Bloco 4: Rotina Alimentar & Hidratação
  wake_sleep_schedule: string;
  meals_per_day: string;
  cooking_routine: string;
  typical_day_food: string;
  craving_peak_time: string;
  food_relationship: string;
  water_habit: string;
  caffeine_alcohol: string;
  allergies: string;
  food_preferences: string;

  // Bloco 5: Sono, Estresse, Movimento & Medicações
  sleep_hours: string;
  sleep_quality: string;
  stress_level: string;
  physical_activity: string;
  medications: string;
  supplements_in_use: string;
  surgeries_and_notes: string;
  routine_notes: string;
}

export interface AppointmentItem {
  id: string;
  patient_id: string | null;
  patient_name?: string;
  patient_phone?: string | null;
  patient_email?: string | null;
  guest_name?: string;
  guest_phone?: string;
  guest_email?: string;
  anamnesis_token?: string;
  anamnesis_submitted_at?: string | null;
  title: string;
  scheduled_date: string;
  scheduled_time: string;
  modality: 'On-line' | 'Presencial';
  status: 'agendada' | 'confirmada' | 'realizada' | 'remarcada' | 'cancelada';
  meeting_url: string;
  summary_notes: string;
}

export interface ClinicalNote {
  id: string;
  patient_id: string;
  author_id: string;
  title: string;
  content: string;
  created_at: string;
}

export interface PatientInvite {
  id: string;
  full_name: string;
  email: string | null;
  phone: string | null;
  plan_type: string;
  focus_tags: string[];
  cycle_objective: string;
  status: 'pendente' | 'aceito';
  created_at: string;
}

export interface PreConsultAnamnesis {
  id: string;
  patient_id: string | null;
  patient_name: string;
  patient_email: string | null;
  patient_phone: string | null;
  consult_date: string;
  anamnesis: AnamnesisData;
  completion_pct: number;
  status: 'nova' | 'lida' | 'revisada';
  created_at: string;
  updated_at: string;
}

export interface PatientProfileData {
  id?: string;
  role: UserRole;
  fullName: string;
  email?: string;
  phone?: string;
  status: 'ativa' | 'pausada' | 'alta';
  focusTags: string[];
  cycleDay: number;
  cycleLength: number;
  planType: string;
  cycleObjective: string;
  bioactiveFocus: string;
  nextConsultTitle: string;
  nextConsultDate: string;
  nextConsultTime: string;
  nextConsultMode: string;
  anamnesis: AnamnesisData;
}

export interface PatientAppState {
  profile: PatientProfileData;
  cyclePhase: CyclePhaseId;
  waterMl: number;
  waterGoalMl: number;
  routine: RoutineItem[];
  exams: LabExam[];
  mealPlan: MealPlanRecord;
  mealsDone: Record<string, boolean>;
  selectedOptions: Record<string, string>;
  shoppingChecked: Record<string, boolean>;
  todaySymptoms: SymptomScores;
  symptomNote: string;
  symptomLoggedToday: boolean;
  weeklyHistory: WeeklyPoint[];
  preConsultChecks: PreConsultChecks;
  appointments: AppointmentItem[];
}
