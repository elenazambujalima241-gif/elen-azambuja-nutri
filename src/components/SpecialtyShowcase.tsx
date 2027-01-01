'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { WHATSAPP_NUMBER } from '@/lib/brand';

interface SpecialtyDetail {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  headline: string;
  description: string;
  pillars: string[];
  surface: string;
  whatsappMsg: string;
}

const SPECIALTY_DATA: SpecialtyDetail[] = [
  {
    id: 'endometriose',
    code: '01',
    title: 'Endometriose',
    subtitle: 'Modulação Inflamatória',
    headline: 'Menos dor pélvica e menos estufamento ao longo do ciclo.',
    description:
      'Estratégias nutricionais baseadas em evidências para modular a inflamação, cuidar do intestino e reduzir crises sem dietas extremas.',
    pillars: [
      'Redução de gatilhos inflamatórios sem terrorismo nutricional',
      'Suporte intestinal e equilíbrio estrogênico natural',
      'Chás e nutrientes direcionados para os dias de crise',
    ],
    surface: 'bg-satin-burgundy text-silkIvory',
    whatsappMsg:
      'Olá, Elen! Vim pelo site e gostaria de agendar uma consulta para acompanhamento de Endometriose.',
  },
  {
    id: 'lipedema',
    code: '02',
    title: 'Lipedema',
    subtitle: 'Conforto & Leveza',
    headline: 'Tratar o lipedema é sobre viver sem dor e com pernas mais leves.',
    description:
      'Alimentação anti-inflamatória possível na rotina real para aliviar peso nas pernas, sensibilidade ao toque e retenção crônica.',
    pillars: [
      'Foco em redução de dor, edema e conforto vascular',
      'Combinações inteligentes sem cortar grupos inteiros',
      'Autonomia para manter resultados fora de casa',
    ],
    surface: 'bg-olive-editorial text-silkIvory',
    whatsappMsg:
      'Olá, Elen! Vim pelo site e gostaria de agendar uma consulta para acompanhamento de Lipedema.',
  },
  {
    id: 'sop',
    code: '03',
    title: 'SOP & Insulina',
    subtitle: 'Equilíbrio Hormonal',
    headline: 'Ciclo mais regular e energia estável sem cortar carboidratos.',
    description:
      'Controle glicêmico acolhedor para diminuir o cansaço após o almoço, a urgência por doce à tarde e cuidar da saúde metabólica.',
    pillars: [
      'Ordem inteligente do prato para controlar a insulina',
      'Leitura funcional de exames hormonais e metabólicos',
      'Suplementação sob medida para disposição e ovulação',
    ],
    surface: 'bg-blushed-editorial text-silkIvory',
    whatsappMsg:
      'Olá, Elen! Vim pelo site e gostaria de agendar uma consulta para acompanhamento de SOP e equilíbrio hormonal.',
  },
  {
    id: 'ciclo',
    code: '04',
    title: 'Ciclo & Intestino',
    subtitle: '4 Fases & Microbiota',
    headline: 'Alimentação viva acompanhando cada fase do seu ciclo.',
    description:
      'Ajustamos nutrientes às fases menstrual, folicular, ovulatória e lútea enquanto cuidamos do intestino para suavizar a TPM e o inchaço.',
    pillars: [
      'Bússola prática para as 4 fases hormonais do mês',
      'Reequilíbrio intestinal para desinchar de verdade',
      'Estratégias leves para sono, humor e rotina corrida',
    ],
    surface: 'bg-sage-editorial text-silkIvory',
    whatsappMsg:
      'Olá, Elen! Vim pelo site e gostaria de agendar uma consulta para Ciclo Menstrual, TPM e Saúde Intestinal.',
  },
];

export function SpecialtyShowcase() {
  const [activeId, setActiveId] = useState<string>('endometriose');
  const active =
    SPECIALTY_DATA.find((item) => item.id === activeId) ?? SPECIALTY_DATA[0];

  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    active.whatsappMsg,
  )}`;

  return (
    <div className="space-y-5">
      {/* Seletor Compacto de 4 Abas */}
      <div
        role="tablist"
        aria-label="Especialidades em Saúde da Mulher"
        className="grid grid-cols-2 lg:grid-cols-4 gap-3"
      >
        {SPECIALTY_DATA.map((item) => {
          const isActive = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`specialty-tab-${item.id}`}
              aria-selected={isActive}
              onClick={() => setActiveId(item.id)}
              className={`rounded-[20px] px-4 sm:px-5 py-3.5 text-left border transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'bg-burgundy text-silkIvory border-burgundy shadow-soft -translate-y-0.5'
                  : 'bg-creamCard text-burgundy border-silkIvory hover:border-nudeEmber'
              }`}
            >
              <span
                className={`font-serif italic text-base block ${
                  isActive ? 'text-nudeEmber' : 'text-blushed'
                }`}
              >
                {item.code}
              </span>
              <span className="font-display text-lg sm:text-xl block mt-1 leading-tight">
                {item.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Card Enxuto & Organizado */}
      <div
        key={active.id}
        role="tabpanel"
        aria-labelledby={`specialty-tab-${active.id}`}
        className={`${active.surface} rounded-[28px] p-7 sm:p-10 shadow-luxury animate-fade-in`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-[10px] uppercase tracking-[0.26em] text-nudeEmber font-semibold block">
              {active.code} • {active.subtitle}
            </span>

            <h3 className="font-display text-2xl sm:text-4xl text-silkIvory leading-[1.1]">
              {active.headline}
            </h3>

            <p className="text-sm sm:text-[15px] text-silkIvory/88 font-light leading-relaxed max-w-xl">
              {active.description}
            </p>

            <div className="pt-2">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-luxury px-6 py-3.5 rounded-full bg-silkIvory hover:bg-paperIvory text-burgundy text-[10.5px] font-semibold uppercase tracking-[0.2em] inline-flex items-center gap-2 shadow-soft"
              >
                <span>Agendar sobre {active.title.split(' &')[0]}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-[22px] bg-silkIvory/10 border border-silkIvory/18 p-6 space-y-3.5 backdrop-blur-sm">
            <span className="text-[10px] uppercase tracking-[0.22em] text-nudeEmber font-semibold block">
              O que trabalhamos juntas
            </span>
            <ul className="space-y-3">
              {active.pillars.map((pillar) => (
                <li
                  key={pillar}
                  className="flex items-start gap-2.5 text-sm text-silkIvory/95 font-light leading-relaxed"
                >
                  <Check className="w-4 h-4 text-nudeEmber shrink-0 mt-0.5" />
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
