'use client';

import React, { useState } from 'react';
import { Plus, Save, Sparkles, Trash2 } from 'lucide-react';
import { MEAL_CATALOG } from '@/lib/brand';
import type { MealItem, MealPlanRecord } from '@/lib/types';

interface MealPlanBuilderProps {
  plan: MealPlanRecord;
  patientName: string;
  onSave: (plan: MealPlanRecord) => Promise<void>;
}

export function MealPlanBuilder({
  plan,
  patientName,
  onSave,
}: MealPlanBuilderProps) {
  const [title, setTitle] = useState(plan.title);
  const [phaseFocus, setPhaseFocus] = useState(plan.phaseFocus);
  const [notes, setNotes] = useState(plan.notes);
  const [meals, setMeals] = useState<MealItem[]>(
    plan.meals.length > 0 ? plan.meals : MEAL_CATALOG
  );
  const [saving, setSaving] = useState(false);

  const handleLoadTemplate = () => {
    setTitle('Plano Alimentar Anti-inflamatório');
    setPhaseFocus('Adaptação por Fases do Ciclo');
    setNotes(
      'Priorize mastigação consciente, ordem inteligente do prato (fibras + proteína) e substituições livres conforme sua rotina — sem contagem de calorias.'
    );
    setMeals(structuredClone(MEAL_CATALOG));
  };

  const handleAddMeal = () => {
    const id = `meal_${Date.now()}`;
    setMeals((prev) => [
      ...prev,
      {
        id,
        time: '10h00',
        name: 'Nova Refeição',
        goal: 'Equilíbrio & Saciedade',
        slots: [
          {
            slotId: `${id}_slot_1`,
            options: [
              {
                id: `${id}_opt_1`,
                name: 'Alimento principal',
                portion: '1 porção',
              },
            ],
          },
        ],
      },
    ]);
  };

  const handleRemoveMeal = (mealId: string) => {
    setMeals((prev) => prev.filter((m) => m.id !== mealId));
  };

  const updateMealField = (
    mealId: string,
    field: 'time' | 'name' | 'goal',
    val: string
  ) => {
    setMeals((prev) =>
      prev.map((m) => (m.id === mealId ? { ...m, [field]: val } : m))
    );
  };

  const handleAddSlot = (mealId: string) => {
    const slotId = `slot_${Date.now()}`;
    setMeals((prev) =>
      prev.map((m) =>
        m.id === mealId
          ? {
              ...m,
              slots: [
                ...m.slots,
                {
                  slotId,
                  options: [
                    {
                      id: `opt_${Date.now()}`,
                      name: 'Novo item da refeição',
                      portion: '1 porção',
                    },
                  ],
                },
              ],
            }
          : m
      )
    );
  };

  const handleRemoveSlot = (mealId: string, slotId: string) => {
    setMeals((prev) =>
      prev.map((m) =>
        m.id === mealId
          ? { ...m, slots: m.slots.filter((s) => s.slotId !== slotId) }
          : m
      )
    );
  };

  const handleAddOption = (mealId: string, slotId: string) => {
    setMeals((prev) =>
      prev.map((m) =>
        m.id === mealId
          ? {
              ...m,
              slots: m.slots.map((s) =>
                s.slotId === slotId
                  ? {
                      ...s,
                      options: [
                        ...s.options,
                        {
                          id: `opt_${Date.now()}`,
                          name: 'Opção de substituição equivalente',
                          portion: '1 porção',
                        },
                      ],
                    }
                  : s
              ),
            }
          : m
      )
    );
  };

  const updateOption = (
    mealId: string,
    slotId: string,
    optId: string,
    field: 'name' | 'portion',
    val: string
  ) => {
    setMeals((prev) =>
      prev.map((m) =>
        m.id === mealId
          ? {
              ...m,
              slots: m.slots.map((s) =>
                s.slotId === slotId
                  ? {
                      ...s,
                      options: s.options.map((o) =>
                        o.id === optId ? { ...o, [field]: val } : o
                      ),
                    }
                  : s
              ),
            }
          : m
      )
    );
  };

  const removeOption = (mealId: string, slotId: string, optId: string) => {
    setMeals((prev) =>
      prev.map((m) =>
        m.id === mealId
          ? {
              ...m,
              slots: m.slots.map((s) =>
                s.slotId === slotId
                  ? {
                      ...s,
                      options:
                        s.options.length > 1
                          ? s.options.filter((o) => o.id !== optId)
                          : s.options,
                    }
                  : s
              ),
            }
          : m
      )
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await onSave({
      ...plan,
      title: title.trim() || 'Plano Alimentar Individualizado',
      phaseFocus: phaseFocus.trim() || 'Saúde da Mulher',
      notes: notes.trim(),
      meals,
    });
    setSaving(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-creamCard rounded-3xl p-6 border border-silkIvory shadow-soft space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-silkIvory pb-4">
          <div>
            <span className="text-[10px] uppercase tracking-[0.22em] text-blushed font-semibold block">
              Construtor de Cardápio Individual
            </span>
            <h3 className="font-display text-2xl sm:text-3xl text-burgundy">
              Plano de {patientName}
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleLoadTemplate}
              className="px-4 py-2 rounded-full bg-silkIvory hover:bg-nudeEmber/35 text-burgundy text-[10px] font-semibold uppercase tracking-widest inline-flex items-center gap-1.5 transition"
            >
              <Sparkles className="w-3.5 h-3.5 text-oliveBrand" />
              <span>Carregar Modelo Base</span>
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[10px] font-semibold uppercase tracking-widest inline-flex items-center gap-1.5 transition shadow-soft disabled:opacity-60"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{saving ? 'Salvando...' : 'Publicar p/ Paciente'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="space-y-1">
            <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
              Título do Plano
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
              Foco / Fase
            </label>
            <input
              type="text"
              value={phaseFocus}
              onChange={(e) => setPhaseFocus(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
            Orientações Gerais da Nutricionista
          </label>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-2xl bg-paperIvory border border-silkIvory text-xs resize-none"
          />
        </div>
      </div>

      {/* Refeições */}
      <div className="space-y-4">
        {meals.map((meal) => (
          <div
            key={meal.id}
            className="bg-creamCard rounded-3xl p-5 sm:p-6 border border-silkIvory shadow-soft space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center border-b border-silkIvory pb-3.5">
              <input
                type="text"
                value={meal.time}
                onChange={(e) => updateMealField(meal.id, 'time', e.target.value)}
                placeholder="Horário"
                className="sm:col-span-2 px-3 py-2 rounded-xl bg-paperIvory border border-silkIvory text-xs font-semibold"
              />
              <input
                type="text"
                value={meal.name}
                onChange={(e) => updateMealField(meal.id, 'name', e.target.value)}
                placeholder="Nome da refeição"
                className="sm:col-span-5 px-3 py-2 rounded-xl bg-paperIvory border border-silkIvory text-xs font-semibold text-burgundy"
              />
              <input
                type="text"
                value={meal.goal}
                onChange={(e) => updateMealField(meal.id, 'goal', e.target.value)}
                placeholder="Objetivo clínico"
                className="sm:col-span-4 px-3 py-2 rounded-xl bg-paperIvory border border-silkIvory text-xs text-sagebound"
              />
              <button
                type="button"
                onClick={() => handleRemoveMeal(meal.id)}
                className="sm:col-span-1 justify-self-end p-2 rounded-full text-feathers hover:text-blushed hover:bg-silkIvory transition"
                title="Remover refeição"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              {meal.slots.map((slot, sIdx) => (
                <div
                  key={slot.slotId}
                  className="p-4 rounded-2xl bg-paperIvory border border-silkIvory space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-oliveDeep">
                      Grupo / Alimento {sIdx + 1} (1ª opção + substituições)
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleAddOption(meal.id, slot.slotId)}
                        className="text-[10px] font-semibold text-blushed hover:underline"
                      >
                        + Substituição
                      </button>
                      {meal.slots.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveSlot(meal.id, slot.slotId)}
                          className="text-[10px] text-feathers hover:text-blushed"
                        >
                          Remover grupo
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    {slot.options.map((opt, oIdx) => (
                      <div
                        key={opt.id}
                        className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center"
                      >
                        <input
                          type="text"
                          value={opt.name}
                          onChange={(e) =>
                            updateOption(
                              meal.id,
                              slot.slotId,
                              opt.id,
                              'name',
                              e.target.value
                            )
                          }
                          placeholder={
                            oIdx === 0
                              ? 'Opção principal'
                              : `Substituição ${oIdx}`
                          }
                          className="sm:col-span-8 px-3 py-2 rounded-xl bg-creamCard border border-silkIvory text-xs text-burgundy"
                        />
                        <input
                          type="text"
                          value={opt.portion}
                          onChange={(e) =>
                            updateOption(
                              meal.id,
                              slot.slotId,
                              opt.id,
                              'portion',
                              e.target.value
                            )
                          }
                          placeholder="Porção"
                          className="sm:col-span-3 px-3 py-2 rounded-xl bg-creamCard border border-silkIvory text-xs text-oliveDeep font-medium"
                        />
                        <button
                          type="button"
                          disabled={slot.options.length <= 1}
                          onClick={() =>
                            removeOption(meal.id, slot.slotId, opt.id)
                          }
                          className="sm:col-span-1 justify-self-end p-1.5 text-feathers hover:text-blushed disabled:opacity-30"
                          title="Remover opção"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={() => handleAddSlot(meal.id)}
                className="text-xs font-semibold text-oliveBrand hover:underline inline-flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Adicionar outro grupo de alimento nesta refeição</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleAddMeal}
          className="px-5 py-3 rounded-full border border-nudeEmber hover:bg-silkIvory text-burgundy text-[11px] font-semibold uppercase tracking-widest inline-flex items-center gap-2 transition"
        >
          <Plus className="w-4 h-4" />
          <span>Adicionar Nova Refeição</span>
        </button>

        <button
          type="submit"
          disabled={saving}
          className="px-7 py-3.5 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[11px] font-semibold uppercase tracking-widest inline-flex items-center gap-2 transition shadow-luxury disabled:opacity-60"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? 'Salvando...' : 'Salvar & Publicar Plano Alimentar'}</span>
        </button>
      </div>
    </form>
  );
}
