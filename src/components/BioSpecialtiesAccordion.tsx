'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, Share2 } from 'lucide-react';
import { WHATSAPP_NUMBER } from '@/lib/brand';

interface BioSpecialty {
  id: string;
  code: string;
  title: string;
  focus: string;
  description: string;
  whatsappMessage: string;
}

const BIO_SPECIALTIES: BioSpecialty[] = [
  {
    id: 'endometriose',
    code: '01',
    title: 'Endometriose',
    focus: 'Modulação Inflamatória',
    description:
      'Estratégias nutricionais baseadas em evidências para aliviar dores pélvicas, reduzir o estufamento abdominal e devolver disposição ao longo do seu ciclo — sem restrições extremas.',
    whatsappMessage:
      'Olá, Elen! Vim pelo link da bio do Instagram e gostaria de saber mais sobre o acompanhamento nutricional para Endometriose.',
  },
  {
    id: 'lipedema',
    code: '02',
    title: 'Lipedema',
    focus: 'Conforto & Leveza',
    description:
      'Tratar o lipedema vai muito além da estética: o foco é viver sem dor, reduzir o peso e o inchaço nas pernas e modular o edema crônico com uma rotina alimentar possível.',
    whatsappMessage:
      'Olá, Elen! Vim pelo link da bio do Instagram e gostaria de saber mais sobre o acompanhamento nutricional para Lipedema.',
  },
  {
    id: 'sop',
    code: '03',
    title: 'SOP & Resistência à Insulina',
    focus: 'Equilíbrio Hormonal',
    description:
      'Controle glicêmico inteligente e acolhedor para regular os ciclos menstruais, melhorar a energia no meio da tarde e cuidar da saúde metabólica sem terrorismo nutricional.',
    whatsappMessage:
      'Olá, Elen! Vim pelo link da bio do Instagram e gostaria de saber mais sobre o acompanhamento nutricional para SOP e Equilíbrio Hormonal.',
  },
  {
    id: 'ciclo',
    code: '04',
    title: 'Ciclo Menstrual, TPM & Intestino',
    focus: '4 Fases Hormonais',
    description:
      'Alimentação viva que respeita as fases menstrual, folicular, ovulatória e lútea, cuidando da microbiota intestinal, do sono e do bem-estar feminino de forma contínua.',
    whatsappMessage:
      'Olá, Elen! Vim pelo link da bio do Instagram e gostaria de saber mais sobre o acompanhamento nutricional em Saúde da Mulher e Ciclo Menstrual.',
  },
];

export function BioSpecialtiesAccordion() {
  const [openId, setOpenId] = useState<string>('endometriose');

  return (
    <div className="divide-y divide-silkIvory rounded-[24px] bg-creamCard border border-silkIvory shadow-soft overflow-hidden">
      {BIO_SPECIALTIES.map((item) => {
        const isOpen = openId === item.id;
        const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
          item.whatsappMessage,
        )}`;

        return (
          <div key={item.id} className="transition-colors">
            <button
              type="button"
              id={`bio-specialty-toggle-${item.id}`}
              aria-expanded={isOpen}
              aria-controls={`bio-specialty-panel-${item.id}`}
              onClick={() => setOpenId(isOpen ? '' : item.id)}
              className="w-full px-5 sm:px-6 py-4.5 flex items-center justify-between gap-4 text-left hover:bg-paperIvory/70 transition cursor-pointer"
            >
              <div className="flex items-baseline gap-3.5 min-w-0">
                <span className="font-serif italic text-base text-roseBare shrink-0">
                  {item.code}
                </span>
                <div className="min-w-0">
                  <span className="font-display text-lg sm:text-[19px] text-burgundy block leading-snug">
                    {item.title}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-sagebound font-medium block mt-0.5">
                    {item.focus}
                  </span>
                </div>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-sagebound shrink-0 transition-transform duration-300 ${
                  isOpen ? 'rotate-180 text-burgundy' : ''
                }`}
              />
            </button>

            <div className="accordion-grid" data-open={isOpen ? 'true' : 'false'}>
              <div className="accordion-inner">
                <div
                  id={`bio-specialty-panel-${item.id}`}
                  className="px-5 sm:px-6 pb-5 pt-0.5"
                >
                  <div className="pl-7 sm:pl-8 border-l border-nudeEmber/60 space-y-3.5">
                    <p className="text-[13px] sm:text-sm text-oliveDeep leading-relaxed font-light">
                      {item.description}
                    </p>
                    <a
                      id={`bio-specialty-cta-${item.id}`}
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-medium text-blushed hover:text-burgundy transition group"
                    >
                      <span>Conversar sobre {item.title.split(' &')[0]}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function BioShareButton() {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}/bio`
        : 'https://elen-azambuja-nutri.vercel.app/bio';

    try {
      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({
          title: 'Elen Azambuja — Nutricionista | Saúde da Mulher',
          text: 'Acompanhamento nutricional em Saúde da Mulher (Endometriose, Lipedema, SOP e Ciclo Menstrual).',
          url: shareUrl,
        });
        return;
      }
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2400);
      }
    } catch {
      // Usuário cancelou o compartilhamento nativo
    }
  };

  return (
    <button
      type="button"
      id="bio-share-button"
      onClick={handleShare}
      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-nudeEmber/70 text-[10.5px] uppercase tracking-[0.2em] text-burgundy hover:bg-silkIvory/70 transition cursor-pointer"
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-oliveBrand" />
          <span>Link copiado</span>
        </>
      ) : (
        <>
          <Share2 className="w-3.5 h-3.5 text-blushed" />
          <span>Compartilhar esta página</span>
        </>
      )}
    </button>
  );
}
