'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import {
  CYCLE_PHASES,
  evaluateExamStatus,
  formatLiters,
  todayBRDate,
} from '@/lib/brand';
import type { CyclePhaseId, GuideItem, LabExam, RoutineItem } from '@/lib/types';
import { MonogramEA, OfficialLogoEA } from '@/components/Monogram';

interface PatientRow {
  id: string;
  role: 'patient' | 'nutritionist';
  full_name: string;
  email: string | null;
  cycle_phase: CyclePhaseId;
  water_goal_ml: number;
  plan_type: string;
  cycle_objective: string;
  bioactive_focus: string;
  next_consult_title: string;
  next_consult_date: string;
  next_consult_time: string;
  next_consult_mode: string;
  created_at: string;
}

interface DailyLogRow {
  log_date: string;
  water_ml: number;
  discomfort_score: number;
  energy_score: number;
  symptom_note: string;
  symptom_logged: boolean;
}

export function NutriDashboard() {
  const [loading, setLoading] = useState(true);
  const [isNutri, setIsNutri] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<'pacientes' | 'biblioteca'>(
    'pacientes'
  );

  // Patients data
  const [patients, setPatients] = useState<PatientRow[]>([]);
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedRoutine, setSelectedRoutine] = useState<RoutineItem[]>([]);
  const [selectedExams, setSelectedExams] = useState<LabExam[]>([]);
  const [selectedLogs, setSelectedLogs] = useState<DailyLogRow[]>([]);

  // Editable patient fields
  const [editPlanType, setEditPlanType] = useState('');
  const [editObjective, setEditObjective] = useState('');
  const [editBioactive, setEditBioactive] = useState('');
  const [editConsultTitle, setEditConsultTitle] = useState('');
  const [editConsultDate, setEditConsultDate] = useState('');
  const [editConsultTime, setEditConsultTime] = useState('');
  const [editConsultMode, setEditConsultMode] = useState('');
  const [editWaterGoal, setEditWaterGoal] = useState('2250');

  // New routine form for selected patient
  const [newRoutTime, setNewRoutTime] = useState('10h00');
  const [newRoutTitle, setNewRoutTitle] = useState('');
  const [newRoutDesc, setNewRoutDesc] = useState('');

  // New/Edit exam note for selected patient
  const [editingExamId, setEditingExamId] = useState<string | null>(null);
  const [examValInput, setExamValInput] = useState('');
  const [examNoteInput, setExamNoteInput] = useState('');

  // Guides library management
  const [guides, setGuides] = useState<GuideItem[]>([]);
  const [gCategory, setGCategory] =
    useState<GuideItem['category']>('Receitas');
  const [gTag, setGTag] = useState('');
  const [gTitle, setGTitle] = useState('');
  const [gSummary, setGSummary] = useState('');
  const [gItemsText, setGItemsText] = useState('');
  const [gElenNote, setGElenNote] = useState('');

  // Toast
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const loadPatientDetail = useCallback(async (patient: PatientRow) => {
    const supabase = createClient();
    setSelectedId(patient.id);
    setEditPlanType(patient.plan_type);
    setEditObjective(patient.cycle_objective);
    setEditBioactive(patient.bioactive_focus);
    setEditConsultTitle(patient.next_consult_title);
    setEditConsultDate(patient.next_consult_date);
    setEditConsultTime(patient.next_consult_time);
    setEditConsultMode(patient.next_consult_mode);
    setEditWaterGoal(String(patient.water_goal_ml));
    setEditingExamId(null);

    const [routineRes, examsRes, logsRes] = await Promise.all([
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
        .limit(7),
    ]);

    setSelectedRoutine(
      (routineRes.data || []).map((r) => ({
        id: r.id,
        time: r.time_label,
        title: r.title,
        desc: r.description,
        done: Boolean(r.is_done),
        custom: Boolean(r.is_custom),
      }))
    );
    setSelectedExams(
      (examsRes.data || []).map((e) => ({
        id: e.id,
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
    setSelectedLogs((logsRes.data as DailyLogRow[]) || []);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const supabase = createClient();

    async function run() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (cancelled) return;

      if (!session?.user) {
        setIsNutri(false);
        setLoading(false);
        return;
      }

      setUserEmail(session.user.email ?? null);
      const { data: myProfile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', session.user.id)
        .maybeSingle();

      if (cancelled) return;

      if (myProfile?.role !== 'nutritionist') {
        setIsNutri(false);
        setLoading(false);
        return;
      }

      setIsNutri(true);

      const [profilesRes, guidesRes] = await Promise.all([
        supabase
          .from('profiles')
          .select('*')
          .order('created_at', { ascending: false }),
        supabase
          .from('guides')
          .select('*')
          .order('sort_order', { ascending: true })
          .order('created_at', { ascending: false }),
      ]);

      if (cancelled) return;

      const list = (profilesRes.data as PatientRow[]) || [];
      setPatients(list);
      if (list.length > 0) {
        await loadPatientDetail(list[0]);
      }

      if (cancelled) return;

      setGuides(
        (guidesRes.data || []).map((g) => ({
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

      setLoading(false);
    }

    void run();
    return () => {
      cancelled = true;
    };
  }, [loadPatientDetail]);

  const selectedPatient = patients.find((p) => p.id === selectedId) || null;
  const filteredPatients = patients.filter(
    (p) =>
      p.full_name.toLowerCase().includes(search.toLowerCase()) ||
      (p.email || '').toLowerCase().includes(search.toLowerCase())
  );

  const handleSavePatientPlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatient) return;
    const supabase = createClient();
    const goal = Math.max(1000, Math.min(4500, Number(editWaterGoal) || 2250));

    const { error } = await supabase
      .from('profiles')
      .update({
        plan_type: editPlanType.trim() || 'Plano Trimestral Ativo',
        cycle_objective: editObjective.trim(),
        bioactive_focus: editBioactive.trim(),
        next_consult_title: editConsultTitle.trim(),
        next_consult_date: editConsultDate.trim(),
        next_consult_time: editConsultTime.trim(),
        next_consult_mode: editConsultMode.trim(),
        water_goal_ml: goal,
      })
      .eq('id', selectedPatient.id);

    if (error) {
      showToast('Erro ao salvar alterações.');
      return;
    }

    setPatients((prev) =>
      prev.map((p) =>
        p.id === selectedPatient.id
          ? {
              ...p,
              plan_type: editPlanType,
              cycle_objective: editObjective,
              bioactive_focus: editBioactive,
              next_consult_title: editConsultTitle,
              next_consult_date: editConsultDate,
              next_consult_time: editConsultTime,
              next_consult_mode: editConsultMode,
              water_goal_ml: goal,
            }
          : p
      )
    );
    showToast(`Plano de ${selectedPatient.full_name} atualizado na nuvem!`);
  };

  const handleAddRoutineForPatient = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatient || !newRoutTitle.trim()) return;
    const supabase = createClient();
    const { data, error } = await supabase
      .from('routine_items')
      .insert({
        user_id: selectedPatient.id,
        time_label: newRoutTime.trim() || '10h00',
        title: newRoutTitle.trim(),
        description:
          newRoutDesc.trim() || 'Prescrição individualizada — Elen Azambuja',
        is_custom: true,
        sort_order: selectedRoutine.length + 1,
      })
      .select()
      .single();

    if (error || !data) {
      showToast('Erro ao adicionar suplemento.');
      return;
    }

    setSelectedRoutine((prev) => [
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
    setNewRoutTitle('');
    setNewRoutDesc('');
    showToast('Suplemento adicionado à rotina da paciente!');
  };

  const handleRemoveRoutineForPatient = async (routineId: string) => {
    const supabase = createClient();
    await supabase.from('routine_items').delete().eq('id', routineId);
    setSelectedRoutine((prev) => prev.filter((r) => r.id !== routineId));
    showToast('Item removido da rotina da paciente.');
  };

  const handleSaveExamClinicalNote = async (examId: string) => {
    const numVal = Number(examValInput.replace(',', '.'));
    if (Number.isNaN(numVal)) return;
    const supabase = createClient();
    const { error } = await supabase
      .from('lab_exams')
      .update({
        value: numVal,
        clinical_note: examNoteInput.trim(),
        collected_date: todayBRDate(),
      })
      .eq('id', examId);

    if (error) {
      showToast('Erro ao salvar exame.');
      return;
    }

    setSelectedExams((prev) =>
      prev.map((ex) =>
        ex.id === examId
          ? { ...ex, value: numVal, note: examNoteInput.trim() }
          : ex
      )
    );
    setEditingExamId(null);
    showToast('Exame e Olhar Clínico atualizados!');
  };

  const handleCreateGuide = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!gTitle.trim() || !gSummary.trim()) return;
    const supabase = createClient();
    const slug = `${gTitle
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')}-${Date.now().toString().slice(-4)}`;

    const items = gItemsText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    const { data, error } = await supabase
      .from('guides')
      .insert({
        slug,
        category: gCategory,
        read_time: '3 min',
        tag: gTag.trim() || 'Exclusivo Elen Azambuja',
        title: gTitle.trim(),
        summary: gSummary.trim(),
        sections:
          items.length > 0
            ? [{ heading: 'Orientações Práticas', items }]
            : [],
        elen_note:
          gElenNote.trim() ||
          'Lembre-se: constância leve transforma muito mais do que perfeição extrema.',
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
    setGTag('');
    setGTitle('');
    setGSummary('');
    setGItemsText('');
    setGElenNote('');
    showToast('Novo material publicado na Biblioteca de todas as pacientes!');
  };

  const handleDeleteGuide = async (guideId: string) => {
    const supabase = createClient();
    await supabase.from('guides').delete().eq('id', guideId);
    setGuides((prev) => prev.filter((g) => g.id !== guideId));
    showToast('Guia removido da Biblioteca.');
  };

  const handleCopyInviteLink = async () => {
    const url = typeof window !== 'undefined' ? window.location.origin : '';
    try {
      await navigator.clipboard.writeText(url);
      showToast('Link do app copiado! Envie para sua paciente no WhatsApp.');
    } catch {
      showToast('Copie a URL do navegador para enviar à paciente.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-paperIvory flex items-center justify-center p-6">
        <div className="text-center space-y-3">
          <div className="w-12 h-12 mx-auto rounded-full bg-oliveBrand flex items-center justify-center p-2.5 animate-pulse">
            <MonogramEA stroke="#F4F1EA" className="w-full h-full" />
          </div>
          <p className="font-display text-xl text-burgundy">
            Carregando Painel Clínico...
          </p>
        </div>
      </div>
    );
  }

  if (!isNutri) {
    return (
      <div className="min-h-screen ea-stage-bg flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-paperIvory rounded-3xl p-8 border border-silkIvory shadow-luxury text-center space-y-5">
          <div className="w-40 mx-auto">
            <OfficialLogoEA fg="#42201F" muted="#7C7358" className="w-full h-auto" />
          </div>
          <div className="space-y-2">
            <span className="text-[10px] uppercase tracking-[0.24em] text-blushed font-semibold block">
              Acesso Restrito à Nutricionista
            </span>
            <h1 className="font-display text-3xl text-burgundy">
              Painel Clínico Elen Azambuja
            </h1>
            <p className="text-xs text-burgundy/75 font-light leading-relaxed">
              Para acessar a gestão de pacientes, faça login na sua conta no
              aplicativo e toque em{' '}
              <strong className="font-semibold text-burgundy">
                Aba Elen → Sou a Nutricionista Elen (Ativar Painel)
              </strong>
              .
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[11px] font-semibold uppercase tracking-widest transition shadow-soft"
          >
            Voltar ao Aplicativo
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paperIvory text-burgundy">
      {/* Header Editorial */}
      <header className="sticky top-0 z-30 bg-paperIvory/95 backdrop-blur-md border-b border-silkIvory">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-oliveBrand flex items-center justify-center p-1.5 shadow-soft">
              <MonogramEA stroke="#F4F1EA" className="w-full h-full" strokeWidth={2.4} />
            </div>
            <div className="leading-none">
              <p className="font-display text-lg tracking-[0.14em] text-burgundy">
                ELEN AZAMBUJA
              </p>
              <p className="text-[9px] uppercase tracking-[0.26em] text-sagebound mt-0.5">
                Painel Clínico • {userEmail}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyInviteLink}
              className="px-4 py-2 rounded-full bg-silkIvory hover:bg-nudeEmber/35 text-burgundy text-[10px] font-semibold uppercase tracking-widest transition"
            >
              Copiar Link p/ Paciente
            </button>
            <Link
              href="/"
              className="px-4 py-2 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[10px] font-semibold uppercase tracking-widest transition shadow-soft"
            >
              Ver App da Paciente
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* KPIs + Navegação do Painel */}
        <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-nudeEmber/35 pb-5">
          <div>
            <span className="text-[10px] uppercase tracking-[0.24em] text-blushed font-semibold block">
              Consultório Digital • Saúde da Mulher
            </span>
            <h1 className="font-display text-4xl text-burgundy mt-1">
              Gestão de Pacientes &amp;{' '}
              <span className="font-serif italic text-blushed">Acervo VIP</span>
            </h1>
          </div>

          <div className="inline-flex bg-silkIvory p-1.5 rounded-full gap-1 self-start">
            <button
              type="button"
              onClick={() => setActiveView('pacientes')}
              className={`px-4 py-2 rounded-full text-[10.5px] font-semibold uppercase tracking-widest transition ${
                activeView === 'pacientes'
                  ? 'bg-burgundy text-silkIvory shadow-soft'
                  : 'text-burgundy/75'
              }`}
            >
              Pacientes ({patients.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveView('biblioteca')}
              className={`px-4 py-2 rounded-full text-[10.5px] font-semibold uppercase tracking-widest transition ${
                activeView === 'biblioteca'
                  ? 'bg-burgundy text-silkIvory shadow-soft'
                  : 'text-burgundy/75'
              }`}
            >
              Biblioteca ({guides.length})
            </button>
          </div>
        </section>

        {activeView === 'pacientes' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Lista Lateral de Pacientes */}
            <aside className="lg:col-span-4 bg-creamCard rounded-3xl p-5 border border-silkIvory shadow-soft space-y-4">
              <div className="space-y-2">
                <span className="text-[10px] uppercase tracking-[0.22em] text-sagebound font-semibold block">
                  Pacientes Cadastradas
                </span>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar por nome ou e-mail..."
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory focus:border-oliveBrand focus:outline-none text-xs text-burgundy"
                />
              </div>

              <div className="space-y-2 max-h-[560px] overflow-y-auto no-scrollbar">
                {filteredPatients.map((p) => {
                  const active = p.id === selectedId;
                  const phase = CYCLE_PHASES[p.cycle_phase] || CYCLE_PHASES.lutea;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => void loadPatientDetail(p)}
                      className={`w-full text-left p-3.5 rounded-2xl border transition space-y-1 ${
                        active
                          ? 'bg-oliveBrand text-silkIvory border-oliveBrand shadow-soft'
                          : 'bg-paperIvory/80 text-burgundy border-silkIvory hover:border-nudeEmber'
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
                          {phase.short}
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
            </aside>

            {/* Prontuário da Paciente Selecionada */}
            <div className="lg:col-span-8 space-y-6">
              {selectedPatient ? (
                <>
                  {/* Resumo & Formulário do Plano */}
                  <form
                    onSubmit={handleSavePatientPlan}
                    className="bg-creamCard rounded-3xl p-6 border border-silkIvory shadow-soft space-y-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-silkIvory pb-4">
                      <div>
                        <span className="text-[9.5px] uppercase tracking-[0.22em] text-blushed font-semibold block">
                          Prontuário Individualizado
                        </span>
                        <h2 className="font-display text-3xl text-burgundy mt-0.5">
                          {selectedPatient.full_name}
                        </h2>
                        <p className="text-xs text-feathers">
                          {selectedPatient.email} • Fase atual:{' '}
                          {CYCLE_PHASES[selectedPatient.cycle_phase]?.name}
                        </p>
                      </div>
                      <button
                        type="submit"
                        className="px-5 py-2.5 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[10.5px] font-semibold uppercase tracking-widest transition shadow-soft"
                      >
                        Salvar Plano
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                          Tipo de Acompanhamento
                        </label>
                        <input
                          type="text"
                          value={editPlanType}
                          onChange={(e) => setEditPlanType(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory focus:border-oliveBrand focus:outline-none text-xs"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                          Meta de Água Diária (ml)
                        </label>
                        <input
                          type="number"
                          step={250}
                          value={editWaterGoal}
                          onChange={(e) => setEditWaterGoal(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory focus:border-oliveBrand focus:outline-none text-xs"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                        Objetivo do Ciclo
                      </label>
                      <textarea
                        rows={2}
                        value={editObjective}
                        onChange={(e) => setEditObjective(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory focus:border-oliveBrand focus:outline-none text-xs resize-none"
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
                        className="w-full px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory focus:border-oliveBrand focus:outline-none text-xs resize-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                          Consulta
                        </label>
                        <input
                          type="text"
                          value={editConsultTitle}
                          onChange={(e) => setEditConsultTitle(e.target.value)}
                          className="w-full px-3 py-2 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                          Data
                        </label>
                        <input
                          type="text"
                          value={editConsultDate}
                          onChange={(e) => setEditConsultDate(e.target.value)}
                          className="w-full px-3 py-2 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                          Horário
                        </label>
                        <input
                          type="text"
                          value={editConsultTime}
                          onChange={(e) => setEditConsultTime(e.target.value)}
                          className="w-full px-3 py-2 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                          Formato
                        </label>
                        <input
                          type="text"
                          value={editConsultMode}
                          onChange={(e) => setEditConsultMode(e.target.value)}
                          className="w-full px-3 py-2 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
                        />
                      </div>
                    </div>
                  </form>

                  {/* Últimos Check-ins de Sintomas */}
                  <section className="bg-creamCard rounded-3xl p-6 border border-silkIvory shadow-soft space-y-3">
                    <span className="text-[10px] uppercase tracking-[0.22em] text-sagebound font-semibold block">
                      Diário Recente da Paciente
                    </span>
                    {selectedLogs.length === 0 ? (
                      <p className="text-xs text-feathers font-light">
                        Nenhum registro diário ainda.
                      </p>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {selectedLogs.slice(0, 4).map((log) => (
                          <div
                            key={log.log_date}
                            className="p-3.5 rounded-2xl bg-paperIvory border border-silkIvory space-y-1 text-xs"
                          >
                            <div className="flex items-center justify-between font-semibold text-burgundy">
                              <span>{log.log_date}</span>
                              <span className="text-oliveDeep">
                                Água: {formatLiters(log.water_ml)}
                              </span>
                            </div>
                            <p className="text-[11px] text-burgundy/75">
                              Energia: <strong>{log.energy_score}%</strong> •
                              Inchaço/Dor:{' '}
                              <strong>{log.discomfort_score}%</strong>
                            </p>
                            {log.symptom_note && (
                              <p className="text-[11px] italic text-blushed">
                                “{log.symptom_note}”
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </section>

                  {/* Protocolo de Suplementação & Chás da Paciente */}
                  <section className="bg-creamCard rounded-3xl p-6 border border-silkIvory shadow-soft space-y-4">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.22em] text-blushed font-semibold block">
                        Suplementação &amp; Chás
                      </span>
                      <h3 className="font-display text-2xl text-burgundy">
                        Protocolo Individual
                      </h3>
                    </div>

                    <div className="space-y-2">
                      {selectedRoutine.map((r) => (
                        <div
                          key={r.id}
                          className="p-3.5 rounded-2xl bg-paperIvory border border-silkIvory flex items-start justify-between gap-3"
                        >
                          <div>
                            <p className="text-xs font-semibold text-burgundy">
                              <span className="text-sagebound mr-2">
                                {r.time}
                              </span>
                              {r.title}
                            </p>
                            <p className="text-[11px] text-feathers font-light">
                              {r.desc}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveRoutineForPatient(r.id)}
                            className="text-[10px] text-blushed hover:underline shrink-0"
                          >
                            Remover
                          </button>
                        </div>
                      ))}
                    </div>

                    <form
                      onSubmit={handleAddRoutineForPatient}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-2 pt-2 border-t border-silkIvory"
                    >
                      <input
                        type="text"
                        value={newRoutTime}
                        onChange={(e) => setNewRoutTime(e.target.value)}
                        placeholder="Horário"
                        className="sm:col-span-2 px-3 py-2 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
                      />
                      <input
                        type="text"
                        required
                        value={newRoutTitle}
                        onChange={(e) => setNewRoutTitle(e.target.value)}
                        placeholder="Suplemento ou chá..."
                        className="sm:col-span-4 px-3 py-2 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
                      />
                      <input
                        type="text"
                        value={newRoutDesc}
                        onChange={(e) => setNewRoutDesc(e.target.value)}
                        placeholder="Dose / observação..."
                        className="sm:col-span-4 px-3 py-2 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
                      />
                      <button
                        type="submit"
                        className="sm:col-span-2 py-2 px-3 rounded-full bg-oliveBrand hover:bg-oliveDeep text-silkIvory text-[10px] font-semibold uppercase tracking-wider transition"
                      >
                        + Adicionar
                      </button>
                    </form>
                  </section>

                  {/* Exames Laboratoriais & Olhar Clínico da Elen */}
                  <section className="bg-creamCard rounded-3xl p-6 border border-silkIvory shadow-soft space-y-4">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.22em] text-oliveBrand font-semibold block">
                        Leitura Funcional
                      </span>
                      <h3 className="font-display text-2xl text-burgundy">
                        Exames &amp; Olhar Clínico
                      </h3>
                    </div>

                    <div className="space-y-2.5">
                      {selectedExams.map((exam) => {
                        const st = evaluateExamStatus(exam);
                        const isEditing = editingExamId === exam.id;
                        return (
                          <div
                            key={exam.id}
                            className="p-4 rounded-2xl bg-paperIvory border border-silkIvory space-y-2"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div>
                                <p className="text-sm font-semibold text-burgundy">
                                  {exam.name}{' '}
                                  <span className="text-oliveDeep">
                                    ({exam.value} {exam.unit})
                                  </span>
                                </p>
                                <p className="text-[10px] text-feathers">
                                  Ideal: {exam.idealLabel} • Status: {st.label}
                                </p>
                              </div>
                              {!isEditing && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingExamId(exam.id);
                                    setExamValInput(String(exam.value));
                                    setExamNoteInput(exam.note);
                                  }}
                                  className="px-3 py-1.5 rounded-full bg-silkIvory hover:bg-burgundy hover:text-silkIvory text-burgundy text-[10px] font-semibold uppercase tracking-wider transition"
                                >
                                  Editar
                                </button>
                              )}
                            </div>

                            {isEditing ? (
                              <div className="space-y-2 pt-2 border-t border-silkIvory">
                                <input
                                  type="number"
                                  step="0.1"
                                  value={examValInput}
                                  onChange={(e) =>
                                    setExamValInput(e.target.value)
                                  }
                                  className="w-32 px-3 py-2 rounded-xl bg-creamCard border border-silkIvory text-xs"
                                />
                                <textarea
                                  rows={2}
                                  value={examNoteInput}
                                  onChange={(e) =>
                                    setExamNoteInput(e.target.value)
                                  }
                                  className="w-full px-3 py-2 rounded-xl bg-creamCard border border-silkIvory text-xs resize-none"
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
                                      void handleSaveExamClinicalNote(exam.id)
                                    }
                                    className="px-4 py-1.5 rounded-full bg-burgundy text-silkIvory text-[10px] font-semibold uppercase"
                                  >
                                    Salvar Exame
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <p className="text-xs text-burgundy/80 font-light">
                                {exam.note}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </section>
                </>
              ) : (
                <div className="bg-creamCard rounded-3xl p-8 border border-silkIvory text-center text-sm text-feathers">
                  Selecione uma paciente na coluna ao lado para visualizar o
                  prontuário.
                </div>
              )}
            </div>
          </div>
        ) : (
          /* GERENCIAMENTO DA BIBLIOTECA EXCLUSIVA */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleCreateGuide}
              className="lg:col-span-5 bg-creamCard rounded-3xl p-6 border border-silkIvory shadow-soft space-y-4"
            >
              <div>
                <span className="text-[10px] uppercase tracking-[0.22em] text-blushed font-semibold block">
                  Publicar no App das Pacientes
                </span>
                <h2 className="font-display text-2xl text-burgundy mt-0.5">
                  Novo Guia ou Receita
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                    Categoria
                  </label>
                  <select
                    value={gCategory}
                    onChange={(e) =>
                      setGCategory(e.target.value as GuideItem['category'])
                    }
                    className="w-full px-3 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
                  >
                    <option value="Receitas">Receitas</option>
                    <option value="Rótulos">Rótulos</option>
                    <option value="Restaurantes">Restaurantes</option>
                    <option value="Intestino">Intestino</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                    Tag Editorial
                  </label>
                  <input
                    type="text"
                    value={gTag}
                    onChange={(e) => setGTag(e.target.value)}
                    placeholder="Ex.: Fase Lútea • SOP"
                    className="w-full px-3 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                  Título
                </label>
                <input
                  type="text"
                  required
                  value={gTitle}
                  onChange={(e) => setGTitle(e.target.value)}
                  placeholder="Ex.: Chá Calmante para TPM e Sono"
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                  Resumo curto
                </label>
                <textarea
                  rows={2}
                  required
                  value={gSummary}
                  onChange={(e) => setGSummary(e.target.value)}
                  placeholder="Breve descrição acolhedora do material..."
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                  Tópicos / Ingredientes (1 por linha)
                </label>
                <textarea
                  rows={4}
                  value={gItemsText}
                  onChange={(e) => setGItemsText(e.target.value)}
                  placeholder="1 colher de camomila&#10;1 fatia de gengibre fresco&#10;200 ml de água quente"
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                  Olhar Clínico da Elen
                </label>
                <textarea
                  rows={2}
                  value={gElenNote}
                  onChange={(e) => setGElenNote(e.target.value)}
                  placeholder="Dica final assinada por você..."
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-oliveBrand hover:bg-oliveDeep text-silkIvory text-[11px] font-semibold uppercase tracking-widest transition shadow-soft"
              >
                Publicar na Biblioteca
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {guides.map((g) => (
                <article
                  key={g.id}
                  className="bg-creamCard rounded-3xl p-5 border border-silkIvory shadow-soft flex items-start justify-between gap-4"
                >
                  <div className="space-y-1">
                    <span className="text-[9.5px] uppercase tracking-[0.2em] text-oliveDeep font-semibold">
                      {g.category} • {g.tag}
                    </span>
                    <h3 className="font-display text-2xl text-burgundy leading-snug">
                      {g.title}
                    </h3>
                    <p className="text-xs text-burgundy/75 font-light">
                      {g.summary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleDeleteGuide(g.id)}
                    className="px-3 py-1.5 rounded-full border border-nudeEmber/60 text-blushed hover:bg-silkIvory text-[10px] font-semibold uppercase tracking-wider shrink-0 transition"
                  >
                    Excluir
                  </button>
                </article>
              ))}
            </div>
          </div>
        )}
      </main>

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
          <div className="px-5 py-3 rounded-full bg-burgundy text-silkIvory text-xs font-medium shadow-luxury flex items-center gap-2.5 border border-nudeEmber/40">
            <span className="w-1.5 h-1.5 rounded-full bg-nudeEmber" />
            <span>{toast}</span>
          </div>
        </div>
      )}
    </div>
  );
}
