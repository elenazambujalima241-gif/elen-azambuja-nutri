'use client';

import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Sparkles,
} from 'lucide-react';
import { WHATSAPP_NUMBER } from '@/lib/brand';

interface SpecialtyDetail {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  headline: string;
  description: string;
  symptoms: string[];
  pillars: string[];
  outcome90d: string;
  surface: string;
  whatsappMsg: string;
}

const SPECIALTY_DATA: SpecialtyDetail[] = [
  {
    id: 'endometriose',
    code: '01',
    title: 'Endometriose',
    subtitle: 'Modulação Inflamatória & Alívio de Dor',
    headline: 'Reduzir a inflamação na raiz para devolver leveza aos seus dias.',
    description:
      'Na endometriose, a alimentação atua diretamente na produção de prostaglandinas inflamatórias, no equilíbrio do estrogênio e na saúde intestinal. Trabalhamos sem terrorismo nutricional para reduzir crises, cólicas incapacitantes e distensão abdominal.',
    symptoms: [
      'Cólicas fortes ou dor pélvica',
      'Barriga estufada (“endo belly”)',
      'Fadiga persistente no ciclo',
      'Alterações intestinais',
    ],
    pillars: [
      'Modulação de gatilhos inflamatórios sem dietas extremas',
      'Suporte à detoxificação estrogênica via intestino',
      'Protocolo de chás, compostos bioativos e nutrientes-chave',
    ],
    outcome90d:
      'Ciclos mais previsíveis, menos dependência de analgésicos e rotina livre do desconforto abdominal constante.',
    surface: 'bg-satin-burgundy text-silkIvory',
    whatsappMsg:
      'Olá, Elen! Vim pelo site e gostaria de saber mais sobre o acompanhamento nutricional para Endometriose.',
  },
  {
    id: 'lipedema',
    code: '02',
    title: 'Lipedema',
    subtitle: 'Conforto, Desinchaço & Leveza nas Pernas',
    headline: 'Tratar o lipedema não é sobre estética — é sobre viver sem dor.',
    description:
      'O tecido do lipedema responde à inflamação sistêmica e à sobrecarga linfática, não a dietas malucas de restrição calórica. Criamos uma estratégia anti-inflamatória real para aliviar o peso nas pernas, a sensibilidade ao toque e o edema crônico.',
    symptoms: [
      'Peso e cansaço nas pernas',
      'Dor ao toque e hematomas fáceis',
      'Inchaço que piora no calor ou fim do dia',
      'Frustração com dietas comuns',
    ],
    pillars: [
      'Estratégia anti-inflamatória com foco em conforto vascular e linfático',
      'Combinações glicêmicas inteligentes para reduzir retenção',
      'Rotina alimentar prazerosa e sustentável fora de casa',
    ],
    outcome90d:
      'Pernas mais leves ao final do dia, redução visível do edema e autonomia para comer bem sem culpa.',
    surface: 'bg-olive-editorial text-silkIvory',
    whatsappMsg:
      'Olá, Elen! Vim pelo site e gostaria de saber mais sobre o acompanhamento nutricional para Lipedema.',
  },
  {
    id: 'sop',
    code: '03',
    title: 'SOP & Insulina',
    subtitle: 'Equilíbrio Hormonal & Saúde Metabólica',
    headline: 'Estabilidade hormonal e energia constante sem cortar carboidratos.',
    description:
      'A Síndrome dos Ovários Policísticos exige cuidado com a sensibilidade à insulina, inflamação de baixo grau e micronutrientes essenciais. Organizamos suas refeições para regular o ciclo, melhorar a pele e acabar com a urgência por doce às 16h.',
    symptoms: [
      'Ciclos irregulares ou atrasados',
      'Vontade intensa de doce à tarde',
      'Acne hormonal ou queda de cabelo',
      'Sono pesado após o almoço',
    ],
    pillars: [
      'Ordem inteligente do prato e distribuição proteica sem restrição',
      'Leitura funcional de insulina, ferritina, B12 e tireoide',
      'Suplementação personalizada baseada nos seus exames',
    ],
    outcome90d:
      'Energia estável o dia inteiro, menor compulsão por doces e melhora progressiva dos marcadores hormonais.',
    surface: 'bg-blushed-editorial text-silkIvory',
    whatsappMsg:
      'Olá, Elen! Vim pelo site e gostaria de saber mais sobre o acompanhamento nutricional para SOP e Equilíbrio Hormonal.',
  },
  {
    id: 'ciclo',
    code: '04',
    title: 'Ciclo & Intestino',
    subtitle: '4 Fases Hormonais & Microbiota Feminina',
    headline: 'Alimentação viva que acompanha o ritmo natural do seu corpo.',
    description:
      'A mulher não é linear: suas necessidades mudam entre as fases menstrual, folicular, ovulatória e lútea. Aliando a nutrição cíclica ao cuidado da microbiota intestinal, combatemos TPM intensa, enxaqueca menstrual e intestino preso ou estufado.',
    symptoms: [
      'TPM intensa e alteração de humor',
      'Enxaqueca no período menstrual',
      'Intestino preso, gases ou refluxo',
      'Inchaço pré-menstrual recorrente',
    ],
    pillars: [
      'Bússola nutricional prática para cada uma das 4 fases do ciclo',
      'Protocolo de modulação intestinal e digestão leve',
      'Estratégias reais de sono, estresse e rotina corrida',
    ],
    outcome90d:
      'Intestino funcionando com regularidade, TPM muito mais suave e relação leve e consciente com a comida.',
    surface: 'bg-sage-editorial text-silkIvory',
    whatsappMsg:
      'Olá, Elen! Vim pelo site e gostaria de saber mais sobre o acompanhamento para Ciclo Menstrual, TPM e Intestino.',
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
    <div className="space-y-6">
      {/* Seletor Editorial Interativo */}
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
              className={`group rounded-[22px] px-5 py-4 text-left border transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'bg-burgundy text-silkIvory border-burgundy shadow-luxury -translate-y-0.5'
                  : 'bg-creamCard text-burgundy border-silkIvory hover:border-nudeEmber hover:bg-paperIvory'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-serif italic text-lg ${
                    isActive ? 'text-nudeEmber' : 'text-blushed'
                  }`}
                >
                  {item.code}
                </span>
                <span
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'bg-nudeEmber scale-100'
                      : 'bg-silkIvory scale-75 group-hover:bg-nudeEmber/60'
                  }`}
                />
              </div>
              <span className="font-display text-xl sm:text-[22px] block mt-2 leading-tight">
                {item.title}
              </span>
              <span
                className={`text-[10px] uppercase tracking-[0.18em] block mt-1 truncate ${
                  isActive ? 'text-nudeEmber/90' : 'text-sagebound'
                }`}
              >
                {item.subtitle.split('&')[0].trim()}
              </span>
            </button>
          );
        })}
      </div>

      {/* Painel Detalhado com Crossfade Suave */}
      <div
        key={active.id}
        role="tabpanel"
        aria-labelledby={`specialty-tab-${active.id}`}
        className={`${active.surface} rounded-[32px] p-7 sm:p-10 lg:p-12 shadow-luxury animate-fade-in`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Esquerda: Narrativa Clínica */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[10px] uppercase tracking-[0.26em] text-nudeEmber font-semibold">
                {active.code} • {active.subtitle}
              </span>
            </div>

            <h3 className="font-display text-3xl sm:text-4xl lg:text-[44px] text-silkIvory leading-[1.08]">
              {active.headline}
            </h3>

            <p className="text-sm sm:text-base text-silkIvory/88 font-light leading-relaxed">
              {active.description}
            </p>

            <div className="space-y-2.5 pt-1">
              <span className="text-[10px] uppercase tracking-[0.22em] text-nudeEmber font-semibold block">
                Sinais que costumamos investigar
              </span>
              <div className="flex flex-wrap gap-2">
                {active.symptoms.map((sym) => (
                  <span
                    key={sym}
                    className="px-3.5 py-1.5 rounded-full bg-silkIvory/10 border border-silkIvory/18 text-xs text-silkIvory/95 font-light"
                  >
                    {sym}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <a
                href="#pre-consulta"
                className="btn-luxury px-6 py-3.5 rounded-full bg-silkIvory hover:bg-paperIvory text-burgundy text-[10.5px] font-semibold uppercase tracking-[0.2em] inline-flex items-center justify-center gap-2 shadow-soft"
              >
                <span>Preencher Pré-Consulta</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full border border-nudeEmber/55 hover:bg-silkIvory/10 text-silkIvory text-[10.5px] font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 transition"
              >
                <span>Conversar sobre {active.title.split(' &')[0]}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Direita: Pilares + Resultado Esperado */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-[24px] bg-silkIvory/10 border border-silkIvory/18 p-6 space-y-4 backdrop-blur-sm">
              <span className="text-[10px] uppercase tracking-[0.22em] text-nudeEmber font-semibold block">
                O que trabalhamos juntas
              </span>
              <ul className="space-y-3">
                {active.pillars.map((pillar) => (
                  <li
                    key={pillar}
                    className="flex items-start gap-3 text-sm text-silkIvory/95 font-light leading-relaxed"
                  >
                    <Check className="w-4 h-4 text-nudeEmber shrink-0 mt-0.5" />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[24px] bg-burgundyDeep/45 border border-nudeEmber/30 p-6 space-y-2">
              <div className="flex items-center gap-2 text-nudeEmber">
                <Sparkles className="w-4 h-4" />
                <span className="text-[10px] uppercase tracking-[0.22em] font-semibold">
                  Foco em 60 a 90 dias
                </span>
              </div>
              <p className="font-serif italic text-lg sm:text-xl text-silkIvory leading-snug">
                {active.outcome90d}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
