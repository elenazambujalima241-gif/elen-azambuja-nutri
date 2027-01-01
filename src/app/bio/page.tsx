import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ArrowRight,
  ArrowUpRight,
  ClipboardList,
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
    'Agende sua consulta ou preencha a anamnese pré-consulta. Nutrição clínica para Endometriose, Lipedema, SOP e Ciclo Menstrual.',
  openGraph: {
    title: 'Elen Azambuja — Nutricionista | Saúde da Mulher',
    description:
      'Nutrição feminina baseada em evidências para viver sem dor. Endometriose, Lipedema, SOP e Ciclo Menstrual.',
    images: ['/images/elen-burgundy.jpg'],
    type: 'website',
  },
};

const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Anamnese Pré-Consulta em 5 Passos',
    desc: 'Você responde antes do encontro (sem precisar de senha) para eu chegar conhecendo seu ciclo, rotina e sintomas.',
  },
  {
    step: '02',
    title: 'Consulta Clínica & Estratégia Real',
    desc: 'Escuta profunda, leitura funcional de exames e plano alimentar feito para sua vida — sem terrorismo nutricional.',
  },
  {
    step: '03',
    title: 'Acompanhamento com App Exclusivo',
    desc: 'Cardápio com trocas em 1 toque, suplementação, diário de sintomas e biblioteca VIP entregues após a consulta.',
  },
];

export default function InstagramBioPage() {
  const whatsappConsultUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Olá, Elen! Vim pelo link da bio do Instagram e gostaria de saber como funciona e agendar minha consulta nutricional.',
  )}`;
  const instagramUrl = `https://instagram.com/${INSTAGRAM_HANDLE.replace('@', '')}`;

  return (
    <div className="min-h-screen bg-paper-editorial text-burgundy selection:bg-nudeEmber/40 selection:text-burgundy">
      <div className="w-full border-b border-silkIvory/90 glass-ivory sticky top-0 z-30">
        <div className="max-w-[540px] mx-auto px-5 py-3 flex items-center justify-between text-[9.5px] uppercase tracking-[0.26em] text-sagebound font-medium">
          <span>Elen Azambuja</span>
          <span>Saúde da Mulher</span>
        </div>
      </div>

      <main className="max-w-[540px] mx-auto px-4 sm:px-5 pt-5 pb-14 space-y-6">
        {/* 1. CAPA EDITORIAL HERO COM FOTO REAL + CONTRASTE REFORÇADO */}
        <section
          aria-label="Apresentação Elen Azambuja"
          className="animate-hero-1 group relative rounded-[30px] overflow-hidden shadow-luxury border border-burgundy/10 bg-burgundyDeep"
        >
          <div className="relative min-h-[500px] sm:min-h-[540px] flex flex-col justify-between">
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
                  'linear-gradient(180deg, rgba(42,18,18,0.72) 0%, rgba(42,18,18,0.12) 24%, rgba(42,18,18,0.20) 42%, rgba(42,18,18,0.84) 56%, rgba(42,18,18,0.96) 72%, rgba(42,18,18,0.99) 100%)',
              }}
            />

            <div className="relative z-10 flex items-center justify-between gap-2 px-5 sm:px-6 pt-5 sm:pt-6">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-10 h-10 rounded-full bg-oliveBrand/90 backdrop-blur-sm border border-silkIvory/30 flex items-center justify-center p-2 shadow-soft shrink-0">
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

            <div className="relative z-10 px-6 pb-7 pt-52 sm:pt-56 space-y-3.5">
              <p className="inline-block text-[10px] uppercase tracking-[0.28em] text-nudeEmber font-semibold">
                Nutrição Clínica Feminina
              </p>
              <h1 className="font-display text-[34px] sm:text-[40px] leading-[1.06] text-silkIvory tracking-[0.02em]">
                Nutrição feminina{' '}
                <span className="font-serif italic font-light text-nudeEmber block sm:inline">
                  para viver sem dor.
                </span>
              </h1>
              <p className="text-[13.5px] sm:text-sm text-silkIvory/88 leading-relaxed font-light max-w-md">
                Acompanhamento estratégico e acolhedor em{' '}
                <strong className="font-medium text-silkIvory">
                  Endometriose, Lipedema, SOP e Ciclo Menstrual
                </strong>{' '}
                — com ciência, autonomia e sem terrorismo nutricional.
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] uppercase tracking-[0.22em] text-nudeEmber/90">
                <span>Online &amp; Presencial</span>
                <span aria-hidden="true">•</span>
                <span>Protocolo Individualizado</span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. BOTÕES DE AÇÃO PRINCIPAIS COM MICRO-ANIMAÇÕES (ZERO LOGINS) */}
        <section aria-label="Acesso rápido" className="space-y-3">
          <a
            id="bio-cta-whatsapp"
            href={whatsappConsultUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="animate-hero-2 btn-luxury group block rounded-[24px] bg-satin-burgundy text-silkIvory px-6 py-5 shadow-luxury border border-blushed/35"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-12 h-12 rounded-2xl bg-silkIvory/12 border border-silkIvory/20 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5 text-nudeEmber" />
                </div>
                <div className="min-w-0">
                  <span className="text-[9.5px] uppercase tracking-[0.25em] text-nudeEmber font-medium block">
                    Agenda &amp; Informações • WhatsApp
                  </span>
                  <span className="font-display text-xl sm:text-[22px] tracking-[0.04em] text-silkIvory block mt-0.5 leading-tight">
                    Agendar Minha Consulta
                  </span>
                  <span className="text-xs text-silkIvory/75 font-light block mt-0.5">
                    Tire dúvidas e garanta seu horário comigo
                  </span>
                </div>
              </div>
              <div className="w-9 h-9 rounded-full bg-silkIvory/14 flex items-center justify-center shrink-0 group-hover:bg-silkIvory group-hover:text-burgundy transition-colors">
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>
          </a>

          <Link
            id="bio-cta-anamnese"
            href="/anamnese"
            className="animate-hero-3 btn-luxury group block rounded-[24px] bg-olive-editorial text-silkIvory px-6 py-4.5 shadow-soft border border-oliveBrand/40"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-11 h-11 rounded-2xl bg-silkIvory/12 border border-silkIvory/20 flex items-center justify-center shrink-0">
                  <ClipboardList className="w-5 h-5 text-silkIvory" />
                </div>
                <div className="min-w-0">
                  <span className="text-[9.5px] uppercase tracking-[0.24em] text-nudeEmber font-medium block">
                    Formulário em 5 Passos
                  </span>
                  <span className="font-display text-lg sm:text-xl tracking-[0.03em] text-silkIvory block mt-0.5 leading-tight">
                    Preencher Anamnese Pré-Consulta
                  </span>
                  <span className="text-xs text-silkIvory/80 font-light block mt-0.5">
                    Acesso direto sem senha • Enviada com sigilo para a Elen
                  </span>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-nudeEmber shrink-0 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>

          <Link
            id="bio-cta-site"
            href="/"
            className="animate-hero-4 card-luxury group block rounded-[24px] bg-creamCard text-burgundy px-6 py-4.5 shadow-soft border border-silkIvory"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-11 h-11 rounded-2xl bg-paperIvory border border-silkIvory flex items-center justify-center shrink-0">
                  <Globe className="w-5 h-5 text-blushed" />
                </div>
                <div className="min-w-0">
                  <span className="text-[9.5px] uppercase tracking-[0.24em] text-sagebound font-medium block">
                    Site Oficial &amp; Método Completo
                  </span>
                  <span className="font-display text-lg sm:text-xl tracking-[0.03em] text-burgundy block mt-0.5 leading-tight">
                    Conhecer o Acompanhamento Completo
                  </span>
                  <span className="text-xs text-oliveDeep/85 font-light block mt-0.5">
                    Veja demonstração de exames, especialidades e dúvidas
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
            className="pt-3 space-y-3.5"
          >
            <div className="px-1 flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.26em] text-sagebound font-medium">
                  Áreas de Atuação
                </p>
                <h2
                  id="bio-specialties-heading"
                  className="font-display text-2xl sm:text-[26px] text-burgundy leading-tight mt-1"
                >
                  Como posso{' '}
                  <span className="font-serif italic text-blushed">
                    te ajudar
                  </span>
                </h2>
              </div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-feathers pb-1">
                Toque para ler
              </span>
            </div>

            <BioSpecialtiesAccordion />
          </section>
        </Reveal>

        {/* 4. COMO FUNCIONA */}
        <Reveal delayMs={80}>
          <section
            aria-labelledby="bio-journey-heading"
            className="rounded-[26px] bg-silkIvory/55 border border-silkIvory px-6 py-6 space-y-5"
          >
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-sagebound font-medium">
                Jornada da Paciente
              </p>
              <h2
                id="bio-journey-heading"
                className="font-display text-2xl text-burgundy leading-tight mt-1"
              >
                Acompanhamento pensado{' '}
                <span className="font-serif italic text-blushed">
                  para a rotina real
                </span>
              </h2>
            </div>

            <ol className="space-y-4">
              {JOURNEY_STEPS.map((item) => (
                <li key={item.step} className="flex items-start gap-4">
                  <span className="w-8 h-8 rounded-full bg-paperIvory border border-nudeEmber/60 flex items-center justify-center font-serif italic text-sm text-burgundy shrink-0 mt-0.5">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-display text-[17px] text-burgundy leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-oliveDeep/90 font-light leading-relaxed mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </Reveal>

        {/* 5. RODAPÉ EDITORIAL COM SELO CIRCULAR GIRANDO SUAVEMENTE */}
        <Reveal delayMs={100}>
          <footer className="rounded-[28px] bg-creamCard border border-silkIvory px-6 py-8 text-center shadow-soft space-y-5">
            <div className="flex justify-center">
              <div className="animate-spin-slow">
                <CircularSealEA
                  color="#42201F"
                  className="w-28 h-28"
                  idSuffix="bio-footer"
                />
              </div>
            </div>

            <blockquote className="font-serif italic text-xl sm:text-[22px] text-burgundy leading-snug max-w-sm mx-auto">
              &ldquo;Cuidar da sua saúde não precisa ser sobre restrição — é
              sobre estratégia, equilíbrio e viver sem dor.&rdquo;
            </blockquote>

            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-paperIvory border border-silkIvory text-[10.5px] uppercase tracking-[0.18em] text-burgundy hover:border-nudeEmber transition"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-3.5 h-3.5 text-blushed"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>{INSTAGRAM_HANDLE}</span>
              </a>
              <a
                href={whatsappConsultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-paperIvory border border-silkIvory text-[10.5px] uppercase tracking-[0.18em] text-burgundy hover:border-nudeEmber transition"
              >
                <MessageCircle className="w-3.5 h-3.5 text-oliveBrand" />
                <span>{WHATSAPP_DISPLAY}</span>
              </a>
            </div>

            <div className="pt-1">
              <BioShareButton />
            </div>

            <div className="pt-4 border-t border-silkIvory text-[10px] uppercase tracking-[0.2em] text-feathers">
              © Elen Azambuja • Nutricionista
            </div>
          </footer>
        </Reveal>
      </main>
    </div>
  );
}
