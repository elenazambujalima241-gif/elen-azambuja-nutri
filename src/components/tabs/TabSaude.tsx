'use client';

import React from 'react';
import {
  CYCLE_PHASES,
  evaluateExamStatus,
  SYMPTOM_FIELDS,
} from '@/lib/brand';
import type {
  AppState,
  SymptomScores,
  SymptomsSubTab,
  WeeklyPoint,
} from '@/lib/types';

interface TabSaudeProps {
  state: AppState;
  onSetSymptomsSubTab: (sub: SymptomsSubTab) => void;
  onSetSymptomValue: (fieldId: keyof SymptomScores, val: number) => void;
  onUpdateSymptomNote: (val: string) => void;
  onSaveDailyCheckin: () => void;
  onSendSymptomsToWhatsApp: () => void;
  onToggleExamDetail: (examId: string) => void;
  onOpenExamModal: (examId: string | null) => void;
  onSendExamsToWhatsApp: () => void;
}

function EvolutionChart({ history }: { history: WeeklyPoint[] }) {
  const safeHistory =
    history.length >= 2
      ? history
      : [
          { label: 'Início', discomfort: 70, energy: 45 },
          { label: 'Hoje', discomfort: 25, energy: 85 },
        ];

  const w = 310;
  const h = 132;
  const padX = 22;
  const padTop = 16;
  const padBot = 26;
  const plotW = w - padX * 2;
  const plotH = h - padTop - padBot;

  const xPos = (i: number) =>
    padX + (plotW * i) / Math.max(1, safeHistory.length - 1);
  const yPos = (val: number) =>
    padTop + plotH - (plotH * Math.max(5, Math.min(100, val))) / 100;

  const energyPts = safeHistory
    .map((pt, i) => `${xPos(i).toFixed(1)},${yPos(pt.energy).toFixed(1)}`)
    .join(' ');
  const disPts = safeHistory
    .map((pt, i) => `${xPos(i).toFixed(1)},${yPos(pt.discomfort).toFixed(1)}`)
    .join(' ');

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto overflow-visible">
      <line
        x1={padX}
        y1={padTop}
        x2={w - padX}
        y2={padTop}
        stroke="rgba(233,229,222,0.12)"
        strokeWidth="1"
      />
      <line
        x1={padX}
        y1={padTop + plotH / 2}
        x2={w - padX}
        y2={padTop + plotH / 2}
        stroke="rgba(233,229,222,0.12)"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <line
        x1={padX}
        y1={padTop + plotH}
        x2={w - padX}
        y2={padTop + plotH}
        stroke="rgba(233,229,222,0.20)"
        strokeWidth="1"
      />

      <polyline
        fill="none"
        stroke="#C1A298"
        strokeWidth="2.2"
        strokeDasharray="4 3"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={disPts}
      />
      <polyline
        fill="none"
        stroke="#F4F1EA"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={energyPts}
      />

      {safeHistory.map((pt, i) => (
        <g key={`${pt.label}-${i}`}>
          <circle cx={xPos(i)} cy={yPos(pt.discomfort)} r="3.4" fill="#C1A298" />
          <circle
            cx={xPos(i)}
            cy={yPos(pt.energy)}
            r="4"
            fill="#F4F1EA"
            stroke="#42201F"
            strokeWidth="1.2"
          />
          <text
            x={xPos(i)}
            y={h - 6}
            textAnchor="middle"
            fontSize="9.5"
            fill="rgba(233,229,222,0.78)"
            fontFamily="var(--font-montserrat), sans-serif"
          >
            {pt.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function TabSaude({
  state,
  onSetSymptomsSubTab,
  onSetSymptomValue,
  onUpdateSymptomNote,
  onSaveDailyCheckin,
  onSendSymptomsToWhatsApp,
  onToggleExamDetail,
  onOpenExamModal,
  onSendExamsToWhatsApp,
}: TabSaudeProps) {
  const isExams = state.symptomsSubTab === 'exames';
  const idealCount = state.exams.filter(
    (e) => evaluateExamStatus(e).tone === 'ideal'
  ).length;
  const attentionCount = state.exams.length - idealCount;
  const phase = CYCLE_PHASES[state.cyclePhase] || CYCLE_PHASES.lutea;

  // Dynamic clinical improvement percentage
  const firstDiscomfort = state.weeklyHistory[0]?.discomfort ?? 82;
  const latestDiscomfort =
    state.weeklyHistory[state.weeklyHistory.length - 1]?.discomfort ?? 25;
  const dropPct =
    firstDiscomfort > 0
      ? Math.max(
          0,
          Math.round(((firstDiscomfort - latestDiscomfort) / firstDiscomfort) * 100)
        )
      : 65;

  return (
    <div className="tab-animate space-y-5">
      <div className="space-y-1 pt-1">
        <span className="text-[9.5px] uppercase tracking-[0.24em] text-blushed font-semibold block">
          Acompanhamento Clínico Integrado
        </span>
        <h1 className="font-display text-3xl text-burgundy leading-tight">
          Saúde, Sintomas &amp;{' '}
          <span className="font-serif italic text-blushed">Exames</span>
        </h1>
      </div>

      {/* Sub-abas */}
      <div className="grid grid-cols-2 gap-1.5 bg-silkIvory p-1.5 rounded-full">
        <button
          type="button"
          onClick={() => onSetSymptomsSubTab('checkin')}
          className={`py-2 rounded-full text-[10px] font-semibold uppercase tracking-widest transition ${
            !isExams
              ? 'bg-burgundy text-silkIvory shadow-soft'
              : 'text-burgundy/75'
          }`}
        >
          Check-in &amp; Evolução
        </button>
        <button
          type="button"
          onClick={() => onSetSymptomsSubTab('exames')}
          className={`py-2 rounded-full text-[10px] font-semibold uppercase tracking-widest transition ${
            isExams
              ? 'bg-burgundy text-silkIvory shadow-soft'
              : 'text-burgundy/75'
          }`}
        >
          Exames ({state.exams.length})
        </button>
      </div>

      {isExams ? (
        /* PAINEL DE EXAMES LABORATORIAIS */
        <div className="space-y-4">
          <section className="bg-olive-editorial text-silkIvory rounded-3xl p-5 shadow-luxury space-y-3.5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[9px] uppercase tracking-[0.24em] text-nudeEmber font-semibold block">
                  Diferencial Clínico • Saúde da Mulher
                </span>
                <h2 className="font-display text-2xl text-white leading-tight mt-0.5">
                  Leitura Funcional de Exames
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onOpenExamModal(null)}
                className="px-3 py-1.5 rounded-full bg-silkIvory hover:bg-white text-oliveDeep text-[9.5px] font-semibold uppercase tracking-wider shrink-0 transition"
              >
                + Novo Exame
              </button>
            </div>
            <p className="text-[11.5px] text-silkIvory/85 font-light leading-relaxed">
              Nem todo exame “dentro da referência” significa que o seu corpo
              está em equilíbrio. Aqui comparamos o seu resultado com a{' '}
              <strong className="font-semibold text-white">
                faixa ideal para energia, ciclo e hormônios
              </strong>
              .
            </p>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="p-3 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-between">
                <span className="text-[10px] text-silkIvory/80">
                  Na Faixa Ideal
                </span>
                <span className="font-display text-2xl text-white leading-none tabular-nums">
                  {idealCount}
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-burgundy/45 border border-nudeEmber/35 flex items-center justify-between">
                <span className="text-[10px] text-nudeEmber">
                  Para Otimizar
                </span>
                <span className="font-display text-2xl text-nudeEmber leading-none tabular-nums">
                  {attentionCount}
                </span>
              </div>
            </div>
          </section>

          <section className="space-y-3">
            {state.exams.map((exam) => {
              const st = evaluateExamStatus(exam);
              const isOpen = state.expandedExamId === exam.id;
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
                    ((exam.idealMax - exam.idealMin) / (exam.scaleMax || 100)) *
                      100
                  )
                )
              );

              return (
                <article
                  key={exam.id}
                  className={`bg-creamCard rounded-3xl p-4 sm:p-5 border ${
                    isOpen ? 'border-nudeEmber' : 'border-silkIvory'
                  } shadow-soft space-y-3 transition`}
                >
                  <button
                    type="button"
                    onClick={() => onToggleExamDetail(exam.id)}
                    className="w-full text-left space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[9px] uppercase tracking-[0.2em] text-sagebound font-semibold block">
                          {exam.category}
                        </span>
                        <h3 className="font-display text-2xl text-burgundy leading-tight mt-0.5">
                          {exam.name}
                        </h3>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-display text-2xl text-burgundy leading-none tabular-nums">
                          {String(exam.value).replace('.', ',')}{' '}
                          <span className="font-sans text-[10px] font-normal text-feathers">
                            {exam.unit}
                          </span>
                        </p>
                        <span
                          className={`inline-block mt-1 px-2.5 py-0.5 rounded-full text-[9px] font-semibold uppercase tracking-wider ${badgeStyle}`}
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
                      <div className="flex items-center justify-between text-[9.5px] text-feathers">
                        <span>Lab: {exam.labRange}</span>
                        <span className="text-oliveDeep font-semibold">
                          Ideal: {exam.idealLabel}
                        </span>
                      </div>
                    </div>
                  </button>

                  {isOpen && (
                    <div className="pt-3 border-t border-silkIvory space-y-3">
                      <div className="p-3.5 rounded-2xl bg-paperIvory border border-silkIvory space-y-1">
                        <span className="text-[9px] uppercase tracking-[0.22em] text-blushed font-semibold block">
                          Olhar Clínico da Elen
                        </span>
                        <p className="text-[11.5px] text-burgundy/85 font-light leading-relaxed">
                          {exam.note}
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-2 text-[10px]">
                        <span className="text-feathers">
                          Coleta: {exam.date}
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenExamModal(exam.id)}
                          className="px-3.5 py-1.5 rounded-full bg-silkIvory hover:bg-burgundy hover:text-silkIvory text-burgundy font-semibold uppercase tracking-wider transition"
                        >
                          Atualizar Valor
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </section>

          <section className="bg-creamCard rounded-3xl p-5 border border-silkIvory shadow-soft space-y-3">
            <div>
              <span className="text-[9.5px] uppercase tracking-[0.22em] text-blushed font-semibold block">
                Preparação para o Retorno
              </span>
              <h3 className="font-display text-xl text-burgundy">
                Fez exames novos recentemente?
              </h3>
              <p className="text-[11px] text-burgundy/75 font-light leading-relaxed mt-0.5">
                Atualize os valores acima ou envie o resumo direto para o meu
                WhatsApp para analisarmos juntas antes da consulta.
              </p>
            </div>
            <button
              type="button"
              onClick={onSendExamsToWhatsApp}
              className="w-full py-3.5 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[10.5px] font-semibold uppercase tracking-widest transition flex items-center justify-center gap-2"
            >
              <span>Enviar Painel de Exames no WhatsApp</span>
            </button>
          </section>
        </div>
      ) : (
        /* CHECK-IN DE SINTOMAS & GRÁFICO EVOLUÇÃO ALÉM DA BALANÇA */
        <div className="space-y-5">
          <section className="bg-satin-burgundy text-silkIvory rounded-3xl p-5 shadow-luxury space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[9px] uppercase tracking-[0.24em] text-nudeEmber font-semibold block">
                  Evolução Além da Balança
                </span>
                <h2 className="font-display text-2xl text-white">
                  Últimas 4 Semanas
                </h2>
              </div>
              <div className="flex flex-col items-end gap-1 text-[9.5px]">
                <span className="flex items-center gap-1.5 text-silkIvory">
                  <span className="w-2.5 h-1 rounded-full bg-silkIvory" />{' '}
                  Energia
                </span>
                <span className="flex items-center gap-1.5 text-nudeEmber">
                  <span className="w-2.5 h-1 rounded-full bg-nudeEmber" />{' '}
                  Inchaço / Dor
                </span>
              </div>
            </div>

            <div className="bg-black/20 rounded-2xl p-3 border border-white/10">
              <EvolutionChart history={state.weeklyHistory} />
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2.5 rounded-2xl bg-white/10 border border-white/10">
                <span className="font-display text-xl text-nudeEmber block leading-none tabular-nums">
                  -{dropPct}%
                </span>
                <span className="text-[9px] text-silkIvory/80 font-light block mt-1">
                  Inchaço / Dor
                </span>
              </div>
              <div className="p-2.5 rounded-2xl bg-white/10 border border-white/10">
                <span className="font-display text-xl text-white block leading-none">
                  2 ciclos
                </span>
                <span className="text-[9px] text-silkIvory/80 font-light block mt-1">
                  Mais regulares
                </span>
              </div>
              <div className="p-2.5 rounded-2xl bg-white/10 border border-white/10">
                <span className="font-display text-xl text-nudeEmber block leading-none">
                  16h
                </span>
                <span className="text-[9px] text-silkIvory/80 font-light block mt-1">
                  Energia estável
                </span>
              </div>
            </div>
          </section>

          <section className="bg-creamCard rounded-3xl p-5 border border-silkIvory shadow-soft space-y-4">
            <div className="flex items-center justify-between border-b border-silkIvory pb-3">
              <div>
                <span className="text-[9.5px] uppercase tracking-[0.22em] text-sagebound font-semibold block">
                  Diário Clínico • {phase.name}
                </span>
                <h3 className="font-display text-2xl text-burgundy">
                  Check-in de Hoje
                </h3>
              </div>
              {state.symptomLoggedToday && (
                <span className="px-2.5 py-1 rounded-full bg-oliveBrand/15 text-oliveDeep text-[9.5px] font-semibold">
                  ✓ Salvo
                </span>
              )}
            </div>

            <div className="space-y-3.5">
              {SYMPTOM_FIELDS.map((field) => {
                const currentVal = state.todaySymptoms[field.id] ?? 0;
                return (
                  <div key={field.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-burgundy">
                        {field.label}
                      </span>
                      <span
                        className={`text-[10.5px] font-semibold ${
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
                            onClick={() => onSetSymptomValue(field.id, idx)}
                            className={`py-2 px-1 rounded-xl text-[10px] font-medium border transition text-center ${
                              active
                                ? activeClass
                                : 'bg-paperIvory text-burgundy/75 border-silkIvory hover:border-nudeEmber'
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

            <div className="space-y-1.5 pt-1">
              <label
                htmlFor="symptom-note-input"
                className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block"
              >
                Observação rápida para a Elen (opcional)
              </label>
              <textarea
                id="symptom-note-input"
                rows={2}
                value={state.symptomNote}
                onChange={(e) => onUpdateSymptomNote(e.target.value)}
                placeholder="Ex.: Hoje dormi melhor e o chá das 16h ajudou muito no estufamento..."
                className="w-full px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory focus:border-oliveBrand focus:outline-none text-xs text-burgundy placeholder:text-feathers resize-none"
              />
            </div>

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={onSaveDailyCheckin}
                className="w-full py-3.5 rounded-full bg-oliveBrand hover:bg-oliveDeep text-silkIvory text-[11px] font-semibold uppercase tracking-widest transition shadow-soft"
              >
                Registrar Check-in &amp; Atualizar Gráfico
              </button>
              <button
                type="button"
                onClick={onSendSymptomsToWhatsApp}
                className="w-full py-3 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[10.5px] font-semibold uppercase tracking-widest transition flex items-center justify-center gap-2"
              >
                <span>Enviar Resumo para Elen no WhatsApp</span>
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
