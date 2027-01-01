'use client';

import React from 'react';
import { Printer } from 'lucide-react';
import { calculateAnamnesisCompletion } from '@/lib/brand';
import type { AnamnesisData } from '@/lib/types';

interface AnamnesisSummaryProps {
  patientName: string;
  anamnesis: AnamnesisData;
}

function FieldCard({
  label,
  value,
  wide = false,
}: {
  label: string;
  value?: string;
  wide?: boolean;
}) {
  return (
    <div
      className={`p-3.5 rounded-2xl bg-paperIvory border border-silkIvory ${
        wide ? 'sm:col-span-2' : ''
      }`}
    >
      <strong className="block text-[9.5px] uppercase tracking-[0.18em] text-sagebound mb-1">
        {label}
      </strong>
      <p className="text-xs text-burgundy/85 font-light leading-relaxed whitespace-pre-line">
        {value?.trim() || '—'}
      </p>
    </div>
  );
}

export function AnamnesisSummary({
  patientName,
  anamnesis,
}: AnamnesisSummaryProps) {
  const completion = calculateAnamnesisCompletion(anamnesis);

  return (
    <section className="bg-creamCard rounded-3xl p-6 border border-silkIvory shadow-soft space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-silkIvory pb-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.22em] text-oliveBrand font-semibold block">
            Anamnese Clínica Completa • {patientName}
          </span>
          <h3 className="font-display text-2xl sm:text-3xl text-burgundy mt-0.5">
            Respostas Pré-consulta da Paciente
          </h3>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="px-3 py-1 rounded-full bg-oliveBrand/12 text-oliveDeep text-[10px] font-semibold uppercase tracking-wider tabular-nums">
            {completion}% preenchida
          </span>
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print px-3.5 py-1.5 rounded-full border border-nudeEmber/70 hover:bg-silkIvory text-burgundy text-[10px] font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 transition"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Imprimir</span>
          </button>
        </div>
      </div>

      {/* Bloco 1: Histórico & Objetivos */}
      <div className="space-y-3">
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-blushed block">
          01 • Histórico Pessoal &amp; Objetivos
        </span>
        {anamnesis.conditions.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {anamnesis.conditions.map((c) => (
              <span
                key={c}
                className="px-3 py-1 rounded-full bg-oliveBrand/12 text-oliveDeep text-[11px] font-medium"
              >
                {c}
              </span>
            ))}
          </div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <FieldCard label="Idade / Nascimento" value={anamnesis.age} />
          <FieldCard label="Profissão & Ritmo" value={anamnesis.occupation} />
          <FieldCard
            label="Queixa Principal"
            value={anamnesis.main_complaint}
            wide
          />
          <FieldCard
            label="Objetivo em 90 Dias (Além da Balança)"
            value={anamnesis.goal_90_days}
            wide
          />
          <FieldCard
            label="Histórico Familiar"
            value={anamnesis.family_history}
            wide
          />
        </div>
      </div>

      {/* Bloco 2: Saúde Hormonal & Ciclo */}
      <div className="space-y-3 pt-2 border-t border-silkIvory">
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-blushed block">
          02 • Saúde Hormonal &amp; Ciclo Menstrual
        </span>
        {anamnesis.pms_symptoms.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {anamnesis.pms_symptoms.map((s) => (
              <span
                key={s}
                className="px-3 py-1 rounded-full bg-blushed/12 text-blushed text-[11px] font-medium"
              >
                {s}
              </span>
            ))}
          </div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <FieldCard label="Menstruação Atual" value={anamnesis.menstruates} />
          <FieldCard
            label="Contraceptivo / Hormônio"
            value={anamnesis.contraceptive_method}
          />
          <FieldCard
            label="Duração Ciclo / Fluxo"
            value={
              [anamnesis.cycle_duration_days, anamnesis.flow_duration_days]
                .filter(Boolean)
                .join(' • ') || ''
            }
          />
          <FieldCard
            label="Volume & Cólica"
            value={
              [anamnesis.flow_intensity, anamnesis.cramp_intensity]
                .filter(Boolean)
                .join(' • ') || ''
            }
          />
          <FieldCard
            label="Diagnósticos Ginecológicos (Endo, Lipedema, SOP...)"
            value={anamnesis.hormonal_diagnoses_notes}
            wide
          />
        </div>
      </div>

      {/* Bloco 3: Saúde Intestinal & Digestiva */}
      <div className="space-y-3 pt-2 border-t border-silkIvory">
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-blushed block">
          03 • Saúde Intestinal &amp; Digestiva
        </span>
        {anamnesis.digestive_symptoms.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {anamnesis.digestive_symptoms.map((s) => (
              <span
                key={s}
                className="px-3 py-1 rounded-full bg-honeyGold/15 text-honeyGold text-[11px] font-medium"
              >
                {s}
              </span>
            ))}
          </div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <FieldCard
            label="Frequência Evacuatória"
            value={anamnesis.bowel_frequency}
          />
          <FieldCard label="Escala de Bristol" value={anamnesis.bristol_scale} />
          <FieldCard
            label="Alimentos Gatilho (Inchaço / Dor / Gases)"
            value={anamnesis.trigger_foods}
            wide
          />
        </div>
      </div>

      {/* Bloco 4: Rotina Alimentar & Hidratação */}
      <div className="space-y-3 pt-2 border-t border-silkIvory">
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-blushed block">
          04 • Rotina Alimentar &amp; Hidratação
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <FieldCard
            label="Acorda / Dorme & Refeições/Dia"
            value={
              [anamnesis.wake_sleep_schedule, anamnesis.meals_per_day]
                .filter(Boolean)
                .join(' • ') || ''
            }
          />
          <FieldCard label="Ingestão de Água" value={anamnesis.water_habit} />
          <FieldCard
            label="Recordatório Habitual (Dia Comum)"
            value={anamnesis.typical_day_food}
            wide
          />
          <FieldCard
            label="Cozinha / Onde Come"
            value={anamnesis.cooking_routine}
          />
          <FieldCard
            label="Horário de Maior Fome / Doce"
            value={anamnesis.craving_peak_time}
          />
          <FieldCard
            label="Alergias / Aversões"
            value={anamnesis.allergies}
          />
          <FieldCard
            label="Preferências (Não Abre Mão)"
            value={anamnesis.food_preferences}
          />
          <FieldCard
            label="Café, Álcool e Chás"
            value={anamnesis.caffeine_alcohol}
          />
          <FieldCard
            label="Relação com a Comida"
            value={anamnesis.food_relationship}
          />
        </div>
      </div>

      {/* Bloco 5: Sono, Estresse, Movimento & Medicações */}
      <div className="space-y-3 pt-2 border-t border-silkIvory">
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-blushed block">
          05 • Sono, Estresse, Movimento &amp; Medicações
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <FieldCard
            label="Sono (Horas & Qualidade)"
            value={
              [anamnesis.sleep_hours, anamnesis.sleep_quality]
                .filter(Boolean)
                .join(' • ') || ''
            }
          />
          <FieldCard label="Nível de Estresse" value={anamnesis.stress_level} />
          <FieldCard
            label="Atividade Física"
            value={anamnesis.physical_activity}
            wide
          />
          <FieldCard
            label="Medicações Contínuas"
            value={anamnesis.medications}
          />
          <FieldCard
            label="Suplementos em Uso"
            value={anamnesis.supplements_in_use}
          />
          <FieldCard
            label="Cirurgias & Observações Extras"
            value={anamnesis.surgeries_and_notes}
            wide
          />
        </div>
      </div>
    </section>
  );
}
