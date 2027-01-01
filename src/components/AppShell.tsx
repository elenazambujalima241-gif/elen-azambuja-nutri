'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  buildShoppingList,
  createDefaultState,
  CYCLE_PHASES,
  DEFAULT_GUIDES,
  DEFAULT_SELECTED_OPTIONS,
  evaluateExamStatus,
  formatLiters,
  SYMPTOM_FIELDS,
  todayISODate,
  WHATSAPP_NUMBER,
} from '@/lib/brand';
import type {
  AppState,
  CyclePhaseId,
  GuideCategory,
  GuideItem,
  LabExam,
  PlanSubTab,
  PreConsultChecks,
  RoutineItem,
  SymptomScores,
  SymptomsSubTab,
  TabId,
  WeeklyPoint,
} from '@/lib/types';
import { createClient } from '@/lib/supabase/client';
import { MonogramEA } from '@/components/Monogram';
import { TabHoje } from '@/components/tabs/TabHoje';
import { TabPlano } from '@/components/tabs/TabPlano';
import { TabSaude } from '@/components/tabs/TabSaude';
import { TabGuia } from '@/components/tabs/TabGuia';
import { TabElen } from '@/components/tabs/TabElen';
import {
  ActivateNutriModal,
  ExamModal,
  GuideModal,
  ProfileModal,
  ResetModal,
  RoutineModal,
  SwapModal,
} from '@/components/Modals';
import { AuthModal } from '@/components/AuthModal';

const STORAGE_KEY = 'ea_patient_app_v2';

interface AppShellProps {
  initialGuides: GuideItem[];
}

export function AppShell({ initialGuides }: AppShellProps) {
  const [state, setState] = useState<AppState>(() => createDefaultState());
  const [guides, setGuides] = useState<GuideItem[]>(
    initialGuides.length > 0 ? initialGuides : DEFAULT_GUIDES
  );
  const [userId, setUserId] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [fullscreen, setFullscreen] = useState(false);

  // Modals
  const [swapTarget, setSwapTarget] = useState<{
    slotId: string;
    mealTitle: string;
  } | null>(null);
  const [openGuide, setOpenGuide] = useState<GuideItem | null>(null);
  const [examModalTarget, setExamModalTarget] = useState<{
    open: boolean;
    exam: LabExam | null;
  }>({ open: false, exam: null });
  const [routineModalOpen, setRoutineModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [activateNutriOpen, setActivateNutriOpen] = useState(false);

  // Toast
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scrollAreaRef = useRef<HTMLDivElement | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(null), 2600);
  }, []);

  const copyToClipboard = useCallback(
    async (text: string, message: string) => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
        } else {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        }
        showToast(message);
      } catch {
        showToast('Não foi possível copiar.');
      }
    },
    [showToast]
  );

  // Persist local demo state
  const saveLocalDemo = useCallback((next: AppState) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  // Load authenticated user's full cloud state from Supabase
  const loadCloudData = useCallback(async (uid: string, email: string | null) => {
    const supabase = createClient();
    const today = todayISODate();

    const [profileRes, logsRes, routineRes, examsRes, guidesRes] =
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

    const prof = profileRes.data;
    const logs = logsRes.data || [];
    const todayLog = logs.find((l) => l.log_date === today);

    const historyPoints: WeeklyPoint[] = logs.slice(-5).map((l, idx, arr) => ({
      label:
        l.log_date === today
          ? 'Hoje'
          : idx === arr.length - 1
            ? 'Hoje'
            : `Dia ${l.log_date.slice(8, 10)}/${l.log_date.slice(5, 7)}`,
      discomfort: l.discomfort_score ?? 25,
      energy: l.energy_score ?? 80,
    }));

    const mappedRoutine: RoutineItem[] = (routineRes.data || []).map((r) => ({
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

    setState((prev) => ({
      ...prev,
      profile: {
        id: uid,
        role: prof?.role === 'nutritionist' ? 'nutritionist' : 'patient',
        fullName: prof?.full_name || 'Paciente',
        email: email || prof?.email || undefined,
        planType: prof?.plan_type || 'Plano Trimestral Ativo',
        cycleObjective: prof?.cycle_objective || prev.profile.cycleObjective,
        bioactiveFocus: prof?.bioactive_focus || prev.profile.bioactiveFocus,
        nextConsultTitle:
          prof?.next_consult_title || prev.profile.nextConsultTitle,
        nextConsultDate: prof?.next_consult_date || prev.profile.nextConsultDate,
        nextConsultTime: prof?.next_consult_time || prev.profile.nextConsultTime,
        nextConsultMode: prof?.next_consult_mode || prev.profile.nextConsultMode,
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
      expandedExamId: mappedExams[0]?.id ?? prev.expandedExamId,
    }));
  }, []);

  // Initialize session or local demo state
  useEffect(() => {
    const supabase = createClient();

    const init = async () => {
      const [{ data: guidesData }, { data: { session } }] = await Promise.all([
        supabase
          .from('guides')
          .select('*')
          .eq('published', true)
          .order('sort_order', { ascending: true }),
        supabase.auth.getSession(),
      ]);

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
            const parsed = JSON.parse(raw) as Partial<AppState>;
            setState((prev) => ({
              ...prev,
              ...parsed,
              profile: { ...prev.profile, ...(parsed.profile || {}) },
            }));
          }
        } catch {
          // Ignore malformed localStorage
        }
      }
    };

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

    return () => subscription.unsubscribe();
  }, [loadCloudData]);

  // Upsert today's daily log helper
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
        {
          user_id: uid,
          log_date: todayISODate(),
          ...patch,
        },
        { onConflict: 'user_id,log_date' }
      );
    },
    []
  );

  const updateState = useCallback(
    (updater: (prev: AppState) => AppState) => {
      setState((prev) => {
        const next = updater(prev);
        if (!userId) saveLocalDemo(next);
        return next;
      });
    },
    [saveLocalDemo, userId]
  );

  const scrollTop = () => {
    if (scrollAreaRef.current) scrollAreaRef.current.scrollTop = 0;
  };

  // --- INTERACTIONS ---
  const handleSwitchTab = (tab: TabId) => {
    updateState((prev) => ({ ...prev, activeTab: tab }));
    scrollTop();
  };

  const handleSelectPhase = (phaseId: CyclePhaseId) => {
    updateState((prev) => ({ ...prev, cyclePhase: phaseId }));
    showToast(`Bússola ajustada para ${CYCLE_PHASES[phaseId].name}.`);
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
      showToast('Meta de hidratação atingida hoje!');
    }
    if (userId) {
      void syncDailyLog(userId, { water_ml: nextWater });
    }
  };

  const handleToggleRoutine = (id: string) => {
    const item = state.routine.find((r) => r.id === id);
    if (!item) return;
    const nextDone = !item.done;
    updateState((prev) => ({
      ...prev,
      routine: prev.routine.map((r) =>
        r.id === id ? { ...r, done: nextDone } : r
      ),
    }));
    if (nextDone) showToast(`"${item.title}" marcado como concluído.`);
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

  const handleSaveNewRoutine = async (
    time: string,
    title: string,
    desc: string
  ) => {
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
          is_done: false,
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
          {
            id: `r_${Date.now()}`,
            time,
            title,
            desc,
            done: false,
            custom: true,
          },
        ],
      }));
    }
    showToast(`"${title}" adicionado à rotina diária!`);
  };

  const handleRemoveRoutine = (id: string) => {
    updateState((prev) => ({
      ...prev,
      routine: prev.routine.filter((r) => r.id !== id),
    }));
    showToast('Item removido da rotina.');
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
    if (nextMeals[mealId]) showToast('Refeição marcada como concluída!');
    if (userId) {
      void syncDailyLog(userId, { meals_done: nextMeals });
    }
  };

  const handleApplySwap = (slotId: string, optionId: string) => {
    const nextOptions = { ...state.selectedOptions, [slotId]: optionId };
    updateState((prev) => ({ ...prev, selectedOptions: nextOptions }));
    setSwapTarget(null);
    showToast('Item substituído e Lista de Compras atualizada!');
    if (userId) {
      const supabase = createClient();
      void supabase
        .from('profiles')
        .update({ selected_meal_options: nextOptions })
        .eq('id', userId);
    }
  };

  const handleToggleShoppingItem = (itemName: string) => {
    const nextChecked = {
      ...state.shoppingChecked,
      [itemName]: !state.shoppingChecked[itemName],
    };
    updateState((prev) => ({ ...prev, shoppingChecked: nextChecked }));
    if (userId) {
      const supabase = createClient();
      void supabase
        .from('profiles')
        .update({ shopping_checked: nextChecked })
        .eq('id', userId);
    }
  };

  const handleCopyShoppingList = () => {
    const groups = buildShoppingList(state.selectedOptions);
    const lines = ['LISTA DE COMPRAS — PLANO ELEN AZAMBUJA', ''];
    Object.entries(groups).forEach(([cat, items]) => {
      lines.push(`• ${cat.toUpperCase()}`);
      items.forEach((i) =>
        lines.push(`  [ ${state.shoppingChecked[i] ? 'x' : ' '} ] ${i}`)
      );
      lines.push('');
    });
    void copyToClipboard(lines.join('\n'), 'Lista de compras copiada!');
  };

  const handleSaveDailyCheckin = () => {
    const s = state.todaySymptoms;
    const discomfortAvg = Math.round(
      ((s.colica + s.inchaco + s.pernas + s.doce) / 12) * 100
    );
    const energyAvg = Math.round(((s.energia + s.sono + s.intestino) / 9) * 100);

    updateState((prev) => {
      const nextHistory = [...prev.weeklyHistory];
      if (nextHistory.length > 0) {
        nextHistory[nextHistory.length - 1] = {
          label: 'Hoje',
          discomfort: discomfortAvg,
          energy: energyAvg,
        };
      }
      return {
        ...prev,
        weeklyHistory: nextHistory,
        symptomLoggedToday: true,
      };
    });
    scrollTop();
    showToast('Check-in registrado e gráfico atualizado!');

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

  const handleSendSymptomsToWhatsApp = () => {
    const phase = CYCLE_PHASES[state.cyclePhase];
    const summaryLines = SYMPTOM_FIELDS.map((f) => {
      const val = state.todaySymptoms[f.id] ?? 0;
      return `• ${f.label}: ${f.scale[val]}`;
    });

    const msg = [
      `Olá, Elen! Segue o meu check-in de sintomas pelo App de Acompanhamento:`,
      ``,
      `• *Paciente:* ${state.profile.fullName}`,
      `• *Fase do ciclo:* ${phase.name}`,
      `• *Hidratação hoje:* ${formatLiters(state.waterMl)}`,
      ``,
      ...summaryLines,
      state.symptomNote.trim()
        ? `\n• *Observação:* ${state.symptomNote.trim()}`
        : '',
    ]
      .filter(Boolean)
      .join('\n');

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    void copyToClipboard(msg, 'Resumo copiado e abrindo WhatsApp da Elen...');
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleSaveExam = async (payload: {
    id?: string;
    name: string;
    value: number;
    unit: string;
    date: string;
    note: string;
  }) => {
    setExamModalTarget({ open: false, exam: null });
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
        expandedExamId: payload.id!,
      }));
      showToast(`Exame "${payload.name}" atualizado com sucesso!`);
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
        'Exame adicionado pela paciente para análise funcional na próxima consulta com a Elen.';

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
          const newExam: LabExam = {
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
          updateState((prev) => ({
            ...prev,
            exams: [newExam, ...prev.exams],
            expandedExamId: newExam.id,
          }));
        }
      } else {
        const newId = `exam_${Date.now()}`;
        const newExam: LabExam = {
          id: newId,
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
        updateState((prev) => ({
          ...prev,
          exams: [newExam, ...prev.exams],
          expandedExamId: newId,
        }));
      }
      showToast(`Novo exame "${payload.name}" adicionado ao painel!`);
    }
  };

  const handleSendExamsToWhatsApp = () => {
    const lines = [
      `Olá, Elen! Segue o resumo atualizado dos meus exames pelo App de Acompanhamento:`,
      ``,
      `• *Paciente:* ${state.profile.fullName}`,
      ``,
      ...state.exams.map((e) => {
        const st = evaluateExamStatus(e);
        return `• *${e.name}:* ${String(e.value).replace('.', ',')} ${e.unit} (${st.label} • coleta ${e.date})`;
      }),
      ``,
      `Podemos analisar esses resultados juntas na próxima consulta?`,
    ];
    const msg = lines.join('\n');
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    void copyToClipboard(msg, 'Resumo dos exames copiado e abrindo WhatsApp...');
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleTogglePreConsult = (id: keyof PreConsultChecks) => {
    const next = {
      ...state.preConsultChecks,
      [id]: !state.preConsultChecks[id],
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

  const handleSaveProfile = (name: string, waterGoalMl: number) => {
    updateState((prev) => ({
      ...prev,
      waterGoalMl,
      profile: { ...prev.profile, fullName: name },
    }));
    setProfileModalOpen(false);
    showToast(`App personalizado para ${name}!`);
    if (userId) {
      const supabase = createClient();
      void supabase
        .from('profiles')
        .update({ full_name: name, water_goal_ml: waterGoalMl })
        .eq('id', userId);
    }
  };

  const handleConfirmReset = () => {
    const fresh = createDefaultState();
    setState(fresh);
    saveLocalDemo(fresh);
    setResetModalOpen(false);
    scrollTop();
    showToast('Dados de demonstração restaurados!');
  };

  const handleActivateNutri = async (code: string): Promise<string | null> => {
    if (!userId) return 'Faça login na sua conta primeiro.';
    const supabase = createClient();
    const { error } = await supabase
      .from('nutritionist_activations')
      .insert({ user_id: userId, submitted_code: code });

    if (error) {
      return 'Código inválido. Verifique o código da clínica e tente novamente.';
    }

    await loadCloudData(userId, userEmail);
    setActivateNutriOpen(false);
    showToast('Painel da Nutricionista liberado com sucesso!');
    return null;
  };

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    setUserId(null);
    setUserEmail(null);
    setState(createDefaultState());
    showToast('Você saiu da sua conta.');
  };

  const NAV_TABS: { id: TabId; label: string; icon: React.ReactNode }[] = [
    {
      id: 'hoje',
      label: 'Hoje',
      icon: (
        <svg
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.93 4.93 1.41 1.41" />
          <path d="m17.66 17.66 1.41 1.41" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m6.34 17.66-1.41 1.41" />
          <path d="m19.07 4.93-1.41 1.41" />
        </svg>
      ),
    },
    {
      id: 'plano',
      label: 'Plano',
      icon: (
        <svg
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
          <path d="M7 2v20" />
          <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
        </svg>
      ),
    },
    {
      id: 'sintomas',
      label: 'Saúde',
      icon: (
        <svg
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
      ),
    },
    {
      id: 'guia',
      label: 'Guia',
      icon: (
        <svg
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
        </svg>
      ),
    },
    {
      id: 'elen',
      label: 'Elen',
      icon: <MonogramEA stroke="currentColor" className="w-5 h-5" strokeWidth={2.4} />,
    },
  ];

  return (
    <div
      className={`min-h-screen flex flex-col ${
        fullscreen ? 'bg-paperIvory' : 'ea-stage-bg'
      }`}
    >
      {/* BARRA SUPERIOR DESKTOP */}
      {!fullscreen && (
        <header className="desktop-topbar w-full max-w-6xl mx-auto px-6 pt-4 pb-2 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-oliveBrand flex items-center justify-center p-1.5 shadow-soft">
              <MonogramEA stroke="#F4F1EA" className="w-full h-full" strokeWidth={2.4} />
            </div>
            <div className="leading-none">
              <p className="font-display text-base tracking-[0.16em] text-burgundy">
                ELEN AZAMBUJA • SAÚDE DA MULHER
              </p>
              <p className="text-[9.5px] uppercase tracking-[0.22em] text-sagebound mt-0.5">
                {userId
                  ? `Conectado na Nuvem • ${state.profile.fullName}`
                  : 'App de Acompanhamento Nutricional • Modo Demonstração'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {userId && state.profile.role === 'nutritionist' && (
              <Link
                href="/nutri"
                className="px-4 py-2 rounded-full bg-oliveBrand hover:bg-oliveDeep text-silkIvory text-[10px] font-semibold uppercase tracking-widest transition shadow-soft"
              >
                Painel Nutricionista
              </Link>
            )}
            <button
              type="button"
              onClick={() => setFullscreen(true)}
              className="px-4 py-2 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[10px] font-semibold uppercase tracking-widest transition shadow-soft flex items-center gap-1.5"
            >
              <span>Tela Cheia (Stories)</span>
            </button>
            {userId ? (
              <button
                type="button"
                onClick={handleSignOut}
                className="px-3.5 py-2 rounded-full bg-paperIvory hover:bg-silkIvory border border-nudeEmber/45 text-burgundy text-[10px] font-semibold uppercase tracking-widest transition"
              >
                Sair
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setAuthModalOpen(true)}
                className="px-3.5 py-2 rounded-full bg-paperIvory hover:bg-silkIvory border border-nudeEmber/45 text-burgundy text-[10px] font-semibold uppercase tracking-widest transition"
              >
                Entrar / Criar Conta
              </button>
            )}
          </div>
        </header>
      )}

      {fullscreen && (
        <button
          type="button"
          onClick={() => setFullscreen(false)}
          className="fixed top-4 right-4 z-50 px-3.5 py-2 rounded-full bg-burgundy/90 hover:bg-burgundy text-silkIvory text-[10px] font-semibold uppercase tracking-widest shadow-luxury flex items-center gap-1.5 backdrop-blur-md"
        >
          <span>Moldura Celular</span>
        </button>
      )}

      {/* PALCO PRINCIPAL — MOLDURA SMARTPHONE (DESKTOP) / NATIVO (MOBILE) */}
      <div
        className={`stage-wrapper flex-1 flex items-center justify-center p-4 sm:py-4 ${
          fullscreen ? 'fullscreen-stage' : ''
        }`}
      >
        <div className="phone-shell">
          <div className="phone-screen">
            {/* Status Bar decorativa apenas na moldura desktop */}
            {!fullscreen && (
              <div className="phone-notch shrink-0 bg-paperIvory px-6 pt-2.5 pb-1.5 flex items-center justify-between text-[10px] font-semibold text-burgundy/80 select-none">
                <span>09:41</span>
                <div className="w-24 h-5 rounded-full bg-burgundyDeep flex items-center justify-end pr-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-oliveBrand/70" />
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[9px] uppercase tracking-wider text-oliveBrand">
                    {userId ? 'Nuvem' : 'Demo'}
                  </span>
                  <div className="w-5 h-2.5 rounded-[3px] border border-burgundy/60 p-[1px] flex items-center">
                    <div className="w-3.5 h-full bg-oliveBrand rounded-[1.5px]" />
                  </div>
                </div>
              </div>
            )}

            {/* ÁREA ROLÁVEL DA ABA ATIVA */}
            <main
              ref={scrollAreaRef}
              className="flex-1 overflow-y-auto no-scrollbar bg-paperIvory pb-24"
            >
              <div className="px-4 pt-3 pb-6">
                {state.activeTab === 'hoje' && (
                  <TabHoje
                    state={state}
                    isAuthenticated={!!userId}
                    onSelectPhase={handleSelectPhase}
                    onAdjustWater={handleAdjustWater}
                    onToggleRoutine={handleToggleRoutine}
                    onRemoveRoutine={handleRemoveRoutine}
                    onOpenRoutineModal={() => setRoutineModalOpen(true)}
                    onOpenNameModal={() => setProfileModalOpen(true)}
                    onSwitchTab={handleSwitchTab}
                    onOpenHealthSubTab={(sub: SymptomsSubTab) => {
                      updateState((prev) => ({
                        ...prev,
                        activeTab: 'sintomas',
                        symptomsSubTab: sub,
                      }));
                      scrollTop();
                    }}
                    onOpenAuthModal={() => setAuthModalOpen(true)}
                  />
                )}

                {state.activeTab === 'plano' && (
                  <TabPlano
                    state={state}
                    onSetPlanSubTab={(sub: PlanSubTab) => {
                      updateState((prev) => ({ ...prev, planSubTab: sub }));
                      scrollTop();
                    }}
                    onToggleMealDone={handleToggleMealDone}
                    onOpenSwapModal={(slotId, mealTitle) =>
                      setSwapTarget({ slotId, mealTitle })
                    }
                    onToggleShoppingItem={handleToggleShoppingItem}
                    onCopyShoppingList={handleCopyShoppingList}
                  />
                )}

                {state.activeTab === 'sintomas' && (
                  <TabSaude
                    state={state}
                    onSetSymptomsSubTab={(sub: SymptomsSubTab) => {
                      updateState((prev) => ({ ...prev, symptomsSubTab: sub }));
                      scrollTop();
                    }}
                    onSetSymptomValue={(fieldId, val) =>
                      updateState((prev) => ({
                        ...prev,
                        todaySymptoms: {
                          ...prev.todaySymptoms,
                          [fieldId]: val,
                        },
                      }))
                    }
                    onUpdateSymptomNote={(val) =>
                      updateState((prev) => ({ ...prev, symptomNote: val }))
                    }
                    onSaveDailyCheckin={handleSaveDailyCheckin}
                    onSendSymptomsToWhatsApp={handleSendSymptomsToWhatsApp}
                    onToggleExamDetail={(examId) =>
                      updateState((prev) => ({
                        ...prev,
                        expandedExamId:
                          prev.expandedExamId === examId ? null : examId,
                      }))
                    }
                    onOpenExamModal={(examId) => {
                      const existing = examId
                        ? state.exams.find((e) => e.id === examId) ?? null
                        : null;
                      setExamModalTarget({ open: true, exam: existing });
                    }}
                    onSendExamsToWhatsApp={handleSendExamsToWhatsApp}
                  />
                )}

                {state.activeTab === 'guia' && (
                  <TabGuia
                    guides={guides}
                    guideCategory={state.guideCategory}
                    onSetGuideCategory={(cat: GuideCategory) =>
                      updateState((prev) => ({ ...prev, guideCategory: cat }))
                    }
                    onOpenGuide={(guide) => setOpenGuide(guide)}
                  />
                )}

                {state.activeTab === 'elen' && (
                  <TabElen
                    state={state}
                    isAuthenticated={!!userId}
                    userEmail={userEmail}
                    onTogglePreConsult={handleTogglePreConsult}
                    onOpenNameModal={() => setProfileModalOpen(true)}
                    onOpenResetModal={() => setResetModalOpen(true)}
                    onOpenAuthModal={() => setAuthModalOpen(true)}
                    onOpenActivateNutriModal={() => setActivateNutriOpen(true)}
                    onSignOut={handleSignOut}
                  />
                )}
              </div>
            </main>

            {/* BARRA INFERIOR FIXA COM AS 5 ABAS */}
            <nav
              aria-label="Navegação do aplicativo"
              className="shrink-0 bg-creamCard/95 backdrop-blur-md border-t border-silkIvory px-2 pt-2 pb-3 sm:pb-4 z-30"
            >
              <div className="grid grid-cols-5 gap-1">
                {NAV_TABS.map((tab) => {
                  const active = state.activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => handleSwitchTab(tab.id)}
                      className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-2xl transition ${
                        active
                          ? 'text-burgundy bg-silkIvory/90'
                          : 'text-feathers hover:text-burgundy/80'
                      }`}
                    >
                      <span
                        className={`${
                          active ? 'text-oliveBrand scale-105' : ''
                        } transition`}
                      >
                        {tab.icon}
                      </span>
                      <span className="text-[9.5px] font-semibold tracking-wider uppercase">
                        {tab.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </nav>

            {/* MODAIS INTERNOS */}
            {swapTarget && (
              <SwapModal
                slotId={swapTarget.slotId}
                mealTitle={swapTarget.mealTitle}
                currentOptionId={state.selectedOptions[swapTarget.slotId]}
                onSelect={handleApplySwap}
                onClose={() => setSwapTarget(null)}
              />
            )}

            {openGuide && (
              <GuideModal
                guide={openGuide}
                onClose={() => setOpenGuide(null)}
              />
            )}

            {examModalTarget.open && (
              <ExamModal
                exam={examModalTarget.exam}
                onSave={handleSaveExam}
                onClose={() => setExamModalTarget({ open: false, exam: null })}
              />
            )}

            {routineModalOpen && (
              <RoutineModal
                onSave={handleSaveNewRoutine}
                onClose={() => setRoutineModalOpen(false)}
              />
            )}

            {profileModalOpen && (
              <ProfileModal
                initialName={state.profile.fullName}
                initialWaterGoal={state.waterGoalMl}
                onSave={handleSaveProfile}
                onClose={() => setProfileModalOpen(false)}
              />
            )}

            {resetModalOpen && (
              <ResetModal
                onConfirm={handleConfirmReset}
                onClose={() => setResetModalOpen(false)}
              />
            )}

            {activateNutriOpen && (
              <ActivateNutriModal
                onActivate={handleActivateNutri}
                onClose={() => setActivateNutriOpen(false)}
              />
            )}

            {authModalOpen && (
              <AuthModal
                onSuccess={() => {
                  setAuthModalOpen(false);
                  showToast('Bem-vinda! Seus dados estão sincronizados.');
                }}
                onClose={() => setAuthModalOpen(false)}
              />
            )}

            {/* TOAST ELEGANTE */}
            {toastMsg && (
              <div className="absolute bottom-20 left-4 right-4 z-50 pointer-events-none flex justify-center">
                <div className="px-4 py-2.5 rounded-full bg-burgundy text-silkIvory text-[11px] font-medium shadow-luxury border border-nudeEmber/40 flex items-center gap-2 max-w-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-nudeEmber shrink-0" />
                  <span className="truncate">{toastMsg}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
