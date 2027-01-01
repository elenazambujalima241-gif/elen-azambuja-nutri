'use client';

import React from 'react';
import type { GuideCategory, GuideItem } from '@/lib/types';

interface TabGuiaProps {
  guides: GuideItem[];
  guideCategory: GuideCategory;
  onSetGuideCategory: (cat: GuideCategory) => void;
  onOpenGuide: (guide: GuideItem) => void;
}

const CATEGORIES: GuideCategory[] = [
  'Todos',
  'Receitas',
  'Rótulos',
  'Restaurantes',
  'Intestino',
];

export function TabGuia({
  guides,
  guideCategory,
  onSetGuideCategory,
  onOpenGuide,
}: TabGuiaProps) {
  const filtered =
    guideCategory === 'Todos'
      ? guides
      : guides.filter((g) => g.category === guideCategory);

  return (
    <div className="tab-animate space-y-5">
      <div className="space-y-1 pt-1">
        <span className="text-[9.5px] uppercase tracking-[0.24em] text-sagebound font-semibold block">
          Acervo VIP da Paciente
        </span>
        <h1 className="font-display text-3xl text-burgundy leading-tight">
          Biblioteca{' '}
          <span className="font-serif italic text-blushed">Elen Azambuja</span>
        </h1>
      </div>

      {/* Filtros de Categoria */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => onSetGuideCategory(cat)}
            className={`px-3.5 py-2 rounded-full text-[10px] font-semibold uppercase tracking-wider whitespace-nowrap transition ${
              guideCategory === cat
                ? 'bg-oliveBrand text-silkIvory shadow-soft'
                : 'bg-silkIvory text-burgundy hover:bg-nudeEmber/35'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Lista de Guias & Receitas */}
      <div className="space-y-3.5">
        {filtered.map((item) => (
          <article
            key={item.id}
            onClick={() => onOpenGuide(item)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenGuide(item);
              }
            }}
            className="bg-creamCard hover:bg-paperIvory rounded-3xl p-5 border border-silkIvory hover:border-nudeEmber shadow-soft transition cursor-pointer space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-oliveBrand/10 text-oliveDeep text-[9px] font-semibold uppercase tracking-wider">
                {item.tag}
              </span>
              <span className="text-[10px] text-feathers">{item.readTime}</span>
            </div>
            <h2 className="font-display text-2xl text-burgundy leading-snug">
              {item.title}
            </h2>
            <p className="text-xs text-burgundy/75 font-light leading-relaxed">
              {item.summary}
            </p>
            <div className="pt-1 flex items-center justify-between text-[10px] font-semibold uppercase tracking-widest text-blushed">
              <span>Ler material completo</span>
              <span>→</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
