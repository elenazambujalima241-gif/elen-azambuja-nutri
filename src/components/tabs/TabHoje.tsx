'use client';

import React from 'react';
import { CYCLE_PHASES, formatLiters } from '@/lib/brand';
import type { AppState, CyclePhaseId, SymptomsSubTab, TabId } from '@/lib/types';
import { MonogramEA } from '@/components/Monogram';

interface TabHojeProps {
  state: AppState;
  isAuthenticated: boolean;
  onSelectPhase: (phase: CyclePhaseId) => void;
  onAdjustWater: (delta: number) => void;
  onToggleRoutine: (id: string) => void;
  onRemoveRoutine: (id: string) => void;
  onOpenRoutineModal: () => void;
  onOpenNameModal: () => void;
  onSwitchTab: (tab: TabId) => void;
  onOpenHealthSubTab: (sub: SymptomsSubTab) => void;
  onOpenAuthModal: () => void;
}

export function TabHoje({
  state,
  isAuthenticated,
  onSelectPhase,
  onAdjustWater,
  onToggleRoutine,
  onRemoveRoutine,
  onOpenRoutineModal,
  onOpenNameModal,
  onSwitchTab,
  onOpenHealthSubTab,
  onOpenAuthModal,
}: TabHojeProps) {
  const phase = CYCLE_PHASES[state.cyclePhase] || CYCLE_PHASES.lutea;
  const waterPct = Math.min(
    100,
    Math.round((state.waterMl / state.waterGoalMl) * 100)
  );
  const routineDone = state.routine.filter((r) => r.done).length;
  const routinePct =
    state.routine.length > 0
      ? Math.round((routineDone / state.routine.length) * 100)
      : 0;

  return (
    <div className="tab-animate space-y-5">
      {/* Cabeçalho Personalizado com Monograma Oficial EA */}
      <div className="flex items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-full bg-oliveBrand flex items-center justify-center p-2 shadow-soft shrink-0">
            <MonogramEA stroke="#F4F1EA" className="w-full h-full" />
          </div>
          <div className="min-w-0">
            <span className="text-[8.5px] uppercase tracking-[0.26em] text-sagebound font-semibold block">
              Acompanhamento Saúde da Mulher
            </span>
            <button
              type="button"
              onClick={onOpenNameModal}
              className="flex items-center gap-1.5 text-left group max-w-full"
            >
              <h1 className="font-display text-2xl text-burgundy leading-tight truncate">
                Olá, {state.profile.fullName}
              </h1>
              <svg
                className="w-3.5 h-3.5 text-feathers group-hover:text-blushed transition shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
              </svg>
            </button>
          </div>
        </div>
        {isAuthenticated ? (
          <button
            type="button"
            onClick={() => onSwitchTab('elen')}
            className="px-3 py-1.5 rounded-full bg-silkIvory text-oliveDeep text-[9px] font-semibold uppercase tracking-widest shrink-0 hover:bg-nudeEmber/30 transition"
          >
            Suporte
          </button>
        ) : (
          <button
            type="button"
            onClick={onOpenAuthModal}
            className="px-3 py-1.5 rounded-full bg-burgundy text-silkIvory text-[9px] font-semibold uppercase tracking-widest shrink-0 hover:bg-burgundyDeep transition"
          >
            Entrar
          </button>
        )}
      </div>

      {/* BÚSSOLA DO CICLO MENSTRUAL */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-0.5">
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-blushed">
            Bússola do Ciclo Menstrual
          </span>
          <span className="text-[10px] text-feathers font-light">
            Toque para alternar
          </span>
        </div>

        <div className="grid grid-cols-4 gap-1.5 bg-silkIvory/90 p-1.5 rounded-2xl">
          {Object.values(CYCLE_PHASES).map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelectPhase(p.id)}
              className={`py-2 px-1 rounded-xl text-[10px] font-semibold transition text-center ${
                state.cyclePhase === p.id
                  ? 'bg-burgundy text-silkIvory shadow-soft'
                  : 'text-burgundy/75 hover:bg-paperIvory/70'
              }`}
            >
              {p.short}
            </button>
          ))}
        </div>

        {/* Card Editorial da Fase Ativa */}
        <div
          className={`${phase.themeClass} text-silkIvory rounded-3xl p-5 shadow-luxury space-y-4 relative overflow-hidden`}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[9px] uppercase tracking-[0.24em] text-nudeEmber font-medium block">
                {phase.days}
              </span>
              <h2 className="font-display text-3xl text-white leading-tight mt-0.5">
                {phase.name}
              </h2>
              <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-white/12 text-nudeEmber text-[9.5px] font-medium">
                {phase.tag}
              </span>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center p-2 shrink-0">
              <MonogramEA stroke="#F4F1EA" className="w-full h-full" />
            </div>
          </div>

          <div className="space-y-2 text-[11.5px] text-silkIvory/90 font-light leading-relaxed">
            <p>
              <strong className="font-semibold text-white">Seu momento:</strong>{' '}
              {phase.hormones}
            </p>
            <p>
              <strong className="font-semibold text-nudeEmber">
                Foco nutricional:
              </strong>{' '}
              {phase.focus}
            </p>
          </div>

          <div className="space-y-1.5">
            <span className="text-[9px] uppercase tracking-[0.22em] text-nudeEmber/90 font-semibold block">
              Priorizar no Prato Agora
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {phase.foods.map((food) => (
                <div
                  key={food}
                  className="px-2.5 py-2 rounded-xl bg-white/10 border border-white/10 text-[10.5px] text-silkIvory flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-nudeEmber shrink-0" />
                  <span className="truncate">{food}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-white/15">
            <p className="font-serif italic text-[15px] text-nudeEmber leading-snug">
              {phase.elenTip}
            </p>
            <span className="text-[8.5px] uppercase tracking-[0.24em] text-silkIvory/70 block mt-1">
              — Elen Azambuja
            </span>
          </div>
        </div>
      </section>

      {/* HIDRATAÇÃO DO DIA */}
      <section className="bg-creamCard rounded-3xl p-5 border border-silkIvory shadow-soft space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="text-[9.5px] uppercase tracking-[0.22em] text-sagebound font-semibold block">
              Hidratação &amp; Desinchaço
            </span>
            <h3 className="font-display text-2xl text-burgundy leading-tight">
              Água do Dia
            </h3>
          </div>
          <div className="text-right">
            <span className="font-display text-2xl text-oliveBrand leading-none block tabular-nums">
              {formatLiters(state.waterMl)}
            </span>
            <span className="text-[10px] text-feathers tabular-nums">
              meta {formatLiters(state.waterGoalMl)} ({waterPct}%)
            </span>
          </div>
        </div>

        <div className="w-full h-2.5 rounded-full bg-silkIvory overflow-hidden">
          <div
            className="h-full rounded-full bg-oliveBrand transition-all duration-300"
            style={{ width: `${waterPct}%` }}
          />
        </div>

        <div className="flex items-center justify-between gap-2 pt-0.5">
          <p className="text-[11px] text-burgundy/75 font-light">
            {waterPct >= 100
              ? 'Meta concluída! Excelente para aliviar retenção.'
              : 'Pequenos goles ao longo do dia reduzem inchaço.'}
          </p>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onAdjustWater(-250)}
              className="w-9 h-9 rounded-full bg-silkIvory hover:bg-nudeEmber/40 text-burgundy font-semibold text-sm transition"
              aria-label="Remover 250 ml"
            >
              −
            </button>
            <button
              type="button"
              onClick={() => onAdjustWater(250)}
              className="px-3.5 h-9 rounded-full bg-oliveBrand hover:bg-oliveDeep text-silkIvory text-[10.5px] font-semibold uppercase tracking-wider transition"
            >
              + 250 ml
            </button>
          </div>
        </div>
      </section>

      {/* ROTINA DE SUPLEMENTAÇÃO & CHÁS */}
      <section className="bg-creamCard rounded-3xl p-5 border border-silkIvory shadow-soft space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="text-[9.5px] uppercase tracking-[0.22em] text-blushed font-semibold block">
              Protocolo Diário
            </span>
            <h3 className="font-display text-2xl text-burgundy leading-tight">
              Suplementação &amp; Chás
            </h3>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="px-2.5 py-1 rounded-full bg-silkIvory text-oliveDeep text-[10px] font-semibold tabular-nums">
              {routineDone}/{state.routine.length}
            </span>
            <button
              type="button"
              onClick={onOpenRoutineModal}
              className="px-2.5 py-1 rounded-full bg-oliveBrand hover:bg-oliveDeep text-silkIvory text-[10px] font-semibold transition"
              title="Adicionar suplemento ou chá"
            >
              + Novo
            </button>
          </div>
        </div>

        <div className="w-full h-1.5 rounded-full bg-silkIvory overflow-hidden">
          <div
            className="h-full rounded-full bg-blushed transition-all duration-300"
            style={{ width: `${routinePct}%` }}
          />
        </div>

        <div className="space-y-2">
          {state.routine.map((item) => (
            <div
              key={item.id}
              className={`p-3.5 rounded-2xl border transition flex items-start justify-between gap-2 ${
                item.done
                  ? 'bg-oliveBrand/10 border-oliveBrand/30'
                  : 'bg-paperIvory/80 border-silkIvory hover:border-nudeEmber'
              }`}
            >
              <button
                type="button"
                onClick={() => onToggleRoutine(item.id)}
                className="flex-1 text-left flex items-start gap-3"
              >
                <span
                  className={`w-5 h-5 mt-0.5 rounded-full border flex items-center justify-center text-[11px] shrink-0 transition ${
                    item.done
                      ? 'bg-oliveBrand border-oliveBrand text-silkIvory font-bold'
                      : 'border-nudeEmber bg-creamCard text-transparent'
                  }`}
                >
                  ✓
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-semibold text-sagebound tabular-nums">
                      {item.time}
                    </span>
                    <span
                      className={`text-xs font-semibold ${
                        item.done
                          ? 'line-through text-burgundy/60'
                          : 'text-burgundy'
                      }`}
                    >
                      {item.title}
                    </span>
                  </div>
                  <p className="text-[11px] text-feathers font-light mt-0.5 leading-snug">
                    {item.desc}
                  </p>
                </div>
              </button>
              {item.custom && (
                <button
                  type="button"
                  onClick={() => onRemoveRoutine(item.id)}
                  className="text-[10px] text-feathers hover:text-blushed px-1.5 py-0.5"
                  title="Remover item"
                  aria-label="Remover item"
                >
                  ✕
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ACESSOS RÁPIDOS: CHECK-IN & EXAMES LABORATORIAIS */}
      <section className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => onOpenHealthSubTab('checkin')}
          className="text-left bg-silkIvory hover:bg-nudeEmber/30 rounded-3xl p-4 border border-nudeEmber/45 flex flex-col justify-between gap-3 transition"
        >
          <span className="text-[8.5px] uppercase tracking-[0.2em] text-blushed font-semibold block">
            {state.symptomLoggedToday ? '✓ Registrado hoje' : 'Check-in 30s'}
          </span>
          <div>
            <h3 className="font-display text-xl text-burgundy leading-tight">
              Sintomas do Dia
            </h3>
            <p className="text-[10.5px] text-burgundy/75 font-light mt-0.5">
              Inchaço, cólica e energia.
            </p>
          </div>
          <span className="text-[9.5px] font-semibold uppercase tracking-widest text-burgundy">
            Abrir →
          </span>
        </button>

        <button
          type="button"
          onClick={() => onOpenHealthSubTab('exames')}
          className="text-left bg-satin-burgundy text-silkIvory rounded-3xl p-4 border border-nudeEmber/30 shadow-soft flex flex-col justify-between gap-3 transition"
        >
          <span className="text-[8.5px] uppercase tracking-[0.2em] text-nudeEmber font-semibold block">
            Leitura Funcional
          </span>
          <div>
            <h3 className="font-display text-xl text-white leading-tight">
              Meus Exames
            </h3>
            <p className="text-[10.5px] text-silkIvory/80 font-light mt-0.5">
              {state.exams.length} marcadores acompanhados.
            </p>
          </div>
          <span className="text-[9.5px] font-semibold uppercase tracking-widest text-nudeEmber">
            Ver Painel →
          </span>
        </button>
      </section>
    </div>
  );
}
