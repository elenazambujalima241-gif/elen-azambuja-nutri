'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ClipboardList,
  Copy,
  FileText,
  LayoutDashboard,
  LogOut,
  MessageCircle,
  Pill,
  Search,
  Settings,
  ShieldCheck,
  Stethoscope,
  Trash2,
  UserPlus,
  Users,
  Utensils,
  X,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import {
  CLINICAL_CONDITIONS,
  CYCLE_PHASES,
  DEFAULT_ANAMNESIS,
  evaluateExamStatus,
  EXAM_TEMPLATES,
  formatISODateToBR,
  formatLiters,
  MEAL_CATALOG,
  SUPPLEMENT_TEMPLATES,
  todayBRDate,
  todayISODate,
  WHATSAPP_DISPLAY,
} from '@/lib/brand';
import type {
  AnamnesisData,
  AppointmentItem,
  ClinicalNote,
  CyclePhaseId,
  GuideItem,
  LabExam,
  MealItem,
  MealPlanRecord,
  PatientInvite,
  PreConsultAnamnesis,
  RoutineItem,
} from '@/lib/types';
import { MonogramEA, OfficialLogoEA } from '@/components/Monogram';
import { MealPlanBuilder } from '@/components/admin/MealPlanBuilder';
import { AnamnesisSummary } from '@/components/admin/AnamnesisSummary';
import { PreConsultInbox } from '@/components/admin/PreConsultInbox';

type AdminSection =
  | 'dashboard'
  | 'preconsultas'
  | 'pacientes'
  | 'agenda'
  | 'biblioteca'
  | 'config';

type PatientRecordTab =
  | 'resumo'
  | 'plano'
  | 'suplementos'
  | 'exames'
  | 'evolucao'
  | 'consultas';

interface PatientRow {
  id: string;
  role: 'patient' | 'nutritionist';
  full_name: string;
  email: string | null;
  phone: string | null;
  status: 'ativa' | 'pausada' | 'alta';
  focus_tags: string[];
  cycle_phase: CyclePhaseId;
  cycle_day: number;
  water_goal_ml: number;
  plan_type: string;
  cycle_objective: string;
  bioactive_focus: string;
  next_consult_title: string;
  next_consult_date: string;
  next_consult_time: string;
  next_consult_mode: string;
  anamnesis: AnamnesisData;
  created_at: string;
}

interface DailyLogRow {
  log_date: string;
  cycle_phase: CyclePhaseId;
  water_ml: number;
  discomfort_score: number;
  energy_score: number;
  symptom_note: string;
  symptom_logged: boolean;
}

export function AdminPortal() {
  const [loading, setLoading] = useState(true);
  const [sessionUid, setSessionUid] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [isNutri, setIsNutri] = useState(false);

  // Embedded login/activation state if not yet authenticated as nutritionist
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [authName, setAuthName] = useState('Elen Azambuja');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [clinicCode, setClinicCode] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  // Navigation
  const [section, setSection] = useState<AdminSection>('dashboard');
  const [recordTab, setRecordTab] = useState<PatientRecordTab>('resumo');

  // Global Data
  const [patients, setPatients] = useState<PatientRow[]>([]);
  const [invites, setInvites] = useState<PatientInvite[]>([]);
  const [preConsults, setPreConsults] = useState<PreConsultAnamnesis[]>([]);
  const [allAppointments, setAllAppointments] = useState<AppointmentItem[]>([]);
  const [allExamsCount, setAllExamsCount] = useState({ total: 0, attention: 0 });
  const [recentCheckinsCount, setRecentCheckinsCount] = useState(0);
  const [guides, setGuides] = useState<GuideItem[]>([]);

  // Patient Selection & Detail
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<
    'todas' | 'ativa' | 'pausada' | 'alta'
  >('todas');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selRoutine, setSelRoutine] = useState<RoutineItem[]>([]);
  const [selExams, setSelExams] = useState<LabExam[]>([]);
  const [selLogs, setSelLogs] = useState<DailyLogRow[]>([]);
  const [selNotes, setSelNotes] = useState<ClinicalNote[]>([]);
  const [selAppointments, setSelAppointments] = useState<AppointmentItem[]>([]);
  const [selMealPlan, setSelMealPlan] = useState<MealPlanRecord>({
    title: 'Plano Alimentar Anti-inflamatório',
    phaseFocus: 'Adaptação por Fases do Ciclo',
    notes:
      'Priorize mastigação consciente, ordem inteligente do prato e substituições livres — sem contagem de calorias.',
    meals: MEAL_CATALOG,
  });

  // Editable patient profile state
  const [editStatus, setEditStatus] = useState<'ativa' | 'pausada' | 'alta'>(
    'ativa'
  );
  const [editPlanType, setEditPlanType] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editWaterGoal, setEditWaterGoal] = useState('2250');
  const [editObjective, setEditObjective] = useState('');
  const [editBioactive, setEditBioactive] = useState('');
  const [editFocusTags, setEditFocusTags] = useState<string[]>([]);

  // Private Clinical Note form
  const [noteTitle, setNoteTitle] = useState('Evolução de Consulta');
  const [noteContent, setNoteContent] = useState('');

  // Add Supplement form
  const [routTime, setRoutTime] = useState('10h00');
  const [routTitle, setRoutTitle] = useState('');
  const [routDesc, setRoutDesc] = useState('');

  // Add / Edit Exam form
  const [newExamTemplate, setNewExamTemplate] = useState('ferritina');
  const [newExamVal, setNewExamVal] = useState('');
  const [newExamDate, setNewExamDate] = useState('');
  const [newExamNote, setNewExamNote] = useState('');
  const [editingExamId, setEditingExamId] = useState<string | null>(null);
  const [editExamVal, setEditExamVal] = useState('');
  const [editExamNote, setEditExamNote] = useState('');

  // Add Appointment form (suporta Nova Cliente ou Paciente já cadastrada)
  const [apptMode, setApptMode] = useState<'guest' | 'patient'>('guest');
  const [apptPatientId, setApptPatientId] = useState('');
  const [apptGuestName, setApptGuestName] = useState('');
  const [apptGuestPhone, setApptGuestPhone] = useState('');
  const [apptGuestEmail, setApptGuestEmail] = useState('');
  const [apptTitle, setApptTitle] = useState('Primeira Consulta Nutricional');
  const [apptDate, setApptDate] = useState('');
  const [apptTime, setApptTime] = useState('14:30');
  const [apptModality, setApptModality] = useState<'On-line' | 'Presencial'>(
    'On-line'
  );
  const [apptUrl, setApptUrl] = useState('');
  const [apptNotes, setApptNotes] = useState('');
  const [lastGeneratedAppt, setLastGeneratedAppt] =
    useState<AppointmentItem | null>(null);

  // Invite Patient Modal
  const [inviteModalOpen, setInviteModalOpen] = useState(false);
  const [invName, setInvName] = useState('');
  const [invEmail, setInvEmail] = useState('');
  const [invPhone, setInvPhone] = useState('');
  const [invPlan, setInvPlan] = useState('Plano Trimestral Ativo');
  const [invObjective, setInvObjective] = useState(
    'Reduzir inflamação, regular o ciclo menstrual e recuperar energia com leveza.'
  );
  const [invTags, setInvTags] = useState<string[]>([
    'Endometriose',
    'Ciclo Menstrual',
  ]);

  // Guide CMS form
  const [editingGuideId, setEditingGuideId] = useState<string | null>(null);
  const [gCategory, setGCategory] =
    useState<GuideItem['category']>('Receitas');
  const [gTag, setGTag] = useState('');
  const [gTitle, setGTitle] = useState('');
  const [gSummary, setGSummary] = useState('');
  const [gItemsText, setGItemsText] = useState('');
  const [gElenNote, setGElenNote] = useState('');

  // Toast
  const [toast, setToast] = useState<string | null>(null);
  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  }, []);

  const loadPatientDetail = useCallback(async (patient: PatientRow) => {
    const supabase = createClient();
    setSelectedId(patient.id);
    setEditStatus(patient.status || 'ativa');
    setEditPlanType(patient.plan_type || 'Plano Trimestral Ativo');
    setEditPhone(patient.phone || '');
    setEditWaterGoal(String(patient.water_goal_ml || 2250));
    setEditObjective(patient.cycle_objective || '');
    setEditBioactive(patient.bioactive_focus || '');
    setEditFocusTags(
      Array.isArray(patient.focus_tags) ? patient.focus_tags : []
    );
    setEditingExamId(null);

    const [routRes, examRes, logRes, noteRes, apptRes, planRes] =
      await Promise.all([
        supabase
          .from('routine_items')
          .select('*')
          .eq('user_id', patient.id)
          .order('sort_order', { ascending: true }),
        supabase
          .from('lab_exams')
          .select('*')
          .eq('user_id', patient.id)
          .order('created_at', { ascending: false }),
        supabase
          .from('daily_logs')
          .select('*')
          .eq('user_id', patient.id)
          .order('log_date', { ascending: false })
          .limit(14),
        supabase
          .from('clinical_notes')
          .select('*')
          .eq('patient_id', patient.id)
          .order('created_at', { ascending: false }),
        supabase
          .from('appointments')
          .select('*')
          .eq('patient_id', patient.id)
          .order('scheduled_date', { ascending: true }),
        supabase
          .from('meal_plans')
          .select('*')
          .eq('user_id', patient.id)
          .eq('is_active', true)
          .order('updated_at', { ascending: false })
          .limit(1)
          .maybeSingle(),
      ]);

    setSelRoutine(
      (routRes.data || []).map((r) => ({
        id: r.id,
        time: r.time_label,
        title: r.title,
        desc: r.description,
        done: Boolean(r.is_done),
        custom: Boolean(r.is_custom),
      }))
    );
    setSelExams(
      (examRes.data || []).map((e) => ({
        id: e.id,
        code: e.code,
        name: e.name,
        category: e.category,
        value: Number(e.value),
        unit: e.unit,
        date: e.collected_date,
        labRange: e.lab_range,
        idealMin: Number(e.ideal_min),
        idealMax: Number(e.ideal_max),
        scaleMax: Number(e.scale_max),
        idealLabel: e.ideal_label,
        note: e.clinical_note,
      }))
    );
    setSelLogs((logRes.data as DailyLogRow[]) || []);
    setSelNotes((noteRes.data as ClinicalNote[]) || []);
    setSelAppointments((apptRes.data as AppointmentItem[]) || []);

    const pData = planRes.data;
    setSelMealPlan({
      id: pData?.id,
      userId: patient.id,
      title: pData?.title || 'Plano Alimentar Anti-inflamatório',
      phaseFocus: pData?.phase_focus || 'Adaptação por Fases do Ciclo',
      notes:
        pData?.notes ||
        'Priorize mastigação consciente, ordem inteligente do prato e substituições livres — sem contagem de calorias.',
      meals:
        pData && Array.isArray(pData.meals) && pData.meals.length > 0
          ? (pData.meals as MealItem[])
          : MEAL_CATALOG,
    });
  }, []);

  const loadWorkspace = useCallback(async () => {
    const supabase = createClient();
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session?.user) {
      setSessionUid(null);
      setIsNutri(false);
      setLoading(false);
      return;
    }

    setSessionUid(session.user.id);
    setUserEmail(session.user.email ?? null);

    const { data: me } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', session.user.id)
      .maybeSingle();

    if (me?.role !== 'nutritionist') {
      setIsNutri(false);
      setLoading(false);
      return;
    }

    setIsNutri(true);

    const [profRes, invRes, preRes, apptRes, examRes, logRes, guideRes] =
      await Promise.all([
        supabase
          .from('profiles')
          .select('*')
          .order('created_at', { ascending: false }),
        supabase
          .from('patient_invites')
          .select('*')
          .order('created_at', { ascending: false }),
        supabase
          .from('pre_consult_anamneses')
          .select('*')
          .order('created_at', { ascending: false }),
        supabase
          .from('appointments')
          .select('*')
          .order('scheduled_date', { ascending: true }),
        supabase.from('lab_exams').select('value, ideal_min, ideal_max'),
        supabase
          .from('daily_logs')
          .select('id')
          .eq('symptom_logged', true),
        supabase
          .from('guides')
          .select('*')
          .order('sort_order', { ascending: true }),
      ]);

    const pList = ((profRes.data as PatientRow[]) || []).map((p) => ({
      ...p,
      anamnesis: { ...DEFAULT_ANAMNESIS, ...(p.anamnesis || {}) },
    }));
    setPatients(pList);
    setInvites((invRes.data as PatientInvite[]) || []);
    setPreConsults(
      ((preRes.data as PreConsultAnamnesis[]) || []).map((pc) => ({
        ...pc,
        anamnesis: { ...DEFAULT_ANAMNESIS, ...(pc.anamnesis || {}) },
      }))
    );

    const nameMap = new Map(pList.map((p) => [p.id, p]));
    setAllAppointments(
      ((apptRes.data as AppointmentItem[]) || []).map((a) => {
        const linked = a.patient_id ? nameMap.get(a.patient_id) : undefined;
        return {
          ...a,
          patient_name: linked?.full_name || a.guest_name || 'Cliente',
          patient_phone: linked?.phone || a.guest_phone || null,
          patient_email: linked?.email || a.guest_email || null,
        };
      })
    );

    const examsRaw = examRes.data || [];
    const attentionCount = examsRaw.filter(
      (e) => Number(e.value) < Number(e.ideal_min) || Number(e.value) > Number(e.ideal_max)
    ).length;
    setAllExamsCount({ total: examsRaw.length, attention: attentionCount });
    setRecentCheckinsCount((logRes.data || []).length);

    setGuides(
      (guideRes.data || []).map((g) => ({
        id: g.id,
        slug: g.slug,
        category: g.category,
        readTime: g.read_time,
        tag: g.tag,
        title: g.title,
        summary: g.summary,
        sections: g.sections || [],
        elenNote: g.elen_note,
      }))
    );

    if (pList.length > 0) {
      setApptPatientId(pList[0].id);
      await loadPatientDetail(pList[0]);
    }

    setLoading(false);
  }, [loadPatientDetail]);

  useEffect(() => {
    let active = true;
    async function init() {
      setNewExamDate(todayBRDate());
      setApptDate(todayISODate());
      if (active) await loadWorkspace();
    }
    void init();
    return () => {
      active = false;
    };
  }, [loadWorkspace]);

  // Embedded Admin Auth & Activation
  const handleAdminAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthNotice(null);
    setAuthLoading(true);
    const supabase = createClient();

    try {
      let uid = sessionUid;

      if (!uid) {
        if (authMode === 'login') {
          const { data, error } = await supabase.auth.signInWithPassword({
            email: authEmail.trim(),
            password: authPassword,
          });
          if (error) {
            setAuthError(
              error.message.includes('Invalid login credentials')
                ? 'E-mail ou senha incorretos.'
                : error.message
            );
            setAuthLoading(false);
            return;
          }
          uid = data.user?.id ?? null;
        } else {
          const { data, error } = await supabase.auth.signUp({
            email: authEmail.trim(),
            password: authPassword,
            options: { data: { full_name: authName.trim() || 'Elen Azambuja' } },
          });
          if (error) {
            setAuthError(error.message);
            setAuthLoading(false);
            return;
          }
          if (!data.session) {
            setAuthNotice(
              'Conta criada! Confirme o link enviado ao seu e-mail e depois faça login abaixo com o código da clínica.'
            );
            setAuthMode('login');
            setAuthLoading(false);
            return;
          }
          uid = data.user?.id ?? null;
        }
      }

      if (uid) {
        const { data: prof } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', uid)
          .maybeSingle();

        if (prof?.role !== 'nutritionist') {
          if (!clinicCode.trim()) {
            setAuthError(
              'Informe o código da clínica (ELEN-NUTRI-2027) para liberar o Painel Admin na sua conta.'
            );
            setAuthLoading(false);
            return;
          }
          const { error: actErr } = await supabase
            .from('nutritionist_activations')
            .insert({ user_id: uid, submitted_code: clinicCode.trim() });

          if (actErr) {
            setAuthError('Código da clínica inválido.');
            setAuthLoading(false);
            return;
          }
        }
        await loadWorkspace();
      }
    } catch {
      setAuthError('Erro ao conectar ao servidor.');
    } finally {
      setAuthLoading(false);
    }
  };

  // --- PATIENT MANAGEMENT HANDLERS ---
  const selectedPatient = patients.find((p) => p.id === selectedId) || null;

  const filteredPatients = patients.filter((p) => {
    const matchStatus = statusFilter === 'todas' || p.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchQ =
      !q ||
      p.full_name.toLowerCase().includes(q) ||
      (p.email || '').toLowerCase().includes(q);
    return matchStatus && matchQ;
  });

  const handleSavePatientSummary = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatient) return;
    const supabase = createClient();
    const waterGoal = Math.max(
      1000,
      Math.min(4500, Number(editWaterGoal) || 2250)
    );

    const { error } = await supabase
      .from('profiles')
      .update({
        status: editStatus,
        plan_type: editPlanType.trim() || 'Plano Trimestral Ativo',
        phone: editPhone.trim() || null,
        water_goal_ml: waterGoal,
        cycle_objective: editObjective.trim(),
        bioactive_focus: editBioactive.trim(),
        focus_tags: editFocusTags,
      })
      .eq('id', selectedPatient.id);

    if (error) {
      showToast('Erro ao atualizar prontuário.');
      return;
    }

    setPatients((prev) =>
      prev.map((p) =>
        p.id === selectedPatient.id
          ? {
              ...p,
              status: editStatus,
              plan_type: editPlanType,
              phone: editPhone,
              water_goal_ml: waterGoal,
              cycle_objective: editObjective,
              bioactive_focus: editBioactive,
              focus_tags: editFocusTags,
            }
          : p
      )
    );
    showToast(`Prontuário de ${selectedPatient.full_name} atualizado!`);
  };

  const handleAddClinicalNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatient || !sessionUid || !noteContent.trim()) return;
    const supabase = createClient();
    const { data, error } = await supabase
      .from('clinical_notes')
      .insert({
        patient_id: selectedPatient.id,
        author_id: sessionUid,
        title: noteTitle.trim() || 'Evolução Clínica',
        content: noteContent.trim(),
      })
      .select()
      .single();

    if (error || !data) {
      showToast('Erro ao salvar anotação clínica.');
      return;
    }
    setSelNotes((prev) => [data as ClinicalNote, ...prev]);
    setNoteTitle('Evolução de Consulta');
    setNoteContent('');
    showToast('Nota privada salva no prontuário!');
  };

  const handleDeleteClinicalNote = async (id: string) => {
    const supabase = createClient();
    await supabase.from('clinical_notes').delete().eq('id', id);
    setSelNotes((prev) => prev.filter((n) => n.id !== id));
    showToast('Nota removida.');
  };

  const handleSaveMealPlan = async (plan: MealPlanRecord) => {
    if (!selectedPatient) return;
    const supabase = createClient();
    if (plan.id) {
      const { error } = await supabase
        .from('meal_plans')
        .update({
          title: plan.title,
          phase_focus: plan.phaseFocus,
          notes: plan.notes,
          meals: plan.meals,
        })
        .eq('id', plan.id);
      if (error) {
        showToast('Erro ao atualizar plano alimentar.');
        return;
      }
      setSelMealPlan(plan);
    } else {
      const { data, error } = await supabase
        .from('meal_plans')
        .insert({
          user_id: selectedPatient.id,
          title: plan.title,
          phase_focus: plan.phaseFocus,
          notes: plan.notes,
          meals: plan.meals,
          is_active: true,
        })
        .select()
        .single();
      if (error || !data) {
        showToast('Erro ao criar plano alimentar.');
        return;
      }
      setSelMealPlan({ ...plan, id: data.id });
    }
    showToast(
      `Plano alimentar publicado no portal de ${selectedPatient.full_name}!`
    );
  };

  const handleAddRoutineItem = async (
    time: string,
    title: string,
    desc: string
  ) => {
    if (!selectedPatient || !title.trim()) return;
    const supabase = createClient();
    const { data, error } = await supabase
      .from('routine_items')
      .insert({
        user_id: selectedPatient.id,
        time_label: time.trim() || '10h00',
        title: title.trim(),
        description: desc.trim() || 'Prescrição individualizada — Elen Azambuja',
        is_custom: true,
        sort_order: selRoutine.length + 1,
      })
      .select()
      .single();

    if (error || !data) {
      showToast('Erro ao adicionar suplemento.');
      return;
    }
    setSelRoutine((prev) => [
      ...prev,
      {
        id: data.id,
        time: data.time_label,
        title: data.title,
        desc: data.description,
        done: false,
        custom: true,
      },
    ]);
    setRoutTitle('');
    setRoutDesc('');
    showToast(`"${title}" adicionado ao protocolo!`);
  };

  const handleRemoveRoutineItem = async (id: string) => {
    const supabase = createClient();
    await supabase.from('routine_items').delete().eq('id', id);
    setSelRoutine((prev) => prev.filter((r) => r.id !== id));
    showToast('Item removido do protocolo.');
  };

  const handleAddExamFromTemplate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatient || newExamVal.trim() === '') return;
    const tpl =
      EXAM_TEMPLATES.find((t) => t.code === newExamTemplate) ||
      EXAM_TEMPLATES[0];
    const numVal = Number(newExamVal.replace(',', '.'));
    if (Number.isNaN(numVal)) return;

    const supabase = createClient();
    const { data, error } = await supabase
      .from('lab_exams')
      .insert({
        user_id: selectedPatient.id,
        code: tpl.code,
        name: tpl.name,
        category: tpl.category,
        value: numVal,
        unit: tpl.unit,
        collected_date: newExamDate.trim() || todayBRDate(),
        lab_range: tpl.labRange,
        ideal_min: tpl.idealMin,
        ideal_max: tpl.idealMax,
        scale_max: tpl.scaleMax,
        ideal_label: tpl.idealLabel,
        clinical_note: newExamNote.trim() || tpl.note,
      })
      .select()
      .single();

    if (error || !data) {
      showToast('Erro ao adicionar exame.');
      return;
    }

    setSelExams((prev) => [
      {
        id: data.id,
        code: data.code,
        name: data.name,
        category: data.category,
        value: Number(data.value),
        unit: data.unit,
        date: data.collected_date,
        labRange: data.lab_range,
        idealMin: Number(data.ideal_min),
        idealMax: Number(data.ideal_max),
        scaleMax: Number(data.scale_max),
        idealLabel: data.ideal_label,
        note: data.clinical_note,
      },
      ...prev,
    ]);
    setNewExamVal('');
    setNewExamNote('');
    showToast(`Exame "${tpl.name}" adicionado ao painel da paciente!`);
  };

  const handleUpdateExam = async (examId: string) => {
    const numVal = Number(editExamVal.replace(',', '.'));
    if (Number.isNaN(numVal)) return;
    const supabase = createClient();
    await supabase
      .from('lab_exams')
      .update({
        value: numVal,
        clinical_note: editExamNote.trim(),
        collected_date: todayBRDate(),
      })
      .eq('id', examId);

    setSelExams((prev) =>
      prev.map((e) =>
        e.id === examId
          ? { ...e, value: numVal, note: editExamNote.trim(), date: todayBRDate() }
          : e
      )
    );
    setEditingExamId(null);
    showToast('Exame e Olhar Clínico atualizados!');
  };

  const handleDeleteExam = async (examId: string) => {
    const supabase = createClient();
    await supabase.from('lab_exams').delete().eq('id', examId);
    setSelExams((prev) => prev.filter((e) => e.id !== examId));
    showToast('Exame removido.');
  };

  const buildAppointmentAnamnesisUrl = (appt: AppointmentItem) => {
    const origin =
      typeof window !== 'undefined'
        ? window.location.origin
        : 'https://elen-azambuja-nutri.vercel.app';
    const params = new URLSearchParams();
    if (appt.anamnesis_token) params.set('token', appt.anamnesis_token);
    const name = appt.patient_name || appt.guest_name || '';
    const phone = appt.patient_phone || appt.guest_phone || '';
    const email = appt.patient_email || appt.guest_email || '';
    const dateLabel = `${formatISODateToBR(appt.scheduled_date)}${
      appt.scheduled_time ? ` às ${appt.scheduled_time}` : ''
    }`;
    if (name.trim()) params.set('nome', name.trim());
    if (dateLabel.trim()) params.set('data', dateLabel.trim());
    if (phone.trim()) params.set('telefone', phone.trim());
    if (email.trim()) params.set('email', email.trim());
    return `${origin}/anamnese?${params.toString()}`;
  };

  const buildAppointmentWhatsAppUrl = (appt: AppointmentItem) => {
    const link = buildAppointmentAnamnesisUrl(appt);
    const name = appt.patient_name || appt.guest_name || '';
    const greeting = name.trim() ? `Olá, ${name.trim()}!` : 'Olá!';
    const dateLabel = `${formatISODateToBR(appt.scheduled_date)}${
      appt.scheduled_time ? ` às ${appt.scheduled_time}` : ''
    }`;
    const msg = `${greeting} Sua consulta (${appt.title} — ${appt.modality}) está confirmada para ${dateLabel}.\n\nPara que eu possa estudar o seu caso com atenção antes do nosso encontro, por favor preencha sua Anamnese Pré-Consulta neste link exclusivo (não precisa criar senha):\n\n${link}\n\nAssim que enviar, suas respostas chegam direto para mim com sigilo total. Até breve!`;
    const cleanPhone = (appt.patient_phone || appt.guest_phone || '').replace(
      /\D/g,
      ''
    );
    const waTarget = cleanPhone
      ? cleanPhone.startsWith('55')
        ? cleanPhone
        : `55${cleanPhone}`
      : '';
    return `https://wa.me/${waTarget}?text=${encodeURIComponent(msg)}`;
  };

  const handleCopyApptAnamnesisLink = async (appt: AppointmentItem) => {
    const url = buildAppointmentAnamnesisUrl(appt);
    try {
      await navigator.clipboard.writeText(url);
      showToast(
        `Link exclusivo de Anamnese de ${appt.patient_name || 'sua paciente'} copiado!`
      );
    } catch {
      showToast(url);
    }
  };

  const handleCreateAppointment = async (
    e: React.FormEvent,
    targetPatientId?: string
  ) => {
    e.preventDefault();
    const isGuest = !targetPatientId && apptMode === 'guest';
    const pid = isGuest ? null : targetPatientId || apptPatientId || selectedPatient?.id || null;

    if (isGuest && apptGuestName.trim().length < 2) {
      showToast('Informe o nome da cliente para agendar e gerar o link da anamnese.');
      return;
    }
    if (!isGuest && !pid) {
      showToast('Selecione uma paciente cadastrada ou alterne para "Nova Cliente".');
      return;
    }

    const supabase = createClient();

    const { data, error } = await supabase
      .from('appointments')
      .insert({
        patient_id: pid,
        guest_name: isGuest ? apptGuestName.trim() : '',
        guest_phone: isGuest ? apptGuestPhone.trim() : '',
        guest_email: isGuest ? apptGuestEmail.trim() : '',
        title:
          apptTitle.trim() ||
          (isGuest ? 'Primeira Consulta Nutricional' : 'Retorno Nutricional'),
        scheduled_date: apptDate,
        scheduled_time: apptTime.trim() || '14:30',
        modality: apptModality,
        status: 'agendada',
        meeting_url: apptUrl.trim(),
        summary_notes: apptNotes.trim(),
      })
      .select()
      .single();

    if (error || !data) {
      showToast('Erro ao agendar consulta.');
      return;
    }

    const pObj = pid ? patients.find((p) => p.id === pid) : undefined;
    const created: AppointmentItem = {
      ...(data as AppointmentItem),
      patient_name: pObj?.full_name || apptGuestName.trim() || 'Cliente',
      patient_phone: pObj?.phone || apptGuestPhone.trim() || null,
      patient_email: pObj?.email || apptGuestEmail.trim() || null,
    };

    setAllAppointments((prev) =>
      [...prev, created].sort((a, b) =>
        a.scheduled_date.localeCompare(b.scheduled_date)
      )
    );
    if (pid && selectedPatient?.id === pid) {
      setSelAppointments((prev) => [...prev, created]);
    }
    setLastGeneratedAppt(created);
    setApptGuestName('');
    setApptGuestPhone('');
    setApptGuestEmail('');
    setApptUrl('');
    setApptNotes('');
    showToast(
      `Consulta agendada! Link exclusivo de Anamnese gerado para ${created.patient_name}.`
    );
  };

  const handleUpdateApptStatus = async (
    apptId: string,
    nextStatus: AppointmentItem['status']
  ) => {
    const supabase = createClient();
    await supabase
      .from('appointments')
      .update({ status: nextStatus })
      .eq('id', apptId);
    setAllAppointments((prev) =>
      prev.map((a) => (a.id === apptId ? { ...a, status: nextStatus } : a))
    );
    setSelAppointments((prev) =>
      prev.map((a) => (a.id === apptId ? { ...a, status: nextStatus } : a))
    );
    showToast(`Status atualizado para "${nextStatus}".`);
  };

  const handleCreateInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!invName.trim()) return;
    const supabase = createClient();
    const { data, error } = await supabase
      .from('patient_invites')
      .insert({
        full_name: invName.trim(),
        email: invEmail.trim() || null,
        phone: invPhone.trim() || null,
        plan_type: invPlan.trim() || 'Plano Trimestral Ativo',
        focus_tags: invTags,
        cycle_objective: invObjective.trim(),
        status: 'pendente',
      })
      .select()
      .single();

    if (error || !data) {
      showToast('Erro ao cadastrar convite.');
      return;
    }

    setInvites((prev) => [data as PatientInvite, ...prev]);
    setInviteModalOpen(false);
    setInvName('');
    setInvEmail('');
    setInvPhone('');
    showToast('Paciente pré-cadastrada! Envie o link de boas-vindas no WhatsApp.');
  };

  const handleSaveGuide = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!gTitle.trim() || !gSummary.trim()) return;
    const supabase = createClient();
    const items = gItemsText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    const sections =
      items.length > 0 ? [{ heading: 'Orientações Práticas', items }] : [];

    if (editingGuideId) {
      const { error } = await supabase
        .from('guides')
        .update({
          category: gCategory,
          tag: gTag.trim() || 'Exclusivo Elen Azambuja',
          title: gTitle.trim(),
          summary: gSummary.trim(),
          sections,
          elen_note: gElenNote.trim(),
        })
        .eq('id', editingGuideId);
      if (error) {
        showToast('Erro ao atualizar guia.');
        return;
      }
      setGuides((prev) =>
        prev.map((g) =>
          g.id === editingGuideId
            ? {
                ...g,
                category: gCategory,
                tag: gTag.trim() || g.tag,
                title: gTitle.trim(),
                summary: gSummary.trim(),
                sections,
                elenNote: gElenNote.trim(),
              }
            : g
        )
      );
      setEditingGuideId(null);
      showToast('Guia atualizado na Biblioteca!');
    } else {
      const slug = `${gTitle
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')}-${Date.now().toString().slice(-4)}`;
      const { data, error } = await supabase
        .from('guides')
        .insert({
          slug,
          category: gCategory,
          read_time: '3 min',
          tag: gTag.trim() || 'Exclusivo Elen Azambuja',
          title: gTitle.trim(),
          summary: gSummary.trim(),
          sections,
          elen_note:
            gElenNote.trim() ||
            'Constância leve transforma muito mais do que perfeição extrema.',
          sort_order: guides.length + 1,
          published: true,
        })
        .select()
        .single();

      if (error || !data) {
        showToast('Erro ao publicar guia.');
        return;
      }
      setGuides((prev) => [
        ...prev,
        {
          id: data.id,
          slug: data.slug,
          category: data.category,
          readTime: data.read_time,
          tag: data.tag,
          title: data.title,
          summary: data.summary,
          sections: data.sections || [],
          elenNote: data.elen_note,
        },
      ]);
      showToast('Material publicado na Biblioteca de todas as pacientes!');
    }

    setGTag('');
    setGTitle('');
    setGSummary('');
    setGItemsText('');
    setGElenNote('');
  };

  const handleDeleteGuide = async (id: string) => {
    const supabase = createClient();
    await supabase.from('guides').delete().eq('id', id);
    setGuides((prev) => prev.filter((g) => g.id !== id));
    showToast('Material excluído.');
  };

  const handleCopyPortalLink = async () => {
    const url = `${window.location.origin}/login`;
    try {
      await navigator.clipboard.writeText(url);
      showToast('Link de acesso das pacientes copiado!');
    } catch {
      showToast('Copie o endereço do site para enviar à paciente.');
    }
  };

  const handleCopyPath = async (path: string, message: string) => {
    const url = `${window.location.origin}${path}`;
    try {
      await navigator.clipboard.writeText(url);
      showToast(message);
    } catch {
      showToast(url);
    }
  };

  const handleConvertPreConsultToInvite = (item: PreConsultAnamnesis) => {
    setInvName(item.patient_name || '');
    setInvEmail(item.patient_email || '');
    setInvPhone(item.patient_phone || '');
    if (item.anamnesis?.goal_90_days) {
      setInvObjective(item.anamnesis.goal_90_days);
    }
    if (
      Array.isArray(item.anamnesis?.conditions) &&
      item.anamnesis.conditions.length > 0
    ) {
      setInvTags(item.anamnesis.conditions);
    }
    setInviteModalOpen(true);
    showToast(
      `Dados de ${item.patient_name} carregados! Confirme o pré-cadastro para gerar o acesso privado ao App.`,
    );
  };

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    setSessionUid(null);
    setIsNutri(false);
  };

  // --- LOADING ---
  if (loading) {
    return (
      <div className="min-h-screen bg-paperIvory flex items-center justify-center p-6">
        <div className="text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-full bg-oliveBrand flex items-center justify-center p-3 animate-pulse">
            <MonogramEA stroke="#F4F1EA" className="w-full h-full" />
          </div>
          <p className="font-display text-2xl text-burgundy">
            Carregando Painel Clínico...
          </p>
        </div>
      </div>
    );
  }

  // --- AUTH / ACTIVATION GATE FOR ELEN ---
  if (!isNutri) {
    return (
      <div className="min-h-screen bg-paperIvory grid grid-cols-1 lg:grid-cols-12">
        <div className="hidden lg:flex lg:col-span-5 bg-olive-editorial text-silkIvory flex-col justify-between p-12">
          <Link
            href="/"
            className="text-xs text-silkIvory/80 hover:text-white transition"
          >
            ← Voltar ao site
          </Link>
          <div className="flex flex-col items-center text-center space-y-6 my-auto">
            <OfficialLogoEA
              fg="#F4F1EA"
              muted="#D5D0C3"
              subtitle="PAINEL CLÍNICO • ADMIN"
              className="w-64 h-auto"
            />
            <p className="text-sm text-silkIvory/85 font-light max-w-sm leading-relaxed">
              Gestão completa de pacientes, construtor de planos alimentares,
              exames funcionais, prontuário privado, agenda e biblioteca VIP.
            </p>
          </div>
          <span className="text-[10px] uppercase tracking-[0.24em] text-nudeEmber">
            Acesso Exclusivo • Nutricionista
          </span>
        </div>

        <div className="lg:col-span-7 flex items-center justify-center p-6 sm:p-12">
          <div className="w-full max-w-md space-y-6">
            <div className="space-y-1.5">
              <span className="text-[10px] uppercase tracking-[0.24em] text-blushed font-semibold block">
                Painel Administrativo • Elen Azambuja
              </span>
              <h1 className="font-display text-4xl text-burgundy">
                {sessionUid
                  ? 'Ativar Acesso da Nutricionista'
                  : 'Entrar no Painel Admin'}
              </h1>
              <p className="text-xs text-burgundy/75 font-light leading-relaxed">
                {sessionUid
                  ? `Você está logada como ${userEmail}. Digite o código exclusivo da clínica abaixo para liberar seu painel administrativo.`
                  : 'Entre com sua conta da clínica (ou crie seu cadastro de nutricionista na hora) usando o código de ativação.'}
              </p>
            </div>

            {!sessionUid && (
              <div className="grid grid-cols-2 gap-1.5 bg-silkIvory p-1.5 rounded-full">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('login');
                    setAuthError(null);
                  }}
                  className={`py-2.5 rounded-full text-[10.5px] font-semibold uppercase tracking-widest transition ${
                    authMode === 'login'
                      ? 'bg-burgundy text-silkIvory'
                      : 'text-burgundy/75'
                  }`}
                >
                  Já tenho conta
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('signup');
                    setAuthError(null);
                  }}
                  className={`py-2.5 rounded-full text-[10.5px] font-semibold uppercase tracking-widest transition ${
                    authMode === 'signup'
                      ? 'bg-burgundy text-silkIvory'
                      : 'text-burgundy/75'
                  }`}
                >
                  Criar conta Admin
                </button>
              </div>
            )}

            {authNotice && (
              <div className="p-4 rounded-2xl bg-oliveBrand/12 border border-oliveBrand/30 text-xs text-oliveDeep">
                {authNotice}
              </div>
            )}
            {authError && (
              <div className="p-4 rounded-2xl bg-blushed/12 border border-blushed/30 text-xs text-blushed">
                {authError}
              </div>
            )}

            <form onSubmit={handleAdminAuthSubmit} className="space-y-4">
              {!sessionUid && authMode === 'signup' && (
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                    Nome da Nutricionista
                  </label>
                  <input
                    type="text"
                    required
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-creamCard border border-silkIvory text-sm"
                  />
                </div>
              )}

              {!sessionUid && (
                <>
                  <div className="space-y-1">
                    <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                      E-mail
                    </label>
                    <input
                      type="email"
                      required
                      value={authEmail}
                      onChange={(e) => setAuthEmail(e.target.value)}
                      placeholder="elen@sua-clinica.com"
                      className="w-full px-4 py-3 rounded-2xl bg-creamCard border border-silkIvory text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                      Senha (mínimo 6 caracteres)
                    </label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={authPassword}
                      onChange={(e) => setAuthPassword(e.target.value)}
                      placeholder="••••••"
                      className="w-full px-4 py-3 rounded-2xl bg-creamCard border border-silkIvory text-sm"
                    />
                  </div>
                </>
              )}

              <div className="space-y-1">
                <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                  Código Exclusivo da Clínica
                </label>
                <input
                  type="password"
                  required={!!sessionUid || authMode === 'signup'}
                  value={clinicCode}
                  onChange={(e) => setClinicCode(e.target.value)}
                  placeholder="Digite o código de ativação (ELEN-NUTRI-2027)"
                  className="w-full px-4 py-3 rounded-2xl bg-creamCard border border-silkIvory text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-4 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[11px] font-semibold uppercase tracking-widest transition shadow-luxury disabled:opacity-60"
              >
                {authLoading ? 'Autenticando...' : 'Entrar no Painel Admin'}
              </button>
            </form>

            <div className="pt-4 border-t border-silkIvory flex items-center justify-between text-xs text-sagebound">
              <Link href="/" className="hover:text-burgundy">
                ← Voltar ao site
              </Link>
              <Link href="/app" className="text-blushed font-medium hover:underline">
                Ir ao Portal da Paciente →
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- MAIN ADMIN SAAS WORKBENCH ---
  const handleUpdatePreConsultStatus = async (
    id: string,
    status: PreConsultAnamnesis['status']
  ) => {
    const supabase = createClient();
    await supabase
      .from('pre_consult_anamneses')
      .update({ status })
      .eq('id', id);
    setPreConsults((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  };

  const handleDeletePreConsult = async (id: string) => {
    const supabase = createClient();
    await supabase.from('pre_consult_anamneses').delete().eq('id', id);
    setPreConsults((prev) => prev.filter((item) => item.id !== id));
    showToast('Anamnese pré-consulta removida.');
  };

  const handleCopyAnamneseLink = async () => {
    const url = `${window.location.origin}/anamnese`;
    try {
      await navigator.clipboard.writeText(url);
      showToast('Link da Anamnese Pré-Consulta (/anamnese) copiado!');
    } catch {
      showToast(url);
    }
  };

  const newPreConsultsCount = preConsults.filter(
    (p) => p.status === 'nova'
  ).length;

  const SIDEBAR_ITEMS: {
    id: AdminSection;
    label: string;
    shortLabel: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }[] = [
    {
      id: 'dashboard',
      label: 'Início • Fluxo Clínico',
      shortLabel: 'Início',
      icon: LayoutDashboard,
    },
    {
      id: 'preconsultas',
      label: '1. Pré-Consultas',
      shortLabel: '1. Pré-Consultas',
      icon: ClipboardList,
      badge: newPreConsultsCount,
    },
    {
      id: 'pacientes',
      label: '2. Prontuário & App',
      shortLabel: '2. Prontuários',
      icon: Users,
    },
    {
      id: 'agenda',
      label: '3. Agenda & Retornos',
      shortLabel: '3. Agenda',
      icon: Calendar,
    },
    {
      id: 'biblioteca',
      label: '4. Biblioteca VIP',
      shortLabel: '4. Biblioteca',
      icon: BookOpen,
    },
    {
      id: 'config',
      label: 'Links & Configurações',
      shortLabel: 'Links',
      icon: Settings,
    },
  ];

  const activePatientsCount = patients.filter(
    (p) => p.status === 'ativa'
  ).length;
  const upcomingAppointments = allAppointments.filter(
    (a) => a.status === 'agendada' || a.status === 'confirmada'
  );

  return (
    <div className="min-h-screen bg-paperIvory text-burgundy flex flex-col lg:flex-row">
      {/* SIDEBAR FIXA DESKTOP + HEADER COMPACTO MOBILE */}
      <aside className="no-print lg:w-72 lg:shrink-0 bg-olive-editorial text-silkIvory lg:sticky lg:top-0 lg:h-screen px-4 py-4 sm:px-6 lg:p-6 flex flex-col justify-between gap-4 border-b border-silkIvory/10 lg:border-b-0">
        <div className="space-y-4 lg:space-y-7">
          <div className="flex items-center justify-between gap-3">
            <Link href="/" className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-nudeEmber/60 shadow-soft shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/elen-burgundy.jpg"
                  alt="Elen Azambuja"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="leading-none min-w-0">
                <p className="font-display text-base sm:text-lg tracking-[0.12em] text-silkIvory truncate">
                  ELEN AZAMBUJA
                </p>
                <p className="text-[8.5px] uppercase tracking-[0.24em] text-nudeEmber mt-1">
                  Painel Clínico Privado
                </p>
              </div>
            </Link>

            <button
              type="button"
              onClick={handleSignOut}
              className="lg:hidden px-3 py-1.5 rounded-full border border-silkIvory/20 text-nudeEmber text-[10px] uppercase tracking-wider inline-flex items-center gap-1"
            >
              <LogOut className="w-3 h-3" />
              <span>Sair</span>
            </button>
          </div>

          {/* Navegação horizontal limpa no mobile, vertical no desktop */}
          <nav className="flex lg:flex-col items-center lg:items-stretch gap-1.5 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
            {SIDEBAR_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSection(item.id)}
                  className={`flex items-center justify-between gap-2 px-3.5 lg:px-4 py-2.5 lg:py-3 rounded-full lg:rounded-2xl text-xs font-medium whitespace-nowrap shrink-0 transition cursor-pointer ${
                    active
                      ? 'bg-paperIvory text-burgundy shadow-soft'
                      : 'text-silkIvory/82 hover:bg-silkIvory/10 hover:text-silkIvory'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        active ? 'text-oliveBrand' : 'text-nudeEmber'
                      }`}
                    />
                    <span className="lg:hidden">{item.shortLabel}</span>
                    <span className="hidden lg:inline truncate">
                      {item.label}
                    </span>
                  </span>
                  {item.badge && item.badge > 0 ? (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                        active
                          ? 'bg-blushed text-silkIvory'
                          : 'bg-nudeEmber text-burgundyDeep'
                      }`}
                    >
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden lg:block space-y-2.5 pt-5 border-t border-silkIvory/15">
          <button
            type="button"
            onClick={() =>
              handleCopyPath('/bio', 'Link da Bio do Instagram (/bio) copiado!')
            }
            className="w-full py-2.5 rounded-full bg-silkIvory hover:bg-paperIvory text-burgundy text-[10px] font-semibold uppercase tracking-widest inline-flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Copiar Link da Bio</span>
          </button>
          <button
            type="button"
            onClick={() => void handleCopyAnamneseLink()}
            className="w-full py-2.5 rounded-full bg-silkIvory/12 hover:bg-silkIvory/20 text-silkIvory text-[10px] font-semibold uppercase tracking-widest inline-flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5 text-nudeEmber" />
            <span>Copiar Pré-Consulta</span>
          </button>
          <div className="grid grid-cols-2 gap-2 pt-1">
            <Link
              href="/app"
              className="py-2 rounded-full bg-silkIvory/10 hover:bg-silkIvory/18 text-silkIvory text-[10px] font-semibold uppercase tracking-wider text-center transition"
            >
              Ver App
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="py-2 rounded-full border border-silkIvory/20 hover:bg-silkIvory/10 text-nudeEmber text-[10px] font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-1 transition cursor-pointer"
            >
              <LogOut className="w-3 h-3" />
              <span>Sair</span>
            </button>
          </div>
        </div>
      </aside>

      {/* CONTEÚDO PRINCIPAL DO ADMIN */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-10">
        <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
          {/* ================= 1. DASHBOARD PASSO A PASSO ================= */}
          {section === 'dashboard' && (
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-silkIvory pb-5">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-blushed font-semibold block">
                    Painel Clínico Guiado • Saúde da Mulher
                  </span>
                  <h1 className="font-display text-3xl sm:text-5xl text-burgundy mt-1">
                    Olá, Elen —{' '}
                    <span className="font-serif italic text-blushed">
                      seu fluxo do dia
                    </span>
                  </h1>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => void handleCopyAnamneseLink()}
                    className="px-4 py-2.5 rounded-full bg-oliveBrand hover:bg-oliveDeep text-silkIvory text-[10.5px] font-semibold uppercase tracking-widest inline-flex items-center gap-1.5 transition shadow-soft cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copiar Pré-Consulta</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setInviteModalOpen(true)}
                    className="px-5 py-2.5 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[10.5px] font-semibold uppercase tracking-widest inline-flex items-center gap-1.5 transition shadow-soft cursor-pointer"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>Nova Paciente</span>
                  </button>
                </div>
              </div>

              {/* ROTEIRO PASSO A PASSO DE CADA ATENDIMENTO */}
              <section className="rounded-[28px] bg-creamCard border border-silkIvory p-6 sm:p-7 shadow-soft space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.24em] text-sagebound font-semibold block">
                      Como Atender Passo a Passo
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl text-burgundy mt-0.5">
                      Roteiro Clínico de Cada Paciente
                    </h2>
                  </div>
                  <span className="text-xs text-feathers">
                    Siga os 4 passos em ordem
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                  <button
                    type="button"
                    onClick={() => setSection('agenda')}
                    className="text-left rounded-[22px] bg-satin-burgundy text-silkIvory p-5 shadow-soft hover:translate-y-[-2px] transition flex flex-col justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-[0.22em] text-nudeEmber font-semibold">
                        Passo 01
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-silkIvory/15 text-silkIvory text-[10px] font-semibold">
                        {upcomingAppointments.length} agendadas
                      </span>
                    </div>
                    <div>
                      <p className="font-display text-xl text-silkIvory">
                        Agendar &amp; Gerar Link
                      </p>
                      <p className="text-xs text-silkIvory/80 font-light mt-1">
                        Agende a consulta e o sistema cria na hora o link
                        exclusivo da Anamnese para mandar no WhatsApp.
                      </p>
                    </div>
                    <span className="text-[10.5px] uppercase tracking-[0.18em] text-nudeEmber font-semibold inline-flex items-center gap-1">
                      Ir para Agenda <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSection('preconsultas')}
                    className="text-left rounded-[22px] bg-paperIvory border border-silkIvory hover:border-nudeEmber p-5 transition flex flex-col justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-[0.22em] text-blushed font-semibold">
                        Passo 02
                      </span>
                      {newPreConsultsCount > 0 && (
                        <span className="px-2.5 py-0.5 rounded-full bg-blushed text-silkIvory text-[10px] font-bold">
                          {newPreConsultsCount} nova(s)
                        </span>
                      )}
                    </div>
                    <div>
                      <p className="font-display text-xl text-burgundy">
                        Ler Pré-Consultas
                      </p>
                      <p className="text-xs text-oliveDeep/85 font-light mt-1">
                        Veja tudo o que a paciente respondeu pelo link antes de
                        iniciar o atendimento.
                      </p>
                    </div>
                    <span className="text-[10.5px] uppercase tracking-[0.18em] text-blushed font-semibold inline-flex items-center gap-1">
                      Abrir ({preConsults.length}){' '}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSection('pacientes')}
                    className="text-left rounded-[22px] bg-paperIvory border border-silkIvory hover:border-nudeEmber p-5 transition flex flex-col justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-[10px] uppercase tracking-[0.22em] text-oliveBrand font-semibold">
                      Passo 03
                    </span>
                    <div>
                      <p className="font-display text-xl text-burgundy">
                        Montar Prontuário
                      </p>
                      <p className="text-xs text-oliveDeep/85 font-light mt-1">
                        Siga as 6 etapas guiadas: anamnese, plano alimentar,
                        suplementos e exames.
                      </p>
                    </div>
                    <span className="text-[10.5px] uppercase tracking-[0.18em] text-oliveBrand font-semibold inline-flex items-center gap-1">
                      Abrir ({activePatientsCount} ativas){' '}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setInviteModalOpen(true)}
                    className="text-left rounded-[22px] bg-paperIvory border border-silkIvory hover:border-nudeEmber p-5 transition flex flex-col justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-[10px] uppercase tracking-[0.22em] text-sagebound font-semibold">
                      Passo 04
                    </span>
                    <div>
                      <p className="font-display text-xl text-burgundy">
                        Liberar App Privado
                      </p>
                      <p className="text-xs text-oliveDeep/85 font-light mt-1">
                        Cadastre a paciente no aplicativo e envie o convite
                        privado pelo WhatsApp.
                      </p>
                    </div>
                    <span className="text-[10.5px] uppercase tracking-[0.18em] text-sagebound font-semibold inline-flex items-center gap-1">
                      Convidar agora <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                </div>
              </section>

              {/* 4 KPIs Reais */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-creamCard rounded-3xl p-6 border border-silkIvory shadow-soft">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-oliveBrand font-semibold">
                    Pacientes Ativas
                  </span>
                  <p className="font-display text-4xl text-burgundy mt-1 tabular-nums">
                    {activePatientsCount}
                  </p>
                  <p className="text-xs text-feathers mt-1">
                    {invites.filter((i) => i.status === 'pendente').length}{' '}
                    convites pendentes
                  </p>
                </div>

                <div className="bg-creamCard rounded-3xl p-6 border border-silkIvory shadow-soft">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-blushed font-semibold">
                    Pré-Consultas
                  </span>
                  <p className="font-display text-4xl text-blushed mt-1 tabular-nums">
                    {preConsults.length}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSection('preconsultas')}
                    className="text-xs text-oliveBrand font-medium hover:underline mt-1"
                  >
                    {newPreConsultsCount} novas p/ ler →
                  </button>
                </div>

                <div className="bg-creamCard rounded-3xl p-6 border border-silkIvory shadow-soft">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-sagebound font-semibold">
                    Exames p/ Otimizar
                  </span>
                  <p className="font-display text-4xl text-oliveBrand mt-1 tabular-nums">
                    {allExamsCount.attention}
                  </p>
                  <p className="text-xs text-feathers mt-1">
                    de {allExamsCount.total} marcadores ({recentCheckinsCount} check-ins)
                  </p>
                </div>

                <div className="bg-creamCard rounded-3xl p-6 border border-silkIvory shadow-soft">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-honeyGold font-semibold">
                    Próximas Consultas
                  </span>
                  <p className="font-display text-4xl text-burgundy mt-1 tabular-nums">
                    {upcomingAppointments.length}
                  </p>
                  <p className="text-xs text-feathers mt-1">
                    {guides.length} materiais na Biblioteca VIP
                  </p>
                </div>
              </div>

              {/* Pacientes Recentes & Próximas Consultas */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <section className="lg:col-span-7 bg-creamCard rounded-3xl p-6 border border-silkIvory shadow-soft space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-2xl text-burgundy">
                      Pacientes em Acompanhamento
                    </h2>
                    <button
                      type="button"
                      onClick={() => setSection('pacientes')}
                      className="text-xs font-semibold text-blushed hover:underline"
                    >
                      Ver todas →
                    </button>
                  </div>
                  <div className="space-y-2.5">
                    {patients.slice(0, 6).map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          void loadPatientDetail(p);
                          setSection('pacientes');
                        }}
                        className="w-full text-left p-4 rounded-2xl bg-paperIvory hover:bg-silkIvory/70 border border-silkIvory flex items-center justify-between gap-4 transition"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-burgundy truncate">
                            {p.full_name}
                          </p>
                          <p className="text-xs text-feathers truncate">
                            {p.plan_type} • Fase{' '}
                            {CYCLE_PHASES[p.cycle_phase]?.short}
                          </p>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-oliveBrand/12 text-oliveDeep text-[10px] font-semibold uppercase tracking-wider shrink-0">
                          Abrir Prontuário →
                        </span>
                      </button>
                    ))}
                  </div>
                </section>

                <section className="lg:col-span-5 bg-creamCard rounded-3xl p-6 border border-silkIvory shadow-soft space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-2xl text-burgundy">
                      Próximas Consultas
                    </h2>
                    <button
                      type="button"
                      onClick={() => setSection('agenda')}
                      className="text-xs font-semibold text-blushed hover:underline"
                    >
                      Agenda →
                    </button>
                  </div>
                  {upcomingAppointments.length === 0 ? (
                    <p className="text-xs text-feathers font-light">
                      Nenhuma consulta agendada. Vá em Agenda para marcar.
                    </p>
                  ) : (
                    <div className="space-y-2.5">
                      {upcomingAppointments.slice(0, 5).map((a) => (
                        <div
                          key={a.id}
                          className="p-4 rounded-2xl bg-paperIvory border border-silkIvory flex items-center justify-between gap-3"
                        >
                          <div>
                            <p className="text-xs font-semibold text-burgundy">
                              {a.patient_name}
                            </p>
                            <p className="text-[11px] text-sagebound">
                              {a.title} • {a.modality}
                            </p>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="text-xs font-semibold text-oliveDeep tabular-nums">
                              {formatISODateToBR(a.scheduled_date)}
                            </p>
                            <p className="text-[11px] text-feathers tabular-nums">
                              {a.scheduled_time}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              </div>
            </div>
          )}

          {/* ================= 1B. ANAMNESES PRÉ-CONSULTA ================= */}
          {section === 'preconsultas' && (
            <PreConsultInbox
              items={preConsults}
              onUpdateStatus={handleUpdatePreConsultStatus}
              onDelete={handleDeletePreConsult}
              onCopySuccess={showToast}
              onConvertToPatient={handleConvertPreConsultToInvite}
            />
          )}

          {/* ================= 2. PACIENTES & PRONTUÁRIO COMPLETO ================= */}
          {section === 'pacientes' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-silkIvory pb-5">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-sagebound font-semibold block">
                    Prontuário Eletrônico Completo
                  </span>
                  <h1 className="font-display text-3xl sm:text-5xl text-burgundy mt-1">
                    Pacientes &amp;{' '}
                    <span className="font-serif italic text-blushed">
                      Protocolos
                    </span>
                  </h1>
                </div>
                <button
                  type="button"
                  onClick={() => setInviteModalOpen(true)}
                  className="px-5 py-2.5 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[10.5px] font-semibold uppercase tracking-widest inline-flex items-center gap-1.5 transition shadow-soft self-start"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Cadastrar / Convidar Paciente</span>
                </button>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                {/* Coluna Esquerda: Lista de Pacientes + Convites */}
                <div className="xl:col-span-4 space-y-4">
                  <div className="bg-creamCard rounded-3xl p-5 border border-silkIvory shadow-soft space-y-3.5">
                    <div className="relative">
                      <Search className="w-4 h-4 text-feathers absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Buscar paciente..."
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
                      />
                    </div>

                    <div className="grid grid-cols-4 gap-1 bg-silkIvory p-1 rounded-full text-[10px] font-semibold">
                      {(['todas', 'ativa', 'pausada', 'alta'] as const).map(
                        (st) => (
                          <button
                            key={st}
                            type="button"
                            onClick={() => setStatusFilter(st)}
                            className={`py-1.5 rounded-full uppercase tracking-wider transition ${
                              statusFilter === st
                                ? 'bg-burgundy text-silkIvory'
                                : 'text-burgundy/70'
                            }`}
                          >
                            {st}
                          </button>
                        )
                      )}
                    </div>

                    <div className="space-y-2 max-h-[500px] overflow-y-auto no-scrollbar">
                      {filteredPatients.map((p) => {
                        const active = p.id === selectedId;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => void loadPatientDetail(p)}
                            className={`w-full text-left p-3.5 rounded-2xl border transition space-y-1 ${
                              active
                                ? 'bg-oliveBrand text-silkIvory border-oliveBrand shadow-soft'
                                : 'bg-paperIvory text-burgundy border-silkIvory hover:border-nudeEmber'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-xs font-semibold truncate">
                                {p.full_name}
                              </p>
                              <span
                                className={`text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider shrink-0 ${
                                  active
                                    ? 'bg-white/20 text-white'
                                    : 'bg-silkIvory text-oliveDeep'
                                }`}
                              >
                                {CYCLE_PHASES[p.cycle_phase]?.short}
                              </span>
                            </div>
                            <p
                              className={`text-[10.5px] truncate ${
                                active ? 'text-silkIvory/80' : 'text-feathers'
                              }`}
                            >
                              {p.email || 'Sem e-mail'}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Pré-cadastros / Convites Pendentes */}
                  {invites.filter((i) => i.status === 'pendente').length > 0 && (
                    <div className="bg-creamCard rounded-3xl p-5 border border-silkIvory shadow-soft space-y-3">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-blushed font-semibold block">
                        Pré-cadastros Aguardando Login
                      </span>
                      <div className="space-y-2">
                        {invites
                          .filter((i) => i.status === 'pendente')
                          .map((inv) => {
                            const waMsg = `Olá, ${inv.full_name}! Seu portal exclusivo de acompanhamento nutricional Elen Azambuja já está pronto. Acesse e crie sua senha com o e-mail ${inv.email || 'cadastrado'} em: ${typeof window !== 'undefined' ? window.location.origin : ''}/login`;
                            const phoneClean = (inv.phone || '').replace(
                              /\D/g,
                              ''
                            );
                            const waLink = `https://wa.me/${phoneClean ? (phoneClean.startsWith('55') ? phoneClean : `55${phoneClean}`) : ''}?text=${encodeURIComponent(waMsg)}`;
                            return (
                              <div
                                key={inv.id}
                                className="p-3 rounded-2xl bg-paperIvory border border-silkIvory space-y-2 text-xs"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <p className="font-semibold text-burgundy">
                                    {inv.full_name}
                                  </p>
                                  <span className="text-[9px] px-2 py-0.5 rounded-full bg-honeyGold/15 text-honeyGold uppercase font-semibold">
                                    Pendente
                                  </span>
                                </div>
                                <p className="text-[11px] text-feathers">
                                  {inv.email || 'Sem e-mail'}
                                </p>
                                <a
                                  href={waLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold text-oliveBrand hover:underline"
                                >
                                  <MessageCircle className="w-3.5 h-3.5" />
                                  <span>Enviar convite no WhatsApp</span>
                                </a>
                              </div>
                            );
                          })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Coluna Direita: Prontuário com 6 Sub-abas */}
                <div className="xl:col-span-8 space-y-5">
                  {selectedPatient ? (
                    <>
                      {/* Header do Prontuário */}
                      <div className="bg-creamCard rounded-3xl p-6 border border-silkIvory shadow-soft space-y-4">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <h2 className="font-display text-3xl text-burgundy">
                                {selectedPatient.full_name}
                              </h2>
                              <span className="px-2.5 py-0.5 rounded-full bg-oliveBrand/15 text-oliveDeep text-[10px] font-semibold uppercase">
                                {selectedPatient.status}
                              </span>
                            </div>
                            <p className="text-xs text-feathers mt-0.5">
                              {selectedPatient.email} • Fase:{' '}
                              {CYCLE_PHASES[selectedPatient.cycle_phase]?.name}
                            </p>
                          </div>
                          {selectedPatient.phone && (
                            <a
                              href={`https://wa.me/55${selectedPatient.phone.replace(/\D/g, '')}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-4 py-2 rounded-full bg-oliveBrand hover:bg-oliveDeep text-silkIvory text-[10px] font-semibold uppercase tracking-widest inline-flex items-center gap-1.5 transition"
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                              <span>WhatsApp</span>
                            </a>
                          )}
                        </div>

                        {/* Roteiro Passo a Passo do Prontuário (6 Etapas) */}
                        {(() => {
                          const recordSteps: {
                            id: PatientRecordTab;
                            num: number;
                            label: string;
                            meta: string;
                            icon: React.ComponentType<{ className?: string }>;
                          }[] = [
                            {
                              id: 'resumo',
                              num: 1,
                              label: 'Anamnese & Perfil',
                              meta: 'Histórico',
                              icon: ClipboardList,
                            },
                            {
                              id: 'plano',
                              num: 2,
                              label: 'Plano Alimentar',
                              meta: `${selMealPlan.meals.length} refeições`,
                              icon: Utensils,
                            },
                            {
                              id: 'suplementos',
                              num: 3,
                              label: 'Suplementos',
                              meta: `${selRoutine.length} itens`,
                              icon: Pill,
                            },
                            {
                              id: 'exames',
                              num: 4,
                              label: 'Exames',
                              meta: `${selExams.length} marcadores`,
                              icon: Stethoscope,
                            },
                            {
                              id: 'evolucao',
                              num: 5,
                              label: 'Evolução',
                              meta: `${selLogs.length} registros`,
                              icon: Activity,
                            },
                            {
                              id: 'consultas',
                              num: 6,
                              label: 'Agenda & App',
                              meta: `${selAppointments.length} horários`,
                              icon: Calendar,
                            },
                          ];
                          const currentIdx = Math.max(
                            0,
                            recordSteps.findIndex((s) => s.id === recordTab),
                          );
                          const pct = Math.round(
                            ((currentIdx + 1) / recordSteps.length) * 100,
                          );

                          return (
                            <div className="pt-3 border-t border-silkIvory space-y-3">
                              <div className="flex items-center justify-between text-[10.5px]">
                                <span className="uppercase tracking-[0.2em] text-blushed font-semibold">
                                  Etapa {currentIdx + 1} de {recordSteps.length}{' '}
                                  • {recordSteps[currentIdx].label}
                                </span>
                                <span className="text-feathers font-medium tabular-nums">
                                  {pct}% do roteiro
                                </span>
                              </div>
                              <div className="h-1.5 w-full rounded-full bg-silkIvory overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-oliveBrand transition-all duration-300"
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                                {recordSteps.map((stepItem, idx) => {
                                  const active = recordTab === stepItem.id;
                                  const passed = idx < currentIdx;
                                  return (
                                    <button
                                      key={stepItem.id}
                                      type="button"
                                      onClick={() => setRecordTab(stepItem.id)}
                                      className={`p-2.5 rounded-2xl text-left border transition cursor-pointer ${
                                        active
                                          ? 'bg-burgundy text-silkIvory border-burgundy shadow-soft'
                                          : passed
                                            ? 'bg-oliveBrand/10 text-burgundy border-oliveBrand/25 hover:bg-oliveBrand/15'
                                            : 'bg-paperIvory text-burgundy/80 border-silkIvory hover:border-nudeEmber'
                                      }`}
                                    >
                                      <div className="flex items-center gap-1.5">
                                        <span
                                          className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-semibold shrink-0 ${
                                            active
                                              ? 'bg-nudeEmber text-burgundyDeep'
                                              : passed
                                                ? 'bg-oliveBrand text-silkIvory'
                                                : 'bg-silkIvory text-burgundy'
                                          }`}
                                        >
                                          {passed ? (
                                            <Check className="w-3 h-3" />
                                          ) : (
                                            stepItem.num
                                          )}
                                        </span>
                                        <span className="text-[11px] font-semibold truncate">
                                          {stepItem.label}
                                        </span>
                                      </div>
                                      <span
                                        className={`text-[9.5px] block mt-1 pl-6 truncate ${
                                          active
                                            ? 'text-nudeEmber'
                                            : 'text-feathers'
                                        }`}
                                      >
                                        {stepItem.meta}
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })()}
                      </div>

                      {/* SUB-ABA 1: RESUMO, ANAMNESE & NOTAS PRIVADAS */}
                      {recordTab === 'resumo' && (
                        <div className="space-y-6">
                          <form
                            onSubmit={handleSavePatientSummary}
                            className="bg-creamCard rounded-3xl p-6 border border-silkIvory shadow-soft space-y-4"
                          >
                            <div className="flex items-center justify-between border-b border-silkIvory pb-3">
                              <h3 className="font-display text-2xl text-burgundy">
                                Diretrizes Clínicas da Paciente
                              </h3>
                              <button
                                type="submit"
                                className="px-5 py-2 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[10px] font-semibold uppercase tracking-widest transition"
                              >
                                Salvar Dados
                              </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                              <div className="space-y-1">
                                <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                                  Status
                                </label>
                                <select
                                  value={editStatus}
                                  onChange={(e) =>
                                    setEditStatus(
                                      e.target.value as 'ativa' | 'pausada' | 'alta'
                                    )
                                  }
                                  className="w-full px-3 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
                                >
                                  <option value="ativa">Ativa</option>
                                  <option value="pausada">Pausada</option>
                                  <option value="alta">Alta</option>
                                </select>
                              </div>
                              <div className="sm:col-span-2 space-y-1">
                                <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                                  Acompanhamento
                                </label>
                                <input
                                  type="text"
                                  value={editPlanType}
                                  onChange={(e) => setEditPlanType(e.target.value)}
                                  className="w-full px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                                  Meta Água (ml)
                                </label>
                                <input
                                  type="number"
                                  step={250}
                                  value={editWaterGoal}
                                  onChange={(e) => setEditWaterGoal(e.target.value)}
                                  className="w-full px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
                                />
                              </div>
                            </div>

                            <div className="space-y-1">
                              <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                                WhatsApp da Paciente
                              </label>
                              <input
                                type="text"
                                value={editPhone}
                                onChange={(e) => setEditPhone(e.target.value)}
                                placeholder="(67) 99999-9999"
                                className="w-full sm:w-64 px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
                              />
                            </div>

                            <div className="space-y-1.5">
                              <span className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                                Tags de Foco Clínico
                              </span>
                              <div className="flex flex-wrap gap-1.5">
                                {CLINICAL_CONDITIONS.map((cond) => {
                                  const active = editFocusTags.includes(cond);
                                  return (
                                    <button
                                      key={cond}
                                      type="button"
                                      onClick={() =>
                                        setEditFocusTags((prev) =>
                                          active
                                            ? prev.filter((c) => c !== cond)
                                            : [...prev, cond]
                                        )
                                      }
                                      className={`px-3 py-1 rounded-full text-[11px] font-medium border transition ${
                                        active
                                          ? 'bg-oliveBrand text-silkIvory border-oliveBrand'
                                          : 'bg-paperIvory text-burgundy/75 border-silkIvory'
                                      }`}
                                    >
                                      {cond}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                              <div className="space-y-1">
                                <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                                  Objetivo do Ciclo
                                </label>
                                <textarea
                                  rows={2}
                                  value={editObjective}
                                  onChange={(e) => setEditObjective(e.target.value)}
                                  className="w-full px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs resize-none"
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                                  Foco Bioativo
                                </label>
                                <textarea
                                  rows={2}
                                  value={editBioactive}
                                  onChange={(e) => setEditBioactive(e.target.value)}
                                  className="w-full px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs resize-none"
                                />
                              </div>
                            </div>
                          </form>

                          {/* Anamnese completa preenchida pela paciente */}
                          <AnamnesisSummary
                            patientName={selectedPatient.full_name}
                            anamnesis={selectedPatient.anamnesis}
                          />

                          {/* Notas Privadas da Nutricionista (Prontuário Secreto) */}
                          <section className="bg-creamCard rounded-3xl p-6 border border-silkIvory shadow-soft space-y-4">
                            <div className="flex items-center justify-between">
                              <div>
                                <span className="text-[10px] uppercase tracking-[0.22em] text-blushed font-semibold block">
                                  Sigilo Clínico • Visível Apenas no Admin
                                </span>
                                <h3 className="font-display text-2xl text-burgundy">
                                  Anotações Privadas de Evolução
                                </h3>
                              </div>
                              <FileText className="w-5 h-5 text-oliveBrand" />
                            </div>

                            <form
                              onSubmit={handleAddClinicalNote}
                              className="space-y-2.5 p-4 rounded-2xl bg-paperIvory border border-silkIvory"
                            >
                              <input
                                type="text"
                                value={noteTitle}
                                onChange={(e) => setNoteTitle(e.target.value)}
                                placeholder="Título (ex.: Retorno 30 dias)"
                                className="w-full px-3.5 py-2 rounded-xl bg-creamCard border border-silkIvory text-xs font-semibold"
                              />
                              <textarea
                                rows={3}
                                required
                                value={noteContent}
                                onChange={(e) => setNoteContent(e.target.value)}
                                placeholder="Conduta clínica, achados de consulta, próximos ajustes..."
                                className="w-full px-3.5 py-2 rounded-xl bg-creamCard border border-silkIvory text-xs resize-none"
                              />
                              <button
                                type="submit"
                                className="px-5 py-2 rounded-full bg-oliveBrand hover:bg-oliveDeep text-silkIvory text-[10px] font-semibold uppercase tracking-widest transition"
                              >
                                + Salvar Evolução Privada
                              </button>
                            </form>

                            <div className="space-y-2.5">
                              {selNotes.map((n) => (
                                <div
                                  key={n.id}
                                  className="p-4 rounded-2xl bg-paperIvory border border-silkIvory space-y-1"
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <p className="text-xs font-semibold text-burgundy">
                                      {n.title}{' '}
                                      <span className="font-normal text-feathers ml-1">
                                        • {formatISODateToBR(n.created_at)}
                                      </span>
                                    </p>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        void handleDeleteClinicalNote(n.id)
                                      }
                                      className="text-feathers hover:text-blushed"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                  <p className="text-xs text-burgundy/80 font-light whitespace-pre-line">
                                    {n.content}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </section>
                        </div>
                      )}

                      {/* SUB-ABA 2: CONSTRUTOR DE PLANO ALIMENTAR */}
                      {recordTab === 'plano' && (
                        <MealPlanBuilder
                          key={`${selectedPatient.id}-${selMealPlan.id || 'default'}`}
                          plan={selMealPlan}
                          patientName={selectedPatient.full_name}
                          onSave={handleSaveMealPlan}
                        />
                      )}

                      {/* SUB-ABA 3: SUPLEMENTAÇÃO & CHÁS */}
                      {recordTab === 'suplementos' && (
                        <section className="bg-creamCard rounded-3xl p-6 border border-silkIvory shadow-soft space-y-5">
                          <div>
                            <span className="text-[10px] uppercase tracking-[0.22em] text-blushed font-semibold block">
                              Prescrição Individualizada
                            </span>
                            <h3 className="font-display text-3xl text-burgundy">
                              Suplementação &amp; Chás
                            </h3>
                          </div>

                          {/* Templates rápidos em 1 clique */}
                          <div className="space-y-2">
                            <span className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                              Adicionar rápido (1 clique):
                            </span>
                            <div className="flex flex-wrap gap-2">
                              {SUPPLEMENT_TEMPLATES.map((tpl) => (
                                <button
                                  key={tpl.title}
                                  type="button"
                                  onClick={() =>
                                    void handleAddRoutineItem(
                                      tpl.time,
                                      tpl.title,
                                      tpl.desc
                                    )
                                  }
                                  className="px-3 py-1.5 rounded-full bg-silkIvory hover:bg-oliveBrand hover:text-silkIvory text-burgundy text-[11px] font-medium transition"
                                >
                                  + {tpl.title}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-2.5">
                            {selRoutine.map((r) => (
                              <div
                                key={r.id}
                                className="p-4 rounded-2xl bg-paperIvory border border-silkIvory flex items-start justify-between gap-3"
                              >
                                <div>
                                  <p className="text-xs font-semibold text-burgundy">
                                    <span className="text-sagebound mr-2">
                                      {r.time}
                                    </span>
                                    {r.title}
                                  </p>
                                  <p className="text-xs text-feathers font-light mt-0.5">
                                    {r.desc}
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() =>
                                    void handleRemoveRoutineItem(r.id)
                                  }
                                  className="text-feathers hover:text-blushed p-1"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            ))}
                          </div>

                          <form
                            onSubmit={(e) => {
                              e.preventDefault();
                              void handleAddRoutineItem(
                                routTime,
                                routTitle,
                                routDesc
                              );
                            }}
                            className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 pt-3 border-t border-silkIvory"
                          >
                            <input
                              type="text"
                              value={routTime}
                              onChange={(e) => setRoutTime(e.target.value)}
                              placeholder="Horário"
                              className="sm:col-span-2 px-3 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
                            />
                            <input
                              type="text"
                              required
                              value={routTitle}
                              onChange={(e) => setRoutTitle(e.target.value)}
                              placeholder="Nome do suplemento ou chá..."
                              className="sm:col-span-4 px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
                            />
                            <input
                              type="text"
                              value={routDesc}
                              onChange={(e) => setRoutDesc(e.target.value)}
                              placeholder="Posologia / objetivo..."
                              className="sm:col-span-4 px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
                            />
                            <button
                              type="submit"
                              className="sm:col-span-2 py-2.5 rounded-full bg-oliveBrand hover:bg-oliveDeep text-silkIvory text-[10px] font-semibold uppercase tracking-wider transition"
                            >
                              + Adicionar
                            </button>
                          </form>
                        </section>
                      )}

                      {/* SUB-ABA 4: EXAMES FUNCIONAIS */}
                      {recordTab === 'exames' && (
                        <div className="space-y-6">
                          <form
                            onSubmit={handleAddExamFromTemplate}
                            className="bg-creamCard rounded-3xl p-6 border border-silkIvory shadow-soft space-y-4"
                          >
                            <h3 className="font-display text-2xl text-burgundy">
                              Lançar Exame com Faixa Ideal Funcional
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                              <select
                                value={newExamTemplate}
                                onChange={(e) =>
                                  setNewExamTemplate(e.target.value)
                                }
                                className="sm:col-span-5 px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
                              >
                                {EXAM_TEMPLATES.map((t) => (
                                  <option key={t.code} value={t.code || ''}>
                                    {t.name} ({t.unit} • Ideal: {t.idealLabel})
                                  </option>
                                ))}
                              </select>
                              <input
                                type="number"
                                step="0.1"
                                required
                                value={newExamVal}
                                onChange={(e) => setNewExamVal(e.target.value)}
                                placeholder="Resultado"
                                className="sm:col-span-2 px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
                              />
                              <input
                                type="text"
                                value={newExamDate}
                                onChange={(e) => setNewExamDate(e.target.value)}
                                placeholder="Data"
                                className="sm:col-span-3 px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
                              />
                              <button
                                type="submit"
                                className="sm:col-span-2 py-2.5 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[10px] font-semibold uppercase tracking-wider transition"
                              >
                                + Lançar
                              </button>
                            </div>
                            <input
                              type="text"
                              value={newExamNote}
                              onChange={(e) => setNewExamNote(e.target.value)}
                              placeholder="Olhar Clínico personalizado (opcional — deixa padrão se vazio)"
                              className="w-full px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
                            />
                          </form>

                          <div className="space-y-3">
                            {selExams.map((ex) => {
                              const st = evaluateExamStatus(ex);
                              const isEd = editingExamId === ex.id;
                              return (
                                <div
                                  key={ex.id}
                                  className="bg-creamCard rounded-3xl p-5 border border-silkIvory shadow-soft space-y-2.5"
                                >
                                  <div className="flex items-start justify-between gap-3">
                                    <div>
                                      <p className="text-sm font-semibold text-burgundy">
                                        {ex.name} —{' '}
                                        <span className="text-oliveDeep">
                                          {ex.value} {ex.unit}
                                        </span>
                                      </p>
                                      <p className="text-[11px] text-feathers">
                                        Ideal: {ex.idealLabel} • Status:{' '}
                                        <strong>{st.label}</strong> • Coleta:{' '}
                                        {ex.date}
                                      </p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setEditingExamId(ex.id);
                                          setEditExamVal(String(ex.value));
                                          setEditExamNote(ex.note);
                                        }}
                                        className="px-3 py-1 rounded-full bg-silkIvory text-burgundy text-[10px] font-semibold uppercase"
                                      >
                                        Editar
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          void handleDeleteExam(ex.id)
                                        }
                                        className="p-1.5 text-feathers hover:text-blushed"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  </div>

                                  {isEd ? (
                                    <div className="space-y-2 pt-2 border-t border-silkIvory">
                                      <input
                                        type="number"
                                        step="0.1"
                                        value={editExamVal}
                                        onChange={(e) =>
                                          setEditExamVal(e.target.value)
                                        }
                                        className="w-36 px-3 py-2 rounded-xl bg-paperIvory border border-silkIvory text-xs"
                                      />
                                      <textarea
                                        rows={2}
                                        value={editExamNote}
                                        onChange={(e) =>
                                          setEditExamNote(e.target.value)
                                        }
                                        className="w-full px-3 py-2 rounded-xl bg-paperIvory border border-silkIvory text-xs resize-none"
                                      />
                                      <div className="flex gap-2">
                                        <button
                                          type="button"
                                          onClick={() => setEditingExamId(null)}
                                          className="px-4 py-1.5 rounded-full bg-silkIvory text-burgundy text-[10px] font-semibold uppercase"
                                        >
                                          Cancelar
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            void handleUpdateExam(ex.id)
                                          }
                                          className="px-4 py-1.5 rounded-full bg-burgundy text-silkIvory text-[10px] font-semibold uppercase"
                                        >
                                          Salvar
                                        </button>
                                      </div>
                                    </div>
                                  ) : (
                                    <p className="text-xs text-burgundy/80 font-light">
                                      {ex.note}
                                    </p>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* SUB-ABA 5: EVOLUÇÃO & DIÁRIO */}
                      {recordTab === 'evolucao' && (
                        <section className="bg-creamCard rounded-3xl p-6 border border-silkIvory shadow-soft space-y-4">
                          <h3 className="font-display text-3xl text-burgundy">
                            Histórico de Check-ins da Paciente
                          </h3>
                          {selLogs.length === 0 ? (
                            <p className="text-xs text-feathers">
                              Ainda não há registros diários.
                            </p>
                          ) : (
                            <div className="overflow-x-auto">
                              <table className="w-full text-left text-xs">
                                <thead>
                                  <tr className="border-b border-silkIvory text-[10px] uppercase tracking-wider text-sagebound">
                                    <th className="py-2.5 pr-4">Data</th>
                                    <th className="py-2.5 pr-4">Fase</th>
                                    <th className="py-2.5 pr-4">Água</th>
                                    <th className="py-2.5 pr-4">Energia</th>
                                    <th className="py-2.5 pr-4">Inchaço/Dor</th>
                                    <th className="py-2.5">Observação</th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-silkIvory">
                                  {selLogs.map((l) => (
                                    <tr key={l.log_date}>
                                      <td className="py-3 pr-4 font-semibold tabular-nums">
                                        {formatISODateToBR(l.log_date)}
                                      </td>
                                      <td className="py-3 pr-4">
                                        {CYCLE_PHASES[l.cycle_phase]?.short}
                                      </td>
                                      <td className="py-3 pr-4 tabular-nums text-oliveDeep font-semibold">
                                        {formatLiters(l.water_ml)}
                                      </td>
                                      <td className="py-3 pr-4 tabular-nums text-oliveBrand font-semibold">
                                        {l.energy_score}%
                                      </td>
                                      <td className="py-3 pr-4 tabular-nums text-blushed font-semibold">
                                        {l.discomfort_score}%
                                      </td>
                                      <td className="py-3 text-burgundy/80 font-light">
                                        {l.symptom_note || '—'}
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          )}
                        </section>
                      )}

                      {/* SUB-ABA 6: CONSULTAS DA PACIENTE */}
                      {recordTab === 'consultas' && (
                        <div className="space-y-6">
                          <form
                            onSubmit={(e) =>
                              void handleCreateAppointment(e, selectedPatient.id)
                            }
                            className="bg-creamCard rounded-3xl p-6 border border-silkIvory shadow-soft space-y-4"
                          >
                            <h3 className="font-display text-2xl text-burgundy">
                              Agendar Consulta para {selectedPatient.full_name}
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                              <input
                                type="text"
                                value={apptTitle}
                                onChange={(e) => setApptTitle(e.target.value)}
                                placeholder="Título"
                                className="sm:col-span-2 px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
                              />
                              <input
                                type="date"
                                required
                                value={apptDate}
                                onChange={(e) => setApptDate(e.target.value)}
                                className="px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
                              />
                              <input
                                type="text"
                                value={apptTime}
                                onChange={(e) => setApptTime(e.target.value)}
                                placeholder="14:30"
                                className="px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
                              />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              <select
                                value={apptModality}
                                onChange={(e) =>
                                  setApptModality(
                                    e.target.value as 'On-line' | 'Presencial'
                                  )
                                }
                                className="px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
                              >
                                <option value="On-line">On-line</option>
                                <option value="Presencial">Presencial</option>
                              </select>
                              <input
                                type="url"
                                value={apptUrl}
                                onChange={(e) => setApptUrl(e.target.value)}
                                placeholder="Link Google Meet / Zoom (opcional)"
                                className="sm:col-span-2 px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
                              />
                            </div>
                            <button
                              type="submit"
                              className="px-6 py-2.5 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[10.5px] font-semibold uppercase tracking-widest transition cursor-pointer"
                            >
                              + Agendar e Gerar Link da Anamnese
                            </button>
                          </form>

                          <div className="space-y-2.5">
                            {selAppointments.map((a) => {
                              const enriched: AppointmentItem = {
                                ...a,
                                patient_name: selectedPatient.full_name,
                                patient_phone: selectedPatient.phone,
                                patient_email: selectedPatient.email,
                              };
                              return (
                                <div
                                  key={a.id}
                                  className="bg-creamCard rounded-2xl p-4 border border-silkIvory space-y-3"
                                >
                                  <div className="flex flex-wrap items-center justify-between gap-3">
                                    <div>
                                      <p className="text-sm font-semibold text-burgundy">
                                        {a.title} • {a.modality}
                                      </p>
                                      <p className="text-xs text-feathers">
                                        {formatISODateToBR(a.scheduled_date)} às{' '}
                                        {a.scheduled_time}
                                      </p>
                                    </div>
                                    <select
                                      value={a.status}
                                      onChange={(e) =>
                                        void handleUpdateApptStatus(
                                          a.id,
                                          e.target.value as AppointmentItem['status']
                                        )
                                      }
                                      className="px-3 py-1.5 rounded-full bg-silkIvory text-burgundy text-[10.5px] font-semibold uppercase"
                                    >
                                      <option value="agendada">Agendada</option>
                                      <option value="confirmada">Confirmada</option>
                                      <option value="realizada">Realizada</option>
                                      <option value="remarcada">Remarcada</option>
                                      <option value="cancelada">Cancelada</option>
                                    </select>
                                  </div>
                                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-silkIvory">
                                    {a.anamnesis_submitted_at ? (
                                      <span className="px-3 py-1 rounded-full bg-oliveBrand/15 text-oliveDeep text-[10px] font-semibold uppercase inline-flex items-center gap-1">
                                        <Check className="w-3 h-3" />
                                        Anamnese Respondida
                                      </span>
                                    ) : (
                                      <>
                                        <a
                                          href={buildAppointmentWhatsAppUrl(
                                            enriched
                                          )}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="px-3.5 py-1.5 rounded-full bg-oliveBrand hover:bg-oliveDeep text-silkIvory text-[10px] font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 transition"
                                        >
                                          <MessageCircle className="w-3 h-3" />
                                          <span>Enviar Anamnese WhatsApp</span>
                                        </a>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            void handleCopyApptAnamnesisLink(
                                              enriched
                                            )
                                          }
                                          className="px-3.5 py-1.5 rounded-full border border-nudeEmber text-burgundy hover:bg-silkIvory text-[10px] font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 transition cursor-pointer"
                                        >
                                          <Copy className="w-3 h-3" />
                                          <span>Copiar Link Anamnese</span>
                                        </button>
                                      </>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* BARRA GUIADA PASSO A PASSO NO RODAPÉ DO PRONTUÁRIO */}
                      {(() => {
                        const orderedTabs: {
                          id: PatientRecordTab;
                          label: string;
                        }[] = [
                          { id: 'resumo', label: 'Anamnese & Perfil' },
                          { id: 'plano', label: 'Plano Alimentar' },
                          { id: 'suplementos', label: 'Suplementos' },
                          { id: 'exames', label: 'Exames Funcionais' },
                          { id: 'evolucao', label: 'Evolução' },
                          { id: 'consultas', label: 'Agenda & Entrega' },
                        ];
                        const idx = orderedTabs.findIndex(
                          (t) => t.id === recordTab,
                        );
                        const prevTab = idx > 0 ? orderedTabs[idx - 1] : null;
                        const nextTab =
                          idx >= 0 && idx < orderedTabs.length - 1
                            ? orderedTabs[idx + 1]
                            : null;
                        const appAccessMsg = `Olá, ${selectedPatient.full_name}! Seu acompanhamento nutricional e seu plano alimentar no App Exclusivo Elen Azambuja já estão atualizados. Acesse seu aplicativo privado por aqui: ${typeof window !== 'undefined' ? window.location.origin : 'https://elen-azambuja-nutri.vercel.app'}/login`;
                        const cleanPhone = (selectedPatient.phone || '').replace(
                          /\D/g,
                          '',
                        );
                        const waAppUrl = `https://wa.me/${cleanPhone ? (cleanPhone.startsWith('55') ? cleanPhone : `55${cleanPhone}`) : ''}?text=${encodeURIComponent(appAccessMsg)}`;

                        return (
                          <div className="bg-creamCard rounded-3xl p-4 sm:p-5 border border-silkIvory shadow-soft flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                            {prevTab ? (
                              <button
                                type="button"
                                onClick={() => setRecordTab(prevTab.id)}
                                className="px-5 py-2.5 rounded-full border border-nudeEmber text-burgundy hover:bg-silkIvory text-[10.5px] font-semibold uppercase tracking-widest inline-flex items-center justify-center gap-1.5 transition cursor-pointer"
                              >
                                <ArrowLeft className="w-3.5 h-3.5" />
                                <span>Voltar: {prevTab.label}</span>
                              </button>
                            ) : (
                              <span className="text-[11px] text-feathers text-center sm:text-left">
                                Etapa 1 de 6 • Comece revisando o perfil clínico
                              </span>
                            )}

                            {nextTab ? (
                              <button
                                type="button"
                                onClick={() => setRecordTab(nextTab.id)}
                                className="px-6 py-3 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[10.5px] font-semibold uppercase tracking-widest inline-flex items-center justify-center gap-1.5 transition shadow-soft cursor-pointer"
                              >
                                <span>Próxima Etapa: {nextTab.label}</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            ) : (
                              <a
                                href={waAppUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-6 py-3 rounded-full bg-oliveBrand hover:bg-oliveDeep text-silkIvory text-[10.5px] font-semibold uppercase tracking-widest inline-flex items-center justify-center gap-2 transition shadow-soft"
                              >
                                <MessageCircle className="w-4 h-4" />
                                <span>Enviar Acesso do App no WhatsApp</span>
                              </a>
                            )}
                          </div>
                        );
                      })()}
                    </>
                  ) : (
                    <div className="bg-creamCard rounded-3xl p-10 border border-silkIvory text-center text-sm text-feathers">
                      Selecione uma paciente ou clique em “Cadastrar / Convidar
                      Paciente”.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ================= 3. AGENDA GLOBAL & LINK AUTOMÁTICO DE ANAMNESE ================= */}
          {section === 'agenda' && (
            <div className="space-y-6">
              <div className="border-b border-silkIvory pb-5">
                <span className="text-[10px] uppercase tracking-[0.24em] text-blushed font-semibold block">
                  Passo 1 • Agendamento &amp; Envio da Pré-Consulta
                </span>
                <h1 className="font-display text-3xl sm:text-5xl text-burgundy mt-1">
                  Agenda de{' '}
                  <span className="font-serif italic text-blushed">
                    Consultas &amp; Retornos
                  </span>
                </h1>
                <p className="text-xs sm:text-sm text-oliveDeep/85 font-light mt-2 max-w-2xl">
                  Ao agendar qualquer consulta abaixo, o sistema gera
                  automaticamente um{' '}
                  <strong>link exclusivo da Anamnese Pré-Consulta</strong> para
                  você enviar à cliente no WhatsApp. Assim que ela responder, o
                  status muda aqui automaticamente.
                </p>
              </div>

              <form
                onSubmit={(e) => void handleCreateAppointment(e)}
                className="bg-creamCard rounded-3xl p-6 sm:p-7 border border-silkIvory shadow-soft space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-2xl text-burgundy">
                      Agendar Consulta &amp; Gerar Link da Anamnese
                    </h2>
                    <p className="text-xs text-feathers mt-0.5">
                      Escolha se é uma nova cliente do WhatsApp ou uma paciente
                      que já tem prontuário.
                    </p>
                  </div>
                  <div className="inline-flex rounded-full bg-paperIvory border border-silkIvory p-1 self-start">
                    <button
                      type="button"
                      onClick={() => {
                        setApptMode('guest');
                        setApptTitle('Primeira Consulta Nutricional');
                      }}
                      className={`px-4 py-1.5 rounded-full text-[10.5px] font-semibold uppercase tracking-wider transition cursor-pointer ${
                        apptMode === 'guest'
                          ? 'bg-burgundy text-silkIvory shadow-soft'
                          : 'text-sagebound hover:text-burgundy'
                      }`}
                    >
                      Nova Cliente
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setApptMode('patient');
                        setApptTitle('Retorno Nutricional');
                      }}
                      className={`px-4 py-1.5 rounded-full text-[10.5px] font-semibold uppercase tracking-wider transition cursor-pointer ${
                        apptMode === 'patient'
                          ? 'bg-burgundy text-silkIvory shadow-soft'
                          : 'text-sagebound hover:text-burgundy'
                      }`}
                    >
                      Paciente Cadastrada
                    </button>
                  </div>
                </div>

                {apptMode === 'guest' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      required
                      value={apptGuestName}
                      onChange={(e) => setApptGuestName(e.target.value)}
                      placeholder="Nome completo da cliente *"
                      className="px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory text-xs text-burgundy"
                    />
                    <input
                      type="tel"
                      value={apptGuestPhone}
                      onChange={(e) => setApptGuestPhone(e.target.value)}
                      placeholder="WhatsApp (ex: 67 99999-9999)"
                      className="px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory text-xs text-burgundy"
                    />
                    <input
                      type="email"
                      value={apptGuestEmail}
                      onChange={(e) => setApptGuestEmail(e.target.value)}
                      placeholder="E-mail (opcional)"
                      className="px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory text-xs text-burgundy"
                    />
                  </div>
                ) : (
                  <div>
                    <select
                      value={apptPatientId}
                      onChange={(e) => setApptPatientId(e.target.value)}
                      className="w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory text-xs text-burgundy"
                    >
                      {patients.length === 0 ? (
                        <option value="">
                          Nenhuma paciente cadastrada ainda — use &ldquo;Nova
                          Cliente&rdquo;
                        </option>
                      ) : (
                        patients.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.full_name} ({p.email || 'sem e-mail'})
                          </option>
                        ))
                      )}
                    </select>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <input
                    type="text"
                    value={apptTitle}
                    onChange={(e) => setApptTitle(e.target.value)}
                    placeholder="Tipo de consulta"
                    className="sm:col-span-4 px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory text-xs text-burgundy"
                  />
                  <select
                    value={apptModality}
                    onChange={(e) =>
                      setApptModality(
                        e.target.value as 'On-line' | 'Presencial'
                      )
                    }
                    className="sm:col-span-2 px-3.5 py-3 rounded-2xl bg-paperIvory border border-silkIvory text-xs text-burgundy"
                  >
                    <option value="On-line">On-line</option>
                    <option value="Presencial">Presencial</option>
                  </select>
                  <input
                    type="date"
                    required
                    value={apptDate}
                    onChange={(e) => setApptDate(e.target.value)}
                    className="sm:col-span-2 px-3.5 py-3 rounded-2xl bg-paperIvory border border-silkIvory text-xs text-burgundy"
                  />
                  <input
                    type="text"
                    value={apptTime}
                    onChange={(e) => setApptTime(e.target.value)}
                    placeholder="14:30"
                    className="sm:col-span-1 px-3 py-3 rounded-2xl bg-paperIvory border border-silkIvory text-xs text-burgundy"
                  />
                  <button
                    type="submit"
                    className="sm:col-span-3 py-3 px-4 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[10px] font-semibold uppercase tracking-widest transition shadow-soft cursor-pointer"
                  >
                    + Agendar e Gerar Link
                  </button>
                </div>
              </form>

              {/* CARD CELEBRATÓRIO DO LINK RECÉM-GERADO */}
              {lastGeneratedAppt && (
                <div className="rounded-[28px] bg-satin-burgundy text-silkIvory p-6 sm:p-7 shadow-luxury space-y-4 animate-fade-in">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase tracking-[0.24em] text-nudeEmber font-semibold block">
                        Consulta Agendada • Link Exclusivo Criado
                      </span>
                      <h3 className="font-display text-2xl sm:text-3xl text-silkIvory">
                        Anamnese pronta para {lastGeneratedAppt.patient_name}
                      </h3>
                      <p className="text-xs text-silkIvory/80 font-light">
                        {lastGeneratedAppt.title} ({lastGeneratedAppt.modality})
                        • {formatISODateToBR(lastGeneratedAppt.scheduled_date)}{' '}
                        às {lastGeneratedAppt.scheduled_time}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setLastGeneratedAppt(null)}
                      className="p-2 rounded-full bg-silkIvory/10 hover:bg-silkIvory/20 text-silkIvory/80 transition cursor-pointer"
                      aria-label="Fechar aviso"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="rounded-2xl bg-burgundyDeep/60 border border-silkIvory/15 px-4 py-3 text-xs text-nudeEmber break-all font-mono">
                    {buildAppointmentAnamnesisUrl(lastGeneratedAppt)}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildAppointmentWhatsAppUrl(lastGeneratedAppt)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 rounded-full bg-silkIvory hover:bg-paperIvory text-burgundy text-[10.5px] font-semibold uppercase tracking-widest inline-flex items-center gap-2 transition shadow-soft"
                    >
                      <MessageCircle className="w-4 h-4 text-oliveBrand" />
                      <span>Enviar Link no WhatsApp da Cliente</span>
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        void handleCopyApptAnamnesisLink(lastGeneratedAppt)
                      }
                      className="px-5 py-3 rounded-full border border-nudeEmber/60 hover:bg-silkIvory/10 text-silkIvory text-[10.5px] font-semibold uppercase tracking-widest inline-flex items-center gap-2 transition cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copiar Link da Anamnese</span>
                    </button>
                  </div>
                </div>
              )}

              {/* LISTA DE CONSULTAS COM LINK EXCLUSIVO + STATUS DA ANAMNESE */}
              <div className="space-y-3">
                {allAppointments.length === 0 ? (
                  <div className="bg-creamCard rounded-3xl p-8 border border-silkIvory text-center text-sm text-feathers">
                    Nenhuma consulta agendada ainda. Use o formulário acima para
                    agendar e gerar o link exclusivo de Anamnese.
                  </div>
                ) : (
                  allAppointments.map((a) => {
                    const answered = Boolean(a.anamnesis_submitted_at);
                    return (
                      <div
                        key={a.id}
                        className="bg-creamCard rounded-3xl p-5 sm:p-6 border border-silkIvory shadow-soft space-y-4"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="font-display text-2xl text-burgundy">
                                {a.patient_name}
                              </p>
                              {!a.patient_id && (
                                <span className="px-2.5 py-0.5 rounded-full bg-nudeEmber/25 text-burgundy text-[9.5px] font-semibold uppercase tracking-wider">
                                  Nova Cliente
                                </span>
                              )}
                              {answered ? (
                                <span className="px-2.5 py-0.5 rounded-full bg-oliveBrand/15 text-oliveDeep text-[9.5px] font-semibold uppercase tracking-wider inline-flex items-center gap-1">
                                  <Check className="w-3 h-3" />
                                  Anamnese Respondida
                                </span>
                              ) : (
                                <span className="px-2.5 py-0.5 rounded-full bg-honeyGold/15 text-honeyGold text-[9.5px] font-semibold uppercase tracking-wider">
                                  Aguardando Anamnese
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-sagebound">
                              {a.title} ({a.modality}) •{' '}
                              <span className="tabular-nums font-medium text-burgundy">
                                {formatISODateToBR(a.scheduled_date)} às{' '}
                                {a.scheduled_time}
                              </span>
                            </p>
                          </div>

                          <select
                            value={a.status}
                            onChange={(e) =>
                              void handleUpdateApptStatus(
                                a.id,
                                e.target.value as AppointmentItem['status']
                              )
                            }
                            className="px-4 py-2 rounded-full bg-silkIvory text-burgundy text-[10.5px] font-semibold uppercase"
                          >
                            <option value="agendada">Agendada</option>
                            <option value="confirmada">Confirmada</option>
                            <option value="realizada">Realizada</option>
                            <option value="remarcada">Remarcada</option>
                            <option value="cancelada">Cancelada</option>
                          </select>
                        </div>

                        <div className="pt-3 border-t border-silkIvory flex flex-wrap items-center gap-2.5">
                          {answered ? (
                            <button
                              type="button"
                              onClick={() => setSection('preconsultas')}
                              className="px-4 py-2 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[10px] font-semibold uppercase tracking-widest inline-flex items-center gap-1.5 transition cursor-pointer"
                            >
                              <ClipboardList className="w-3.5 h-3.5" />
                              <span>Ler Anamnese Recebida →</span>
                            </button>
                          ) : (
                            <>
                              <a
                                href={buildAppointmentWhatsAppUrl(a)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-4 py-2 rounded-full bg-oliveBrand hover:bg-oliveDeep text-silkIvory text-[10px] font-semibold uppercase tracking-widest inline-flex items-center gap-1.5 transition"
                              >
                                <MessageCircle className="w-3.5 h-3.5" />
                                <span>Enviar Link Anamnese no WhatsApp</span>
                              </a>
                              <button
                                type="button"
                                onClick={() =>
                                  void handleCopyApptAnamnesisLink(a)
                                }
                                className="px-4 py-2 rounded-full border border-nudeEmber text-burgundy hover:bg-silkIvory text-[10px] font-semibold uppercase tracking-widest inline-flex items-center gap-1.5 transition cursor-pointer"
                              >
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copiar Link Anamnese</span>
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}

          {/* ================= 4. BIBLIOTECA VIP (CMS) ================= */}
          {section === 'biblioteca' && (
            <div className="space-y-6">
              <div className="border-b border-silkIvory pb-5">
                <span className="text-[10px] uppercase tracking-[0.24em] text-sagebound font-semibold block">
                  Gestor de Conteúdos das Pacientes
                </span>
                <h1 className="font-display text-3xl sm:text-5xl text-burgundy mt-1">
                  Biblioteca VIP{' '}
                  <span className="font-serif italic text-blushed">
                    Elen Azambuja
                  </span>
                </h1>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <form
                  onSubmit={handleSaveGuide}
                  className="lg:col-span-5 bg-creamCard rounded-3xl p-6 border border-silkIvory shadow-soft space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-2xl text-burgundy">
                      {editingGuideId
                        ? 'Editar Material'
                        : 'Publicar Novo Material'}
                    </h2>
                    {editingGuideId && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingGuideId(null);
                          setGTitle('');
                          setGSummary('');
                          setGTag('');
                          setGItemsText('');
                          setGElenNote('');
                        }}
                        className="text-xs text-blushed hover:underline"
                      >
                        Cancelar edição
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <select
                      value={gCategory}
                      onChange={(e) =>
                        setGCategory(e.target.value as GuideItem['category'])
                      }
                      className="px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
                    >
                      <option value="Receitas">Receitas</option>
                      <option value="Rótulos">Rótulos</option>
                      <option value="Restaurantes">Restaurantes</option>
                      <option value="Intestino">Intestino</option>
                    </select>
                    <input
                      type="text"
                      value={gTag}
                      onChange={(e) => setGTag(e.target.value)}
                      placeholder="Tag (ex.: Fase Lútea)"
                      className="px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
                    />
                  </div>

                  <input
                    type="text"
                    required
                    value={gTitle}
                    onChange={(e) => setGTitle(e.target.value)}
                    placeholder="Título do guia ou receita"
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
                  />

                  <textarea
                    rows={2}
                    required
                    value={gSummary}
                    onChange={(e) => setGSummary(e.target.value)}
                    placeholder="Resumo curto..."
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs resize-none"
                  />

                  <textarea
                    rows={4}
                    value={gItemsText}
                    onChange={(e) => setGItemsText(e.target.value)}
                    placeholder="Ingredientes ou tópicos (um por linha)"
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs resize-none"
                  />

                  <textarea
                    rows={2}
                    value={gElenNote}
                    onChange={(e) => setGElenNote(e.target.value)}
                    placeholder="Olhar Clínico da Elen..."
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs resize-none"
                  />

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-oliveBrand hover:bg-oliveDeep text-silkIvory text-[11px] font-semibold uppercase tracking-widest transition"
                  >
                    {editingGuideId
                      ? 'Salvar Alterações'
                      : 'Publicar para Todas as Pacientes'}
                  </button>
                </form>

                <div className="lg:col-span-7 space-y-3">
                  {guides.map((g) => (
                    <article
                      key={g.id}
                      className="bg-creamCard rounded-3xl p-5 border border-silkIvory shadow-soft flex items-start justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <span className="text-[10px] uppercase tracking-[0.2em] text-oliveDeep font-semibold">
                          {g.category} • {g.tag}
                        </span>
                        <h3 className="font-display text-2xl text-burgundy leading-snug">
                          {g.title}
                        </h3>
                        <p className="text-xs text-burgundy/75 font-light">
                          {g.summary}
                        </p>
                      </div>
                      <div className="flex flex-col gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingGuideId(g.id);
                            setGCategory(g.category);
                            setGTag(g.tag);
                            setGTitle(g.title);
                            setGSummary(g.summary);
                            setGItemsText(
                              g.sections.flatMap((s) => s.items).join('\n')
                            );
                            setGElenNote(g.elenNote);
                          }}
                          className="px-3.5 py-1.5 rounded-full bg-silkIvory text-burgundy text-[10px] font-semibold uppercase"
                        >
                          Editar
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDeleteGuide(g.id)}
                          className="px-3.5 py-1.5 rounded-full border border-nudeEmber/60 text-blushed text-[10px] font-semibold uppercase"
                        >
                          Excluir
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ================= 5. CONFIGURAÇÕES ================= */}
          {section === 'config' && (
            <div className="space-y-6">
              <div className="border-b border-silkIvory pb-5">
                <span className="text-[10px] uppercase tracking-[0.24em] text-sagebound font-semibold block">
                  Configurações da Plataforma
                </span>
                <h1 className="font-display text-3xl sm:text-5xl text-burgundy mt-1">
                  Consultório Digital
                </h1>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-creamCard rounded-3xl p-6 border border-silkIvory shadow-soft space-y-4">
                  <div className="flex items-center gap-2 text-oliveBrand">
                    <ShieldCheck className="w-5 h-5" />
                    <h2 className="font-display text-2xl text-burgundy">
                      Conta Administrativa
                    </h2>
                  </div>
                  <p className="text-xs text-burgundy/80 font-light">
                    Conectada como <strong>{userEmail}</strong> com privilégio
                    de <strong>Nutricionista (Admin)</strong> protegido por RLS
                    no Supabase.
                  </p>
                  <p className="text-xs text-feathers">
                    WhatsApp oficial integrado: <strong>{WHATSAPP_DISPLAY}</strong>
                  </p>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="px-5 py-2.5 rounded-full border border-nudeEmber text-blushed hover:bg-silkIvory text-[10.5px] font-semibold uppercase tracking-widest transition"
                  >
                    Encerrar Sessão
                  </button>
                </div>

                <div className="bg-creamCard rounded-3xl p-6 border border-silkIvory shadow-soft space-y-4">
                  <div className="flex items-center gap-2 text-blushed">
                    <CheckCircle2 className="w-5 h-5" />
                    <h2 className="font-display text-2xl text-burgundy">
                      Links Oficiais da Clínica
                    </h2>
                  </div>
                  <p className="text-xs text-burgundy/80 font-light leading-relaxed">
                    Copie rapidamente o link da bio do Instagram, da anamnese
                    pré-consulta (sem login) ou do cadastro das pacientes.
                  </p>
                  <div className="flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyPath(
                          '/bio',
                          'Link da Bio do Instagram (/bio) copiado!',
                        )
                      }
                      className="px-5 py-3 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[10.5px] font-semibold uppercase tracking-widest inline-flex items-center justify-center gap-2 transition"
                    >
                      <Copy className="w-4 h-4" />
                      <span>Copiar Link da Bio do Instagram (/bio)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyPath(
                          '/anamnese',
                          'Link da Anamnese Pré-Consulta (/anamnese) copiado!',
                        )
                      }
                      className="px-5 py-3 rounded-full bg-oliveBrand hover:bg-oliveDeep text-silkIvory text-[10.5px] font-semibold uppercase tracking-widest inline-flex items-center justify-center gap-2 transition"
                    >
                      <Copy className="w-4 h-4" />
                      <span>Copiar Link Anamnese Pré-Consulta</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyPortalLink}
                      className="px-5 py-3 rounded-full border border-nudeEmber text-burgundy hover:bg-silkIvory text-[10.5px] font-semibold uppercase tracking-widest inline-flex items-center justify-center gap-2 transition"
                    >
                      <Copy className="w-4 h-4" />
                      <span>Copiar Link de Cadastro das Pacientes</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* MODAL CADASTRAR / CONVIDAR NOVA PACIENTE */}
      {inviteModalOpen && (
        <div className="fixed inset-0 z-50 bg-burgundyDeep/65 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateInvite}
            className="animate-fade-in w-full max-w-lg bg-paperIvory rounded-3xl p-6 sm:p-7 shadow-luxury border border-nudeEmber/45 space-y-4"
          >
            <div className="flex items-start justify-between border-b border-silkIvory pb-3">
              <div>
                <span className="text-[10px] uppercase tracking-[0.22em] text-blushed font-semibold block">
                  Pré-cadastro de Paciente
                </span>
                <h3 className="font-display text-3xl text-burgundy">
                  Cadastrar Nova Paciente
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setInviteModalOpen(false)}
                className="w-8 h-8 rounded-full bg-silkIvory flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-burgundy/75 font-light">
              Quando a paciente criar a conta usando este e-mail, o plano e os
              objetivos cadastrados aqui serão vinculados automaticamente.
            </p>

            <div className="space-y-3">
              <input
                type="text"
                required
                value={invName}
                onChange={(e) => setInvName(e.target.value)}
                placeholder="Nome completo da paciente"
                className="w-full px-4 py-3 rounded-2xl bg-creamCard border border-silkIvory text-sm"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="email"
                  value={invEmail}
                  onChange={(e) => setInvEmail(e.target.value)}
                  placeholder="E-mail da paciente"
                  className="w-full px-4 py-3 rounded-2xl bg-creamCard border border-silkIvory text-sm"
                />
                <input
                  type="text"
                  value={invPhone}
                  onChange={(e) => setInvPhone(e.target.value)}
                  placeholder="WhatsApp (ex.: 67999999999)"
                  className="w-full px-4 py-3 rounded-2xl bg-creamCard border border-silkIvory text-sm"
                />
              </div>
              <input
                type="text"
                value={invPlan}
                onChange={(e) => setInvPlan(e.target.value)}
                placeholder="Plano (ex.: Plano Trimestral Ativo)"
                className="w-full px-4 py-3 rounded-2xl bg-creamCard border border-silkIvory text-sm"
              />
              <div className="flex flex-wrap gap-1.5">
                {CLINICAL_CONDITIONS.slice(0, 6).map((c) => {
                  const active = invTags.includes(c);
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() =>
                        setInvTags((prev) =>
                          active ? prev.filter((x) => x !== c) : [...prev, c]
                        )
                      }
                      className={`px-3 py-1 rounded-full text-[11px] border transition ${
                        active
                          ? 'bg-oliveBrand text-silkIvory border-oliveBrand'
                          : 'bg-creamCard text-burgundy/75 border-silkIvory'
                      }`}
                    >
                      {c}
                    </button>
                  );
                })}
              </div>
              <textarea
                rows={2}
                value={invObjective}
                onChange={(e) => setInvObjective(e.target.value)}
                placeholder="Objetivo inicial do acompanhamento..."
                className="w-full px-4 py-3 rounded-2xl bg-creamCard border border-silkIvory text-xs resize-none"
              />
            </div>

            <div className="flex gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setInviteModalOpen(false)}
                className="flex-1 py-3 rounded-full bg-silkIvory text-burgundy text-[11px] font-semibold uppercase tracking-wider"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="flex-1 py-3 rounded-full bg-burgundy text-silkIvory text-[11px] font-semibold uppercase tracking-wider"
              >
                Cadastrar &amp; Gerar Convite
              </button>
            </div>
          </form>
        </div>
      )}

      {/* TOAST */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50">
          <div className="px-5 py-3 rounded-full bg-burgundy text-silkIvory text-xs font-medium shadow-luxury border border-nudeEmber/40 flex items-center gap-2.5">
            <AlertCircle className="w-3.5 h-3.5 text-nudeEmber shrink-0" />
            <span>{toast}</span>
          </div>
        </div>
      )}
    </div>
  );
}
