'use client';

import React, { useState } from 'react';
import {
  Activity,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  HeartPulse,
  MessageCircle,
  Moon,
  Save,
  Utensils,
} from 'lucide-react';
import {
  BRISTOL_OPTIONS,
  calculateAnamnesisCompletion,
  CLINICAL_CONDITIONS,
  DIGESTIVE_SYMPTOMS_OPTIONS,
  PMS_SYMPTOMS_OPTIONS,
  WHATSAPP_NUMBER,
} from '@/lib/brand';
import type { AnamnesisData } from '@/lib/types';

interface AnamnesisFormProps {
  patientName: string;
  value: AnamnesisData;
  onChange: (next: AnamnesisData) => void;
  onSubmit: (e: React.FormEvent) => Promise<void> | void;
  submitLabel?: string;
  hideWhatsAppButton?: boolean;
}

const STEPS = [
  { id: 0, short: '1. Histórico', title: 'Histórico & Objetivos', icon: ClipboardList },
  { id: 1, short: '2. Ciclo', title: 'Saúde Hormonal & Ciclo', icon: HeartPulse },
  { id: 2, short: '3. Intestino', title: 'Saúde Intestinal & Digestiva', icon: Activity },
  { id: 3, short: '4. Alimentação', title: 'Rotina Alimentar & Hidratação', icon: Utensils },
  { id: 4, short: '5. Sono & Saúde', title: 'Sono, Estresse & Medicações', icon: Moon },
];

export function AnamnesisForm({
  patientName,
  value,
  onChange,
  onSubmit,
  submitLabel = 'Salvar Anamnese',
  hideWhatsAppButton = false,
}: AnamnesisFormProps) {
  const [step, setStep] = useState(0);
  const [saving, setSaving] = useState(false);

  const completion = calculateAnamnesisCompletion(value);

  const setField = <K extends keyof AnamnesisData>(
    key: K,
    val: AnamnesisData[K]
  ) => {
    onChange({ ...value, [key]: val });
  };

  const toggleInArray = (
    key: 'conditions' | 'pms_symptoms' | 'digestive_symptoms',
    item: string
  ) => {
    const current = value[key] || [];
    const next = current.includes(item)
      ? current.filter((x) => x !== item)
      : [...current, item];
    setField(key, next);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await onSubmit(e);
    setSaving(false);
  };

  const handleSendWhatsApp = () => {
    const lines = [
      `Olá, Elen! Acabei de preencher minha Anamnese completa no Portal da Paciente:`,
      ``,
      `• *Paciente:* ${patientName}${value.age ? ` (${value.age})` : ''}`,
      value.conditions.length > 0
        ? `• *Focos:* ${value.conditions.join(', ')}`
        : '',
      value.main_complaint ? `• *Queixa principal:* ${value.main_complaint}` : '',
      value.goal_90_days ? `• *Objetivo 90 dias:* ${value.goal_90_days}` : '',
      value.menstruates ? `• *Ciclo:* ${value.menstruates}` : '',
      value.cramp_intensity ? `• *Cólica:* ${value.cramp_intensity}` : '',
      value.bowel_frequency ? `• *Intestino:* ${value.bowel_frequency}` : '',
      value.water_habit ? `• *Água/dia:* ${value.water_habit}` : '',
      value.sleep_hours ? `• *Sono:* ${value.sleep_hours}` : '',
      ``,
      `A anamnese detalhada já está salva no meu prontuário!`,
    ]
      .filter(Boolean)
      .join('\n');

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <form
      onSubmit={handleSave}
      className="bg-creamCard rounded-3xl p-6 sm:p-8 border border-silkIvory shadow-soft space-y-6"
    >
      {/* Cabeçalho + Barra de Progresso */}
      <div className="space-y-4 border-b border-silkIvory pb-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="text-[10px] uppercase tracking-[0.22em] text-blushed font-semibold block">
              Anamnese Clínica Completa • Saúde da Mulher
            </span>
            <h2 className="font-display text-3xl text-burgundy mt-0.5">
              Questionário Pré-consulta
            </h2>
            <p className="text-xs text-burgundy/75 font-light mt-1">
              Responda com calma nos 5 blocos abaixo. Tudo vai direto para o
              prontuário da Elen Azambuja.
            </p>
          </div>
          <div className="text-right shrink-0">
            <span className="font-display text-2xl text-oliveBrand leading-none block tabular-nums">
              {completion}%
            </span>
            <span className="text-[10px] uppercase tracking-wider text-feathers">
              Preenchido
            </span>
          </div>
        </div>

        <div className="w-full h-2 rounded-full bg-silkIvory overflow-hidden">
          <div
            className="h-full rounded-full bg-oliveBrand transition-all duration-300"
            style={{ width: `${completion}%` }}
          />
        </div>

        {/* Navegação dos 5 Blocos */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1">
          {STEPS.map((s) => {
            const Icon = s.icon;
            const active = step === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setStep(s.id)}
                className={`px-3.5 py-2 rounded-full text-[10.5px] font-semibold uppercase tracking-wider whitespace-nowrap inline-flex items-center gap-1.5 transition ${
                  active
                    ? 'bg-burgundy text-silkIvory shadow-soft'
                    : 'bg-paperIvory text-burgundy/75 hover:bg-silkIvory'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{s.short}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ================= BLOCO 1: HISTÓRICO & OBJETIVOS ================= */}
      {step === 0 && (
        <div className="space-y-4 animate-fade-in">
          <h3 className="font-display text-2xl text-burgundy">
            1. Histórico Pessoal &amp; Objetivos Clínicos
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                Idade / Data de Nascimento
              </label>
              <input
                type="text"
                value={value.age}
                onChange={(e) => setField('age', e.target.value)}
                placeholder="Ex.: 32 anos (14/05/1994)"
                className="w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory focus:border-oliveBrand focus:outline-none text-xs sm:text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                Profissão &amp; Ritmo de Trabalho
              </label>
              <input
                type="text"
                value={value.occupation}
                onChange={(e) => setField('occupation', e.target.value)}
                placeholder="Ex.: Advogada, 8h sentada / plantões / home office"
                className="w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory focus:border-oliveBrand focus:outline-none text-xs sm:text-sm"
              />
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
              Condições ou Focos de Acompanhamento (marque todos que se aplicam)
            </span>
            <div className="flex flex-wrap gap-2">
              {CLINICAL_CONDITIONS.map((cond) => {
                const selected = value.conditions.includes(cond);
                return (
                  <button
                    key={cond}
                    type="button"
                    onClick={() => toggleInArray('conditions', cond)}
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
              Principal Queixa Atual (o que mais te incomoda no dia a dia?)
            </label>
            <textarea
              rows={3}
              value={value.main_complaint}
              onChange={(e) => setField('main_complaint', e.target.value)}
              placeholder="Ex.: Cólicas incapacitantes, barriga estufada no fim da tarde, cansaço constante, dor nas pernas..."
              className="w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory focus:border-oliveBrand focus:outline-none text-xs sm:text-sm resize-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
              O que você gostaria de conquistar nos próximos 90 dias? (além da
              balança)
            </label>
            <textarea
              rows={2}
              value={value.goal_90_days}
              onChange={(e) => setField('goal_90_days', e.target.value)}
              placeholder="Ex.: Passar o ciclo sem remédio para dor, ter disposição às 16h, melhorar intestino e relação com a comida..."
              className="w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory focus:border-oliveBrand focus:outline-none text-xs sm:text-sm resize-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
              Histórico Familiar Relevante
            </label>
            <input
              type="text"
              value={value.family_history}
              onChange={(e) => setField('family_history', e.target.value)}
              placeholder="Ex.: Diabetes tipo 2, hipotireoidismo, endometriose, hipertensão, doenças autoimunes..."
              className="w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory focus:border-oliveBrand focus:outline-none text-xs sm:text-sm"
            />
          </div>
        </div>
      )}

      {/* ================= BLOCO 2: SAÚDE HORMONAL & CICLO ================= */}
      {step === 1 && (
        <div className="space-y-4 animate-fade-in">
          <h3 className="font-display text-2xl text-burgundy">
            2. Saúde Hormonal &amp; Ciclo Menstrual
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                Você menstrua atualmente?
              </label>
              <select
                value={value.menstruates}
                onChange={(e) => setField('menstruates', e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory focus:border-oliveBrand focus:outline-none text-xs sm:text-sm"
              >
                <option value="">Selecione...</option>
                <option value="Sim, ciclo regular (25 a 35 dias)">
                  Sim, ciclo regular (25 a 35 dias)
                </option>
                <option value="Sim, ciclo irregular / atrasa com frequência">
                  Sim, ciclo irregular / atrasa com frequência
                </option>
                <option value="Não — uso contínuo de hormônio ou DIU hormonal">
                  Não — uso contínuo de hormônio ou DIU hormonal
                </option>
                <option value="Não — amenorreia / ausência sem anticoncepcional">
                  Não — amenorreia / ausência sem anticoncepcional
                </option>
                <option value="Climatério / Perimenopausa / Menopausa">
                  Climatério / Perimenopausa / Menopausa
                </option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                Método Contraceptivo ou Terapia Hormonal
              </label>
              <input
                type="text"
                value={value.contraceptive_method}
                onChange={(e) =>
                  setField('contraceptive_method', e.target.value)
                }
                placeholder="Ex.: Nenhum, DIU Mirena, DIU cobre, pílula (qual?), tentante..."
                className="w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory focus:border-oliveBrand focus:outline-none text-xs sm:text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                Duração do Ciclo
              </label>
              <input
                type="text"
                value={value.cycle_duration_days}
                onChange={(e) =>
                  setField('cycle_duration_days', e.target.value)
                }
                placeholder="Ex.: 28 dias"
                className="w-full px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                Dias de Fluxo
              </label>
              <input
                type="text"
                value={value.flow_duration_days}
                onChange={(e) => setField('flow_duration_days', e.target.value)}
                placeholder="Ex.: 5 dias"
                className="w-full px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                Volume do Fluxo
              </label>
              <select
                value={value.flow_intensity}
                onChange={(e) => setField('flow_intensity', e.target.value)}
                className="w-full px-3 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
              >
                <option value="">Selecione...</option>
                <option value="Leve">Leve</option>
                <option value="Moderado">Moderado</option>
                <option value="Intenso / com coágulos">
                  Intenso / com coágulos
                </option>
                <option value="Não se aplica">Não se aplica</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                Cólica Menstrual
              </label>
              <select
                value={value.cramp_intensity}
                onChange={(e) => setField('cramp_intensity', e.target.value)}
                className="w-full px-3 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
              >
                <option value="">Selecione...</option>
                <option value="Nenhuma">Nenhuma</option>
                <option value="Leve (sem remédio)">Leve (sem remédio)</option>
                <option value="Moderada (precisa de analgésico)">
                  Moderada (precisa remédio)
                </option>
                <option value="Intensa / incapacitante">
                  Intensa / incapacitante
                </option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
              Sintomas Frequentes na TPM ou ao Longo do Ciclo
            </span>
            <div className="flex flex-wrap gap-2">
              {PMS_SYMPTOMS_OPTIONS.map((sym) => {
                const selected = value.pms_symptoms.includes(sym);
                return (
                  <button
                    key={sym}
                    type="button"
                    onClick={() => toggleInArray('pms_symptoms', sym)}
                    className={`px-3.5 py-2 rounded-full text-xs font-medium border transition ${
                      selected
                        ? 'bg-blushed text-silkIvory border-blushed'
                        : 'bg-paperIvory text-burgundy/80 border-silkIvory hover:border-nudeEmber'
                    }`}
                  >
                    {sym}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
              Diagnósticos Ginecológicos / Detalhes (Endometriose, Lipedema,
              SOP, Miomas...)
            </label>
            <textarea
              rows={2}
              value={value.hormonal_diagnoses_notes}
              onChange={(e) =>
                setField('hormonal_diagnoses_notes', e.target.value)
              }
              placeholder="Ex.: Diagnóstico de endometriose profunda há 2 anos, lipedema grau 2 em pernas, dor ao toque..."
              className="w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory focus:border-oliveBrand focus:outline-none text-xs sm:text-sm resize-none"
            />
          </div>
        </div>
      )}

      {/* ================= BLOCO 3: SAÚDE INTESTINAL & DIGESTIVA ================= */}
      {step === 2 && (
        <div className="space-y-4 animate-fade-in">
          <h3 className="font-display text-2xl text-burgundy">
            3. Saúde Intestinal &amp; Digestiva
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                Frequência Evacuatória
              </label>
              <select
                value={value.bowel_frequency}
                onChange={(e) => setField('bowel_frequency', e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory focus:border-oliveBrand focus:outline-none text-xs sm:text-sm"
              >
                <option value="">Selecione...</option>
                <option value="Todos os dias (1 a 2x/dia)">
                  Todos os dias (1 a 2x/dia)
                </option>
                <option value="Dia sim, dia não">Dia sim, dia não</option>
                <option value="A cada 3 a 4 dias">A cada 3 a 4 dias</option>
                <option value="Mais de 4 dias sem evacuar">
                  Mais de 4 dias sem evacuar
                </option>
                <option value="Mais de 3x ao dia / fezes soltas">
                  Mais de 3x ao dia / fezes soltas
                </option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                Aspecto Habitual das Fezes (Escala de Bristol)
              </label>
              <select
                value={value.bristol_scale}
                onChange={(e) => setField('bristol_scale', e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory focus:border-oliveBrand focus:outline-none text-xs sm:text-sm"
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

          <div className="space-y-2">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
              Sintomas Digestivos Frequentes
            </span>
            <div className="flex flex-wrap gap-2">
              {DIGESTIVE_SYMPTOMS_OPTIONS.map((sym) => {
                const selected = value.digestive_symptoms.includes(sym);
                return (
                  <button
                    key={sym}
                    type="button"
                    onClick={() => toggleInArray('digestive_symptoms', sym)}
                    className={`px-3.5 py-2 rounded-full text-xs font-medium border transition ${
                      selected
                        ? 'bg-oliveBrand text-silkIvory border-oliveBrand'
                        : 'bg-paperIvory text-burgundy/80 border-silkIvory hover:border-nudeEmber'
                    }`}
                  >
                    {sym}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
              Alimentos que você percebe piorarem inchaço, gases ou dor
            </label>
            <textarea
              rows={2}
              value={value.trigger_foods}
              onChange={(e) => setField('trigger_foods', e.target.value)}
              placeholder="Ex.: Leite de vaca, pães/massas, feijão, brócolis cru, café em jejum, doces..."
              className="w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory focus:border-oliveBrand focus:outline-none text-xs sm:text-sm resize-none"
            />
          </div>
        </div>
      )}

      {/* ================= BLOCO 4: ROTINA ALIMENTAR & HIDRATAÇÃO ================= */}
      {step === 3 && (
        <div className="space-y-4 animate-fade-in">
          <h3 className="font-display text-2xl text-burgundy">
            4. Rotina Alimentar, Comportamento &amp; Hidratação
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                Acorda / Dorme às
              </label>
              <input
                type="text"
                value={value.wake_sleep_schedule}
                onChange={(e) =>
                  setField('wake_sleep_schedule', e.target.value)
                }
                placeholder="Ex.: 06h30 / 23h00"
                className="w-full px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                Refeições por dia
              </label>
              <input
                type="text"
                value={value.meals_per_day}
                onChange={(e) => setField('meals_per_day', e.target.value)}
                placeholder="Ex.: 3 ou 4 refeições"
                className="w-full px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                Água por dia (aprox.)
              </label>
              <input
                type="text"
                value={value.water_habit}
                onChange={(e) => setField('water_habit', e.target.value)}
                placeholder="Ex.: 1 litro / esqueço de beber"
                className="w-full px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
              Como é um dia alimentar comum hoje? (Café, Almoço, Lanche e
              Jantar)
            </label>
            <textarea
              rows={3}
              value={value.typical_day_food}
              onChange={(e) => setField('typical_day_food', e.target.value)}
              placeholder="Ex.: Café: pão com manteiga e café com leite | Almoço: arroz, feijão, frango e salada | Tarde: biscoito ou chocolate | Jantar: lanche rápido..."
              className="w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory focus:border-oliveBrand focus:outline-none text-xs sm:text-sm resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                Onde faz as refeições / Quem cozinha?
              </label>
              <input
                type="text"
                value={value.cooking_routine}
                onChange={(e) => setField('cooking_routine', e.target.value)}
                placeholder="Ex.: Marmita no trabalho, restaurante, cozinho no domingo..."
                className="w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory text-xs sm:text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                Horário de maior fome ou vontade de doce
              </label>
              <input
                type="text"
                value={value.craving_peak_time}
                onChange={(e) => setField('craving_peak_time', e.target.value)}
                placeholder="Ex.: Entre 16h e 18h ou depois do jantar"
                className="w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory text-xs sm:text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                Alergias, Intolerâncias ou Aversões
              </label>
              <input
                type="text"
                value={value.allergies}
                onChange={(e) => setField('allergies', e.target.value)}
                placeholder="Ex.: Intolerância à lactose, não gosto de peixe/abacate..."
                className="w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory text-xs sm:text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                Alimentos que você AMA e não abre mão
              </label>
              <input
                type="text"
                value={value.food_preferences}
                onChange={(e) => setField('food_preferences', e.target.value)}
                placeholder="Ex.: Café coado, chocolate, queijo, arroz e feijão..."
                className="w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory text-xs sm:text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                Café, Cafeína, Álcool e Chás
              </label>
              <input
                type="text"
                value={value.caffeine_alcohol}
                onChange={(e) => setField('caffeine_alcohol', e.target.value)}
                placeholder="Ex.: 3 xícaras de café/dia, vinho no fim de semana..."
                className="w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory text-xs sm:text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                Relação com a Comida (dietas prévias, ansiedade...)
              </label>
              <input
                type="text"
                value={value.food_relationship}
                onChange={(e) => setField('food_relationship', e.target.value)}
                placeholder="Ex.: Já fiz várias dietas restritivas, desconto estresse na comida..."
                className="w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory text-xs sm:text-sm"
              />
            </div>
          </div>
        </div>
      )}

      {/* ================= BLOCO 5: SONO, ESTRESSE, MOVIMENTO & MEDICAÇÕES ================= */}
      {step === 4 && (
        <div className="space-y-4 animate-fade-in">
          <h3 className="font-display text-2xl text-burgundy">
            5. Sono, Estresse, Movimento &amp; Medicações
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                Horas de Sono / Noite
              </label>
              <input
                type="text"
                value={value.sleep_hours}
                onChange={(e) => setField('sleep_hours', e.target.value)}
                placeholder="Ex.: 6h30 a 7h"
                className="w-full px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                Qualidade do Sono
              </label>
              <select
                value={value.sleep_quality}
                onChange={(e) => setField('sleep_quality', e.target.value)}
                className="w-full px-3 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
              >
                <option value="">Selecione...</option>
                <option value="Reparador (acordo descansada)">
                  Reparador (acordo descansada)
                </option>
                <option value="Demoro para pegar no sono">
                  Demoro para pegar no sono
                </option>
                <option value="Acordo no meio da noite">
                  Acordo no meio da noite
                </option>
                <option value="Acordo cansada / sono leve">
                  Acordo cansada / sono leve
                </option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                Nível de Estresse Atual
              </label>
              <select
                value={value.stress_level}
                onChange={(e) => setField('stress_level', e.target.value)}
                className="w-full px-3 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
              >
                <option value="">Selecione...</option>
                <option value="Baixo / equilibrado">Baixo / equilibrado</option>
                <option value="Moderado">Moderado</option>
                <option value="Alto / rotina corrida">
                  Alto / rotina corrida
                </option>
                <option value="Exaustão física ou emocional">
                  Exaustão física ou emocional
                </option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
              Atividade Física (modalidade, frequência, horário e se há dor nas
              pernas)
            </label>
            <input
              type="text"
              value={value.physical_activity}
              onChange={(e) => setField('physical_activity', e.target.value)}
              placeholder="Ex.: Musculação 3x/sem às 18h, pilates 2x/sem, ou sedentária no momento..."
              className="w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory text-xs sm:text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                Medicações Contínuas (nome e dose)
              </label>
              <textarea
                rows={2}
                value={value.medications}
                onChange={(e) => setField('medications', e.target.value)}
                placeholder="Ex.: Levotiroxina 50 mcg, metformina, ansiolítico, anti-inflamatórios..."
                className="w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory text-xs sm:text-sm resize-none"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                Suplementos, Vitaminas ou Manipulados em Uso
              </label>
              <textarea
                rows={2}
                value={value.supplements_in_use}
                onChange={(e) => setField('supplements_in_use', e.target.value)}
                placeholder="Ex.: Vitamina D 2000 UI, magnésio, ômega-3, creatina, whey..."
                className="w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory text-xs sm:text-sm resize-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
              Cirurgias Anteriores ou Algo Mais que Queira Compartilhar com a
              Elen
            </label>
            <textarea
              rows={2}
              value={value.surgeries_and_notes}
              onChange={(e) => setField('surgeries_and_notes', e.target.value)}
              placeholder="Ex.: Videolaparoscopia, cesárea, retirada de vesícula, expectativas para a consulta..."
              className="w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory text-xs sm:text-sm resize-none"
            />
          </div>
        </div>
      )}

      {/* Rodapé de Navegação & Salvamento */}
      <div className="pt-4 border-t border-silkIvory flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className="px-4 py-2.5 rounded-full bg-silkIvory hover:bg-nudeEmber/35 text-burgundy text-[10.5px] font-semibold uppercase tracking-wider inline-flex items-center gap-1 disabled:opacity-40 transition"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Anterior</span>
          </button>
          {step < STEPS.length - 1 && (
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
              className="px-4 py-2.5 rounded-full bg-silkIvory hover:bg-nudeEmber/35 text-burgundy text-[10.5px] font-semibold uppercase tracking-wider inline-flex items-center gap-1 transition"
            >
              <span>Próximo Bloco</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!hideWhatsAppButton && (
            <button
              type="button"
              onClick={handleSendWhatsApp}
              className="px-4 py-3 rounded-full border border-nudeEmber hover:bg-silkIvory text-burgundy text-[10.5px] font-semibold uppercase tracking-widest inline-flex items-center justify-center gap-1.5 transition"
            >
              <MessageCircle className="w-3.5 h-3.5 text-oliveBrand" />
              <span>Avisar Elen</span>
            </button>
          )}
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-3 rounded-full bg-oliveBrand hover:bg-oliveDeep text-silkIvory text-[10.5px] font-semibold uppercase tracking-widest inline-flex items-center justify-center gap-1.5 transition shadow-soft disabled:opacity-60"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{saving ? 'Enviando...' : submitLabel}</span>
          </button>
        </div>
      </div>
    </form>
  );
}
