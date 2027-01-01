'use client';

import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Lock,
  MessageCircle,
  Send,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import {
  BRISTOL_OPTIONS,
  calculateAnamnesisCompletion,
  CLINICAL_CONDITIONS,
  DEFAULT_ANAMNESIS,
  DIGESTIVE_SYMPTOMS_OPTIONS,
  PMS_SYMPTOMS_OPTIONS,
  WHATSAPP_NUMBER,
} from '@/lib/brand';
import type { AnamnesisData } from '@/lib/types';

interface PreConsultWizardProps {
  initialName?: string;
  initialEmail?: string;
  initialPhone?: string;
  initialConsultDate?: string;
  appointmentToken?: string;
  compactHeader?: boolean;
}

const STEPS = [
  { id: 1, short: 'Dados', title: 'Identificação & Consulta' },
  { id: 2, short: 'Histórico', title: 'Histórico & Objetivos' },
  { id: 3, short: 'Ciclo', title: 'Ciclo & Saúde Hormonal' },
  { id: 4, short: 'Intestino', title: 'Intestino & Digestão' },
  { id: 5, short: 'Rotina', title: 'Alimentação, Sono & Envio' },
] as const;

export function PreConsultWizard({
  initialName = '',
  initialEmail = '',
  initialPhone = '',
  initialConsultDate = '',
  appointmentToken = '',
  compactHeader = false,
}: PreConsultWizardProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [step, setStep] = useState<number>(1);
  const [patientName, setPatientName] = useState(initialName);
  const [patientEmail, setPatientEmail] = useState(initialEmail);
  const [patientPhone, setPatientPhone] = useState(initialPhone);
  const [consultDate, setConsultDate] = useState(initialConsultDate);
  const [anamnesis, setAnamnesis] = useState<AnamnesisData>({
    ...DEFAULT_ANAMNESIS,
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const updateField = <K extends keyof AnamnesisData>(
    key: K,
    value: AnamnesisData[K],
  ) => {
    setAnamnesis((prev) => ({ ...prev, [key]: value }));
  };

  const toggleMulti = (
    key: 'conditions' | 'pms_symptoms' | 'digestive_symptoms',
    option: string,
  ) => {
    setAnamnesis((prev) => {
      const current = prev[key];
      const next = current.includes(option)
        ? current.filter((item) => item !== option)
        : [...current, option];
      return { ...prev, [key]: next };
    });
  };

  const scrollToWizardTop = () => {
    if (containerRef.current) {
      containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const goNext = () => {
    setErrorMsg(null);
    if (step === 1 && patientName.trim().length < 2) {
      setErrorMsg('Por favor, informe seu nome completo para continuar.');
      return;
    }
    if (step < STEPS.length) {
      setStep((s) => s + 1);
      scrollToWizardTop();
    }
  };

  const goPrev = () => {
    setErrorMsg(null);
    if (step > 1) {
      setStep((s) => s - 1);
      scrollToWizardTop();
    }
  };

  const handleJumpStep = (targetStep: number) => {
    setErrorMsg(null);
    if (targetStep > 1 && patientName.trim().length < 2) {
      setErrorMsg('Preencha seu nome completo no Passo 1 antes de avançar.');
      setStep(1);
      return;
    }
    setStep(targetStep);
    scrollToWizardTop();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (step < STEPS.length) {
      goNext();
      return;
    }

    if (patientName.trim().length < 2) {
      setErrorMsg('Por favor, informe seu nome completo no Passo 1.');
      setStep(1);
      scrollToWizardTop();
      return;
    }

    setSubmitting(true);
    try {
      const supabase = createClient();
      const completionPct = calculateAnamnesisCompletion(anamnesis);

      // LGPD: visitante anônimo tem permissão exclusiva de INSERT (nunca SELECT)
      const { error } = await supabase.from('pre_consult_anamneses').insert({
        patient_name: patientName.trim(),
        patient_email: patientEmail.trim() || null,
        patient_phone: patientPhone.trim() || null,
        consult_date: consultDate.trim(),
        appointment_token: appointmentToken.trim() || null,
        anamnesis,
        completion_pct: completionPct,
        status: 'nova',
      });

      if (error) {
        setErrorMsg(
          'Não foi possível enviar sua anamnese agora. Verifique sua conexão e tente novamente.',
        );
        return;
      }

      setSubmitted(true);
      scrollToWizardTop();
    } catch {
      setErrorMsg(
        'Ocorreu uma instabilidade ao enviar. Tente novamente em instantes.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const completionPct = calculateAnamnesisCompletion(anamnesis);
  const progressPercent = Math.round((step / STEPS.length) * 100);

  if (submitted) {
    const waConfirmMsg = `Olá, Elen! Acabei de preencher minha Anamnese Pré-Consulta pelo site (${patientName.trim()}${
      consultDate.trim() ? ` — consulta ${consultDate.trim()}` : ''
    }).`;
    const waConfirmUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      waConfirmMsg,
    )}`;

    return (
      <div
        ref={containerRef}
        className="rounded-[28px] bg-creamCard border border-silkIvory shadow-luxury p-7 sm:p-10 text-center space-y-6 animate-fade-in"
      >
        <div className="w-16 h-16 rounded-full bg-oliveBrand/15 border border-oliveBrand/25 mx-auto flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8 text-oliveBrand" />
        </div>

        <div className="space-y-2.5 max-w-lg mx-auto">
          <span className="text-[10px] uppercase tracking-[0.26em] text-blushed font-semibold block">
            Anamnese Recebida com Sucesso
          </span>
          <h3 className="font-display text-3xl sm:text-4xl text-burgundy leading-tight">
            Obrigada,{' '}
            <span className="font-serif italic text-blushed">
              {patientName.trim()}!
            </span>
          </h3>
          <p className="text-sm text-oliveDeep/90 font-light leading-relaxed">
            Suas respostas já chegaram com sigilo clínico total no painel da
            nutricionista Elen Azambuja. Ela vai analisar cada detalhe antes do
            seu atendimento
            {consultDate.trim() ? ` (${consultDate.trim()})` : ''} para preparar
            uma consulta realmente individualizada.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <a
            href={waConfirmUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[11px] font-semibold uppercase tracking-[0.2em] inline-flex items-center justify-center gap-2 transition shadow-soft"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Avisar a Elen no WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setStep(1);
            }}
            className="w-full sm:w-auto px-6 py-3.5 rounded-full border border-nudeEmber text-burgundy hover:bg-silkIvory/70 text-[11px] font-semibold uppercase tracking-[0.18em] transition cursor-pointer"
          >
            Preencher Novamente
          </button>
        </div>
      </div>
    );
  }

  const inputClass =
    'w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory focus:border-nudeEmber focus:outline-none text-sm text-burgundy placeholder:text-feathers transition';
  const labelClass =
    'text-[10.5px] uppercase tracking-[0.18em] text-sagebound font-semibold block mb-1.5';

  return (
    <div
      ref={containerRef}
      className="rounded-[28px] bg-creamCard border border-silkIvory shadow-luxury overflow-hidden scroll-mt-24"
    >
      {/* Topo do Stepper */}
      <div className="bg-satin-burgundy text-silkIvory px-5 sm:px-8 py-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[10px] uppercase tracking-[0.24em] text-nudeEmber font-medium block">
              Passo {step} de {STEPS.length} •{' '}
              {STEPS[step - 1].title}
            </span>
            {!compactHeader && (
              <h3 className="font-display text-2xl sm:text-3xl text-silkIvory mt-1">
                Anamnese Pré-Consulta{' '}
                <span className="font-serif italic text-nudeEmber">
                  Saúde da Mulher
                </span>
              </h3>
            )}
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-silkIvory/10 border border-silkIvory/20 text-[10px] uppercase tracking-[0.18em] text-silkIvory self-start sm:self-center">
            <Lock className="w-3.5 h-3.5 text-nudeEmber" />
            <span>Sigilo Clínico • {completionPct}% preenchido</span>
          </div>
        </div>

        {/* Barra de progresso + botões numerados */}
        <div className="space-y-3">
          <div className="h-1.5 w-full rounded-full bg-silkIvory/15 overflow-hidden">
            <div
              className="h-full rounded-full bg-nudeEmber transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
            {STEPS.map((item) => {
              const isCurrent = step === item.id;
              const isDone = step > item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  id={`wizard-step-btn-${item.id}`}
                  onClick={() => handleJumpStep(item.id)}
                  className={`px-2 py-2 rounded-xl text-left transition flex items-center gap-1.5 sm:gap-2 cursor-pointer ${
                    isCurrent
                      ? 'bg-paperIvory text-burgundy shadow-soft'
                      : isDone
                        ? 'bg-silkIvory/18 text-silkIvory hover:bg-silkIvory/25'
                        : 'bg-silkIvory/8 text-silkIvory/65 hover:bg-silkIvory/15'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-semibold shrink-0 ${
                      isCurrent
                        ? 'bg-burgundy text-silkIvory'
                        : isDone
                          ? 'bg-nudeEmber text-burgundyDeep'
                          : 'bg-silkIvory/15 text-silkIvory/80'
                    }`}
                  >
                    {isDone ? <Check className="w-3 h-3" /> : item.id}
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-medium truncate">
                    {item.short}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Corpo do Formulário em Steps */}
      <form onSubmit={handleSubmit} className="p-5 sm:p-8 space-y-6">
        {errorMsg && (
          <div className="rounded-2xl bg-blushed/10 border border-blushed/30 px-4 py-3 text-xs text-blushed font-medium">
            {errorMsg}
          </div>
        )}

        {/* ================= PASSO 1: IDENTIFICAÇÃO ================= */}
        {step === 1 && (
          <div className="space-y-5 animate-fade-in">
            <div className="space-y-1">
              <h4 className="font-display text-2xl text-burgundy">
                Vamos começar pelos seus dados
              </h4>
              <p className="text-xs sm:text-sm text-oliveDeep/85 font-light">
                Não precisa criar conta nem senha. Leva cerca de 4 minutos e
                permite que a Elen estude seu histórico antes da consulta.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label htmlFor="wizard-name" className={labelClass}>
                  Nome Completo *
                </label>
                <input
                  id="wizard-name"
                  type="text"
                  required
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Como você gosta de ser chamada?"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="wizard-phone" className={labelClass}>
                  WhatsApp (com DDD)
                </label>
                <input
                  id="wizard-phone"
                  type="tel"
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  placeholder="(67) 99999-9999"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="wizard-email" className={labelClass}>
                  E-mail
                </label>
                <input
                  id="wizard-email"
                  type="email"
                  value={patientEmail}
                  onChange={(e) => setPatientEmail(e.target.value)}
                  placeholder="seuemail@exemplo.com"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="wizard-age" className={labelClass}>
                  Sua Idade
                </label>
                <input
                  id="wizard-age"
                  type="text"
                  value={anamnesis.age}
                  onChange={(e) => updateField('age', e.target.value)}
                  placeholder="Ex: 31 anos"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="wizard-consult-date" className={labelClass}>
                  Data da Consulta (se já agendada)
                </label>
                <input
                  id="wizard-consult-date"
                  type="text"
                  value={consultDate}
                  onChange={(e) => setConsultDate(e.target.value)}
                  placeholder="Ex: 20/05 às 14h (ou Ainda vou agendar)"
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="wizard-occupation" className={labelClass}>
                  Profissão &amp; Rotina de Trabalho
                </label>
                <input
                  id="wizard-occupation"
                  type="text"
                  value={anamnesis.occupation}
                  onChange={(e) => updateField('occupation', e.target.value)}
                  placeholder="Ex: Home office, plantões, trabalho em pé, rotina corrida fora de casa..."
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        )}

        {/* ================= PASSO 2: HISTÓRICO & QUEIXA ================= */}
        {step === 2 && (
          <div className="space-y-5 animate-fade-in">
            <div className="space-y-1">
              <h4 className="font-display text-2xl text-burgundy">
                O que mais incomoda você hoje?
              </h4>
              <p className="text-xs sm:text-sm text-oliveDeep/85 font-light">
                Selecione as condições que você tem diagnóstico ou suspeita e
                conte com suas palavras o que deseja transformar.
              </p>
            </div>

            <div>
              <span className={labelClass}>
                Condições ou Diagnósticos (toque para selecionar)
              </span>
              <div className="flex flex-wrap gap-2">
                {CLINICAL_CONDITIONS.map((cond) => {
                  const selected = anamnesis.conditions.includes(cond);
                  return (
                    <button
                      key={cond}
                      type="button"
                      onClick={() => toggleMulti('conditions', cond)}
                      className={`px-3.5 py-2 rounded-full text-xs font-medium transition border cursor-pointer ${
                        selected
                          ? 'bg-burgundy text-silkIvory border-burgundy shadow-soft'
                          : 'bg-paperIvory text-burgundy border-silkIvory hover:border-nudeEmber'
                      }`}
                    >
                      {cond}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="wizard-main-complaint" className={labelClass}>
                Principal Queixa / Motivo da Consulta
              </label>
              <textarea
                id="wizard-main-complaint"
                rows={3}
                value={anamnesis.main_complaint}
                onChange={(e) => updateField('main_complaint', e.target.value)}
                placeholder="Ex: Sinto muita cólica e barriga estufada no fim do dia, pernas pesadas e cansaço extremo após o almoço..."
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="wizard-goal" className={labelClass}>
                  O que você quer alcançar nos próximos 90 dias?
                </label>
                <textarea
                  id="wizard-goal"
                  rows={2}
                  value={anamnesis.goal_90_days}
                  onChange={(e) => updateField('goal_90_days', e.target.value)}
                  placeholder="Ex: Passar pelo ciclo sem dor, desinchar, ter mais energia e paz com a comida."
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="wizard-family" className={labelClass}>
                  Histórico Familiar Relevante
                </label>
                <textarea
                  id="wizard-family"
                  rows={2}
                  value={anamnesis.family_history}
                  onChange={(e) => updateField('family_history', e.target.value)}
                  placeholder="Ex: Diabetes, tireoide, hipertensão, endometriose ou lipedema na família."
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        )}

        {/* ================= PASSO 3: CICLO & SAÚDE HORMONAL ================= */}
        {step === 3 && (
          <div className="space-y-5 animate-fade-in">
            <div className="space-y-1">
              <h4 className="font-display text-2xl text-burgundy">
                Ciclo Menstrual &amp; Saúde Hormonal
              </h4>
              <p className="text-xs sm:text-sm text-oliveDeep/85 font-light">
                Esses sinais ajudam a Elen a mapear padrões inflamatórios e
                ajustar sua conduta às fases do seu corpo.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="wizard-menstruates" className={labelClass}>
                  Como está a sua menstruação?
                </label>
                <select
                  id="wizard-menstruates"
                  value={anamnesis.menstruates}
                  onChange={(e) => updateField('menstruates', e.target.value)}
                  className={inputClass}
                >
                  <option value="">Selecione...</option>
                  <option value="Sim, ciclo regular (26 a 32 dias)">
                    Sim, ciclo regular (26 a 32 dias)
                  </option>
                  <option value="Sim, ciclo irregular / atrasa com frequência">
                    Sim, ciclo irregular / atrasa com frequência
                  </option>
                  <option value="Não menstruo (uso de hormônio / DIU hormonal)">
                    Não menstruo (uso de hormônio / DIU hormonal)
                  </option>
                  <option value="Menopausa / Climatério">
                    Menopausa / Climatério
                  </option>
                  <option value="Tentante / Gestante / Pós-parto">
                    Tentante / Gestante / Pós-parto
                  </option>
                </select>
              </div>

              <div>
                <label htmlFor="wizard-contraceptive" className={labelClass}>
                  Método Contraceptivo / Hormonal
                </label>
                <input
                  id="wizard-contraceptive"
                  type="text"
                  value={anamnesis.contraceptive_method}
                  onChange={(e) =>
                    updateField('contraceptive_method', e.target.value)
                  }
                  placeholder="Ex: Nenhum, pílula combinada, DIU Mirena, DIU de cobre, Implanon..."
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="wizard-flow" className={labelClass}>
                  Intensidade do Fluxo
                </label>
                <select
                  id="wizard-flow"
                  value={anamnesis.flow_intensity}
                  onChange={(e) =>
                    updateField('flow_intensity', e.target.value)
                  }
                  className={inputClass}
                >
                  <option value="">Selecione...</option>
                  <option value="Leve / poucos dias">Leve / poucos dias</option>
                  <option value="Moderado (normal)">Moderado (normal)</option>
                  <option value="Intenso / com coágulos">
                    Intenso / com coágulos
                  </option>
                  <option value="Não se aplica">Não se aplica</option>
                </select>
              </div>

              <div>
                <label htmlFor="wizard-cramp" className={labelClass}>
                  Intensidade das Cólicas ou Dor Pélvica
                </label>
                <select
                  id="wizard-cramp"
                  value={anamnesis.cramp_intensity}
                  onChange={(e) =>
                    updateField('cramp_intensity', e.target.value)
                  }
                  className={inputClass}
                >
                  <option value="">Selecione...</option>
                  <option value="Sem cólica / leve">Sem cólica / leve</option>
                  <option value="Moderada (melhora com medicação)">
                    Moderada (melhora com medicação)
                  </option>
                  <option value="Forte / incapacitante (atrapalha a rotina)">
                    Forte / incapacitante (atrapalha a rotina)
                  </option>
                  <option value="Dor pélvica mesmo fora do período menstrual">
                    Dor pélvica mesmo fora do período menstrual
                  </option>
                </select>
              </div>
            </div>

            <div>
              <span className={labelClass}>
                Sintomas Frequentes no Ciclo / TPM (selecione todos que sentir)
              </span>
              <div className="flex flex-wrap gap-2">
                {PMS_SYMPTOMS_OPTIONS.map((symptom) => {
                  const selected = anamnesis.pms_symptoms.includes(symptom);
                  return (
                    <button
                      key={symptom}
                      type="button"
                      onClick={() => toggleMulti('pms_symptoms', symptom)}
                      className={`px-3.5 py-2 rounded-full text-xs font-medium transition border cursor-pointer ${
                        selected
                          ? 'bg-blushed text-silkIvory border-blushed shadow-soft'
                          : 'bg-paperIvory text-burgundy border-silkIvory hover:border-nudeEmber'
                      }`}
                    >
                      {symptom}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="wizard-hormonal-notes" className={labelClass}>
                Detalhes sobre Endometriose, Lipedema, SOP ou Exames Recentes
              </label>
              <textarea
                id="wizard-hormonal-notes"
                rows={2}
                value={anamnesis.hormonal_diagnoses_notes}
                onChange={(e) =>
                  updateField('hormonal_diagnoses_notes', e.target.value)
                }
                placeholder="Ex: Dores nas pernas ao toque, hematomas fáceis, cistos, focos de endometriose, exames alterados..."
                className={inputClass}
              />
            </div>
          </div>
        )}

        {/* ================= PASSO 4: INTESTINO & DIGESTÃO ================= */}
        {step === 4 && (
          <div className="space-y-5 animate-fade-in">
            <div className="space-y-1">
              <h4 className="font-display text-2xl text-burgundy">
                Intestino, Digestão &amp; Hidratação
              </h4>
              <p className="text-xs sm:text-sm text-oliveDeep/85 font-light">
                O intestino é central na modulação da inflamação e no equilíbrio
                estrogênico. Conte como ele funciona no seu dia a dia.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="wizard-bowel" className={labelClass}>
                  Frequência Intestinal
                </label>
                <select
                  id="wizard-bowel"
                  value={anamnesis.bowel_frequency}
                  onChange={(e) =>
                    updateField('bowel_frequency', e.target.value)
                  }
                  className={inputClass}
                >
                  <option value="">Selecione...</option>
                  <option value="Todos os dias (1 a 2x/dia)">
                    Todos os dias (1 a 2x/dia)
                  </option>
                  <option value="Dia sim, dia não">Dia sim, dia não</option>
                  <option value="A cada 3 a 4 dias (preso)">
                    A cada 3 a 4 dias (preso)
                  </option>
                  <option value="Mais de 4 dias sem ir ao banheiro">
                    Mais de 4 dias sem ir ao banheiro
                  </option>
                  <option value="Mais de 3x ao dia / solto com urgência">
                    Mais de 3x ao dia / solto com urgência
                  </option>
                </select>
              </div>

              <div>
                <label htmlFor="wizard-bristol" className={labelClass}>
                  Formato Predominante (Escala de Bristol)
                </label>
                <select
                  id="wizard-bristol"
                  value={anamnesis.bristol_scale}
                  onChange={(e) => updateField('bristol_scale', e.target.value)}
                  className={inputClass}
                >
                  <option value="">Selecione...</option>
                  {BRISTOL_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <span className={labelClass}>Sintomas Digestivos Frequentes</span>
              <div className="flex flex-wrap gap-2">
                {DIGESTIVE_SYMPTOMS_OPTIONS.map((symptom) => {
                  const selected =
                    anamnesis.digestive_symptoms.includes(symptom);
                  return (
                    <button
                      key={symptom}
                      type="button"
                      onClick={() => toggleMulti('digestive_symptoms', symptom)}
                      className={`px-3.5 py-2 rounded-full text-xs font-medium transition border cursor-pointer ${
                        selected
                          ? 'bg-oliveBrand text-silkIvory border-oliveBrand shadow-soft'
                          : 'bg-paperIvory text-burgundy border-silkIvory hover:border-nudeEmber'
                      }`}
                    >
                      {symptom}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="wizard-triggers" className={labelClass}>
                  Alimentos que Pioram Estufamento ou Dor
                </label>
                <input
                  id="wizard-triggers"
                  type="text"
                  value={anamnesis.trigger_foods}
                  onChange={(e) => updateField('trigger_foods', e.target.value)}
                  placeholder="Ex: Leite, pães, feijão, café em jejum, doces..."
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="wizard-water" className={labelClass}>
                  Consumo Diário de Água
                </label>
                <input
                  id="wizard-water"
                  type="text"
                  value={anamnesis.water_habit}
                  onChange={(e) => updateField('water_habit', e.target.value)}
                  placeholder="Ex: Menos de 1L, cerca de 1,5L, 2,5L..."
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        )}

        {/* ================= PASSO 5: ROTINA, SONO & ENVIO ================= */}
        {step === 5 && (
          <div className="space-y-5 animate-fade-in">
            <div className="space-y-1">
              <h4 className="font-display text-2xl text-burgundy">
                Rotina Alimentar, Sono &amp; Medicações
              </h4>
              <p className="text-xs sm:text-sm text-oliveDeep/85 font-light">
                Último passo! Isso garante que seu plano seja 100% adaptado à
                sua vida real — sem receitas impossíveis.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="wizard-typical-food" className={labelClass}>
                  Como é um dia comum de alimentação?
                </label>
                <textarea
                  id="wizard-typical-food"
                  rows={3}
                  value={anamnesis.typical_day_food}
                  onChange={(e) =>
                    updateField('typical_day_food', e.target.value)
                  }
                  placeholder="Conte brevemente café da manhã, almoço, lanches e jantar..."
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="wizard-preferences" className={labelClass}>
                  Alimentos que Ama, Aversões ou Alergias
                </label>
                <textarea
                  id="wizard-preferences"
                  rows={3}
                  value={anamnesis.food_preferences}
                  onChange={(e) =>
                    updateField('food_preferences', e.target.value)
                  }
                  placeholder="Ex: Não abro mão de café e chocolate; tenho alergia a camarão; não gosto de peixe..."
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="wizard-sleep" className={labelClass}>
                  Sono &amp; Estresse
                </label>
                <input
                  id="wizard-sleep"
                  type="text"
                  value={anamnesis.sleep_quality}
                  onChange={(e) => updateField('sleep_quality', e.target.value)}
                  placeholder="Ex: Durmo 6h, acordo cansada, estresse alto no trabalho..."
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="wizard-activity" className={labelClass}>
                  Atividade Física Atual
                </label>
                <input
                  id="wizard-activity"
                  type="text"
                  value={anamnesis.physical_activity}
                  onChange={(e) =>
                    updateField('physical_activity', e.target.value)
                  }
                  placeholder="Ex: Musculação 3x/semana, pilates, caminhada ou sedentária..."
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="wizard-meds" className={labelClass}>
                  Medicações &amp; Suplementos em Uso
                </label>
                <input
                  id="wizard-meds"
                  type="text"
                  value={anamnesis.medications}
                  onChange={(e) => updateField('medications', e.target.value)}
                  placeholder="Ex: Puran T4, Glifage, Vitamina D, Magnésio, ou nenhum..."
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="wizard-craving" className={labelClass}>
                  Horário de Maior Fome ou Vontade de Doce
                </label>
                <input
                  id="wizard-craving"
                  type="text"
                  value={anamnesis.craving_peak_time}
                  onChange={(e) =>
                    updateField('craving_peak_time', e.target.value)
                  }
                  placeholder="Ex: 16h no trabalho, após o almoço ou à noite..."
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="wizard-notes" className={labelClass}>
                Mais alguma informação importante para a Elen saber antes da
                consulta?
              </label>
              <textarea
                id="wizard-notes"
                rows={2}
                value={anamnesis.routine_notes}
                onChange={(e) => updateField('routine_notes', e.target.value)}
                placeholder="Fique totalmente à vontade para compartilhar qualquer detalhe, medo ou expectativa..."
                className={inputClass}
              />
            </div>
          </div>
        )}

        {/* Rodapé de Navegação dos Passos */}
        <div className="pt-4 border-t border-silkIvory flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {step > 1 ? (
            <button
              type="button"
              id="wizard-prev-btn"
              onClick={goPrev}
              className="px-6 py-3.5 rounded-full border border-nudeEmber text-burgundy hover:bg-silkIvory/70 text-[11px] font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Passo Anterior</span>
            </button>
          ) : (
            <p className="text-[11px] text-feathers text-center sm:text-left">
              Seus dados são protegidos e lidos exclusivamente pela Elen.
            </p>
          )}

          {step < STEPS.length ? (
            <button
              key="wizard-next"
              type="button"
              id="wizard-next-btn"
              onClick={goNext}
              className="btn-luxury px-7 py-3.5 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[11px] font-semibold uppercase tracking-[0.2em] inline-flex items-center justify-center gap-2 shadow-soft cursor-pointer"
            >
              <span>Próximo Passo ({step + 1}/{STEPS.length})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              key="wizard-submit"
              type="submit"
              id="wizard-submit-btn"
              disabled={submitting}
              className="btn-luxury px-8 py-4 rounded-full bg-burgundy hover:bg-burgundyDeep disabled:opacity-60 text-silkIvory text-[11px] font-semibold uppercase tracking-[0.2em] inline-flex items-center justify-center gap-2 shadow-luxury cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>
                {submitting
                  ? 'Enviando com sigilo...'
                  : 'Enviar Anamnese Pré-Consulta para a Elen'}
              </span>
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
