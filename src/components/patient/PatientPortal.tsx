'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Calendar,
  Check,
  ClipboardCheck,
  Copy,
  Droplets,
  HeartPulse,
  LayoutDashboard,
  LogOut,
  MessageCircle,
  Plus,
  Printer,
  RefreshCw,
  Search,
  ShieldCheck,
  Stethoscope,
  Trash2,
  Utensils,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import {
  buildShoppingList,
  CLINICAL_CONDITIONS,
  createDefaultPatientState,
  CYCLE_PHASES,
  DEFAULT_ANAMNESIS,
  DEFAULT_GUIDES,
  DEFAULT_SELECTED_OPTIONS,
  evaluateExamStatus,
  formatISODateToBR,
  formatLiters,
  getOptionForSlot,
  INSTAGRAM_HANDLE,
  MEAL_CATALOG,
  SYMPTOM_FIELDS,
  todayISODate,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from '@/lib/brand';
import type {
  AnamnesisData,
  AppointmentItem,
  CyclePhaseId,
  GuideCategory,
  GuideItem,
  LabExam,
  MealItem,
  PatientAppState,
  PatientSection,
  PreConsultChecks,
  RoutineItem,
  SymptomScores,
  WeeklyPoint,
} from '@/lib/types';
import { MonogramEA } from '@/components/Monogram';
import {
  PatientExamModal,
  PatientGuideModal,
  PatientRoutineModal,
  PatientSwapModal,
} from '@/components/patient/PatientModals';

const STORAGE_KEY = 'ea_saas_patient_preview_v1';

function EvolutionChart({ history }: { history: WeeklyPoint[] }) {
  const safe =
    history.length >= 2
      ? history
      : [
          { date: 'Início', label: 'Início', discomfort: 70, energy: 45 },
          { date: 'Hoje', label: 'Hoje', discomfort: 25, energy: 85 },
        ];

  const w = 520;
  const h = 180;
  const padX = 28;
  const padTop = 18;
  const padBot = 30;
  const plotW = w - padX * 2;
  const plotH = h - padTop - padBot;

  const xPos = (i: number) =>
    padX + (plotW * i) / Math.max(1, safe.length - 1);
  const yPos = (val: number) =>
    padTop + plotH - (plotH * Math.max(5, Math.min(100, val))) / 100;

  const energyPts = safe
    .map((pt, i) => `${xPos(i).toFixed(1)},${yPos(pt.energy).toFixed(1)}`)
    .join(' ');
  const disPts = safe
    .map((pt, i) => `${xPos(i).toFixed(1)},${yPos(pt.discomfort).toFixed(1)}`)
    .join(' ');

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto overflow-visible">
      {[0, 0.5, 1].map((frac) => (
        <line
          key={frac}
          x1={padX}
          y1={padTop + plotH * frac}
          x2={w - padX}
          y2={padTop + plotH * frac}
          stroke="rgba(233,229,222,0.16)"
          strokeWidth="1"
          strokeDasharray={frac === 0.5 ? '4 4' : undefined}
        />
      ))}
      <polyline
        fill="none"
        stroke="#C1A298"
        strokeWidth="2.4"
        strokeDasharray="5 4"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={disPts}
      />
      <polyline
        fill="none"
        stroke="#F4F1EA"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={energyPts}
      />
      {safe.map((pt, i) => (
        <g key={`${pt.label}-${i}`}>
          <circle cx={xPos(i)} cy={yPos(pt.discomfort)} r="4" fill="#C1A298" />
          <circle
            cx={xPos(i)}
            cy={yPos(pt.energy)}
            r="4.5"
            fill="#F4F1EA"
            stroke="#42201F"
            strokeWidth="1.4"
          />
          <text
            x={xPos(i)}
            y={h - 6}
            textAnchor="middle"
            fontSize="11"
            fill="rgba(233,229,222,0.85)"
            fontFamily="var(--font-montserrat), sans-serif"
          >
            {pt.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function PatientPortal() {
  const [section, setSection] = useState<PatientSection>('inicio');
  const [state, setState] = useState<PatientAppState>(() =>
    createDefaultPatientState()
  );
  const [guides, setGuides] = useState<GuideItem[]>(DEFAULT_GUIDES);
  const [userId, setUserId] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  // Sub-filters & UI state
  const [planTab, setPlanTab] = useState<'cardapio' | 'compras'>('cardapio');
  const [guideCategory, setGuideCategory] = useState<GuideCategory>('Todos');
  const [guideQuery, setGuideQuery] = useState('');
  const [expandedExamId, setExpandedExamId] = useState<string | null>(
    'ferritina'
  );

  // Modals
  const [swapTarget, setSwapTarget] = useState<{
    slotId: string;
    mealTitle: string;
  } | null>(null);
  const [openGuide, setOpenGuide] = useState<GuideItem | null>(null);
  const [examModal, setExamModal] = useState<{
    open: boolean;
    exam: LabExam | null;
  }>({ open: false, exam: null });
  const [routineModalOpen, setRoutineModalOpen] = useState(false);

  // Toast
  const [toast, setToast] = useState<string | null>(null);
  const toastRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastRef.current) clearTimeout(toastRef.current);
    toastRef.current = setTimeout(() => setToast(null), 2800);
  }, []);

  const copyText = useCallback(
    async (text: string, msg: string) => {
      try {
        await navigator.clipboard.writeText(text);
        showToast(msg);
      } catch {
        showToast('Não foi possível copiar.');
      }
    },
    [showToast]
  );

  const saveLocal = useCallback((next: PatientAppState) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }, []);

  const updateState = useCallback(
    (updater: (prev: PatientAppState) => PatientAppState) => {
      setState((prev) => {
        const next = updater(prev);
        if (!userId) saveLocal(next);
        return next;
      });
    },
    [saveLocal, userId]
  );

  const loadCloudData = useCallback(async (uid: string, email: string | null) => {
    const supabase = createClient();
    const today = todayISODate();

    const [profRes, logsRes, routRes, examsRes, planRes, apptRes, guidesRes] =
      await Promise.all([
        supabase.from('profiles').select('*').eq('id', uid).maybeSingle(),
        supabase
          .from('daily_logs')
          .select('*')
          .eq('user_id', uid)
          .order('log_date', { ascending: true })
          .limit(14),
        supabase
          .from('routine_items')
          .select('*')
          .eq('user_id', uid)
          .order('sort_order', { ascending: true })
          .order('created_at', { ascending: true }),
        supabase
          .from('lab_exams')
          .select('*')
          .eq('user_id', uid)
          .order('created_at', { ascending: false }),
        supabase
          .from('meal_plans')
          .select('*')
          .eq('user_id', uid)
          .eq('is_active', true)
          .order('updated_at', { ascending: false })
          .limit(1)
          .maybeSingle(),
        supabase
          .from('appointments')
          .select('*')
          .eq('patient_id', uid)
          .order('scheduled_date', { ascending: true }),
        supabase
          .from('guides')
          .select('*')
          .eq('published', true)
          .order('sort_order', { ascending: true }),
      ]);

    if (guidesRes.data && guidesRes.data.length > 0) {
      setGuides(
        guidesRes.data.map((g) => ({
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
    }

    const prof = profRes.data;
    const logs = logsRes.data || [];
    const todayLog = logs.find((l) => l.log_date === today);

    const historyPoints: WeeklyPoint[] = logs.slice(-7).map((l) => ({
      date: l.log_date,
      label:
        l.log_date === today
          ? 'Hoje'
          : `${l.log_date.slice(8, 10)}/${l.log_date.slice(5, 7)}`,
      discomfort: l.discomfort_score ?? 25,
      energy: l.energy_score ?? 80,
      waterMl: l.water_ml ?? 0,
      note: l.symptom_note ?? '',
    }));

    const mappedRoutine: RoutineItem[] = (routRes.data || []).map((r) => ({
      id: r.id,
      time: r.time_label,
      title: r.title,
      desc: r.description,
      done: r.last_completed_date === today ? Boolean(r.is_done) : false,
      custom: Boolean(r.is_custom),
      sortOrder: r.sort_order ?? 0,
    }));

    const mappedExams: LabExam[] = (examsRes.data || []).map((e) => ({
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
    }));

    const customPlan = planRes.data;
    const customMeals =
      customPlan && Array.isArray(customPlan.meals) && customPlan.meals.length > 0
        ? (customPlan.meals as MealItem[])
        : MEAL_CATALOG;

    setState((prev) => ({
      ...prev,
      profile: {
        id: uid,
        role: prof?.role === 'nutritionist' ? 'nutritionist' : 'patient',
        fullName: prof?.full_name || 'Paciente',
        email: email || prof?.email || undefined,
        phone: prof?.phone || undefined,
        status: prof?.status || 'ativa',
        focusTags: Array.isArray(prof?.focus_tags)
          ? prof.focus_tags
          : prev.profile.focusTags,
        cycleDay: prof?.cycle_day ?? 22,
        cycleLength: prof?.cycle_length ?? 28,
        planType: prof?.plan_type || 'Plano Trimestral Ativo',
        cycleObjective: prof?.cycle_objective || prev.profile.cycleObjective,
        bioactiveFocus: prof?.bioactive_focus || prev.profile.bioactiveFocus,
        nextConsultTitle:
          prof?.next_consult_title || prev.profile.nextConsultTitle,
        nextConsultDate: prof?.next_consult_date || prev.profile.nextConsultDate,
        nextConsultTime: prof?.next_consult_time || prev.profile.nextConsultTime,
        nextConsultMode: prof?.next_consult_mode || prev.profile.nextConsultMode,
        anamnesis: {
          ...DEFAULT_ANAMNESIS,
          ...((prof?.anamnesis as Partial<AnamnesisData>) || {}),
        },
      },
      cyclePhase: (prof?.cycle_phase as CyclePhaseId) || 'lutea',
      waterGoalMl: prof?.water_goal_ml || 2250,
      selectedOptions:
        (prof?.selected_meal_options as Record<string, string>) ||
        DEFAULT_SELECTED_OPTIONS,
      shoppingChecked:
        (prof?.shopping_checked as Record<string, boolean>) || {},
      preConsultChecks:
        (prof?.pre_consult_checks as PreConsultChecks) || prev.preConsultChecks,
      mealPlan: {
        id: customPlan?.id,
        userId: uid,
        title: customPlan?.title || prev.mealPlan.title,
        phaseFocus: customPlan?.phase_focus || prev.mealPlan.phaseFocus,
        notes: customPlan?.notes || prev.mealPlan.notes,
        meals: customMeals,
      },
      waterMl: todayLog?.water_ml ?? 0,
      mealsDone: (todayLog?.meals_done as Record<string, boolean>) || {
        cafe: false,
        almoco: false,
        lanche: false,
        jantar: false,
      },
      todaySymptoms:
        (todayLog?.symptoms as SymptomScores) || prev.todaySymptoms,
      symptomNote: todayLog?.symptom_note ?? '',
      symptomLoggedToday: Boolean(todayLog?.symptom_logged),
      weeklyHistory:
        historyPoints.length >= 2 ? historyPoints : prev.weeklyHistory,
      routine: mappedRoutine.length > 0 ? mappedRoutine : prev.routine,
      exams: mappedExams.length > 0 ? mappedExams : prev.exams,
      appointments: (apptRes.data as AppointmentItem[]) || [],
    }));
    if (mappedExams.length > 0) setExpandedExamId(mappedExams[0].id);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const supabase = createClient();

    async function init() {
      const [{ data: guidesData }, { data: { session } }] = await Promise.all([
        supabase
          .from('guides')
          .select('*')
          .eq('published', true)
          .order('sort_order', { ascending: true }),
        supabase.auth.getSession(),
      ]);

      if (cancelled) return;

      if (guidesData && guidesData.length > 0) {
        setGuides(
          guidesData.map((g) => ({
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
      }

      if (session?.user) {
        setUserId(session.user.id);
        setUserEmail(session.user.email ?? null);
        await loadCloudData(session.user.id, session.user.email ?? null);
      } else {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw) as Partial<PatientAppState>;
            setState((prev) => ({
              ...prev,
              ...parsed,
              profile: { ...prev.profile, ...(parsed.profile || {}) },
            }));
          }
        } catch {
          // ignore
        }
      }
    }

    void init();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUserId(session.user.id);
        setUserEmail(session.user.email ?? null);
        void loadCloudData(session.user.id, session.user.email ?? null);
      } else {
        setUserId(null);
        setUserEmail(null);
      }
    });

    return () => {
      cancelled = true;
      subscription.unsubscribe();
    };
  }, [loadCloudData]);

  const syncDailyLog = useCallback(
    async (
      uid: string,
      patch: Partial<{
        cycle_phase: CyclePhaseId;
        water_ml: number;
        meals_done: Record<string, boolean>;
        symptoms: SymptomScores;
        symptom_note: string;
        symptom_logged: boolean;
        discomfort_score: number;
        energy_score: number;
      }>
    ) => {
      const supabase = createClient();
      await supabase.from('daily_logs').upsert(
        { user_id: uid, log_date: todayISODate(), ...patch },
        { onConflict: 'user_id,log_date' }
      );
    },
    []
  );

  // Handlers
  const handleSelectPhase = (phaseId: CyclePhaseId) => {
    updateState((prev) => ({ ...prev, cyclePhase: phaseId }));
    showToast(`Bússola atualizada para ${CYCLE_PHASES[phaseId].name}.`);
    if (userId) {
      const supabase = createClient();
      void supabase
        .from('profiles')
        .update({ cycle_phase: phaseId })
        .eq('id', userId);
      void syncDailyLog(userId, { cycle_phase: phaseId });
    }
  };

  const handleAdjustWater = (delta: number) => {
    const nextWater = Math.max(0, Math.min(4500, state.waterMl + delta));
    updateState((prev) => ({ ...prev, waterMl: nextWater }));
    if (delta > 0 && nextWater >= state.waterGoalMl) {
      showToast('Meta diária de hidratação atingida!');
    }
    if (userId) void syncDailyLog(userId, { water_ml: nextWater });
  };

  const handleToggleRoutine = (id: string) => {
    const target = state.routine.find((r) => r.id === id);
    if (!target) return;
    const nextDone = !target.done;
    updateState((prev) => ({
      ...prev,
      routine: prev.routine.map((r) =>
        r.id === id ? { ...r, done: nextDone } : r
      ),
    }));
    if (nextDone) showToast(`"${target.title}" concluído.`);
    if (userId) {
      const supabase = createClient();
      void supabase
        .from('routine_items')
        .update({
          is_done: nextDone,
          last_completed_date: nextDone ? todayISODate() : null,
        })
        .eq('id', id)
        .eq('user_id', userId);
    }
  };

  const handleAddRoutine = async (time: string, title: string, desc: string) => {
    setRoutineModalOpen(false);
    if (userId) {
      const supabase = createClient();
      const { data } = await supabase
        .from('routine_items')
        .insert({
          user_id: userId,
          time_label: time,
          title,
          description: desc,
          is_custom: true,
          sort_order: state.routine.length + 1,
        })
        .select()
        .single();
      if (data) {
        updateState((prev) => ({
          ...prev,
          routine: [
            ...prev.routine,
            {
              id: data.id,
              time: data.time_label,
              title: data.title,
              desc: data.description,
              done: false,
              custom: true,
            },
          ],
        }));
      }
    } else {
      updateState((prev) => ({
        ...prev,
        routine: [
          ...prev.routine,
          { id: `r_${Date.now()}`, time, title, desc, done: false, custom: true },
        ],
      }));
    }
    showToast(`"${title}" adicionado ao protocolo diário.`);
  };

  const handleRemoveRoutine = (id: string) => {
    updateState((prev) => ({
      ...prev,
      routine: prev.routine.filter((r) => r.id !== id),
    }));
    showToast('Item removido.');
    if (userId) {
      const supabase = createClient();
      void supabase
        .from('routine_items')
        .delete()
        .eq('id', id)
        .eq('user_id', userId);
    }
  };

  const handleToggleMealDone = (mealId: string) => {
    const nextMeals = {
      ...state.mealsDone,
      [mealId]: !state.mealsDone[mealId],
    };
    updateState((prev) => ({ ...prev, mealsDone: nextMeals }));
    if (userId) void syncDailyLog(userId, { meals_done: nextMeals });
  };

  const handleApplySwap = (slotId: string, optionId: string) => {
    const next = { ...state.selectedOptions, [slotId]: optionId };
    updateState((prev) => ({ ...prev, selectedOptions: next }));
    setSwapTarget(null);
    showToast('Substituição aplicada e Lista de Compras atualizada!');
    if (userId) {
      const supabase = createClient();
      void supabase
        .from('profiles')
        .update({ selected_meal_options: next })
        .eq('id', userId);
    }
  };

  const handleToggleShopping = (itemName: string) => {
    const next = {
      ...state.shoppingChecked,
      [itemName]: !state.shoppingChecked[itemName],
    };
    updateState((prev) => ({ ...prev, shoppingChecked: next }));
    if (userId) {
      const supabase = createClient();
      void supabase
        .from('profiles')
        .update({ shopping_checked: next })
        .eq('id', userId);
    }
  };

  const handleCopyShopping = () => {
    const groups = buildShoppingList(state.selectedOptions, state.mealPlan.meals);
    const lines = ['LISTA DE COMPRAS — PLANO ELEN AZAMBUJA', ''];
    Object.entries(groups).forEach(([cat, items]) => {
      lines.push(`• ${cat.toUpperCase()}`);
      items.forEach((i) =>
        lines.push(`  [ ${state.shoppingChecked[i] ? 'x' : ' '} ] ${i}`)
      );
      lines.push('');
    });
    void copyText(lines.join('\n'), 'Lista de compras copiada!');
  };

  const handleSaveCheckin = () => {
    const s = state.todaySymptoms;
    const discomfortAvg = Math.round(
      ((s.colica + s.inchaco + s.pernas + s.doce) / 12) * 100
    );
    const energyAvg = Math.round(((s.energia + s.sono + s.intestino) / 9) * 100);

    updateState((prev) => {
      const nextHist = [...prev.weeklyHistory];
      if (nextHist.length > 0) {
        nextHist[nextHist.length - 1] = {
          date: todayISODate(),
          label: 'Hoje',
          discomfort: discomfortAvg,
          energy: energyAvg,
          waterMl: prev.waterMl,
          note: prev.symptomNote,
        };
      }
      return { ...prev, weeklyHistory: nextHist, symptomLoggedToday: true };
    });
    showToast('Check-in registrado e gráfico de evolução atualizado!');
    if (userId) {
      void syncDailyLog(userId, {
        symptoms: s,
        symptom_note: state.symptomNote,
        symptom_logged: true,
        discomfort_score: discomfortAvg,
        energy_score: energyAvg,
      });
    }
  };

  const handleSendSymptomsWhatsApp = () => {
    const phase = CYCLE_PHASES[state.cyclePhase];
    const msg = [
      `Olá, Elen! Segue o meu check-in pelo Portal da Paciente:`,
      ``,
      `• *Paciente:* ${state.profile.fullName}`,
      `• *Fase do ciclo:* ${phase.name}`,
      `• *Hidratação hoje:* ${formatLiters(state.waterMl)}`,
      ``,
      ...SYMPTOM_FIELDS.map(
        (f) => `• ${f.label}: ${f.scale[state.todaySymptoms[f.id] ?? 0]}`
      ),
      state.symptomNote.trim()
        ? `\n• *Observação:* ${state.symptomNote.trim()}`
        : '',
    ]
      .filter(Boolean)
      .join('\n');

    void copyText(msg, 'Resumo copiado e abrindo WhatsApp...');
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleSaveExam = async (payload: {
    id?: string;
    name: string;
    value: number;
    unit: string;
    date: string;
    note: string;
  }) => {
    setExamModal({ open: false, exam: null });
    if (payload.id) {
      updateState((prev) => ({
        ...prev,
        exams: prev.exams.map((e) =>
          e.id === payload.id
            ? {
                ...e,
                value: payload.value,
                unit: payload.unit,
                date: payload.date,
                note: payload.note || e.note,
              }
            : e
        ),
      }));
      setExpandedExamId(payload.id);
      showToast(`Exame "${payload.name}" atualizado!`);
      if (userId) {
        const supabase = createClient();
        await supabase
          .from('lab_exams')
          .update({
            value: payload.value,
            unit: payload.unit,
            collected_date: payload.date,
            clinical_note: payload.note,
          })
          .eq('id', payload.id)
          .eq('user_id', userId);
      }
    } else {
      const idealMin = Number((payload.value * 0.85).toFixed(1));
      const idealMax = Number((payload.value * 1.15).toFixed(1));
      const scaleMax = Math.max(payload.value * 1.6, 10);
      const clinicalNote =
        payload.note ||
        'Exame adicionado pela paciente para leitura funcional com a Elen na próxima consulta.';
      if (userId) {
        const supabase = createClient();
        const { data } = await supabase
          .from('lab_exams')
          .insert({
            user_id: userId,
            name: payload.name,
            category: 'Novo Marcador Clínico',
            value: payload.value,
            unit: payload.unit,
            collected_date: payload.date,
            lab_range: 'Avaliação em consulta',
            ideal_min: idealMin,
            ideal_max: idealMax,
            scale_max: scaleMax,
            ideal_label: 'Em avaliação clínica',
            clinical_note: clinicalNote,
          })
          .select()
          .single();
        if (data) {
          const added: LabExam = {
            id: data.id,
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
          };
          updateState((prev) => ({ ...prev, exams: [added, ...prev.exams] }));
          setExpandedExamId(added.id);
        }
      } else {
        const added: LabExam = {
          id: `exam_${Date.now()}`,
          name: payload.name,
          category: 'Novo Marcador Clínico',
          value: payload.value,
          unit: payload.unit,
          date: payload.date,
          labRange: 'Avaliação em consulta',
          idealMin,
          idealMax,
          scaleMax,
          idealLabel: 'Em avaliação clínica',
          note: clinicalNote,
        };
        updateState((prev) => ({ ...prev, exams: [added, ...prev.exams] }));
        setExpandedExamId(added.id);
      }
      showToast(`Novo exame "${payload.name}" adicionado!`);
    }
  };

  const handleSendExamsWhatsApp = () => {
    const msg = [
      `Olá, Elen! Segue meu painel de exames atualizado:`,
      ``,
      `• *Paciente:* ${state.profile.fullName}`,
      ``,
      ...state.exams.map((e) => {
        const st = evaluateExamStatus(e);
        return `• *${e.name}:* ${String(e.value).replace('.', ',')} ${e.unit} (${st.label} • ${e.date})`;
      }),
    ].join('\n');
    void copyText(msg, 'Resumo copiado e abrindo WhatsApp...');
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleSaveAnamnesis = async (e: React.FormEvent) => {
    e.preventDefault();
    if (userId) {
      const supabase = createClient();
      const { error } = await supabase
        .from('profiles')
        .update({ anamnesis: state.profile.anamnesis })
        .eq('id', userId);
      if (error) {
        showToast('Erro ao salvar anamnese.');
        return;
      }
    }
    showToast('Anamnese salva! A Elen já pode visualizar no seu prontuário.');
  };

  const handleTogglePreConsult = (key: keyof PreConsultChecks) => {
    const next = {
      ...state.preConsultChecks,
      [key]: !state.preConsultChecks[key],
    };
    updateState((prev) => ({ ...prev, preConsultChecks: next }));
    if (userId) {
      const supabase = createClient();
      void supabase
        .from('profiles')
        .update({ pre_consult_checks: next })
        .eq('id', userId);
    }
  };

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    setUserId(null);
    setUserEmail(null);
    setState(createDefaultPatientState());
    showToast('Sessão encerrada.');
  };

  // Derived metrics
  const phase = CYCLE_PHASES[state.cyclePhase] || CYCLE_PHASES.lutea;
  const waterPct = Math.min(
    100,
    Math.round((state.waterMl / state.waterGoalMl) * 100)
  );
  const routineDone = state.routine.filter((r) => r.done).length;
  const completedMeals = state.mealPlan.meals.filter(
    (m) => state.mealsDone[m.id]
  ).length;
  const idealExamsCount = state.exams.filter(
    (e) => evaluateExamStatus(e).tone === 'ideal'
  ).length;
  const shoppingGroups = buildShoppingList(
    state.selectedOptions,
    state.mealPlan.meals
  );
  const filteredGuides = guides.filter((g) => {
    const matchCat = guideCategory === 'Todos' || g.category === guideCategory;
    const q = guideQuery.trim().toLowerCase();
    const matchQ =
      !q ||
      g.title.toLowerCase().includes(q) ||
      g.summary.toLowerCase().includes(q) ||
      g.tag.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  const NAV_ITEMS: {
    id: PatientSection;
    label: string;
    short: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'inicio', label: 'Visão Geral', short: 'Início', icon: LayoutDashboard },
    { id: 'plano', label: 'Plano Alimentar', short: 'Plano', icon: Utensils },
    { id: 'saude', label: 'Diário & Evolução', short: 'Saúde', icon: HeartPulse },
    { id: 'exames', label: 'Exames Funcionais', short: 'Exames', icon: Stethoscope },
    { id: 'biblioteca', label: 'Biblioteca VIP', short: 'Guia', icon: BookOpen },
    { id: 'consultas', label: 'Consultas & Anamnese', short: 'Consultas', icon: Calendar },
  ];

  const whatsappDirectUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Olá, Elen! Sou a ${state.profile.fullName} e gostaria de falar sobre o meu acompanhamento.`
  )}`;

  return (
    <div className="min-h-screen bg-paperIvory text-burgundy flex flex-col lg:flex-row">
      {/* SIDEBAR FIXA (DESKTOP) */}
      <aside className="no-print hidden lg:flex lg:w-72 lg:shrink-0 lg:flex-col lg:justify-between bg-creamCard border-r border-silkIvory sticky top-0 h-screen p-6">
        <div className="space-y-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-oliveBrand flex items-center justify-center p-2 shadow-soft shrink-0">
              <MonogramEA stroke="#F4F1EA" className="w-full h-full" strokeWidth={2.3} />
            </div>
            <div className="leading-none">
              <p className="font-display text-lg tracking-[0.14em] text-burgundy">
                ELEN AZAMBUJA
              </p>
              <p className="text-[8.5px] uppercase tracking-[0.26em] text-sagebound mt-1">
                Portal da Paciente
              </p>
            </div>
          </Link>

          <nav className="space-y-1.5" aria-label="Menu principal">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSection(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-medium transition ${
                    active
                      ? 'bg-burgundy text-silkIvory shadow-soft'
                      : 'text-burgundy/75 hover:bg-silkIvory/70 hover:text-burgundy'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      active ? 'text-nudeEmber' : 'text-oliveBrand'
                    }`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-3 pt-6 border-t border-silkIvory">
          {userId && state.profile.role === 'nutritionist' && (
            <Link
              href="/admin"
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-oliveBrand hover:bg-oliveDeep text-silkIvory text-[10px] font-semibold uppercase tracking-widest transition"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Painel Admin</span>
            </Link>
          )}

          <div className="p-3.5 rounded-2xl bg-paperIvory border border-silkIvory space-y-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-burgundy truncate">
                {state.profile.fullName}
              </p>
              <span
                className={`text-[9px] font-semibold uppercase px-2 py-0.5 rounded-full ${
                  userId
                    ? 'bg-oliveBrand/15 text-oliveDeep'
                    : 'bg-silkIvory text-sagebound'
                }`}
              >
                {userId ? 'Nuvem' : 'Prévia'}
              </span>
            </div>
            <p className="text-[10.5px] text-feathers truncate">
              {userEmail || state.profile.planType}
            </p>
            {userId ? (
              <button
                type="button"
                onClick={handleSignOut}
                className="w-full mt-1 py-2 rounded-full border border-nudeEmber/60 hover:bg-silkIvory text-blushed text-[10px] font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 transition"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sair</span>
              </button>
            ) : (
              <Link
                href="/login"
                className="w-full mt-1 py-2 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[10px] font-semibold uppercase tracking-wider flex items-center justify-center transition"
              >
                Entrar / Salvar Dados
              </Link>
            )}
          </div>
        </div>
      </aside>

      {/* HEADER MOBILE */}
      <header className="no-print lg:hidden sticky top-0 z-30 bg-paperIvory/95 backdrop-blur-md border-b border-silkIvory px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-oliveBrand flex items-center justify-center p-1.5">
            <MonogramEA stroke="#F4F1EA" className="w-full h-full" strokeWidth={2.4} />
          </div>
          <span className="font-display text-base tracking-[0.14em] text-burgundy">
            ELEN AZAMBUJA
          </span>
        </Link>
        <div className="flex items-center gap-2">
          {userId && state.profile.role === 'nutritionist' && (
            <Link
              href="/admin"
              className="px-3 py-1.5 rounded-full bg-oliveBrand text-silkIvory text-[9.5px] font-semibold uppercase tracking-wider"
            >
              Admin
            </Link>
          )}
          {!userId && (
            <Link
              href="/login"
              className="px-3.5 py-1.5 rounded-full bg-burgundy text-silkIvory text-[9.5px] font-semibold uppercase tracking-wider"
            >
              Entrar
            </Link>
          )}
        </div>
      </header>

      {/* CONTEÚDO PRINCIPAL AMPLO */}
      <main className="flex-1 min-w-0 pb-24 lg:pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8 lg:py-10 space-y-8 animate-fade-in">
          {/* Banner discreto se em modo prévia */}
          {!userId && (
            <div className="no-print p-4 rounded-2xl bg-silkIvory/80 border border-nudeEmber/45 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs text-burgundy/85 font-light">
                Você está explorando o{' '}
                <strong className="font-semibold text-burgundy">
                  Portal da Paciente
                </strong>
                . Faça login ou crie sua conta gratuita para salvar seus dados
                na nuvem e conectar ao prontuário da Elen Azambuja.
              </p>
              <Link
                href="/login"
                className="px-4 py-2 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[10px] font-semibold uppercase tracking-widest shrink-0 text-center transition"
              >
                Entrar / Criar Conta
              </Link>
            </div>
          )}

          {/* ================= 1. VISÃO GERAL ================= */}
          {section === 'inicio' && (
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-silkIvory pb-5">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-sagebound font-semibold block">
                    {state.profile.planType} • Saúde da Mulher
                  </span>
                  <h1 className="font-display text-3xl sm:text-5xl text-burgundy mt-1">
                    Olá, {state.profile.fullName}
                  </h1>
                </div>
                <div className="flex flex-wrap gap-2">
                  {state.profile.focusTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-oliveBrand/10 text-oliveDeep text-[10.5px] font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* 4 KPIs Diários */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-creamCard rounded-3xl p-5 border border-silkIvory shadow-soft">
                  <span className="text-[9.5px] uppercase tracking-[0.2em] text-blushed font-semibold">
                    Fase do Ciclo
                  </span>
                  <p className="font-display text-2xl sm:text-3xl text-burgundy mt-1">
                    {phase.short}
                  </p>
                  <p className="text-[11px] text-feathers mt-0.5">
                    Dia {state.profile.cycleDay} de {state.profile.cycleLength}
                  </p>
                </div>

                <div className="bg-creamCard rounded-3xl p-5 border border-silkIvory shadow-soft">
                  <span className="text-[9.5px] uppercase tracking-[0.2em] text-oliveBrand font-semibold">
                    Hidratação Hoje
                  </span>
                  <p className="font-display text-2xl sm:text-3xl text-oliveBrand mt-1 tabular-nums">
                    {formatLiters(state.waterMl)}
                  </p>
                  <p className="text-[11px] text-feathers mt-0.5 tabular-nums">
                    {waterPct}% da meta ({formatLiters(state.waterGoalMl)})
                  </p>
                </div>

                <div className="bg-creamCard rounded-3xl p-5 border border-silkIvory shadow-soft">
                  <span className="text-[9.5px] uppercase tracking-[0.2em] text-sagebound font-semibold">
                    Refeições &amp; Protocolo
                  </span>
                  <p className="font-display text-2xl sm:text-3xl text-burgundy mt-1 tabular-nums">
                    {completedMeals}/{state.mealPlan.meals.length}
                  </p>
                  <p className="text-[11px] text-feathers mt-0.5">
                    Suplementos: {routineDone}/{state.routine.length}
                  </p>
                </div>

                <div className="bg-creamCard rounded-3xl p-5 border border-silkIvory shadow-soft">
                  <span className="text-[9.5px] uppercase tracking-[0.2em] text-honeyGold font-semibold">
                    Exames na Faixa Ideal
                  </span>
                  <p className="font-display text-2xl sm:text-3xl text-burgundy mt-1 tabular-nums">
                    {idealExamsCount}/{state.exams.length}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSection('exames')}
                    className="text-[11px] text-blushed font-medium hover:underline mt-0.5"
                  >
                    Ver painel funcional →
                  </button>
                </div>
              </div>

              {/* Grid Principal 2 Colunas: Bússola do Ciclo + Hidratação & Suplementos */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                {/* Bússola do Ciclo */}
                <div className="xl:col-span-7 space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-blushed">
                      Bússola do Ciclo Menstrual
                    </span>
                    <span className="text-xs text-feathers font-light">
                      Selecione a fase atual
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-2 bg-silkIvory p-1.5 rounded-2xl">
                    {Object.values(CYCLE_PHASES).map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => handleSelectPhase(p.id)}
                        className={`py-2.5 px-2 rounded-xl text-xs font-semibold transition ${
                          state.cyclePhase === p.id
                            ? 'bg-burgundy text-silkIvory shadow-soft'
                            : 'text-burgundy/75 hover:bg-paperIvory/80'
                        }`}
                      >
                        {p.short}
                      </button>
                    ))}
                  </div>

                  <div
                    className={`${phase.themeClass} text-silkIvory rounded-3xl p-6 sm:p-7 shadow-luxury space-y-5`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.24em] text-nudeEmber font-medium block">
                          {phase.days}
                        </span>
                        <h2 className="font-display text-3xl sm:text-4xl text-white mt-0.5">
                          {phase.name}
                        </h2>
                        <span className="inline-block mt-2 px-3 py-1 rounded-full bg-white/12 text-nudeEmber text-[10px] font-medium">
                          {phase.tag}
                        </span>
                      </div>
                      <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center p-2.5 shrink-0">
                        <MonogramEA stroke="#F4F1EA" className="w-full h-full" />
                      </div>
                    </div>

                    <div className="space-y-2.5 text-xs sm:text-sm text-silkIvory/90 font-light leading-relaxed">
                      <p>
                        <strong className="font-semibold text-white">
                          Seu momento:
                        </strong>{' '}
                        {phase.hormones}
                      </p>
                      <p>
                        <strong className="font-semibold text-nudeEmber">
                          Foco nutricional:
                        </strong>{' '}
                        {phase.focus}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <span className="text-[9.5px] uppercase tracking-[0.22em] text-nudeEmber/90 font-semibold block">
                        Priorizar no Prato Agora
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {phase.foods.map((f) => (
                          <div
                            key={f}
                            className="px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/10 text-xs text-silkIvory flex items-center gap-2"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-nudeEmber shrink-0" />
                            <span>{f}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/15">
                      <p className="font-serif italic text-lg text-nudeEmber leading-snug">
                        {phase.elenTip}
                      </p>
                      <span className="text-[9px] uppercase tracking-[0.24em] text-silkIvory/70 block mt-1">
                        — Elen Azambuja
                      </span>
                    </div>
                  </div>
                </div>

                {/* Coluna Direita: Hidratação + Protocolo Suplementação */}
                <div className="xl:col-span-5 space-y-6">
                  {/* Hidratação */}
                  <section className="bg-creamCard rounded-3xl p-6 border border-silkIvory shadow-soft space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.22em] text-sagebound font-semibold block">
                          Hidratação &amp; Desinchaço
                        </span>
                        <h3 className="font-display text-2xl text-burgundy">
                          Água do Dia
                        </h3>
                      </div>
                      <div className="text-right">
                        <span className="font-display text-3xl text-oliveBrand leading-none block tabular-nums">
                          {formatLiters(state.waterMl)}
                        </span>
                        <span className="text-[11px] text-feathers tabular-nums">
                          meta {formatLiters(state.waterGoalMl)}
                        </span>
                      </div>
                    </div>

                    <div className="w-full h-3 rounded-full bg-silkIvory overflow-hidden">
                      <div
                        className="h-full rounded-full bg-oliveBrand transition-all duration-300"
                        style={{ width: `${waterPct}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xs text-burgundy/75 font-light">
                        {waterPct >= 100
                          ? 'Meta concluída! Excelente para aliviar retenção.'
                          : 'Pequenos goles constantes reduzem inchaço.'}
                      </p>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleAdjustWater(-250)}
                          className="w-9 h-9 rounded-full bg-silkIvory hover:bg-nudeEmber/40 text-burgundy font-semibold transition"
                          aria-label="Remover 250 ml"
                        >
                          −
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAdjustWater(250)}
                          className="px-4 h-9 rounded-full bg-oliveBrand hover:bg-oliveDeep text-silkIvory text-[11px] font-semibold uppercase tracking-wider transition"
                        >
                          + 250 ml
                        </button>
                      </div>
                    </div>
                  </section>

                  {/* Suplementação & Chás */}
                  <section className="bg-creamCard rounded-3xl p-6 border border-silkIvory shadow-soft space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.22em] text-blushed font-semibold block">
                          Protocolo Diário
                        </span>
                        <h3 className="font-display text-2xl text-burgundy">
                          Suplementação &amp; Chás
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setRoutineModalOpen(true)}
                        className="px-3.5 py-1.5 rounded-full bg-oliveBrand hover:bg-oliveDeep text-silkIvory text-[10px] font-semibold uppercase tracking-wider flex items-center gap-1 transition"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Novo</span>
                      </button>
                    </div>

                    <div className="space-y-2.5">
                      {state.routine.map((item) => (
                        <div
                          key={item.id}
                          className={`p-3.5 rounded-2xl border transition flex items-start justify-between gap-3 ${
                            item.done
                              ? 'bg-oliveBrand/10 border-oliveBrand/30'
                              : 'bg-paperIvory border-silkIvory hover:border-nudeEmber'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => handleToggleRoutine(item.id)}
                            className="flex-1 text-left flex items-start gap-3"
                          >
                            <span
                              className={`w-5 h-5 mt-0.5 rounded-full border flex items-center justify-center shrink-0 transition ${
                                item.done
                                  ? 'bg-oliveBrand border-oliveBrand text-silkIvory'
                                  : 'border-nudeEmber bg-creamCard text-transparent'
                              }`}
                            >
                              <Check className="w-3 h-3" />
                            </span>
                            <div>
                              <p className="text-xs font-semibold text-burgundy">
                                <span className="text-sagebound mr-2 tabular-nums">
                                  {item.time}
                                </span>
                                <span
                                  className={
                                    item.done ? 'line-through opacity-60' : ''
                                  }
                                >
                                  {item.title}
                                </span>
                              </p>
                              <p className="text-[11px] text-feathers font-light mt-0.5">
                                {item.desc}
                              </p>
                            </div>
                          </button>
                          {item.custom && (
                            <button
                              type="button"
                              onClick={() => handleRemoveRoutine(item.id)}
                              className="text-feathers hover:text-blushed p-1"
                              aria-label="Remover item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              </div>
            </div>
          )}

          {/* ================= 2. PLANO ALIMENTAR & LISTA DE COMPRAS ================= */}
          {section === 'plano' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-silkIvory pb-5">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-sagebound font-semibold block">
                    {state.mealPlan.phaseFocus} • Zero Contagem de Calorias
                  </span>
                  <h1 className="font-display text-3xl sm:text-5xl text-burgundy mt-1">
                    {state.mealPlan.title}
                  </h1>
                </div>
                <div className="no-print flex flex-wrap items-center gap-2.5">
                  <div className="inline-flex bg-silkIvory p-1 rounded-full">
                    <button
                      type="button"
                      onClick={() => setPlanTab('cardapio')}
                      className={`px-4 py-2 rounded-full text-[10.5px] font-semibold uppercase tracking-widest transition ${
                        planTab === 'cardapio'
                          ? 'bg-burgundy text-silkIvory'
                          : 'text-burgundy/75'
                      }`}
                    >
                      Cardápio ({completedMeals}/{state.mealPlan.meals.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setPlanTab('compras')}
                      className={`px-4 py-2 rounded-full text-[10.5px] font-semibold uppercase tracking-widest transition ${
                        planTab === 'compras'
                          ? 'bg-burgundy text-silkIvory'
                          : 'text-burgundy/75'
                      }`}
                    >
                      Lista de Compras
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="px-4 py-2.5 rounded-full border border-nudeEmber/70 hover:bg-silkIvory text-burgundy text-[10.5px] font-semibold uppercase tracking-widest inline-flex items-center gap-1.5 transition"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Imprimir / PDF</span>
                  </button>
                </div>
              </div>

              {/* Cabeçalho Oficial do Receituário */}
              <section className="bg-creamCard rounded-3xl p-6 border border-silkIvory shadow-soft space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-silkIvory pb-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-2xl bg-oliveBrand flex items-center justify-center p-2">
                      <MonogramEA stroke="#F4F1EA" className="w-full h-full" />
                    </div>
                    <div>
                      <p className="font-display text-xl tracking-[0.14em] text-burgundy leading-none">
                        ELEN AZAMBUJA
                      </p>
                      <p className="text-[9px] uppercase tracking-[0.28em] text-sagebound mt-1">
                        Nutricionista • Saúde da Mulher
                      </p>
                    </div>
                  </div>
                  <div className="text-left sm:text-right text-xs text-feathers font-light">
                    <p className="font-semibold text-burgundy">
                      Paciente: {state.profile.fullName}
                    </p>
                    <p>{state.profile.planType}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  <div className="p-4 rounded-2xl bg-paperIvory space-y-1">
                    <span className="text-[9.5px] uppercase tracking-[0.2em] text-sagebound font-semibold">
                      Objetivo do Ciclo
                    </span>
                    <p className="text-burgundy/85 font-light leading-relaxed">
                      {state.profile.cycleObjective}
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-paperIvory space-y-1">
                    <span className="text-[9.5px] uppercase tracking-[0.2em] text-blushed font-semibold">
                      Foco Bioativo
                    </span>
                    <p className="text-burgundy/85 font-light leading-relaxed">
                      {state.profile.bioactiveFocus}
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-paperIvory space-y-1">
                    <span className="text-[9.5px] uppercase tracking-[0.2em] text-honeyGold font-semibold">
                      Orientações da Elen
                    </span>
                    <p className="text-burgundy/85 font-light leading-relaxed">
                      {state.mealPlan.notes}
                    </p>
                  </div>
                </div>
              </section>

              {planTab === 'cardapio' ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {state.mealPlan.meals.map((meal) => {
                    const isDone = !!state.mealsDone[meal.id];
                    return (
                      <article
                        key={meal.id}
                        className={`bg-creamCard rounded-3xl p-6 border shadow-soft space-y-4 transition ${
                          isDone ? 'border-oliveBrand/45' : 'border-silkIvory'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3 border-b border-silkIvory pb-3.5">
                          <div>
                            <span className="text-[10px] uppercase tracking-[0.22em] text-blushed font-semibold block tabular-nums">
                              {meal.time} • {meal.goal}
                            </span>
                            <h2 className="font-display text-2xl sm:text-3xl text-burgundy mt-0.5">
                              {meal.name}
                            </h2>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleToggleMealDone(meal.id)}
                            className={`no-print px-3.5 py-1.5 rounded-full text-[10px] font-semibold uppercase tracking-wider shrink-0 transition ${
                              isDone
                                ? 'bg-oliveBrand text-silkIvory'
                                : 'bg-silkIvory text-burgundy hover:bg-nudeEmber/35'
                            }`}
                          >
                            {isDone ? '✓ Feita' : 'Concluir'}
                          </button>
                        </div>

                        <div className="space-y-3">
                          {meal.slots.map((slot) => {
                            const opt = getOptionForSlot(
                              slot.slotId,
                              state.selectedOptions,
                              state.mealPlan.meals
                            );
                            if (!opt) return null;
                            const hasSwaps = slot.options.length > 1;
                            return (
                              <div
                                key={slot.slotId}
                                className="p-4 rounded-2xl bg-paperIvory border border-silkIvory flex items-start justify-between gap-3"
                              >
                                <div className="space-y-1">
                                  <p className="text-sm font-medium text-burgundy leading-snug">
                                    {opt.name}
                                  </p>
                                  <div className="flex items-center gap-3 flex-wrap">
                                    <span className="text-xs font-semibold text-oliveDeep tabular-nums">
                                      {opt.portion}
                                    </span>
                                    {hasSwaps && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setSwapTarget({
                                            slotId: slot.slotId,
                                            mealTitle: meal.name,
                                          })
                                        }
                                        className="no-print text-[10px] font-semibold uppercase tracking-wider text-blushed hover:underline inline-flex items-center gap-1"
                                      >
                                        <RefreshCw className="w-3 h-3" />
                                        <span>Substituir ({slot.options.length} opções)</span>
                                      </button>
                                    )}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="bg-satin-burgundy text-silkIvory rounded-3xl p-6 sm:p-8 shadow-luxury flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase tracking-[0.24em] text-nudeEmber font-semibold block">
                        Gerada Automaticamente pelas Suas Escolhas
                      </span>
                      <h2 className="font-display text-3xl text-white">
                        Lista de Compras da Semana
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyShopping}
                      className="px-6 py-3 rounded-full bg-silkIvory hover:bg-white text-burgundy text-[11px] font-semibold uppercase tracking-widest inline-flex items-center justify-center gap-2 shrink-0 transition"
                    >
                      <Copy className="w-4 h-4" />
                      <span>Copiar para WhatsApp</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {Object.entries(shoppingGroups).map(([cat, items]) => (
                      <div
                        key={cat}
                        className="bg-creamCard rounded-3xl p-6 border border-silkIvory shadow-soft space-y-3"
                      >
                        <div className="flex items-center justify-between border-b border-silkIvory pb-2.5">
                          <h3 className="font-display text-2xl text-burgundy">
                            {cat}
                          </h3>
                          <span className="text-xs text-feathers tabular-nums">
                            {items.length}
                          </span>
                        </div>
                        <div className="space-y-2">
                          {items.map((item) => {
                            const checked = !!state.shoppingChecked[item];
                            return (
                              <button
                                key={item}
                                type="button"
                                onClick={() => handleToggleShopping(item)}
                                className={`w-full text-left px-3.5 py-2.5 rounded-2xl border flex items-center gap-3 transition ${
                                  checked
                                    ? 'bg-oliveBrand/10 border-oliveBrand/30'
                                    : 'bg-paperIvory border-silkIvory hover:border-nudeEmber'
                                }`}
                              >
                                <span
                                  className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                                    checked
                                      ? 'bg-oliveBrand border-oliveBrand text-silkIvory'
                                      : 'border-nudeEmber bg-creamCard text-transparent'
                                  }`}
                                >
                                  <Check className="w-2.5 h-2.5" />
                                </span>
                                <span
                                  className={`text-xs ${
                                    checked
                                      ? 'line-through text-feathers'
                                      : 'text-burgundy'
                                  }`}
                                >
                                  {item}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ================= 3. DIÁRIO CLÍNICO & EVOLUÇÃO ================= */}
          {section === 'saude' && (
            <div className="space-y-6">
              <div className="border-b border-silkIvory pb-5">
                <span className="text-[10px] uppercase tracking-[0.24em] text-blushed font-semibold block">
                  Acompanhamento de Sintomas • Saúde da Mulher
                </span>
                <h1 className="font-display text-3xl sm:text-5xl text-burgundy mt-1">
                  Diário Clínico &amp;{' '}
                  <span className="font-serif italic text-blushed">
                    Evolução Além da Balança
                  </span>
                </h1>
              </div>

              {/* Gráfico Largo */}
              <section className="bg-satin-burgundy text-silkIvory rounded-3xl p-6 sm:p-8 shadow-luxury space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.24em] text-nudeEmber font-semibold block">
                      Progresso das Últimas Semanas
                    </span>
                    <h2 className="font-display text-3xl text-white">
                      Energia vs. Inflamação &amp; Desconforto
                    </h2>
                  </div>
                  <div className="flex items-center gap-5 text-xs">
                    <span className="flex items-center gap-2 text-silkIvory">
                      <span className="w-3 h-1 rounded-full bg-silkIvory" />
                      Energia &amp; Bem-estar
                    </span>
                    <span className="flex items-center gap-2 text-nudeEmber">
                      <span className="w-3 h-1 rounded-full bg-nudeEmber" />
                      Inchaço / Dor
                    </span>
                  </div>
                </div>

                <div className="bg-black/20 rounded-2xl p-4 sm:p-6 border border-white/10">
                  <EvolutionChart history={state.weeklyHistory} />
                </div>
              </section>

              {/* Check-in em Grid 2 Colunas */}
              <section className="bg-creamCard rounded-3xl p-6 sm:p-8 border border-silkIvory shadow-soft space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-silkIvory pb-4">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-sagebound font-semibold block">
                      Check-in Diário • {phase.name}
                    </span>
                    <h3 className="font-display text-3xl text-burgundy">
                      Como seu corpo está hoje?
                    </h3>
                  </div>
                  {state.symptomLoggedToday && (
                    <span className="px-3.5 py-1.5 rounded-full bg-oliveBrand/15 text-oliveDeep text-xs font-semibold">
                      ✓ Check-in salvo hoje
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {SYMPTOM_FIELDS.map((field) => {
                    const currentVal = state.todaySymptoms[field.id] ?? 0;
                    return (
                      <div
                        key={field.id}
                        className="p-4 rounded-2xl bg-paperIvory border border-silkIvory space-y-2.5"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-burgundy">
                            {field.label}
                          </span>
                          <span
                            className={`font-semibold ${
                              field.type === 'positive'
                                ? 'text-oliveDeep'
                                : 'text-blushed'
                            }`}
                          >
                            {field.scale[currentVal]}
                          </span>
                        </div>
                        <div className="grid grid-cols-4 gap-1.5">
                          {field.scale.map((lbl, idx) => {
                            const active = currentVal === idx;
                            const activeClass =
                              field.type === 'positive'
                                ? 'bg-oliveBrand text-silkIvory border-oliveBrand'
                                : 'bg-blushed text-silkIvory border-blushed';
                            return (
                              <button
                                key={lbl}
                                type="button"
                                onClick={() =>
                                  updateState((prev) => ({
                                    ...prev,
                                    todaySymptoms: {
                                      ...prev.todaySymptoms,
                                      [field.id]: idx,
                                    },
                                  }))
                                }
                                className={`py-2 px-1 rounded-xl text-[10.5px] font-medium border transition text-center ${
                                  active
                                    ? activeClass
                                    : 'bg-creamCard text-burgundy/75 border-silkIvory hover:border-nudeEmber'
                                }`}
                              >
                                {lbl}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                    Observação rápida para a Elen (opcional)
                  </label>
                  <textarea
                    rows={3}
                    value={state.symptomNote}
                    onChange={(e) =>
                      updateState((prev) => ({
                        ...prev,
                        symptomNote: e.target.value,
                      }))
                    }
                    placeholder="Ex.: Hoje dormi melhor e o chá das 16h ajudou muito no estufamento..."
                    className="w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory focus:border-oliveBrand focus:outline-none text-sm text-burgundy resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={handleSaveCheckin}
                    className="flex-1 py-4 rounded-full bg-oliveBrand hover:bg-oliveDeep text-silkIvory text-[11px] font-semibold uppercase tracking-widest transition shadow-soft"
                  >
                    Registrar Check-in &amp; Atualizar Gráfico
                  </button>
                  <button
                    type="button"
                    onClick={handleSendSymptomsWhatsApp}
                    className="flex-1 py-4 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[11px] font-semibold uppercase tracking-widest transition inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Enviar Resumo no WhatsApp</span>
                  </button>
                </div>
              </section>
            </div>
          )}

          {/* ================= 4. EXAMES FUNCIONAIS ================= */}
          {section === 'exames' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-silkIvory pb-5">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-oliveBrand font-semibold block">
                    Diferencial Clínico • Referência Comum vs. Faixa Ideal
                  </span>
                  <h1 className="font-display text-3xl sm:text-5xl text-burgundy mt-1">
                    Leitura Funcional de{' '}
                    <span className="font-serif italic text-blushed">
                      Exames
                    </span>
                  </h1>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => setExamModal({ open: true, exam: null })}
                    className="px-5 py-2.5 rounded-full bg-oliveBrand hover:bg-oliveDeep text-silkIvory text-[10.5px] font-semibold uppercase tracking-widest inline-flex items-center gap-1.5 transition"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Novo Exame</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleSendExamsWhatsApp}
                    className="px-5 py-2.5 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[10.5px] font-semibold uppercase tracking-widest inline-flex items-center gap-1.5 transition"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Enviar p/ Elen</span>
                  </button>
                </div>
              </div>

              <section className="bg-olive-editorial text-silkIvory rounded-3xl p-6 sm:p-8 shadow-luxury grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-8 space-y-2">
                  <h2 className="font-display text-2xl sm:text-3xl text-white">
                    Por que avaliamos a Faixa Ideal Funcional?
                  </h2>
                  <p className="text-xs sm:text-sm text-silkIvory/85 font-light leading-relaxed">
                    Nem todo exame “dentro da referência do laboratório”
                    significa que o seu corpo está em equilíbrio. Aqui
                    comparamos cada marcador com a faixa ótima para energia,
                    ovulação, imunidade e modulação inflamatória.
                  </p>
                </div>
                <div className="md:col-span-4 grid grid-cols-2 gap-3">
                  <div className="p-4 rounded-2xl bg-white/10 border border-white/15 text-center">
                    <span className="font-display text-3xl text-white block tabular-nums">
                      {idealExamsCount}
                    </span>
                    <span className="text-[10px] uppercase tracking-wider text-silkIvory/80">
                      Faixa Ideal
                    </span>
                  </div>
                  <div className="p-4 rounded-2xl bg-burgundy/45 border border-nudeEmber/35 text-center">
                    <span className="font-display text-3xl text-nudeEmber block tabular-nums">
                      {state.exams.length - idealExamsCount}
                    </span>
                    <span className="text-[10px] uppercase tracking-wider text-nudeEmber">
                      Otimizar
                    </span>
                  </div>
                </div>
              </section>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {state.exams.map((exam) => {
                  const st = evaluateExamStatus(exam);
                  const isOpen = expandedExamId === exam.id;
                  const badgeStyle =
                    st.tone === 'ideal'
                      ? 'bg-oliveBrand/15 text-oliveDeep'
                      : st.tone === 'alert'
                        ? 'bg-blushed/15 text-blushed'
                        : 'bg-honeyGold/15 text-honeyGold';
                  const barColor =
                    st.tone === 'ideal'
                      ? 'bg-oliveBrand'
                      : st.tone === 'alert'
                        ? 'bg-blushed'
                        : 'bg-honeyGold';
                  const idealStartPct = Math.max(
                    0,
                    Math.min(
                      92,
                      Math.round((exam.idealMin / (exam.scaleMax || 100)) * 100)
                    )
                  );
                  const idealWidthPct = Math.max(
                    8,
                    Math.min(
                      100 - idealStartPct,
                      Math.round(
                        ((exam.idealMax - exam.idealMin) /
                          (exam.scaleMax || 100)) *
                          100
                      )
                    )
                  );

                  return (
                    <article
                      key={exam.id}
                      className={`bg-creamCard rounded-3xl p-6 border ${
                        isOpen ? 'border-nudeEmber' : 'border-silkIvory'
                      } shadow-soft space-y-4 transition`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedExamId(isOpen ? null : exam.id)
                        }
                        className="w-full text-left space-y-3.5"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <span className="text-[9.5px] uppercase tracking-[0.2em] text-sagebound font-semibold block">
                              {exam.category}
                            </span>
                            <h3 className="font-display text-2xl sm:text-3xl text-burgundy mt-0.5">
                              {exam.name}
                            </h3>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="font-display text-2xl sm:text-3xl text-burgundy leading-none tabular-nums">
                              {String(exam.value).replace('.', ',')}{' '}
                              <span className="font-sans text-xs font-normal text-feathers">
                                {exam.unit}
                              </span>
                            </p>
                            <span
                              className={`inline-block mt-1.5 px-2.5 py-0.5 rounded-full text-[9.5px] font-semibold uppercase tracking-wider ${badgeStyle}`}
                            >
                              {st.label}
                            </span>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <div className="relative h-2.5 rounded-full bg-silkIvory overflow-hidden">
                            <div
                              className="absolute top-0 bottom-0 bg-oliveBrand/25 rounded-full"
                              style={{
                                left: `${idealStartPct}%`,
                                width: `${idealWidthPct}%`,
                              }}
                            />
                            <div
                              className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full ${barColor} border-2 border-creamCard shadow`}
                              style={{ left: `${st.pct}%` }}
                            />
                          </div>
                          <div className="flex items-center justify-between text-[10.5px] text-feathers">
                            <span>Lab: {exam.labRange}</span>
                            <span className="text-oliveDeep font-semibold">
                              Ideal: {exam.idealLabel}
                            </span>
                          </div>
                        </div>
                      </button>

                      <div className="pt-3 border-t border-silkIvory space-y-3">
                        <div className="p-4 rounded-2xl bg-paperIvory border border-silkIvory space-y-1">
                          <span className="text-[9.5px] uppercase tracking-[0.22em] text-blushed font-semibold block">
                            Olhar Clínico da Elen
                          </span>
                          <p className="text-xs text-burgundy/85 font-light leading-relaxed">
                            {exam.note}
                          </p>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-feathers">
                            Coleta: {exam.date}
                          </span>
                          <button
                            type="button"
                            onClick={() => setExamModal({ open: true, exam })}
                            className="px-3.5 py-1.5 rounded-full bg-silkIvory hover:bg-burgundy hover:text-silkIvory text-burgundy text-[10px] font-semibold uppercase tracking-wider transition"
                          >
                            Atualizar Valor
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================= 5. BIBLIOTECA VIP ================= */}
          {section === 'biblioteca' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-silkIvory pb-5">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-sagebound font-semibold block">
                    Acervo Exclusivo de Materiais &amp; Receitas
                  </span>
                  <h1 className="font-display text-3xl sm:text-5xl text-burgundy mt-1">
                    Biblioteca{' '}
                    <span className="font-serif italic text-blushed">
                      Elen Azambuja
                    </span>
                  </h1>
                </div>

                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-feathers absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={guideQuery}
                    onChange={(e) => setGuideQuery(e.target.value)}
                    placeholder="Buscar receitas, guias..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-full bg-creamCard border border-silkIvory focus:border-oliveBrand focus:outline-none text-xs text-burgundy"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {(
                  [
                    'Todos',
                    'Receitas',
                    'Rótulos',
                    'Restaurantes',
                    'Intestino',
                  ] as GuideCategory[]
                ).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setGuideCategory(cat)}
                    className={`px-4 py-2 rounded-full text-[10.5px] font-semibold uppercase tracking-wider whitespace-nowrap transition ${
                      guideCategory === cat
                        ? 'bg-oliveBrand text-silkIvory shadow-soft'
                        : 'bg-silkIvory text-burgundy hover:bg-nudeEmber/35'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredGuides.map((item) => (
                  <article
                    key={item.id}
                    onClick={() => setOpenGuide(item)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setOpenGuide(item);
                      }
                    }}
                    className="bg-creamCard hover:bg-white rounded-3xl p-6 border border-silkIvory hover:border-nudeEmber shadow-soft transition cursor-pointer flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2.5 py-1 rounded-full bg-oliveBrand/10 text-oliveDeep text-[9.5px] font-semibold uppercase tracking-wider">
                          {item.tag}
                        </span>
                        <span className="text-[11px] text-feathers">
                          {item.readTime}
                        </span>
                      </div>
                      <h2 className="font-display text-2xl text-burgundy leading-snug">
                        {item.title}
                      </h2>
                      <p className="text-xs text-burgundy/75 font-light leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-silkIvory flex items-center justify-between text-[10.5px] font-semibold uppercase tracking-widest text-blushed">
                      <span>Ler material completo</span>
                      <span>→</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* ================= 6. CONSULTAS & ANAMNESE ================= */}
          {section === 'consultas' && (
            <div className="space-y-8">
              <div className="border-b border-silkIvory pb-5">
                <span className="text-[10px] uppercase tracking-[0.24em] text-blushed font-semibold block">
                  Acompanhamento Próximo &amp; Histórico Clínico
                </span>
                <h1 className="font-display text-3xl sm:text-5xl text-burgundy mt-1">
                  Consultas, Pré-consulta &amp;{' '}
                  <span className="font-serif italic text-blushed">
                    Anamnese
                  </span>
                </h1>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Próxima Consulta + Checklist + WhatsApp */}
                <div className="lg:col-span-5 space-y-6">
                  <section className="bg-olive-editorial text-silkIvory rounded-3xl p-6 shadow-luxury space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[9.5px] uppercase tracking-[0.24em] text-nudeEmber font-semibold block">
                          Próximo Encontro
                        </span>
                        <h2 className="font-display text-3xl text-white mt-0.5">
                          {state.appointments[0]?.title ||
                            state.profile.nextConsultTitle}
                        </h2>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-white/15 text-silkIvory text-[10px] font-semibold">
                        {state.appointments[0]?.modality ||
                          state.profile.nextConsultMode}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3.5 rounded-2xl bg-white/10 border border-white/15">
                        <span className="text-[9.5px] uppercase tracking-widest text-nudeEmber block">
                          Data
                        </span>
                        <p className="font-display text-2xl text-white mt-0.5">
                          {state.appointments[0]
                            ? formatISODateToBR(
                                state.appointments[0].scheduled_date
                              )
                            : state.profile.nextConsultDate}
                        </p>
                      </div>
                      <div className="p-3.5 rounded-2xl bg-white/10 border border-white/15">
                        <span className="text-[9.5px] uppercase tracking-widest text-nudeEmber block">
                          Horário
                        </span>
                        <p className="font-display text-2xl text-white mt-0.5">
                          {state.appointments[0]?.scheduled_time ||
                            state.profile.nextConsultTime}
                        </p>
                      </div>
                    </div>

                    {state.appointments[0]?.meeting_url && (
                      <a
                        href={state.appointments[0].meeting_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3 rounded-full bg-silkIvory hover:bg-white text-burgundy text-[11px] font-semibold uppercase tracking-widest flex items-center justify-center transition"
                      >
                        Entrar na Videochamada
                      </a>
                    )}
                  </section>

                  <section className="bg-creamCard rounded-3xl p-6 border border-silkIvory shadow-soft space-y-4">
                    <div className="flex items-center gap-2 text-sagebound">
                      <ClipboardCheck className="w-4 h-4" />
                      <span className="text-[10px] uppercase tracking-[0.2em] font-semibold">
                        Checklist de Pré-consulta
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {(
                        [
                          {
                            id: 'exames',
                            label: 'Enviar exames laboratoriais recentes em PDF',
                          },
                          {
                            id: 'diario',
                            label: 'Manter o check-in de sintomas atualizado',
                          },
                          {
                            id: 'duvidas',
                            label: 'Anotar dúvidas da rotina e adaptações',
                          },
                        ] as { id: keyof PreConsultChecks; label: string }[]
                      ).map((item) => {
                        const checked = !!state.preConsultChecks[item.id];
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleTogglePreConsult(item.id)}
                            className="w-full text-left px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory flex items-center gap-3 transition"
                          >
                            <span
                              className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                                checked
                                  ? 'bg-oliveBrand border-oliveBrand text-silkIvory'
                                  : 'border-nudeEmber bg-creamCard text-transparent'
                              }`}
                            >
                              <Check className="w-2.5 h-2.5" />
                            </span>
                            <span
                              className={`text-xs ${
                                checked
                                  ? 'line-through text-feathers'
                                  : 'text-burgundy'
                              }`}
                            >
                              {item.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <a
                      href={whatsappDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3.5 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[11px] font-semibold uppercase tracking-widest flex items-center justify-center gap-2 transition"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Falar com a Elen no WhatsApp</span>
                    </a>
                    <div className="flex items-center justify-between text-[11px] text-feathers">
                      <span>{WHATSAPP_DISPLAY}</span>
                      <span className="text-blushed font-medium">
                        {INSTAGRAM_HANDLE}
                      </span>
                    </div>
                  </section>
                </div>

                {/* Formulário de Anamnese de Saúde da Mulher */}
                <form
                  onSubmit={handleSaveAnamnesis}
                  className="lg:col-span-7 bg-creamCard rounded-3xl p-6 sm:p-8 border border-silkIvory shadow-soft space-y-5"
                >
                  <div className="border-b border-silkIvory pb-4">
                    <span className="text-[10px] uppercase tracking-[0.22em] text-blushed font-semibold block">
                      Questionário Pré-consulta
                    </span>
                    <h2 className="font-display text-3xl text-burgundy mt-0.5">
                      Minha Anamnese em Saúde da Mulher
                    </h2>
                    <p className="text-xs text-burgundy/75 font-light mt-1">
                      Suas respostas ficam disponíveis automaticamente no
                      prontuário da Elen Azambuja.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                      Condições / Focos de Acompanhamento
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {CLINICAL_CONDITIONS.map((cond) => {
                        const selected =
                          state.profile.anamnesis.conditions.includes(cond);
                        return (
                          <button
                            key={cond}
                            type="button"
                            onClick={() => {
                              const nextConds = selected
                                ? state.profile.anamnesis.conditions.filter(
                                    (c) => c !== cond
                                  )
                                : [...state.profile.anamnesis.conditions, cond];
                              updateState((prev) => ({
                                ...prev,
                                profile: {
                                  ...prev.profile,
                                  anamnesis: {
                                    ...prev.profile.anamnesis,
                                    conditions: nextConds,
                                  },
                                },
                              }));
                            }}
                            className={`px-3.5 py-2 rounded-full text-xs font-medium border transition ${
                              selected
                                ? 'bg-oliveBrand text-silkIvory border-oliveBrand'
                                : 'bg-paperIvory text-burgundy/80 border-silkIvory hover:border-nudeEmber'
                            }`}
                          >
                            {cond}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                      Principal Queixa ou Objetivo Atual
                    </label>
                    <textarea
                      rows={2}
                      value={state.profile.anamnesis.main_complaint}
                      onChange={(e) =>
                        updateState((prev) => ({
                          ...prev,
                          profile: {
                            ...prev.profile,
                            anamnesis: {
                              ...prev.profile.anamnesis,
                              main_complaint: e.target.value,
                            },
                          },
                        }))
                      }
                      placeholder="Ex.: Cólicas fortes nos 2 primeiros dias, cansaço à tarde e inchaço abdominal..."
                      className="w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory focus:border-oliveBrand focus:outline-none text-xs sm:text-sm resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                        Alergias / Intolerâncias
                      </label>
                      <input
                        type="text"
                        value={state.profile.anamnesis.allergies}
                        onChange={(e) =>
                          updateState((prev) => ({
                            ...prev,
                            profile: {
                              ...prev.profile,
                              anamnesis: {
                                ...prev.profile.anamnesis,
                                allergies: e.target.value,
                              },
                            },
                          }))
                        }
                        placeholder="Ex.: Lactose, glúten, amendoim..."
                        className="w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory text-xs sm:text-sm"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                        Medicações / Suplementos em Uso
                      </label>
                      <input
                        type="text"
                        value={state.profile.anamnesis.medications}
                        onChange={(e) =>
                          updateState((prev) => ({
                            ...prev,
                            profile: {
                              ...prev.profile,
                              anamnesis: {
                                ...prev.profile.anamnesis,
                                medications: e.target.value,
                              },
                            },
                          }))
                        }
                        placeholder="Ex.: Anticoncepcional, levotiroxina, magnésio..."
                        className="w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory text-xs sm:text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                        Horas de Sono / Qualidade
                      </label>
                      <input
                        type="text"
                        value={state.profile.anamnesis.sleep_hours}
                        onChange={(e) =>
                          updateState((prev) => ({
                            ...prev,
                            profile: {
                              ...prev.profile,
                              anamnesis: {
                                ...prev.profile.anamnesis,
                                sleep_hours: e.target.value,
                              },
                            },
                          }))
                        }
                        placeholder="Ex.: 6h30, acordo cansada"
                        className="w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory text-xs sm:text-sm"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                        Ritmo Intestinal
                      </label>
                      <input
                        type="text"
                        value={state.profile.anamnesis.bowel_frequency}
                        onChange={(e) =>
                          updateState((prev) => ({
                            ...prev,
                            profile: {
                              ...prev.profile,
                              anamnesis: {
                                ...prev.profile.anamnesis,
                                bowel_frequency: e.target.value,
                              },
                            },
                          }))
                        }
                        placeholder="Ex.: A cada 2 dias, sensação de gases"
                        className="w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory text-xs sm:text-sm"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-full bg-oliveBrand hover:bg-oliveDeep text-silkIvory text-[11px] font-semibold uppercase tracking-widest transition shadow-soft"
                  >
                    Salvar Anamnese no Prontuário
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* BARRA INFERIOR MOBILE */}
      <nav
        aria-label="Navegação mobile"
        className="no-print lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-creamCard/95 backdrop-blur-md border-t border-silkIvory px-2 pt-2 pb-3"
      >
        <div className="grid grid-cols-6 gap-0.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSection(item.id)}
                className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl transition ${
                  active ? 'text-burgundy bg-silkIvory/90' : 'text-feathers'
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${active ? 'text-oliveBrand' : ''}`}
                />
                <span className="text-[8.5px] font-semibold uppercase tracking-wide">
                  {item.short}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* MODAIS */}
      {swapTarget && (
        <PatientSwapModal
          slotId={swapTarget.slotId}
          mealTitle={swapTarget.mealTitle}
          meals={state.mealPlan.meals}
          currentOptionId={state.selectedOptions[swapTarget.slotId]}
          onSelect={handleApplySwap}
          onClose={() => setSwapTarget(null)}
        />
      )}

      {openGuide && (
        <PatientGuideModal
          guide={openGuide}
          onClose={() => setOpenGuide(null)}
        />
      )}

      {examModal.open && (
        <PatientExamModal
          exam={examModal.exam}
          onSave={handleSaveExam}
          onClose={() => setExamModal({ open: false, exam: null })}
        />
      )}

      {routineModalOpen && (
        <PatientRoutineModal
          onSave={handleAddRoutine}
          onClose={() => setRoutineModalOpen(false)}
        />
      )}

      {/* TOAST */}
      {toast && (
        <div className="no-print fixed bottom-20 lg:bottom-6 right-4 lg:right-8 z-50">
          <div className="px-5 py-3 rounded-full bg-burgundy text-silkIvory text-xs font-medium shadow-luxury border border-nudeEmber/40 flex items-center gap-2.5">
            <Droplets className="w-3.5 h-3.5 text-nudeEmber shrink-0" />
            <span>{toast}</span>
          </div>
        </div>
      )}
    </div>
  );
}
