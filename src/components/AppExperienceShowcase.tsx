'use client';

import React, { useState } from 'react';
import {
  Activity,
  RefreshCw,
  Sparkles,
  Stethoscope,
  Utensils,
} from 'lucide-react';

type PillarId = 'ciclo' | 'exames' | 'plano';

const CYCLE_PHASES_PREVIEW = [
  {
    id: 'menstrual',
    name: 'Menstrual',
    days: 'Dias 1–5',
    focus: 'Acolhimento, ferro biodisponível e modulação de cólicas.',
    foods: ['Gengibre & cúrcuma', 'Sardinha / salmão', 'Cacau 70%', 'Folhas verde-escuras'],
    note: 'Priorize refeições mornas, chás anti-inflamatórios e zero cobrança excessiva.',
  },
  {
    id: 'folicular',
    name: 'Folicular',
    days: 'Dias 6–13',
    focus: 'Energia renovada, fibras prebióticas e suporte estrogênico.',
    foods: ['Semente de abóbora', 'Linhaça dourada', 'Frutas vermelhas', 'Ovos & proteína leve'],
    note: 'Excelente fase para variar vegetais, hidratar bem e evoluir nos treinos.',
  },
  {
    id: 'ovulatoria',
    name: 'Ovulatória',
    days: 'Dias 14–16',
    focus: 'Antioxidantes, zinco e suporte hepático para clareza hormonal.',
    foods: ['Brócolis & couve-flor', 'Abacate', 'Castanhas', 'Frutas cítricas'],
    note: 'Reforce crucíferas e água para ajudar o fígado a metabolizar o pico hormonal.',
  },
  {
    id: 'lutea',
    name: 'Lútea',
    days: 'Dias 17–28',
    focus: 'Magnésio, controle glicêmico e prevenção de inchaço e TPM.',
    foods: ['Aveia & banana verde', 'Semente de girassol', 'Chá de camomila', 'Proteína às 16h'],
    note: 'Lanche proteico no meio da tarde reduz drasticamente a urgência por doces à noite.',
  },
];

const LAB_PREVIEW = [
  {
    name: 'Ferritina',
    unit: 'ng/mL',
    value: 28,
    scaleMax: 140,
    labText: 'Lab comum: 15 a 150',
    idealText: 'Faixa ideal feminina: 70 a 110',
    idealStartPct: 50,
    idealWidthPct: 28,
    markerPct: 20,
    insight:
      'Para o laboratório parece “normal”, mas abaixo de 70 já explica cansaço intenso e queda capilar.',
  },
  {
    name: 'Vitamina D (25-OH)',
    unit: 'ng/mL',
    value: 24,
    scaleMax: 85,
    labText: 'Lab comum: acima de 20',
    idealText: 'Faixa ideal anti-inflamatória: 45 a 65',
    idealStartPct: 53,
    idealWidthPct: 24,
    markerPct: 28,
    insight:
      'Essencial na modulação imunológica de endometriose, lipedema e equilíbrio do humor.',
  },
  {
    name: 'Insulina em Jejum',
    unit: 'µU/mL',
    value: 11.4,
    scaleMax: 18,
    labText: 'Lab comum: 2,0 a 25,0',
    idealText: 'Faixa ideal metabólica: abaixo de 6,0',
    idealStartPct: 11,
    idealWidthPct: 22,
    markerPct: 63,
    insight:
      'Mesmo dentro do laudo comum, valores acima de 6 favorecem sono após o almoço e ciclos irregulares.',
  },
];

const MEAL_SWAPS = [
  {
    label: 'Opção 1 • Prática de Casa',
    dish: 'Ovos mexidos com cúrcuma + 1 fatia de pão de fermentação natural + mamão com semente de abóbora',
    benefit: 'Combinação anti-inflamatória com saciedade até o almoço',
  },
  {
    label: 'Opção 2 • Correria / Trabalho',
    dish: 'Iogurte natural integral + whey ou chia + frutas vermelhas + 1 colher de pasta de amêndoas',
    benefit: 'Zero pico glicêmico e pronto em 2 minutos',
  },
  {
    label: 'Opção 3 • Doce Saudável',
    dish: 'Panqueca de banana com aveia, canela e cacau 70% + queijo branco ou tofu temperado',
    benefit: 'Acolhe a vontade de doce na fase lútea sem culpa',
  },
];

export function AppExperienceShowcase() {
  const [pillar, setPillar] = useState<PillarId>('exames');
  const [phaseIdx, setPhaseIdx] = useState(3); // Lútea default
  const [swapIdx, setSwapIdx] = useState(0);

  const currentPhase = CYCLE_PHASES_PREVIEW[phaseIdx];
  const currentSwap = MEAL_SWAPS[swapIdx];

  return (
    <div className="rounded-[32px] bg-creamCard border border-silkIvory shadow-luxury overflow-hidden">
      {/* Barra de Pilares Interativos */}
      <div className="bg-paperIvory/80 border-b border-silkIvory px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              {
                id: 'exames',
                label: 'Leitura Funcional de Exames',
                icon: Stethoscope,
              },
              {
                id: 'ciclo',
                label: 'Bússola das 4 Fases',
                icon: Sparkles,
              },
              {
                id: 'plano',
                label: 'Trocas em 1 Toque',
                icon: Utensils,
              },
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
                className={`px-4 py-2.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-2 transition cursor-pointer ${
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

        <span className="text-[10px] uppercase tracking-[0.22em] text-feathers font-medium hidden md:inline">
          Demonstração Interativa • Clique para testar
        </span>
      </div>

      {/* Área de Demonstração Viva */}
      <div className="p-6 sm:p-10">
        {pillar === 'exames' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fade-in">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[10px] uppercase tracking-[0.24em] text-blushed font-semibold block">
                Por que seus exames parecem “normais”?
              </span>
              <h3 className="font-display text-3xl sm:text-4xl text-burgundy leading-tight">
                Olhamos para a{' '}
                <span className="font-serif italic text-blushed">
                  faixa ideal funcional
                </span>{' '}
                — não apenas para a média do laboratório.
              </h3>
              <p className="text-sm text-oliveDeep/90 font-light leading-relaxed">
                O laboratório sinaliza doença instalada. Na nutrição clínica
                feminina, avaliamos os valores ótimos para você ter disposição,
                cabelos fortes, ciclo regular e baixa inflamação.
              </p>
              <div className="flex items-center gap-4 pt-2 text-[11px] text-sagebound">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-oliveBrand/35 border border-oliveBrand" />
                  Faixa ideal funcional
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-blushed" />
                  Exemplo comum
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {LAB_PREVIEW.map((lab) => (
                <div
                  key={lab.name}
                  className="rounded-2xl bg-paperIvory border border-silkIvory p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <span className="font-display text-xl text-burgundy">
                        {lab.name}
                      </span>
                      <span className="text-[11px] text-feathers ml-2">
                        {lab.labText}
                      </span>
                    </div>
                    <span className="text-sm font-semibold text-blushed tabular-nums">
                      {lab.value} {lab.unit}
                    </span>
                  </div>

                  {/* Barra comparativa animada */}
                  <div className="relative h-3 rounded-full bg-silkIvory overflow-hidden">
                    <div
                      className="absolute top-0 bottom-0 rounded-full bg-oliveBrand/35 border border-oliveBrand/50 transition-all duration-700"
                      style={{
                        left: `${lab.idealStartPct}%`,
                        width: `${lab.idealWidthPct}%`,
                      }}
                    />
                    <div
                      className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-blushed border-2 border-creamCard shadow-soft transition-all duration-700"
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fade-in">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[10px] uppercase tracking-[0.24em] text-oliveBrand font-semibold block">
                Nutrição Sincronizada ao Ciclo
              </span>
              <h3 className="font-display text-3xl sm:text-4xl text-burgundy leading-tight">
                Sua alimentação acompanha{' '}
                <span className="font-serif italic text-blushed">
                  cada fase hormonal.
                </span>
              </h3>
              <p className="text-sm text-oliveDeep/90 font-light leading-relaxed">
                Toque nas fases ao lado para ver como ajustamos nutrientes,
                alimentos-chave e rotina no seu aplicativo exclusivo após a
                consulta.
              </p>

              <div className="grid grid-cols-2 gap-2 pt-1">
                {CYCLE_PHASES_PREVIEW.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPhaseIdx(idx)}
                    className={`px-4 py-3 rounded-2xl text-left border transition cursor-pointer ${
                      phaseIdx === idx
                        ? 'bg-oliveBrand text-silkIvory border-oliveBrand shadow-soft'
                        : 'bg-paperIvory text-burgundy border-silkIvory hover:border-nudeEmber'
                    }`}
                  >
                    <span className="font-display text-lg block leading-none">
                      {p.name}
                    </span>
                    <span
                      className={`text-[10px] uppercase tracking-wider block mt-1 ${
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
                className="rounded-[26px] bg-olive-editorial text-silkIvory p-7 sm:p-8 shadow-luxury space-y-5 animate-fade-in"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] uppercase tracking-[0.24em] text-nudeEmber font-semibold">
                    Fase {currentPhase.name} • {currentPhase.days}
                  </span>
                  <Activity className="w-4 h-4 text-nudeEmber" />
                </div>

                <h4 className="font-display text-2xl sm:text-3xl text-silkIvory leading-snug">
                  {currentPhase.focus}
                </h4>

                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-nudeEmber block">
                    Alimentos-chave desta fase
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {currentPhase.foods.map((food) => (
                      <span
                        key={food}
                        className="px-3.5 py-1.5 rounded-full bg-silkIvory/12 border border-silkIvory/20 text-xs text-silkIvory"
                      >
                        {food}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-silkIvory/15">
                  <p className="font-serif italic text-lg text-nudeEmber leading-snug">
                    &ldquo;{currentPhase.note}&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {pillar === 'plano' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fade-in">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[10px] uppercase tracking-[0.24em] text-blushed font-semibold block">
                Autonomia na Vida Real
              </span>
              <h3 className="font-display text-3xl sm:text-4xl text-burgundy leading-tight">
                Cardápio flexível com{' '}
                <span className="font-serif italic text-blushed">
                  trocas em 1 toque.
                </span>
              </h3>
              <p className="text-sm text-oliveDeep/90 font-light leading-relaxed">
                Não deu tempo de cozinhar ou bateu vontade de algo diferente? No
                seu app exclusivo você alterna entre opções equivalentes sem
                sair da estratégia anti-inflamatória — e a lista de compras se
                atualiza sozinha.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[26px] bg-paperIvory border border-silkIvory p-6 sm:p-8 space-y-5 shadow-soft">
                <div className="flex items-center justify-between gap-3 border-b border-silkIvory pb-4">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-sagebound font-semibold block">
                      08:00 • Café da Manhã Anti-Inflamatório
                    </span>
                    <span className="font-display text-xl text-burgundy block mt-0.5">
                      {currentSwap.label}
                    </span>
                  </div>
                  <button
                    type="button"
                    id="demo-meal-swap-btn"
                    onClick={() =>
                      setSwapIdx((prev) => (prev + 1) % MEAL_SWAPS.length)
                    }
                    className="btn-luxury px-4 py-2 rounded-full bg-burgundy text-silkIvory text-[10px] font-semibold uppercase tracking-[0.18em] inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Trocar Opção</span>
                  </button>
                </div>

                <div key={swapIdx} className="space-y-3 animate-fade-in">
                  <p className="font-display text-2xl text-burgundy leading-snug">
                    {currentSwap.dish}
                  </p>
                  <p className="text-xs sm:text-sm text-oliveBrand font-medium">
                    ✓ {currentSwap.benefit}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 pt-2">
                  {MEAL_SWAPS.map((s, idx) => (
                    <span
                      key={s.label}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === swapIdx
                          ? 'w-8 bg-burgundy'
                          : 'w-2.5 bg-silkIvory'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
