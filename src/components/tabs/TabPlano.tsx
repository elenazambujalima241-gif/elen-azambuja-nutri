'use client';

import React from 'react';
import {
  buildShoppingList,
  CYCLE_PHASES,
  getOptionForSlot,
  MEAL_CATALOG,
} from '@/lib/brand';
import type { AppState, PlanSubTab } from '@/lib/types';

interface TabPlanoProps {
  state: AppState;
  onSetPlanSubTab: (sub: PlanSubTab) => void;
  onToggleMealDone: (mealId: string) => void;
  onOpenSwapModal: (slotId: string, mealTitle: string) => void;
  onToggleShoppingItem: (itemName: string) => void;
  onCopyShoppingList: () => void;
}

export function TabPlano({
  state,
  onSetPlanSubTab,
  onToggleMealDone,
  onOpenSwapModal,
  onToggleShoppingItem,
  onCopyShoppingList,
}: TabPlanoProps) {
  const isShopping = state.planSubTab === 'compras';
  const phase = CYCLE_PHASES[state.cyclePhase] || CYCLE_PHASES.lutea;
  const completedMeals = MEAL_CATALOG.filter((m) => state.mealsDone[m.id]).length;
  const shoppingGroups = buildShoppingList(state.selectedOptions);

  const totalShopping = Object.values(shoppingGroups).reduce(
    (acc, list) => acc + list.length,
    0
  );
  const checkedShopping = Object.values(shoppingGroups)
    .flat()
    .filter((item) => state.shoppingChecked[item]).length;

  return (
    <div className="tab-animate space-y-5">
      <div className="space-y-1 pt-1">
        <span className="text-[9.5px] uppercase tracking-[0.24em] text-sagebound font-semibold block">
          Plano Alimentar Individualizado • {phase.name}
        </span>
        <h1 className="font-display text-3xl text-burgundy leading-tight">
          Cardápio &amp;{' '}
          <span className="font-serif italic text-blushed">Substituições</span>
        </h1>
      </div>

      {/* Sub-abas: Cardápio | Lista de Compras */}
      <div className="grid grid-cols-2 gap-1.5 bg-silkIvory p-1.5 rounded-full">
        <button
          type="button"
          onClick={() => onSetPlanSubTab('cardapio')}
          className={`py-2 rounded-full text-[10px] font-semibold uppercase tracking-widest transition ${
            !isShopping
              ? 'bg-burgundy text-silkIvory shadow-soft'
              : 'text-burgundy/75'
          }`}
        >
          Cardápio ({completedMeals}/{MEAL_CATALOG.length})
        </button>
        <button
          type="button"
          onClick={() => onSetPlanSubTab('compras')}
          className={`py-2 rounded-full text-[10px] font-semibold uppercase tracking-widest transition ${
            isShopping
              ? 'bg-burgundy text-silkIvory shadow-soft'
              : 'text-burgundy/75'
          }`}
        >
          Lista de Compras
        </button>
      </div>

      {!isShopping ? (
        <>
          {/* Resumo Editorial do Plano */}
          <section className="bg-olive-editorial text-silkIvory rounded-3xl p-5 shadow-luxury space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[9px] uppercase tracking-[0.24em] text-nudeEmber font-semibold block">
                  Estratégia sem Terrorismo Nutricional
                </span>
                <h2 className="font-display text-2xl text-white leading-tight mt-0.5">
                  Objetivo do Seu Ciclo
                </h2>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-white/12 text-nudeEmber text-[9.5px] font-semibold shrink-0">
                Zero Calorias
              </span>
            </div>
            <p className="text-[11.5px] text-silkIvory/90 font-light leading-relaxed">
              {state.profile.cycleObjective}
            </p>
            <div className="p-3 rounded-2xl bg-white/10 border border-white/12 text-[11px] text-silkIvory/85 font-light leading-relaxed">
              <strong className="font-semibold text-nudeEmber block text-[9px] uppercase tracking-[0.2em] mb-0.5">
                Foco Bioativo
              </strong>
              {state.profile.bioactiveFocus}
            </div>
          </section>

          {/* Cards de Refeições com Troca Inteligente em 1 Toque */}
          <section className="space-y-3.5">
            {MEAL_CATALOG.map((meal) => {
              const isDone = !!state.mealsDone[meal.id];
              return (
                <article
                  key={meal.id}
                  className={`bg-creamCard rounded-3xl p-5 border shadow-soft space-y-3.5 transition ${
                    isDone ? 'border-oliveBrand/45' : 'border-silkIvory'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 border-b border-silkIvory pb-3">
                    <div>
                      <span className="text-[9.5px] uppercase tracking-[0.22em] text-blushed font-semibold block tabular-nums">
                        {meal.time} • {meal.goal}
                      </span>
                      <h3 className="font-display text-2xl text-burgundy leading-tight mt-0.5">
                        {meal.name}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleMealDone(meal.id)}
                      className={`px-3 py-1.5 rounded-full text-[9.5px] font-semibold uppercase tracking-wider shrink-0 transition ${
                        isDone
                          ? 'bg-oliveBrand text-silkIvory'
                          : 'bg-silkIvory text-burgundy hover:bg-nudeEmber/35'
                      }`}
                    >
                      {isDone ? '✓ Feita' : 'Concluir'}
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {meal.slots.map((slot) => {
                      const opt = getOptionForSlot(
                        slot.slotId,
                        state.selectedOptions
                      );
                      if (!opt) return null;
                      return (
                        <div
                          key={slot.slotId}
                          className="p-3.5 rounded-2xl bg-paperIvory/85 border border-silkIvory flex items-start justify-between gap-3"
                        >
                          <div className="min-w-0 space-y-1">
                            <p className="text-xs font-medium text-burgundy leading-snug">
                              {opt.name}
                            </p>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-[10.5px] font-semibold text-oliveDeep tabular-nums">
                                {opt.portion}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  onOpenSwapModal(slot.slotId, meal.name)
                                }
                                className="text-[9.5px] font-semibold uppercase tracking-wider text-blushed hover:underline"
                              >
                                ⇄ Trocar opção
                              </button>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              onOpenSwapModal(slot.slotId, meal.name)
                            }
                            className="w-8 h-8 rounded-full bg-silkIvory hover:bg-nudeEmber/40 text-burgundy flex items-center justify-center shrink-0 transition"
                            title="Ver substituições inteligentes"
                            aria-label="Trocar item"
                          >
                            <svg
                              className="w-3.5 h-3.5"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                            >
                              <path d="m17 2 4 4-4 4" />
                              <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
                              <path d="m7 22-4-4 4-4" />
                              <path d="M21 13v1a4 4 0 0 1-4 4H3" />
                            </svg>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </article>
              );
            })}
          </section>
        </>
      ) : (
        /* SUB-ABA: LISTA DE COMPRAS INTELIGENTE */
        <section className="space-y-4">
          <div className="bg-satin-burgundy text-silkIvory rounded-3xl p-5 shadow-luxury space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[9px] uppercase tracking-[0.24em] text-nudeEmber font-semibold block">
                  Sincronizada com Suas Escolhas
                </span>
                <h2 className="font-display text-2xl text-white mt-0.5">
                  Lista de Compras da Semana
                </h2>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-white/12 text-nudeEmber text-[10px] font-semibold tabular-nums shrink-0">
                {checkedShopping}/{totalShopping}
              </span>
            </div>
            <p className="text-[11px] text-silkIvory/85 font-light leading-relaxed">
              Sempre que você trocar um alimento no cardápio, esta lista se
              atualiza automaticamente para facilitar sua ida ao mercado.
            </p>
            <button
              type="button"
              onClick={onCopyShoppingList}
              className="w-full py-3 rounded-full bg-silkIvory hover:bg-white text-burgundy text-[10.5px] font-semibold uppercase tracking-widest transition"
            >
              Copiar Lista para WhatsApp
            </button>
          </div>

          {Object.entries(shoppingGroups).map(([category, items]) => (
            <div
              key={category}
              className="bg-creamCard rounded-3xl p-5 border border-silkIvory shadow-soft space-y-3"
            >
              <div className="flex items-center justify-between border-b border-silkIvory pb-2">
                <h3 className="font-display text-xl text-burgundy">
                  {category}
                </h3>
                <span className="text-[10px] text-feathers tabular-nums">
                  {items.length} itens
                </span>
              </div>
              <div className="space-y-2">
                {items.map((item) => {
                  const checked = !!state.shoppingChecked[item];
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => onToggleShoppingItem(item)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-2xl border flex items-center gap-3 transition ${
                        checked
                          ? 'bg-oliveBrand/10 border-oliveBrand/30'
                          : 'bg-paperIvory/80 border-silkIvory hover:border-nudeEmber'
                      }`}
                    >
                      <span
                        className={`w-4 h-4 rounded-full border flex items-center justify-center text-[10px] shrink-0 ${
                          checked
                            ? 'bg-oliveBrand border-oliveBrand text-silkIvory font-bold'
                            : 'border-nudeEmber bg-creamCard text-transparent'
                        }`}
                      >
                        ✓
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
        </section>
      )}
    </div>
  );
}
