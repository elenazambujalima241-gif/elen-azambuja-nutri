import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  MessageCircle,
} from 'lucide-react';
import { CircularSealEA, MonogramEA } from '@/components/Monogram';
import {
  BioShareButton,
  BioSpecialtiesAccordion,
} from '@/components/BioSpecialtiesAccordion';
import { Reveal } from '@/components/MotionPrimitives';
import {
  INSTAGRAM_HANDLE,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from '@/lib/brand';

export const metadata: Metadata = {
  title: 'Elen Azambuja — Nutricionista | Saúde da Mulher',
  description:
    'Agende sua consulta nutricional em Saúde da Mulher. Endometriose, Lipedema, SOP e Ciclo Menstrual.',
  openGraph: {
    title: 'Elen Azambuja — Nutricionista | Saúde da Mulher',
    description:
      'Nutrição feminina baseada em evidências para viver sem dor. Endometriose, Lipedema, SOP e Ciclo Menstrual.',
    images: ['/images/elen-burgundy.jpg'],
    type: 'website',
  },
};

export default function InstagramBioPage() {
  const whatsappConsultUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Olá, Elen! Vim pelo link da bio do Instagram e gostaria de saber como funciona e agendar minha consulta nutricional.',
  )}`;
  const instagramUrl = `https://instagram.com/${INSTAGRAM_HANDLE.replace('@', '')}`;

  return (
    <div className="min-h-screen bg-paper-editorial text-burgundy selection:bg-nudeEmber/40 selection:text-burgundy">
      <div className="w-full border-b border-silkIvory/90 glass-ivory sticky top-0 z-30">
        <div className="max-w-[520px] mx-auto px-5 py-3 flex items-center justify-between text-[9.5px] uppercase tracking-[0.26em] text-sagebound font-medium">
          <span>Elen Azambuja</span>
          <span>Saúde da Mulher</span>
        </div>
      </div>

      <main className="max-w-[520px] mx-auto px-4 sm:px-5 pt-5 pb-12 space-y-5">
        {/* 1. CAPA DIRETA COM FOTO REAL */}
        <section
          aria-label="Apresentação Elen Azambuja"
          className="animate-hero-1 group relative rounded-[28px] overflow-hidden shadow-luxury border border-burgundy/10 bg-burgundyDeep"
        >
          <div className="relative min-h-[460px] sm:min-h-[500px] flex flex-col justify-between">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/elen-burgundy.jpg"
              alt="Elen Azambuja — Nutricionista especialista em Saúde da Mulher"
              className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(42,18,18,0.72) 0%, rgba(42,18,18,0.12) 24%, rgba(42,18,18,0.20) 44%, rgba(42,18,18,0.85) 58%, rgba(42,18,18,0.97) 76%, rgba(42,18,18,0.99) 100%)',
              }}
            />

            <div className="relative z-10 flex items-center justify-between gap-2 px-5 pt-5">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-full bg-oliveBrand/90 backdrop-blur-sm border border-silkIvory/30 flex items-center justify-center p-1.5 shadow-soft shrink-0">
                  <MonogramEA
                    stroke="#F4F1EA"
                    className="w-full h-full"
                    strokeWidth={2.2}
                  />
                </div>
                <div className="leading-none min-w-0">
                  <span className="font-display text-[13.5px] sm:text-base tracking-[0.13em] text-silkIvory block whitespace-nowrap">
                    ELEN AZAMBUJA
                  </span>
                  <span className="text-[8.5px] uppercase tracking-[0.24em] text-nudeEmber block mt-1">
                    Nutricionista
                  </span>
                </div>
              </div>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[9.5px] tracking-[0.08em] text-silkIvory/90 hover:text-nudeEmber transition glass-burgundy px-2.5 py-1.5 rounded-full border border-silkIvory/20 shrink-0 whitespace-nowrap"
              >
                {INSTAGRAM_HANDLE}
              </a>
            </div>

            <div className="relative z-10 px-6 pb-7 pt-48 sm:pt-52 space-y-2.5">
              <p className="text-[10px] uppercase tracking-[0.28em] text-nudeEmber font-semibold">
                Nutrição Clínica Feminina
              </p>
              <h1 className="font-display text-[32px] sm:text-[38px] leading-[1.06] text-silkIvory">
                Nutrição feminina{' '}
                <span className="font-serif italic font-light text-nudeEmber block sm:inline">
                  para viver sem dor.
                </span>
              </h1>
              <p className="text-xs sm:text-[13.5px] text-silkIvory/88 leading-relaxed font-light">
                Endometriose, Lipedema, SOP e Ciclo Menstrual • Online &amp;
                Presencial.
              </p>
            </div>
          </div>
        </section>

        {/* 2. DUAS AÇÕES DIRETAS E LIMPAS */}
        <section aria-label="Acesso rápido" className="space-y-3">
          <a
            id="bio-cta-whatsapp"
            href={whatsappConsultUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="animate-hero-2 btn-luxury group block rounded-[22px] bg-satin-burgundy text-silkIvory px-6 py-4.5 shadow-luxury border border-blushed/35"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-2xl bg-silkIvory/12 border border-silkIvory/20 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5 text-nudeEmber" />
                </div>
                <div className="min-w-0">
                  <span className="text-[9px] uppercase tracking-[0.24em] text-nudeEmber font-medium block">
                    WhatsApp Oficial
                  </span>
                  <span className="font-display text-xl text-silkIvory block mt-0.5 leading-tight">
                    Agendar Minha Consulta
                  </span>
                </div>
              </div>
              <div className="w-9 h-9 rounded-full bg-silkIvory/14 flex items-center justify-center shrink-0 group-hover:bg-silkIvory group-hover:text-burgundy transition-colors">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
          </a>

          <Link
            id="bio-cta-site"
            href="/"
            className="animate-hero-3 card-luxury group block rounded-[22px] bg-creamCard text-burgundy px-6 py-4 shadow-soft border border-silkIvory"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-2xl bg-paperIvory border border-silkIvory flex items-center justify-center shrink-0">
                  <Globe className="w-4 h-4 text-blushed" />
                </div>
                <div className="min-w-0">
                  <span className="text-[9px] uppercase tracking-[0.24em] text-sagebound font-medium block">
                    Site Oficial
                  </span>
                  <span className="font-display text-lg text-burgundy block mt-0.5 leading-tight">
                    Conhecer o Acompanhamento
                  </span>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-blushed shrink-0 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        </section>

        {/* 3. ESPECIALIDADES INTERATIVAS */}
        <Reveal>
          <section
            aria-labelledby="bio-specialties-heading"
            className="pt-2 space-y-3"
          >
            <div className="px-1 flex items-end justify-between gap-4">
              <h2
                id="bio-specialties-heading"
                className="font-display text-2xl text-burgundy leading-tight"
              >
                Como posso{' '}
                <span className="font-serif italic text-blushed">
                  te ajudar
                </span>
              </h2>
              <span className="text-[9.5px] uppercase tracking-[0.2em] text-feathers pb-0.5">
                Toque para ler
              </span>
            </div>

            <BioSpecialtiesAccordion />
          </section>
        </Reveal>

        {/* 4. RODAPÉ ENXUTO */}
        <Reveal delayMs={80}>
          <footer className="rounded-[26px] bg-creamCard border border-silkIvory px-6 py-7 text-center shadow-soft space-y-4">
            <div className="flex justify-center">
              <div className="animate-spin-slow">
                <CircularSealEA
                  color="#42201F"
                  className="w-24 h-24"
                  idSuffix="bio-footer"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-paperIvory border border-silkIvory text-[10px] uppercase tracking-[0.16em] text-burgundy hover:border-nudeEmber transition"
              >
                <span>{INSTAGRAM_HANDLE}</span>
              </a>
              <a
                href={whatsappConsultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-paperIvory border border-silkIvory text-[10px] uppercase tracking-[0.16em] text-burgundy hover:border-nudeEmber transition"
              >
                <MessageCircle className="w-3 h-3 text-oliveBrand" />
                <span>{WHATSAPP_DISPLAY}</span>
              </a>
            </div>

            <div>
              <BioShareButton />
            </div>

            <div className="pt-3 border-t border-silkIvory text-[10px] uppercase tracking-[0.2em] text-feathers">
              © Elen Azambuja • Nutricionista
            </div>
          </footer>
        </Reveal>
      </main>
    </div>
  );
}
