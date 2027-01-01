'use client';

import React, { useState } from 'react';
import { MEAL_CATALOG, todayBRDate } from '@/lib/brand';
import type { GuideItem, LabExam } from '@/lib/types';

/* 1. Modal Substituições Inteligentes em 1 Toque */
export function SwapModal({
  slotId,
  mealTitle,
  currentOptionId,
  onSelect,
  onClose,
}: {
  slotId: string;
  mealTitle: string;
  currentOptionId?: string;
  onSelect: (slotId: string, optionId: string) => void;
  onClose: () => void;
}) {
  let targetOptions = null;
  for (const meal of MEAL_CATALOG) {
    for (const slot of meal.slots) {
      if (slot.slotId === slotId) targetOptions = slot.options;
    }
  }
  if (!targetOptions) return null;

  return (
    <div className="absolute inset-0 z-40 bg-burgundyDeep/60 backdrop-blur-[2px] flex items-end">
      <div className="sheet-animate w-full bg-paperIvory rounded-t-[30px] p-5 pb-7 shadow-luxury border-t border-nudeEmber/40 max-h-[82%] flex flex-col">
        <div className="w-10 h-1 rounded-full bg-nudeEmber/60 mx-auto mb-4 shrink-0" />
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-silkIvory shrink-0">
          <div>
            <span className="text-[9.5px] uppercase tracking-[0.22em] text-blushed font-semibold block">
              Substituição Inteligente
            </span>
            <h3 className="font-display text-2xl text-burgundy leading-tight mt-0.5">
              {mealTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-silkIvory text-burgundy flex items-center justify-center text-xs font-semibold hover:bg-nudeEmber/40 transition"
            aria-label="Fechar"
          >
            ✕
          </button>
        </div>
        <p className="text-[11px] text-sagebound font-light mt-2.5 mb-3 shrink-0">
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
                className={`w-full text-left p-3.5 rounded-2xl border transition flex items-center justify-between gap-3 ${
                  isCurrent
                    ? 'bg-oliveBrand text-silkIvory border-oliveBrand shadow-soft'
                    : 'bg-creamCard text-burgundy border-silkIvory hover:border-nudeEmber'
                }`}
              >
                <div>
                  <p className="text-xs font-semibold leading-snug">
                    {opt.name}
                  </p>
                  <p
                    className={`text-[10.5px] font-light mt-0.5 ${
                      isCurrent ? 'text-silkIvory/80' : 'text-sagebound'
                    }`}
                  >
                    Porção: {opt.portion}
                  </p>
                </div>
                <span
                  className={`text-[9.5px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full shrink-0 ${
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

/* 2. Modal de Leitura Editorial: Biblioteca */
export function GuideModal({
  guide,
  onClose,
}: {
  guide: GuideItem;
  onClose: () => void;
}) {
  return (
    <div className="absolute inset-0 z-40 bg-burgundyDeep/65 backdrop-blur-[2px] flex items-end">
      <div className="sheet-animate w-full bg-paperIvory rounded-t-[30px] p-5 pb-7 shadow-luxury border-t border-nudeEmber/40 max-h-[88%] flex flex-col">
        <div className="w-10 h-1 rounded-full bg-nudeEmber/60 mx-auto mb-3 shrink-0" />
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-silkIvory shrink-0">
          <div>
            <span className="text-[9px] uppercase tracking-[0.22em] text-oliveBrand font-semibold block">
              {guide.category} • {guide.tag}
            </span>
            <h3 className="font-display text-2xl text-burgundy leading-snug mt-0.5">
              {guide.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-silkIvory text-burgundy flex items-center justify-center text-xs font-semibold shrink-0"
            aria-label="Fechar"
          >
            ✕
          </button>
        </div>
        <div className="overflow-y-auto no-scrollbar space-y-4 pt-4 text-xs text-burgundy/85 font-light leading-relaxed">
          <p className="text-xs text-burgundy/80 font-light">{guide.summary}</p>
          {guide.sections.map((sec) => (
            <div key={sec.heading} className="space-y-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-sagebound block">
                {sec.heading}
              </span>
              <ul className="space-y-1.5">
                {sec.items.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-2.5 p-2.5 rounded-2xl bg-creamCard border border-silkIvory text-burgundy/85"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-oliveBrand mt-1.5 shrink-0" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="p-4 rounded-2xl bg-oliveBrand text-silkIvory space-y-1">
            <span className="text-[9px] uppercase tracking-[0.24em] text-nudeEmber font-semibold block">
              Olhar Clínico da Elen
            </span>
            <p className="font-serif italic text-base text-white leading-snug">
              “{guide.elenNote}”
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 3. Modal Editar Perfil da Paciente */
export function ProfileModal({
  initialName,
  initialWaterGoal,
  onSave,
  onClose,
}: {
  initialName: string;
  initialWaterGoal: number;
  onSave: (name: string, waterGoalMl: number) => void;
  onClose: () => void;
}) {
  const [name, setName] = useState(initialName);
  const [goal, setGoal] = useState(String(initialWaterGoal));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    const numGoal = Math.max(1000, Math.min(4500, Number(goal) || 2250));
    if (!trimmed) return;
    onSave(trimmed, numGoal);
  };

  return (
    <div className="absolute inset-0 z-40 bg-burgundyDeep/65 backdrop-blur-[2px] flex items-center justify-center p-5">
      <form
        onSubmit={handleSubmit}
        className="sheet-animate w-full bg-paperIvory rounded-3xl p-5 border border-nudeEmber/45 shadow-luxury space-y-4"
      >
        <div className="flex items-center justify-between">
          <span className="text-[9.5px] uppercase tracking-[0.22em] text-sagebound font-semibold">
            Personalizar Perfil
          </span>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-silkIvory text-burgundy text-xs"
            aria-label="Fechar"
          >
            ✕
          </button>
        </div>
        <div className="space-y-3">
          <div className="space-y-1">
            <label
              htmlFor="patient-name-input"
              className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block"
            >
              Nome no app
            </label>
            <input
              id="patient-name-input"
              type="text"
              maxLength={32}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex.: Marina"
              className="w-full px-4 py-3 rounded-2xl bg-creamCard border border-silkIvory focus:border-oliveBrand focus:outline-none text-sm text-burgundy"
            />
          </div>
          <div className="space-y-1">
            <label
              htmlFor="water-goal-input"
              className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block"
            >
              Meta diária de água (ml)
            </label>
            <input
              id="water-goal-input"
              type="number"
              step={250}
              min={1000}
              max={4500}
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-creamCard border border-silkIvory focus:border-oliveBrand focus:outline-none text-sm text-burgundy"
            />
          </div>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 rounded-full bg-silkIvory text-burgundy text-[10.5px] font-semibold uppercase tracking-wider"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="flex-1 py-2.5 rounded-full bg-burgundy text-silkIvory text-[10.5px] font-semibold uppercase tracking-wider"
          >
            Salvar
          </button>
        </div>
      </form>
    </div>
  );
}

/* 4. Modal Confirmar Reset Demo */
export function ResetModal({
  onConfirm,
  onClose,
}: {
  onConfirm: () => void;
  onClose: () => void;
}) {
  return (
    <div className="absolute inset-0 z-40 bg-burgundyDeep/65 backdrop-blur-[2px] flex items-center justify-center p-5">
      <div className="sheet-animate w-full bg-paperIvory rounded-3xl p-5 border border-nudeEmber/45 shadow-luxury space-y-4 text-center">
        <div className="w-11 h-11 rounded-full bg-silkIvory text-blushed mx-auto flex items-center justify-center">
          <svg
            className="w-5 h-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
          </svg>
        </div>
        <div className="space-y-1">
          <h3 className="font-display text-2xl text-burgundy">
            Resetar dados de demonstração?
          </h3>
          <p className="text-xs text-burgundy/75 font-light leading-relaxed">
            Isso restaura a hidratação, os chás, o cardápio original e o
            histórico de sintomas para o estado inicial.
          </p>
        </div>
        <div className="flex gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 rounded-full bg-silkIvory text-burgundy text-[10.5px] font-semibold uppercase tracking-wider"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 py-2.5 rounded-full bg-burgundy text-silkIvory text-[10.5px] font-semibold uppercase tracking-wider"
          >
            Resetar
          </button>
        </div>
      </div>
    </div>
  );
}

/* 5. Modal Adicionar / Atualizar Exame */
export function ExamModal({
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
    <div className="absolute inset-0 z-40 bg-burgundyDeep/65 backdrop-blur-[2px] flex items-end">
      <form
        onSubmit={handleSubmit}
        className="sheet-animate w-full bg-paperIvory rounded-t-[30px] p-5 pb-7 shadow-luxury border-t border-nudeEmber/40 space-y-4"
      >
        <div className="w-10 h-1 rounded-full bg-nudeEmber/60 mx-auto" />
        <div className="flex items-start justify-between gap-3 border-b border-silkIvory pb-3">
          <div>
            <span className="text-[9.5px] uppercase tracking-[0.22em] text-oliveBrand font-semibold block">
              Exames Laboratoriais
            </span>
            <h3 className="font-display text-2xl text-burgundy leading-tight mt-0.5">
              {exam ? `Atualizar ${exam.name}` : 'Adicionar Novo Exame'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-silkIvory text-burgundy flex items-center justify-center text-xs font-semibold"
            aria-label="Fechar"
          >
            ✕
          </button>
        </div>

        <div className="space-y-3">
          <div className="space-y-1">
            <label
              htmlFor="exam-name-input"
              className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block"
            >
              Nome do Exame
            </label>
            <input
              id="exam-name-input"
              type="text"
              required
              readOnly={!!exam}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex.: Ferritina, Vitamina D..."
              className="w-full px-3.5 py-2.5 rounded-2xl bg-creamCard border border-silkIvory focus:border-oliveBrand focus:outline-none text-xs text-burgundy read-only:opacity-75"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="space-y-1">
              <label
                htmlFor="exam-value-input"
                className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block"
              >
                Resultado
              </label>
              <input
                id="exam-value-input"
                type="number"
                step="0.1"
                required
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Ex.: 45.0"
                className="w-full px-3.5 py-2.5 rounded-2xl bg-creamCard border border-silkIvory focus:border-oliveBrand focus:outline-none text-xs text-burgundy"
              />
            </div>
            <div className="space-y-1">
              <label
                htmlFor="exam-unit-input"
                className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block"
              >
                Unidade
              </label>
              <input
                id="exam-unit-input"
                type="text"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                placeholder="Ex.: ng/mL"
                className="w-full px-3.5 py-2.5 rounded-2xl bg-creamCard border border-silkIvory focus:border-oliveBrand focus:outline-none text-xs text-burgundy"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label
              htmlFor="exam-date-input"
              className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block"
            >
              Data da Coleta
            </label>
            <input
              id="exam-date-input"
              type="text"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              placeholder="Ex.: 01/01/2027"
              className="w-full px-3.5 py-2.5 rounded-2xl bg-creamCard border border-silkIvory focus:border-oliveBrand focus:outline-none text-xs text-burgundy"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="exam-note-input"
              className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block"
            >
              Olhar Clínico da Elen
            </label>
            <textarea
              id="exam-note-input"
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Observação funcional para a paciente..."
              className="w-full px-3.5 py-2.5 rounded-2xl bg-creamCard border border-silkIvory focus:border-oliveBrand focus:outline-none text-xs text-burgundy resize-none"
            />
          </div>
        </div>

        <div className="flex gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-3 rounded-full bg-silkIvory text-burgundy text-[10.5px] font-semibold uppercase tracking-wider"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="flex-1 py-3 rounded-full bg-burgundy text-silkIvory text-[10.5px] font-semibold uppercase tracking-wider"
          >
            Salvar Exame
          </button>
        </div>
      </form>
    </div>
  );
}

/* 6. Modal Novo Suplemento ou Chá */
export function RoutineModal({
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
      desc.trim() || 'Prescrição individualizada pela Elen Azambuja'
    );
  };

  return (
    <div className="absolute inset-0 z-40 bg-burgundyDeep/65 backdrop-blur-[2px] flex items-end">
      <form
        onSubmit={handleSubmit}
        className="sheet-animate w-full bg-paperIvory rounded-t-[30px] p-5 pb-7 shadow-luxury border-t border-nudeEmber/40 space-y-4"
      >
        <div className="w-10 h-1 rounded-full bg-nudeEmber/60 mx-auto" />
        <div className="flex items-start justify-between gap-3 border-b border-silkIvory pb-3">
          <div>
            <span className="text-[9.5px] uppercase tracking-[0.22em] text-blushed font-semibold block">
              Protocolo Individualizado
            </span>
            <h3 className="font-display text-2xl text-burgundy leading-tight mt-0.5">
              Novo Suplemento ou Chá
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-silkIvory text-burgundy flex items-center justify-center text-xs font-semibold"
            aria-label="Fechar"
          >
            ✕
          </button>
        </div>

        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2.5">
            <div className="space-y-1">
              <label
                htmlFor="routine-time-input"
                className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block"
              >
                Horário
              </label>
              <input
                id="routine-time-input"
                type="text"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                placeholder="10h00"
                className="w-full px-3 py-2.5 rounded-2xl bg-creamCard border border-silkIvory focus:border-oliveBrand focus:outline-none text-xs text-burgundy"
              />
            </div>
            <div className="col-span-2 space-y-1">
              <label
                htmlFor="routine-title-input"
                className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block"
              >
                Suplemento / Chá
              </label>
              <input
                id="routine-title-input"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex.: Mio-Inositol ou Chá de Hortelã"
                className="w-full px-3.5 py-2.5 rounded-2xl bg-creamCard border border-silkIvory focus:border-oliveBrand focus:outline-none text-xs text-burgundy"
              />
            </div>
          </div>
          <div className="space-y-1">
            <label
              htmlFor="routine-desc-input"
              className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block"
            >
              Como tomar / Objetivo
            </label>
            <input
              id="routine-desc-input"
              type="text"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Ex.: 2g diluídos em água para sensibilidade à insulina"
              className="w-full px-3.5 py-2.5 rounded-2xl bg-creamCard border border-silkIvory focus:border-oliveBrand focus:outline-none text-xs text-burgundy"
            />
          </div>
        </div>

        <div className="flex gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-3 rounded-full bg-silkIvory text-burgundy text-[10.5px] font-semibold uppercase tracking-wider"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="flex-1 py-3 rounded-full bg-oliveBrand text-silkIvory text-[10.5px] font-semibold uppercase tracking-wider"
          >
            Adicionar à Rotina
          </button>
        </div>
      </form>
    </div>
  );
}

/* 7. Modal Ativar Modo Nutricionista (Elen Azambuja) */
export function ActivateNutriModal({
  onActivate,
  onClose,
}: {
  onActivate: (code: string) => Promise<string | null>;
  onClose: () => void;
}) {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    setLoading(true);
    setError(null);
    const err = await onActivate(code.trim());
    setLoading(false);
    if (err) setError(err);
  };

  return (
    <div className="absolute inset-0 z-40 bg-burgundyDeep/65 backdrop-blur-[2px] flex items-center justify-center p-5">
      <form
        onSubmit={handleSubmit}
        className="sheet-animate w-full bg-paperIvory rounded-3xl p-5 border border-nudeEmber/45 shadow-luxury space-y-4"
      >
        <div className="flex items-center justify-between">
          <span className="text-[9.5px] uppercase tracking-[0.22em] text-blushed font-semibold">
            Acesso Profissional
          </span>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-silkIvory text-burgundy text-xs"
            aria-label="Fechar"
          >
            ✕
          </button>
        </div>
        <div className="space-y-1">
          <h3 className="font-display text-2xl text-burgundy">
            Ativar Painel da Nutricionista
          </h3>
          <p className="text-xs text-burgundy/75 font-light leading-relaxed">
            Digite seu código exclusivo da clínica para liberar o painel de
            gestão de pacientes, exames e biblioteca.
          </p>
        </div>
        <div className="space-y-1.5">
          <label
            htmlFor="nutri-code-input"
            className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block"
          >
            Código de Acesso da Nutricionista
          </label>
          <input
            id="nutri-code-input"
            type="password"
            required
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Digite seu código exclusivo"
            className="w-full px-4 py-3 rounded-2xl bg-creamCard border border-silkIvory focus:border-oliveBrand focus:outline-none text-sm text-burgundy"
          />
          {error && <p className="text-[11px] text-blushed">{error}</p>}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 rounded-full bg-silkIvory text-burgundy text-[10.5px] font-semibold uppercase tracking-wider"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={loading}
            className="flex-1 py-2.5 rounded-full bg-burgundy text-silkIvory text-[10.5px] font-semibold uppercase tracking-wider disabled:opacity-60"
          >
            {loading ? 'Validando...' : 'Ativar Painel'}
          </button>
        </div>
      </form>
    </div>
  );
}
