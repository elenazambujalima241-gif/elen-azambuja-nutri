import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ArrowDown,
  ArrowUpRight,
  MessageCircle,
} from 'lucide-react';
import {
  CircularSealEA,
  MonogramEA,
  OfficialLogoEA,
} from '@/components/Monogram';
import {
  EditorialMarquee,
  FloatingActionDock,
  Reveal,
  ScrollProgressBar,
} from '@/components/MotionPrimitives';
import { SpecialtyShowcase } from '@/components/SpecialtyShowcase';
import { AppExperienceShowcase } from '@/components/AppExperienceShowcase';
import { LandingFaq } from '@/components/LandingFaq';
import {
  INSTAGRAM_HANDLE,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from '@/lib/brand';

export const metadata: Metadata = {
  title: 'Elen Azambuja — Nutricionista Especialista em Saúde da Mulher',
  description:
    'Acompanhamento nutricional individualizado para Endometriose, Lipedema, SOP e Ciclo Menstrual. Sem terrorismo nutricional. Agende sua consulta.',
  openGraph: {
    title: 'Elen Azambuja — Nutricionista | Saúde da Mulher',
    description:
      'Sentir dor, inchaço e cansaço todo mês não precisa ser a sua rotina. Nutrição feminina estratégica baseada em evidências.',
    images: ['/images/elen-burgundy.jpg'],
    type: 'website',
  },
};

const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Agendamento & Link Pré-Consulta',
    desc: 'Você reserva seu horário pelo WhatsApp e recebe um link exclusivo para responder antes do encontro.',
  },
  {
    step: '02',
    title: 'Consulta & Exames Funcionais',
    desc: 'Escuta clínica sem pressa e leitura funcional dos seus exames para entender a causa real dos sintomas.',
  },
  {
    step: '03',
    title: 'Plano Real & App Exclusivo',
    desc: 'Cardápio possível no dia a dia com trocas em 1 toque, suplementação e biblioteca VIP no seu celular.',
  },
];

const ELEN_PILLARS = [
  'Olhar Funcional de Exames',
  'Zero Terrorismo Nutricional',
  'Escuta Sem Julgamentos',
];

export default function LandingPage() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Olá, Elen! Vim pelo seu site e gostaria de saber mais sobre a consulta nutricional em Saúde da Mulher.',
  )}`;
  const instagramUrl = `https://instagram.com/${INSTAGRAM_HANDLE.replace('@', '')}`;

  return (
    <div className="min-h-screen bg-paper-editorial text-burgundy flex flex-col selection:bg-nudeEmber/40 selection:text-burgundy">
      <ScrollProgressBar />

      {/* ==================== HEADER LIMPO E DIRETO ==================== */}
      <header className="sticky top-0 z-40 glass-ivory border-b border-silkIvory/90">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <div className="w-10 h-10 rounded-full bg-oliveBrand flex items-center justify-center p-2 shadow-soft transition-transform duration-500 group-hover:scale-105">
              <MonogramEA
                stroke="#F4F1EA"
                className="w-full h-full"
                strokeWidth={2.3}
              />
            </div>
            <div className="leading-none">
              <span className="font-display text-lg sm:text-xl tracking-[0.16em] text-burgundy block whitespace-nowrap">
                ELEN AZAMBUJA
              </span>
              <span className="text-[8.5px] uppercase tracking-[0.26em] text-sagebound font-medium mt-1 block whitespace-nowrap">
                Nutricionista • Saúde da Mulher
              </span>
            </div>
          </Link>

          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-7 text-[10.5px] font-medium uppercase tracking-[0.18em] text-sagebound"
          >
            <a
              href="#especialidades"
              className="whitespace-nowrap hover:text-burgundy transition"
            >
              Especialidades
            </a>
            <a
              href="#como-funciona"
              className="whitespace-nowrap hover:text-burgundy transition"
            >
              Como Funciona
            </a>
            <a
              href="#sobre"
              className="whitespace-nowrap hover:text-burgundy transition"
            >
              Sobre
            </a>
            <a
              href="#duvidas"
              className="whitespace-nowrap hover:text-burgundy transition"
            >
              Dúvidas
            </a>
          </nav>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-luxury px-5 py-2.5 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[10px] font-semibold uppercase tracking-[0.18em] inline-flex items-center gap-1.5 whitespace-nowrap shadow-soft shrink-0"
          >
            <span>Agendar Consulta</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* ==================== DOBRA 1: HERO EDITORIAL RESPIRADO ==================== */}
        <section className="relative overflow-hidden">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 sm:pt-14 sm:pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
                <p className="animate-hero-1 text-[10.5px] uppercase tracking-[0.28em] text-blushed font-semibold">
                  Nutrição Clínica • Saúde da Mulher
                </p>

                <h1 className="animate-hero-2 font-display text-4xl sm:text-5xl lg:text-[60px] text-burgundy leading-[1.04]">
                  Sentir dor, inchaço e cansaço todo mês{' '}
                  <span className="font-serif italic font-light text-blushed block sm:inline">
                    não precisa ser a sua rotina.
                  </span>
                </h1>

                <p className="animate-hero-3 text-base sm:text-lg text-oliveDeep/90 font-light leading-relaxed max-w-xl">
                  Acompanhamento individualizado em{' '}
                  <strong className="font-medium text-burgundy">
                    Endometriose, Lipedema, SOP e Ciclo Menstrual
                  </strong>{' '}
                  — com ciência, rotina real e zero terrorismo nutricional.
                </p>

                <div className="animate-hero-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                  <a
                    id="hero-cta-whatsapp"
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-luxury px-8 py-4 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[11px] font-semibold uppercase tracking-[0.2em] inline-flex items-center justify-center gap-2.5 shadow-luxury"
                  >
                    <MessageCircle className="w-4 h-4 text-nudeEmber" />
                    <span>Agendar Minha Consulta</span>
                  </a>
                  <a
                    id="hero-cta-como-funciona"
                    href="#como-funciona"
                    className="btn-luxury px-7 py-4 rounded-full bg-creamCard hover:bg-silkIvory border border-nudeEmber text-burgundy text-[11px] font-semibold uppercase tracking-[0.2em] inline-flex items-center justify-center gap-2"
                  >
                    <span>Como Funciona</span>
                    <ArrowDown className="w-4 h-4 text-blushed" />
                  </a>
                </div>

                <div className="animate-hero-4 pt-5 border-t border-silkIvory flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.18em] text-sagebound font-medium">
                  <span>Online &amp; Presencial</span>
                  <span aria-hidden="true" className="text-nudeEmber">•</span>
                  <span>Leitura Funcional de Exames</span>
                  <span aria-hidden="true" className="text-nudeEmber">•</span>
                  <span>App Exclusivo Incluso</span>
                </div>
              </div>

              <div className="lg:col-span-5 order-1 lg:order-2 animate-hero-2">
                <div className="relative group">
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute -inset-2.5 rounded-[36px] border border-nudeEmber/45 translate-x-2 translate-y-2 pointer-events-none transition-transform duration-700 group-hover:translate-x-3 group-hover:translate-y-3"
                  />
                  <div className="relative rounded-[30px] overflow-hidden shadow-luxury border border-silkIvory bg-silkIvory aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/5]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/elen-burgundy.jpg"
                      alt="Elen Azambuja — Nutricionista especialista em Saúde da Mulher"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div
                      className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(42,18,18,0) 0%, rgba(42,18,18,0.85) 100%)',
                      }}
                    />
                    <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3 text-silkIvory">
                      <div>
                        <p className="font-display text-xl tracking-[0.08em] leading-none">
                          ELEN AZAMBUJA
                        </p>
                        <p className="text-[9.5px] uppercase tracking-[0.24em] text-nudeEmber mt-1.5">
                          Nutricionista • {INSTAGRAM_HANDLE}
                        </p>
                      </div>
                      <div className="w-9 h-9 rounded-full bg-oliveBrand/90 border border-silkIvory/30 flex items-center justify-center p-2 shrink-0">
                        <MonogramEA
                          stroke="#F4F1EA"
                          className="w-full h-full"
                          strokeWidth={2.2}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <EditorialMarquee />
        </section>

        {/* ==================== DOBRA 2: ESPECIALIDADES INTERATIVAS ==================== */}
        <section
          id="especialidades"
          className="py-16 sm:py-24 border-b border-silkIvory"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-9">
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <span className="text-[10.5px] uppercase tracking-[0.26em] text-blushed font-semibold block">
                  Áreas de Atuação
                </span>
                <h2 className="font-display text-3xl sm:text-5xl text-burgundy leading-[1.08]">
                  Como posso{' '}
                  <span className="font-serif italic text-blushed">
                    ajudar você
                  </span>
                </h2>
              </div>
              <p className="text-sm text-oliveDeep/85 font-light max-w-sm">
                Toque na área que mais faz sentido para a sua rotina atual.
              </p>
            </Reveal>

            <Reveal delayMs={80}>
              <SpecialtyShowcase />
            </Reveal>
          </div>
        </section>

        {/* ==================== DOBRA 3: COMO FUNCIONA + PRÉVIA INTERATIVA ==================== */}
        <section
          id="como-funciona"
          className="bg-silkIvory/40 py-16 sm:py-24 border-b border-silkIvory"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <Reveal direction="left" className="lg:col-span-5">
                <div className="group rounded-[30px] overflow-hidden shadow-luxury border border-silkIvory bg-creamCard aspect-[4/3] lg:aspect-[4/5]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/elen-sofa.jpg"
                    alt="Elen Azambuja em consultório acolhedor"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </Reveal>

              <div className="lg:col-span-7 space-y-7">
                <Reveal className="space-y-2.5">
                  <span className="text-[10.5px] uppercase tracking-[0.26em] text-sagebound font-semibold block">
                    Jornada da Paciente
                  </span>
                  <h2 className="font-display text-3xl sm:text-5xl text-burgundy leading-[1.08]">
                    Simples, organizado e{' '}
                    <span className="font-serif italic text-blushed">
                      feito para a vida real
                    </span>
                  </h2>
                </Reveal>

                <ol className="space-y-4">
                  {JOURNEY_STEPS.map((item, idx) => (
                    <Reveal key={item.step} delayMs={idx * 80}>
                      <li className="card-luxury rounded-[22px] bg-creamCard border border-silkIvory p-5 shadow-soft flex items-start gap-4">
                        <span className="w-10 h-10 rounded-full bg-paperIvory border border-nudeEmber/70 flex items-center justify-center font-serif italic text-base text-burgundy shrink-0">
                          {item.step}
                        </span>
                        <div>
                          <h3 className="font-display text-xl text-burgundy leading-snug">
                            {item.title}
                          </h3>
                          <p className="text-sm text-oliveDeep/85 font-light leading-relaxed mt-1">
                            {item.desc}
                          </p>
                        </div>
                      </li>
                    </Reveal>
                  ))}
                </ol>
              </div>
            </div>

            <Reveal delayMs={80} className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <span className="text-[10.5px] uppercase tracking-[0.26em] text-oliveBrand font-semibold">
                  O que está incluso no seu acompanhamento
                </span>
                <span className="text-xs text-feathers">
                  Clique nas abas para explorar
                </span>
              </div>
              <AppExperienceShowcase />
            </Reveal>
          </div>
        </section>

        {/* ==================== DOBRA 4: SOBRE A ELEN ==================== */}
        <section
          id="sobre"
          className="bg-olive-editorial text-silkIvory py-16 sm:py-24 overflow-hidden"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <Reveal
                direction="left"
                className="lg:col-span-7 space-y-6 order-2 lg:order-1"
              >
                <span className="text-[10.5px] uppercase tracking-[0.28em] text-nudeEmber font-medium block">
                  Sobre a Nutricionista
                </span>
                <h2 className="font-display text-3xl sm:text-5xl text-silkIvory leading-[1.06]">
                  Prazer, eu sou{' '}
                  <span className="font-serif italic text-nudeEmber">
                    Elen Azambuja
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-silkIvory/88 font-light leading-relaxed max-w-xl">
                  Sou nutricionista dedicada à{' '}
                  <strong className="font-medium text-silkIvory">
                    Saúde da Mulher
                  </strong>
                  . Meu foco é traduzir a ciência clínica em uma alimentação
                  leve, prazerosa e possível — para que você alivie dores e
                  inflamação sem viver presa a dietas restritivas.
                </p>

                <div className="flex flex-wrap gap-2.5 pt-1">
                  {ELEN_PILLARS.map((pillar) => (
                    <span
                      key={pillar}
                      className="px-4 py-2 rounded-full bg-silkIvory/10 border border-silkIvory/18 text-xs text-silkIvory font-light"
                    >
                      {pillar}
                    </span>
                  ))}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-6">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-luxury px-7 py-3.5 rounded-full bg-silkIvory hover:bg-paperIvory text-burgundy text-[11px] font-semibold uppercase tracking-[0.2em] inline-flex items-center gap-2 shadow-soft"
                  >
                    <span>Falar com a Elen</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <div className="hidden sm:block animate-spin-slow">
                    <CircularSealEA
                      color="#E9E5DE"
                      className="w-22 h-22"
                      idSuffix="about-elen"
                    />
                  </div>
                </div>
              </Reveal>

              <Reveal
                direction="right"
                delayMs={80}
                className="lg:col-span-5 order-1 lg:order-2"
              >
                <div className="group rounded-[30px] overflow-hidden shadow-luxury border border-silkIvory/20 aspect-[4/3] lg:aspect-[4/5]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/elen-chair.jpg"
                    alt="Elen Azambuja sorrindo em poltrona de couro"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ==================== DOBRA 5: DÚVIDAS & CHAMADA FINAL ==================== */}
        <section id="duvidas" className="py-16 sm:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            <div className="max-w-3xl mx-auto space-y-8">
              <Reveal className="text-center space-y-2">
                <span className="text-[10.5px] uppercase tracking-[0.26em] text-sagebound font-semibold block">
                  Principais Dúvidas
                </span>
                <h2 className="font-display text-3xl sm:text-5xl text-burgundy leading-[1.08]">
                  Antes de{' '}
                  <span className="font-serif italic text-blushed">
                    agendar
                  </span>
                </h2>
              </Reveal>

              <Reveal delayMs={60}>
                <LandingFaq />
              </Reveal>
            </div>

            <Reveal direction="scale">
              <div className="group rounded-[32px] bg-satin-burgundy text-silkIvory overflow-hidden shadow-luxury">
                <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
                  <div className="lg:col-span-7 p-8 sm:p-12 space-y-5">
                    <span className="text-[10px] uppercase tracking-[0.28em] text-nudeEmber font-medium block">
                      Próximo Passo
                    </span>
                    <h2 className="font-display text-3xl sm:text-5xl text-silkIvory leading-[1.06]">
                      Pronta para viver com{' '}
                      <span className="font-serif italic text-nudeEmber">
                        mais leveza e menos dor?
                      </span>
                    </h2>
                    <p className="text-sm sm:text-base text-silkIvory/85 font-light leading-relaxed max-w-lg">
                      Chame no WhatsApp para escolher seu horário. Depois de
                      agendar, você recebe o seu link exclusivo de preparação
                      pré-consulta.
                    </p>
                    <div className="pt-2">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-luxury px-8 py-4 rounded-full bg-silkIvory hover:bg-paperIvory text-burgundy text-[11px] font-semibold uppercase tracking-[0.2em] inline-flex items-center justify-center gap-2 shadow-soft"
                      >
                        <MessageCircle className="w-4 h-4 text-oliveBrand" />
                        <span>Agendar Minha Consulta</span>
                      </a>
                    </div>
                  </div>

                  <div className="lg:col-span-5 h-68 sm:h-88 lg:h-full overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/elen-white-suit.jpg"
                      alt="Nutricionista Elen Azambuja"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ==================== RODAPÉ LIMPO ==================== */}
      <footer className="bg-creamCard border-t border-silkIvory py-10 pb-24 sm:pb-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <OfficialLogoEA
            fg="#42201F"
            muted="#7C7358"
            subtitle="NUTRICIONISTA • SAÚDE DA MULHER"
            className="w-44 h-auto"
          />

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-paperIvory border border-silkIvory text-[11px] uppercase tracking-[0.18em] text-burgundy hover:border-nudeEmber transition"
            >
              {INSTAGRAM_HANDLE}
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-paperIvory border border-silkIvory text-[11px] uppercase tracking-[0.18em] text-burgundy hover:border-nudeEmber transition"
            >
              WhatsApp {WHATSAPP_DISPLAY}
            </a>
          </div>

          <p className="text-[11px] text-feathers text-center md:text-right">
            © Elen Azambuja • Saúde da Mulher
          </p>
        </div>
      </footer>

      <FloatingActionDock />
    </div>
  );
}
