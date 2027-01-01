'use client';

import React, { useState } from 'react';
import { X } from 'lucide-react';
import { todayBRDate } from '@/lib/brand';
import type { GuideItem, LabExam, MealItem } from '@/lib/types';

/* 1. Modal Substituições Inteligentes */
export function PatientSwapModal({
  slotId,
  mealTitle,
  meals,
  currentOptionId,
  onSelect,
  onClose,
}: {
  slotId: string;
  mealTitle: string;
  meals: MealItem[];
  currentOptionId?: string;
  onSelect: (slotId: string, optionId: string) => void;
  onClose: () => void;
}) {
  let targetOptions = null;
  for (const meal of meals) {
    for (const slot of meal.slots) {
      if (slot.slotId === slotId) targetOptions = slot.options;
    }
  }
  if (!targetOptions) return null;

  return (
    <div className="fixed inset-0 z-50 bg-burgundyDeep/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="animate-fade-in w-full sm:max-w-lg bg-paperIvory rounded-t-[28px] sm:rounded-3xl p-6 shadow-luxury border border-nudeEmber/40 max-h-[85vh] flex flex-col">
        <div className="flex items-start justify-between gap-3 pb-4 border-b border-silkIvory shrink-0">
          <div>
            <span className="text-[10px] uppercase tracking-[0.22em] text-blushed font-semibold block">
              Substituição Inteligente
            </span>
            <h3 className="font-display text-2xl sm:text-3xl text-burgundy leading-tight mt-0.5">
              {mealTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-silkIvory text-burgundy flex items-center justify-center hover:bg-nudeEmber/40 transition"
            aria-label="Fechar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-sagebound font-light mt-3 mb-4 shrink-0">
          Opções equivalentes pensadas pela Elen para manter a saciedade e o
          equilíbrio hormonal — sem contagem de calorias.
        </p>

        <div className="space-y-2.5 overflow-y-auto no-scrollbar pr-0.5">
          {targetOptions.map((opt) => {
            const isCurrent = opt.id === currentOptionId;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSelect(slotId, opt.id)}
                className={`w-full text-left p-4 rounded-2xl border transition flex items-center justify-between gap-3 ${
                  isCurrent
                    ? 'bg-oliveBrand text-silkIvory border-oliveBrand shadow-soft'
                    : 'bg-creamCard text-burgundy border-silkIvory hover:border-nudeEmber'
                }`}
              >
                <div>
                  <p className="text-sm font-medium leading-snug">{opt.name}</p>
                  <p
                    className={`text-xs font-light mt-0.5 ${
                      isCurrent ? 'text-silkIvory/80' : 'text-sagebound'
                    }`}
                  >
                    Porção: {opt.portion}
                  </p>
                </div>
                <span
                  className={`text-[10px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full shrink-0 ${
                    isCurrent
                      ? 'bg-white/20 text-white'
                      : 'bg-silkIvory text-burgundy'
                  }`}
                >
                  {isCurrent ? 'Atual' : 'Escolher'}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* 2. Modal Leitura Editorial da Biblioteca */
export function PatientGuideModal({
  guide,
  onClose,
}: {
  guide: GuideItem;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 bg-burgundyDeep/65 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="animate-fade-in w-full sm:max-w-2xl bg-paperIvory rounded-t-[28px] sm:rounded-3xl p-6 sm:p-8 shadow-luxury border border-nudeEmber/40 max-h-[88vh] flex flex-col">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-silkIvory shrink-0">
          <div>
            <span className="text-[10px] uppercase tracking-[0.22em] text-oliveBrand font-semibold block">
              {guide.category} • {guide.tag} • {guide.readTime}
            </span>
            <h3 className="font-display text-2xl sm:text-3xl text-burgundy leading-snug mt-1">
              {guide.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-silkIvory text-burgundy flex items-center justify-center shrink-0 hover:bg-nudeEmber/40 transition"
            aria-label="Fechar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto no-scrollbar space-y-5 pt-5 text-sm text-burgundy/85 font-light leading-relaxed">
          <p>{guide.summary}</p>
          {guide.sections.map((sec) => (
            <div key={sec.heading} className="space-y-2.5">
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-sagebound block">
                {sec.heading}
              </span>
              <ul className="space-y-2">
                {sec.items.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-3 p-3 rounded-2xl bg-creamCard border border-silkIvory text-xs sm:text-sm text-burgundy/85"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-oliveBrand mt-2 shrink-0" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="p-5 rounded-2xl bg-oliveBrand text-silkIvory space-y-1.5">
            <span className="text-[9.5px] uppercase tracking-[0.24em] text-nudeEmber font-semibold block">
              Olhar Clínico da Elen
            </span>
            <p className="font-serif italic text-lg text-white leading-snug">
              “{guide.elenNote}”
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 3. Modal Adicionar / Atualizar Exame */
export function PatientExamModal({
  exam,
  onSave,
  onClose,
}: {
  exam: LabExam | null;
  onSave: (payload: {
    id?: string;
    name: string;
    value: number;
    unit: string;
    date: string;
    note: string;
  }) => void;
  onClose: () => void;
}) {
  const [name, setName] = useState(exam?.name ?? '');
  const [value, setValue] = useState(exam ? String(exam.value) : '');
  const [unit, setUnit] = useState(exam?.unit ?? '');
  const [date, setDate] = useState(exam?.date ?? todayBRDate());
  const [note, setNote] = useState(exam?.note ?? '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numVal = Number(value.replace(',', '.'));
    if (!name.trim() || value.trim() === '' || Number.isNaN(numVal)) return;
    onSave({
      id: exam?.id,
      name: name.trim(),
      value: numVal,
      unit: unit.trim() || 'unid.',
      date: date.trim() || todayBRDate(),
      note: note.trim(),
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-burgundyDeep/65 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <form
        onSubmit={handleSubmit}
        className="animate-fade-in w-full sm:max-w-lg bg-paperIvory rounded-t-[28px] sm:rounded-3xl p-6 shadow-luxury border border-nudeEmber/40 space-y-4"
      >
        <div className="flex items-start justify-between gap-3 border-b border-silkIvory pb-3.5">
          <div>
            <span className="text-[10px] uppercase tracking-[0.22em] text-oliveBrand font-semibold block">
              Exames Laboratoriais
            </span>
            <h3 className="font-display text-2xl sm:text-3xl text-burgundy leading-tight mt-0.5">
              {exam ? `Atualizar ${exam.name}` : 'Adicionar Novo Exame'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-silkIvory text-burgundy flex items-center justify-center"
            aria-label="Fechar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3">
          <div className="space-y-1">
            <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
              Nome do Exame
            </label>
            <input
              type="text"
              required
              readOnly={!!exam}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex.: Ferritina, Vitamina D, Homocisteína..."
              className="w-full px-4 py-3 rounded-2xl bg-creamCard border border-silkIvory focus:border-oliveBrand focus:outline-none text-sm text-burgundy read-only:opacity-75"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                Resultado
              </label>
              <input
                type="number"
                step="0.1"
                required
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Ex.: 52.4"
                className="w-full px-4 py-3 rounded-2xl bg-creamCard border border-silkIvory focus:border-oliveBrand focus:outline-none text-sm text-burgundy"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
                Unidade
              </label>
              <input
                type="text"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                placeholder="Ex.: ng/mL"
                className="w-full px-4 py-3 rounded-2xl bg-creamCard border border-silkIvory focus:border-oliveBrand focus:outline-none text-sm text-burgundy"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
              Data da Coleta
            </label>
            <input
              type="text"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              placeholder="Ex.: 01/01/2027"
              className="w-full px-4 py-3 rounded-2xl bg-creamCard border border-silkIvory focus:border-oliveBrand focus:outline-none text-sm text-burgundy"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
              Observação (opcional)
            </label>
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Anotação para revisar com a Elen..."
              className="w-full px-4 py-3 rounded-2xl bg-creamCard border border-silkIvory focus:border-oliveBrand focus:outline-none text-sm text-burgundy resize-none"
            />
          </div>
        </div>

        <div className="flex gap-2.5 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-3 rounded-full bg-silkIvory text-burgundy text-[11px] font-semibold uppercase tracking-wider"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="flex-1 py-3 rounded-full bg-burgundy text-silkIvory text-[11px] font-semibold uppercase tracking-wider"
          >
            Salvar Exame
          </button>
        </div>
      </form>
    </div>
  );
}

/* 4. Modal Novo Suplemento ou Chá */
export function PatientRoutineModal({
  onSave,
  onClose,
}: {
  onSave: (time: string, title: string, desc: string) => void;
  onClose: () => void;
}) {
  const [time, setTime] = useState('10h00');
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSave(
      time.trim() || '10h00',
      title.trim(),
      desc.trim() || 'Prescrição individualizada — Elen Azambuja'
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-burgundyDeep/65 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <form
        onSubmit={handleSubmit}
        className="animate-fade-in w-full sm:max-w-lg bg-paperIvory rounded-t-[28px] sm:rounded-3xl p-6 shadow-luxury border border-nudeEmber/40 space-y-4"
      >
        <div className="flex items-start justify-between gap-3 border-b border-silkIvory pb-3.5">
          <div>
            <span className="text-[10px] uppercase tracking-[0.22em] text-blushed font-semibold block">
              Protocolo Diário
            </span>
            <h3 className="font-display text-2xl sm:text-3xl text-burgundy leading-tight mt-0.5">
              Novo Suplemento ou Chá
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-silkIvory text-burgundy flex items-center justify-center"
            aria-label="Fechar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="space-y-1">
            <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
              Horário
            </label>
            <input
              type="text"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full px-3.5 py-3 rounded-2xl bg-creamCard border border-silkIvory text-sm text-burgundy"
            />
          </div>
          <div className="col-span-2 space-y-1">
            <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
              Suplemento / Chá
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex.: Mio-Inositol ou Chá de Hortelã"
              className="w-full px-4 py-3 rounded-2xl bg-creamCard border border-silkIvory text-sm text-burgundy"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block">
            Como tomar / Objetivo
          </label>
          <input
            type="text"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="Ex.: 2g diluídos em água após o café"
            className="w-full px-4 py-3 rounded-2xl bg-creamCard border border-silkIvory text-sm text-burgundy"
          />
        </div>

        <div className="flex gap-2.5 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-3 rounded-full bg-silkIvory text-burgundy text-[11px] font-semibold uppercase tracking-wider"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="flex-1 py-3 rounded-full bg-oliveBrand text-silkIvory text-[11px] font-semibold uppercase tracking-wider"
          >
            Adicionar
          </button>
        </div>
      </form>
    </div>
  );
}
