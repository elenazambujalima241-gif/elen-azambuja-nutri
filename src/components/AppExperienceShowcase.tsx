'use client';

import React, { useState } from 'react';
import { RefreshCw, Sparkles, Stethoscope, Utensils } from 'lucide-react';

type PillarId = 'exames' | 'ciclo' | 'plano';

const CYCLE_PHASES_PREVIEW = [
  {
    id: 'menstrual',
    name: 'Menstrual',
    days: 'Dias 1–5',
    focus: 'Ferro biodisponível, refeições mornas e alívio de cólicas.',
    foods: ['Gengibre & cúrcuma', 'Salmão / sardinha', 'Cacau 70%'],
  },
  {
    id: 'folicular',
    name: 'Folicular',
    days: 'Dias 6–13',
    focus: 'Energia renovada, fibras prebióticas e variedade de vegetais.',
    foods: ['Semente de abóbora', 'Linhaça dourada', 'Frutas vermelhas'],
  },
  {
    id: 'ovulatoria',
    name: 'Ovulatória',
    days: 'Dias 14–16',
    focus: 'Antioxidantes e suporte hepático para clareza hormonal.',
    foods: ['Brócolis', 'Abacate', 'Frutas cítricas'],
  },
  {
    id: 'lutea',
    name: 'Lútea',
    days: 'Dias 17–28',
    focus: 'Magnésio, saciedade às 16h e redução de inchaço e TPM.',
    foods: ['Aveia', 'Semente de girassol', 'Chá de camomila'],
  },
];

const LAB_PREVIEW = [
  {
    name: 'Ferritina',
    unit: 'ng/mL',
    value: 28,
    labText: 'Lab comum: 15–150',
    idealText: 'Ideal feminino: 70–110',
    idealStartPct: 50,
    idealWidthPct: 28,
    markerPct: 20,
    insight: 'Abaixo de 70 já costuma explicar cansaço e queda capilar.',
  },
  {
    name: 'Vitamina D',
    unit: 'ng/mL',
    value: 24,
    labText: 'Lab comum: > 20',
    idealText: 'Ideal anti-inflamatório: 45–65',
    idealStartPct: 53,
    idealWidthPct: 24,
    markerPct: 28,
    insight: 'Essencial na modulação de endometriose, lipedema e imunidade.',
  },
];

const MEAL_SWAPS = [
  {
    label: 'Opção 1 • Em Casa',
    dish: 'Ovos mexidos com cúrcuma + pão de fermentação natural + mamão com semente de abóbora',
  },
  {
    label: 'Opção 2 • Rotina Corrida',
    dish: 'Iogurte natural integral + chia + frutas vermelhas + pasta de amêndoas',
  },
  {
    label: 'Opção 3 • Doce Saudável',
    dish: 'Panqueca de banana com aveia, canela e cacau 70% + queijo branco',
  },
];

export function AppExperienceShowcase() {
  const [pillar, setPillar] = useState<PillarId>('exames');
  const [phaseIdx, setPhaseIdx] = useState(3);
  const [swapIdx, setSwapIdx] = useState(0);

  const currentPhase = CYCLE_PHASES_PREVIEW[phaseIdx];
  const currentSwap = MEAL_SWAPS[swapIdx];

  return (
    <div className="rounded-[28px] bg-creamCard border border-silkIvory shadow-soft overflow-hidden">
      <div className="bg-paperIvory/80 border-b border-silkIvory px-4 sm:px-7 py-3.5 flex flex-wrap items-center gap-2">
        {(
          [
            { id: 'exames', label: 'Exames Funcionais', icon: Stethoscope },
            { id: 'ciclo', label: '4 Fases do Ciclo', icon: Sparkles },
            { id: 'plano', label: 'Trocas em 1 Toque', icon: Utensils },
          ] as {
            id: PillarId;
            label: string;
            icon: React.ComponentType<{ className?: string }>;
          }[]
        ).map((item) => {
          const Icon = item.icon;
          const active = pillar === item.id;
          return (
            <button
              key={item.id}
              type="button"
              id={`experience-tab-${item.id}`}
              onClick={() => setPillar(item.id)}
              className={`px-4 py-2 rounded-full text-[10.5px] font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-1.5 transition cursor-pointer ${
                active
                  ? 'bg-burgundy text-silkIvory shadow-soft'
                  : 'bg-creamCard text-burgundy/80 border border-silkIvory hover:border-nudeEmber'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="p-6 sm:p-8">
        {pillar === 'exames' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center animate-fade-in">
            <div className="lg:col-span-5 space-y-2.5">
              <h3 className="font-display text-2xl sm:text-3xl text-burgundy leading-tight">
                Faixa ideal feminina —{' '}
                <span className="font-serif italic text-blushed">
                  não apenas o “normal” do laudo.
                </span>
              </h3>
              <p className="text-sm text-oliveDeep/85 font-light leading-relaxed">
                Avaliamos seus exames com olhar preventivo para recuperar
                disposição, sono e equilíbrio hormonal.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {LAB_PREVIEW.map((lab) => (
                <div
                  key={lab.name}
                  className="rounded-2xl bg-paperIvory border border-silkIvory p-4 sm:p-5 space-y-2.5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display text-lg text-burgundy">
                      {lab.name}{' '}
                      <span className="font-sans text-[11px] text-feathers ml-1">
                        ({lab.labText})
                      </span>
                    </span>
                    <span className="text-xs font-semibold text-blushed tabular-nums">
                      {lab.value} {lab.unit}
                    </span>
                  </div>

                  <div className="relative h-2.5 rounded-full bg-silkIvory overflow-hidden">
                    <div
                      className="absolute top-0 bottom-0 rounded-full bg-oliveBrand/35 border border-oliveBrand/50"
                      style={{
                        left: `${lab.idealStartPct}%`,
                        width: `${lab.idealWidthPct}%`,
                      }}
                    />
                    <div
                      className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-blushed border-2 border-creamCard"
                      style={{ left: `${lab.markerPct}%` }}
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                    <span className="font-medium text-oliveBrand">
                      {lab.idealText}
                    </span>
                    <span className="text-oliveDeep/80 font-light">
                      {lab.insight}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {pillar === 'ciclo' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center animate-fade-in">
            <div className="lg:col-span-5 space-y-3">
              <h3 className="font-display text-2xl sm:text-3xl text-burgundy leading-tight">
                Nutrição sincronizada às{' '}
                <span className="font-serif italic text-blushed">
                  4 fases do ciclo.
                </span>
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {CYCLE_PHASES_PREVIEW.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPhaseIdx(idx)}
                    className={`px-3.5 py-2.5 rounded-xl text-left border transition cursor-pointer ${
                      phaseIdx === idx
                        ? 'bg-oliveBrand text-silkIvory border-oliveBrand shadow-soft'
                        : 'bg-paperIvory text-burgundy border-silkIvory hover:border-nudeEmber'
                    }`}
                  >
                    <span className="font-display text-base block leading-none">
                      {p.name}
                    </span>
                    <span
                      className={`text-[9.5px] uppercase tracking-wider block mt-1 ${
                        phaseIdx === idx ? 'text-nudeEmber' : 'text-feathers'
                      }`}
                    >
                      {p.days}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div
                key={currentPhase.id}
                className="rounded-[24px] bg-olive-editorial text-silkIvory p-6 sm:p-7 space-y-4 animate-fade-in"
              >
                <span className="text-[10px] uppercase tracking-[0.22em] text-nudeEmber font-semibold block">
                  Fase {currentPhase.name} • {currentPhase.days}
                </span>
                <p className="font-display text-2xl text-silkIvory leading-snug">
                  {currentPhase.focus}
                </p>
                <div className="flex flex-wrap gap-2">
                  {currentPhase.foods.map((food) => (
                    <span
                      key={food}
                      className="px-3 py-1 rounded-full bg-silkIvory/12 border border-silkIvory/20 text-xs text-silkIvory"
                    >
                      {food}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {pillar === 'plano' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center animate-fade-in">
            <div className="lg:col-span-5 space-y-2.5">
              <h3 className="font-display text-2xl sm:text-3xl text-burgundy leading-tight">
                Cardápio flexível com{' '}
                <span className="font-serif italic text-blushed">
                  trocas em 1 toque.
                </span>
              </h3>
              <p className="text-sm text-oliveDeep/85 font-light leading-relaxed">
                No seu aplicativo exclusivo você alterna entre opções
                equivalentes conforme a rotina do dia — sem culpa.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[24px] bg-paperIvory border border-silkIvory p-6 space-y-4">
                <div className="flex items-center justify-between gap-3 border-b border-silkIvory pb-3.5">
                  <span className="font-display text-lg text-burgundy">
                    {currentSwap.label}
                  </span>
                  <button
                    type="button"
                    id="demo-meal-swap-btn"
                    onClick={() =>
                      setSwapIdx((prev) => (prev + 1) % MEAL_SWAPS.length)
                    }
                    className="btn-luxury px-4 py-2 rounded-full bg-burgundy text-silkIvory text-[10px] font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Trocar Opção</span>
                  </button>
                </div>

                <p
                  key={swapIdx}
                  className="font-display text-xl sm:text-2xl text-burgundy leading-snug animate-fade-in"
                >
                  {currentSwap.dish}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
