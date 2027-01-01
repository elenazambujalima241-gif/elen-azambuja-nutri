import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ClipboardList,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Utensils,
  X,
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
import { PreConsultWizard } from '@/components/PreConsultWizard';
import { LandingFaq } from '@/components/LandingFaq';
import {
  INSTAGRAM_HANDLE,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from '@/lib/brand';

export const metadata: Metadata = {
  title: 'Elen Azambuja — Nutricionista Especialista em Saúde da Mulher',
  description:
    'Acompanhamento nutricional clínico e individualizado para Endometriose, Lipedema, SOP e Ciclo Menstrual. Sem terrorismo nutricional. Preencha sua anamnese pré-consulta.',
  openGraph: {
    title: 'Elen Azambuja — Nutricionista | Saúde da Mulher',
    description:
      'Sentir dor, inchaço e cansaço todo mês não precisa ser a sua rotina. Nutrição feminina estratégica baseada em evidências.',
    images: ['/images/elen-burgundy.jpg'],
    type: 'website',
  },
};

const PAIN_SIGNS = [
  {
    number: '01',
    title: 'Cólicas que travam a sua agenda',
    desc: 'Você organiza compromissos em volta da menstruação e sente que analgésicos já não dão conta das dores pélvicas.',
  },
  {
    number: '02',
    title: 'Barriga que termina o dia estufada',
    desc: 'Gases, digestão pesada e aquela sensação incômoda de inflamação intestinal que piora a partir das 18h.',
  },
  {
    number: '03',
    title: 'Pernas pesadas, sensíveis e inchadas',
    desc: 'Dor ao toque, hematomas fáceis e retenção que não responde a dietas genéricas nem a treinos exaustivos.',
  },
  {
    number: '04',
    title: 'Cansaço constante e doce às 16h',
    desc: 'Sono pesado após o almoço, queda de cabelo, oscilação de humor e energia que despenca no meio da tarde.',
  },
  {
    number: '05',
    title: 'Exames “normais”, mas você se sente mal',
    desc: 'Você já ouviu que “está tudo bem nos exames”, mas sabe que viver cansada e inflamada não é normal.',
  },
  {
    number: '06',
    title: 'Exaustão de dietas restritivas',
    desc: 'Você não aguenta mais listas de alimentos proibidos que geram culpa e são impossíveis de manter na vida real.',
  },
];

const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Anamnese Pré-Consulta (em 5 passos aqui na página)',
    desc: 'Antes do nosso encontro, você responde com calma sobre ciclo, sintomas, intestino e rotina. Eu estudo o seu caso antes de começarmos.',
  },
  {
    step: '02',
    title: 'Consulta Clínica Profunda (Online ou Presencial)',
    desc: 'Escuta sem pressa e sem julgamentos. Investigamos a causa raiz dos seus sintomas e fazemos a leitura funcional dos seus exames.',
  },
  {
    step: '03',
    title: 'Plano Alimentar Real & Suplementação Sob Medida',
    desc: 'Cardápio desenhado para os seus horários, preferências e orçamento — com substituições práticas e foco em modulação inflamatória.',
  },
  {
    step: '04',
    title: 'App Exclusivo de Acompanhamento no Dia a Dia',
    desc: 'Após a consulta, você recebe acesso privado ao seu aplicativo com cardápio em 1 toque, lista de compras automática, diário de sintomas e biblioteca VIP.',
  },
];

const COMPARISON_OLD = [
  'Folha de dieta engessada que não respeita sua rotina nem seu orçamento',
  'Proibições extremas que geram culpa e fazem você desistir em duas semanas',
  'Olhar voltado apenas para o número da balança e contagem obsessiva de calorias',
  'Exames olhados por cima, ignorando sinais claros de fadiga e inflamação',
  'Você sai da consulta sozinha, cheia de dúvidas no supermercado e no restaurante',
];

const COMPARISON_ELEN = [
  'Estratégia clínica construída para a sua fisiologia e para a sua rotina real',
  'Nutrição acolhedora e baseada em ciência, sem terrorismo nutricional',
  'Evolução medida por sinais reais: menos dor, menos inchaço, mais sono e energia',
  'Leitura funcional detalhada comparando laboratório vs. faixa ideal feminina',
  'Acompanhamento contínuo com app exclusivo, trocas em 1 toque e guias práticos',
];

export default function LandingPage() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Olá, Elen! Vim pelo seu site e gostaria de saber mais sobre a consulta nutricional em Saúde da Mulher.',
  )}`;
  const instagramUrl = `https://instagram.com/${INSTAGRAM_HANDLE.replace('@', '')}`;

  return (
    <div className="min-h-screen bg-paper-editorial text-burgundy flex flex-col selection:bg-nudeEmber/40 selection:text-burgundy">
      <ScrollProgressBar />

      {/* ==================== HEADER EDITORIAL MINIMALISTA (ZERO LOGINS) ==================== */}
      <header className="sticky top-0 z-40 glass-ivory border-b border-silkIvory/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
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
            className="hidden lg:flex items-center gap-5 xl:gap-7 text-[10.5px] font-medium uppercase tracking-[0.18em] text-sagebound"
          >
            <a
              href="#sinais"
              className="whitespace-nowrap hover:text-burgundy transition"
            >
              Para Quem É
            </a>
            <a
              href="#especialidades"
              className="whitespace-nowrap hover:text-burgundy transition"
            >
              Especialidades
            </a>
            <a
              href="#metodo"
              className="whitespace-nowrap hover:text-burgundy transition"
            >
              O Método
            </a>
            <a
              href="#sobre"
              className="whitespace-nowrap hover:text-burgundy transition"
            >
              Sobre a Elen
            </a>
            <a
              href="#duvidas"
              className="whitespace-nowrap hover:text-burgundy transition"
            >
              Dúvidas
            </a>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="#pre-consulta"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-nudeEmber text-burgundy hover:bg-silkIvory/80 text-[10px] font-semibold uppercase tracking-[0.18em] whitespace-nowrap transition"
            >
              <ClipboardList className="w-3.5 h-3.5 text-blushed" />
              <span>Pré-Consulta</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-luxury px-4 sm:px-5 py-2.5 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[10px] font-semibold uppercase tracking-[0.18em] inline-flex items-center gap-1.5 whitespace-nowrap shadow-soft"
            >
              <span>Agendar</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* ==================== DOBRA 1: HERO EDITORIAL COM COREOGRAFIA DE ENTRADA ==================== */}
        <section className="relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Coluna Copy */}
              <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
                <p className="animate-hero-1 text-[10.5px] uppercase tracking-[0.28em] text-blushed font-semibold">
                  Nutrição Clínica Especializada • Saúde da Mulher
                </p>

                <h1 className="animate-hero-2 font-display text-4xl sm:text-5xl lg:text-[64px] text-burgundy leading-[1.03] tracking-[0.01em]">
                  Sentir dor, inchaço e cansaço todo mês{' '}
                  <span className="font-serif italic font-light text-blushed block sm:inline">
                    não precisa ser a sua rotina.
                  </span>
                </h1>

                <p className="animate-hero-3 text-base sm:text-lg text-oliveDeep/90 font-light leading-relaxed max-w-2xl">
                  Acompanhamento nutricional individualizado para mulheres com{' '}
                  <strong className="font-medium text-burgundy">
                    Endometriose, Lipedema, SOP e alterações do Ciclo Menstrual
                  </strong>{' '}
                  — unindo ciência clínica, leitura funcional de exames e uma
                  alimentação possível para a sua vida real, sem terrorismo
                  nutricional.
                </p>

                <div className="animate-hero-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                  <a
                    id="hero-cta-preconsulta"
                    href="#pre-consulta"
                    className="btn-luxury px-7 py-4 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[11px] font-semibold uppercase tracking-[0.2em] inline-flex items-center justify-center gap-2.5 shadow-luxury"
                  >
                    <span>Preencher Anamnese Pré-Consulta</span>
                    <ArrowDown className="w-4 h-4" />
                  </a>
                  <a
                    id="hero-cta-whatsapp"
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-luxury px-7 py-4 rounded-full bg-creamCard hover:bg-silkIvory border border-nudeEmber text-burgundy text-[11px] font-semibold uppercase tracking-[0.2em] inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4 text-oliveBrand" />
                    <span>Agendar pelo WhatsApp</span>
                  </a>
                </div>

                {/* Faixa de Autoridade e Clareza */}
                <div className="animate-hero-4 pt-7 border-t border-silkIvory grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <span className="text-[9.5px] uppercase tracking-[0.22em] text-sagebound font-semibold block">
                      Modalidade
                    </span>
                    <p className="font-display text-lg text-burgundy mt-0.5">
                      Online &amp; Presencial
                    </p>
                  </div>
                  <div>
                    <span className="text-[9.5px] uppercase tracking-[0.22em] text-sagebound font-semibold block">
                      Filosofia Clínica
                    </span>
                    <p className="font-display text-lg text-burgundy mt-0.5">
                      Zero Terrorismo Nutricional
                    </p>
                  </div>
                  <div>
                    <span className="text-[9.5px] uppercase tracking-[0.22em] text-sagebound font-semibold block">
                      Suporte Real
                    </span>
                    <p className="font-display text-lg text-burgundy mt-0.5">
                      App Exclusivo da Paciente
                    </p>
                  </div>
                </div>
              </div>

              {/* Coluna Retrato Editorial — Moldura Arquitetônica + Cartão Flutuante */}
              <div className="lg:col-span-5 order-1 lg:order-2 animate-hero-2">
                <div className="relative group">
                  {/* Borda arquitetônica deslocada sutil (profundidade editorial) */}
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute -inset-2.5 rounded-[38px] border border-nudeEmber/45 translate-x-2 translate-y-2 pointer-events-none transition-transform duration-700 group-hover:translate-x-3 group-hover:translate-y-3"
                  />

                  <div className="relative rounded-[32px] overflow-hidden shadow-luxury border border-silkIvory bg-silkIvory aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/5]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/elen-burgundy.jpg"
                      alt="Elen Azambuja — Nutricionista especialista em Saúde da Mulher vestindo terno burgundy"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div
                      className="absolute inset-x-0 bottom-0 h-36 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(42,18,18,0) 0%, rgba(42,18,18,0.86) 100%)',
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
                      <div className="w-10 h-10 rounded-full bg-oliveBrand/90 border border-silkIvory/30 flex items-center justify-center p-2 shrink-0">
                        <MonogramEA
                          stroke="#F4F1EA"
                          className="w-full h-full"
                          strokeWidth={2.2}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Cartão editorial flutuante suave (desktop) */}
                  <div className="hidden lg:flex animate-float-gentle absolute -left-8 top-10 glass-ivory border border-nudeEmber/50 rounded-2xl px-4 py-3 shadow-luxury items-center gap-3 max-w-[230px]">
                    <div className="w-9 h-9 rounded-xl bg-burgundy text-silkIvory flex items-center justify-center shrink-0">
                      <Sparkles className="w-4 h-4 text-nudeEmber" />
                    </div>
                    <div className="leading-tight">
                      <span className="text-[9px] uppercase tracking-[0.2em] text-blushed font-semibold block">
                        Atenção Individual
                      </span>
                      <span className="font-display text-sm text-burgundy">
                        Análise Pré-Consulta Inclusa
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Faixa Editorial Contínua Animada */}
          <EditorialMarquee />
        </section>

        {/* ==================== DOBRA 2: IDENTIFICAÇÃO DE DORES (CARDS COM ELEVAÇÃO) ==================== */}
        <section
          id="sinais"
          className="bg-silkIvory/45 border-b border-silkIvory py-18 sm:py-26"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <Reveal className="max-w-3xl space-y-3">
              <span className="text-[10.5px] uppercase tracking-[0.26em] text-sagebound font-semibold block">
                Escuta Clínica Real
              </span>
              <h2 className="font-display text-3xl sm:text-5xl text-burgundy leading-[1.08]">
                Você se reconhece em{' '}
                <span className="font-serif italic text-blushed">
                  algum desses sinais?
                </span>
              </h2>
              <p className="text-sm sm:text-base text-oliveDeep/90 font-light leading-relaxed">
                Muitas mulheres chegam ao consultório acreditando que sentir dor
                no ciclo, viver estufada ou acordar sem energia faz parte de ser
                mulher. Não faz.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {PAIN_SIGNS.map((item, idx) => (
                <Reveal key={item.number} delayMs={idx * 70}>
                  <article className="card-luxury h-full rounded-[26px] bg-creamCard border border-silkIvory p-6 sm:p-7 shadow-soft space-y-3.5 group">
                    <div className="flex items-center justify-between">
                      <span className="font-serif italic text-2xl text-blushed">
                        {item.number}
                      </span>
                      <span className="h-[1px] w-10 bg-silkIvory group-hover:w-16 group-hover:bg-blushed/50 transition-all duration-500" />
                    </div>
                    <h3 className="font-display text-xl sm:text-[22px] text-burgundy leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-oliveDeep/85 font-light leading-relaxed">
                      {item.desc}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal delayMs={120}>
              <div className="rounded-[28px] bg-creamCard border border-nudeEmber/45 px-6 sm:px-10 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-soft">
                <p className="font-serif italic text-2xl sm:text-[28px] text-burgundy leading-snug max-w-2xl">
                  &ldquo;O seu corpo não está contra você — ele está pedindo uma
                  estratégia pensada para a fisiologia feminina.&rdquo;
                </p>
                <a
                  href="#pre-consulta"
                  className="btn-luxury px-6 py-3.5 rounded-full bg-oliveBrand hover:bg-oliveDeep text-silkIvory text-[10.5px] font-semibold uppercase tracking-[0.2em] inline-flex items-center gap-2 shrink-0 shadow-soft"
                >
                  <span>Contar Meu Caso</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ==================== DOBRA 3: VITRINE INTERATIVA DE ESPECIALIDADES ==================== */}
        <section
          id="especialidades"
          className="py-18 sm:py-26 border-b border-silkIvory"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <span className="text-[10.5px] uppercase tracking-[0.26em] text-blushed font-semibold block">
                  Áreas de Especialização
                </span>
                <h2 className="font-display text-3xl sm:text-5xl text-burgundy leading-[1.08]">
                  Nutrição direcionada para{' '}
                  <span className="font-serif italic text-blushed">
                    a saúde da mulher
                  </span>
                </h2>
              </div>
              <p className="text-sm sm:text-base text-oliveDeep/85 font-light max-w-md leading-relaxed">
                Selecione abaixo a área que mais conversa com a sua rotina para
                ver como estruturamos a conduta clínica.
              </p>
            </Reveal>

            <Reveal delayMs={100}>
              <SpecialtyShowcase />
            </Reveal>
          </div>
        </section>

        {/* ==================== DOBRA 4: EXPERIÊNCIA INTERATIVA DO MÉTODO & APP ==================== */}
        <section
          id="metodo"
          className="bg-silkIvory/40 py-18 sm:py-26 border-b border-silkIvory"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <Reveal className="max-w-3xl space-y-3">
              <span className="text-[10.5px] uppercase tracking-[0.26em] text-oliveBrand font-semibold block">
                Por Dentro do Acompanhamento
              </span>
              <h2 className="font-display text-3xl sm:text-5xl text-burgundy leading-[1.08]">
                Veja na prática como{' '}
                <span className="font-serif italic text-blushed">
                  cuidamos de cada detalhe
                </span>
              </h2>
              <p className="text-sm sm:text-base text-oliveDeep/90 font-light leading-relaxed">
                Além da consulta clínica profunda, você recebe acesso ao
                aplicativo exclusivo da clínica com ferramentas reais para o
                dia a dia. Explore os 3 pilares interativos abaixo:
              </p>
            </Reveal>

            <Reveal delayMs={120}>
              <AppExperienceShowcase />
            </Reveal>
          </div>
        </section>

        {/* ==================== DOBRA 5: JORNADA PASSO A PASSO (FOTO NO SOFÁ CREME) ==================== */}
        <section
          id="como-funciona"
          className="py-18 sm:py-26 border-b border-silkIvory"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <Reveal direction="left" className="lg:col-span-5 space-y-5">
                <div className="group rounded-[32px] overflow-hidden shadow-luxury border border-silkIvory bg-creamCard aspect-[4/3] lg:aspect-[4/5]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/elen-sofa.jpg"
                    alt="Elen Azambuja em ambiente acolhedor de consultório"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="card-luxury rounded-[24px] bg-creamCard border border-silkIvory p-5 flex items-center gap-4 shadow-soft">
                  <div className="w-11 h-11 rounded-2xl bg-oliveBrand/12 flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5 text-oliveBrand" />
                  </div>
                  <div>
                    <p className="font-display text-lg text-burgundy leading-tight">
                      Acompanhamento de Ponta a Ponta
                    </p>
                    <p className="text-xs text-oliveDeep/85 font-light mt-0.5">
                      Do estudo pré-consulta até o suporte contínuo no seu
                      aplicativo exclusivo.
                    </p>
                  </div>
                </div>
              </Reveal>

              <div className="lg:col-span-7 space-y-8">
                <Reveal className="space-y-3">
                  <span className="text-[10.5px] uppercase tracking-[0.26em] text-sagebound font-semibold block">
                    Jornada da Paciente
                  </span>
                  <h2 className="font-display text-3xl sm:text-5xl text-burgundy leading-[1.08]">
                    Como funciona o seu{' '}
                    <span className="font-serif italic text-blushed">
                      passo a passo
                    </span>
                  </h2>
                  <p className="text-sm sm:text-base text-oliveDeep/90 font-light leading-relaxed">
                    Um processo claro, acolhedor e organizado — para você nunca
                    sair da consulta perdida sobre o que comer na segunda-feira.
                  </p>
                </Reveal>

                <ol className="relative space-y-4">
                  {JOURNEY_STEPS.map((item, idx) => (
                    <Reveal key={item.step} delayMs={idx * 90}>
                      <li className="card-luxury rounded-[24px] bg-creamCard border border-silkIvory p-5 sm:p-6 shadow-soft flex items-start gap-4 sm:gap-5">
                        <span className="w-11 h-11 rounded-full bg-paperIvory border border-nudeEmber/70 flex items-center justify-center font-serif italic text-lg text-burgundy shrink-0">
                          {item.step}
                        </span>
                        <div className="space-y-1">
                          <h3 className="font-display text-xl sm:text-2xl text-burgundy leading-snug">
                            {item.title}
                          </h3>
                          <p className="text-sm text-oliveDeep/85 font-light leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </li>
                    </Reveal>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== DOBRA 6: COMPARATIVO — SEM TERRORISMO ==================== */}
        <section className="bg-silkIvory/40 py-18 sm:py-26 border-b border-silkIvory">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <Reveal className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-[10.5px] uppercase tracking-[0.26em] text-blushed font-semibold block">
                O Diferencial do Método
              </span>
              <h2 className="font-display text-3xl sm:text-5xl text-burgundy leading-[1.08]">
                Por que este acompanhamento é{' '}
                <span className="font-serif italic text-blushed">
                  diferente de uma dieta comum
                </span>
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Reveal direction="left">
                <div className="h-full rounded-[28px] bg-paperIvory border border-silkIvory p-7 sm:p-9 space-y-5">
                  <span className="text-[10px] uppercase tracking-[0.24em] text-sagebound font-semibold block">
                    O que não funciona a longo prazo
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl text-burgundy/80">
                    Dietas Genéricas &amp; Restritivas
                  </h3>
                  <ul className="space-y-3.5">
                    {COMPARISON_OLD.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-oliveDeep/80 font-light leading-relaxed"
                      >
                        <X className="w-4 h-4 text-roseBare shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal direction="right" delayMs={100}>
                <div className="card-luxury h-full rounded-[28px] bg-creamCard border-2 border-oliveBrand/30 p-7 sm:p-9 shadow-luxury space-y-5">
                  <span className="text-[10px] uppercase tracking-[0.24em] text-oliveBrand font-semibold block">
                    Método Elen Azambuja
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl text-burgundy">
                    Nutrição Clínica Estratégica Feminina
                  </h3>
                  <ul className="space-y-3.5">
                    {COMPARISON_ELEN.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-burgundy font-normal leading-relaxed"
                      >
                        <Check className="w-4 h-4 text-oliveBrand shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ==================== DOBRA 7: SOBRE A ELEN + SELO GIRANDO SUAVEMENTE ==================== */}
        <section
          id="sobre"
          className="bg-olive-editorial text-silkIvory py-18 sm:py-26 overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <Reveal
                direction="left"
                className="lg:col-span-7 space-y-6 order-2 lg:order-1"
              >
                <span className="text-[10.5px] uppercase tracking-[0.28em] text-nudeEmber font-medium block">
                  Quem Vai Cuidar de Você
                </span>
                <h2 className="font-display text-3xl sm:text-5xl text-silkIvory leading-[1.06]">
                  Prazer, eu sou{' '}
                  <span className="font-serif italic text-nudeEmber">
                    Elen Azambuja
                  </span>
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-silkIvory/88 font-light leading-relaxed">
                  <p>
                    Sou nutricionista dedicada à{' '}
                    <strong className="font-medium text-silkIvory">
                      Saúde da Mulher
                    </strong>
                    , com foco clínico em modulação inflamatória, endometriose,
                    lipedema, síndrome dos ovários policísticos (SOP) e ciclo
                    menstrual.
                  </p>
                  <p>
                    Acredito em uma nutrição que acolhe em vez de punir. Meu
                    compromisso é traduzir a ciência mais atual em escolhas
                    simples que caibam na sua rotina — para que você recupere
                    leveza, disposição e autonomia para comer bem sem medo e sem
                    culpa.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="rounded-2xl bg-silkIvory/8 border border-silkIvory/16 p-4 space-y-1.5 backdrop-blur-sm">
                    <Stethoscope className="w-4 h-4 text-nudeEmber" />
                    <p className="font-display text-lg text-silkIvory">
                      Olhar Funcional
                    </p>
                    <p className="text-xs text-silkIvory/75 font-light">
                      Exames e sintomas analisados juntos, na causa raiz.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-silkIvory/8 border border-silkIvory/16 p-4 space-y-1.5 backdrop-blur-sm">
                    <Utensils className="w-4 h-4 text-nudeEmber" />
                    <p className="font-display text-lg text-silkIvory">
                      Rotina Real
                    </p>
                    <p className="text-xs text-silkIvory/75 font-light">
                      Comida de verdade, prazerosa e possível no dia a dia.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-silkIvory/8 border border-silkIvory/16 p-4 space-y-1.5 backdrop-blur-sm">
                    <ShieldCheck className="w-4 h-4 text-nudeEmber" />
                    <p className="font-display text-lg text-silkIvory">
                      Sigilo &amp; Escuta
                    </p>
                    <p className="text-xs text-silkIvory/75 font-light">
                      Atendimento humano, próximo e sem julgamentos.
                    </p>
                  </div>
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
                      className="w-24 h-24"
                      idSuffix="about-elen"
                    />
                  </div>
                </div>
              </Reveal>

              <Reveal
                direction="right"
                delayMs={100}
                className="lg:col-span-5 order-1 lg:order-2"
              >
                <div className="group rounded-[32px] overflow-hidden shadow-luxury border border-silkIvory/20 aspect-[4/3] lg:aspect-[4/5]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/elen-chair.jpg"
                    alt="Elen Azambuja sorrindo em poltrona de couro com blazer marrom"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ==================== DOBRA 8: ANAMNESE PRÉ-CONSULTA EM 5 PASSOS ==================== */}
        <section
          id="pre-consulta"
          className="py-18 sm:py-26 border-b border-silkIvory scroll-mt-20"
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <Reveal className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-8 space-y-3">
                <span className="text-[10.5px] uppercase tracking-[0.26em] text-blushed font-semibold block">
                  Passo 1 Antes do Seu Atendimento
                </span>
                <h2 className="font-display text-3xl sm:text-5xl text-burgundy leading-[1.08]">
                  Preencha sua{' '}
                  <span className="font-serif italic text-blushed">
                    Anamnese Pré-Consulta
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-oliveDeep/90 font-light leading-relaxed">
                  Responda em <strong>5 passos rápidos</strong> — sem precisar
                  criar conta ou senha. Assim que você enviar, suas informações
                  chegam diretamente e com sigilo para a Elen analisar antes da
                  sua consulta.
                </p>
              </div>
              <div className="md:col-span-4">
                <div className="group rounded-[26px] overflow-hidden border border-silkIvory shadow-soft aspect-[4/3]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/elen-curtains.jpg"
                    alt="Elen Azambuja pronta para analisar sua anamnese pré-consulta"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={100}>
              <PreConsultWizard />
            </Reveal>
          </div>
        </section>

        {/* ==================== DOBRA 9: PERGUNTAS FREQUENTES ==================== */}
        <section
          id="duvidas"
          className="bg-silkIvory/40 py-18 sm:py-26 border-b border-silkIvory"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <Reveal className="text-center space-y-3">
              <span className="text-[10.5px] uppercase tracking-[0.26em] text-sagebound font-semibold block">
                Transparência &amp; Segurança
              </span>
              <h2 className="font-display text-3xl sm:text-5xl text-burgundy leading-[1.08]">
                Perguntas{' '}
                <span className="font-serif italic text-blushed">
                  Frequentes
                </span>
              </h2>
            </Reveal>

            <Reveal delayMs={80}>
              <LandingFaq />
            </Reveal>
          </div>
        </section>

        {/* ==================== DOBRA 10: CHAMADA FINAL CINEMATOGRÁFICA ==================== */}
        <section className="py-18 sm:py-26">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal direction="scale">
              <div className="group rounded-[34px] bg-satin-burgundy text-silkIvory overflow-hidden shadow-luxury">
                <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
                  <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 space-y-6">
                    <span className="text-[10px] uppercase tracking-[0.28em] text-nudeEmber font-medium block">
                      Próximo Passo
                    </span>
                    <h2 className="font-display text-3xl sm:text-5xl text-silkIvory leading-[1.06]">
                      Pronta para cuidar do seu corpo{' '}
                      <span className="font-serif italic text-nudeEmber">
                        com estratégia e leveza?
                      </span>
                    </h2>
                    <p className="text-sm sm:text-base text-silkIvory/85 font-light leading-relaxed max-w-xl">
                      Tire suas dúvidas pelo WhatsApp ou já envie sua anamnese
                      pré-consulta aqui mesmo na página. Será um prazer cuidar
                      da sua saúde.
                    </p>
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-luxury px-7 py-4 rounded-full bg-silkIvory hover:bg-paperIvory text-burgundy text-[11px] font-semibold uppercase tracking-[0.2em] inline-flex items-center justify-center gap-2 shadow-soft"
                      >
                        <MessageCircle className="w-4 h-4 text-oliveBrand" />
                        <span>Agendar no WhatsApp</span>
                      </a>
                      <a
                        href="#pre-consulta"
                        className="px-7 py-4 rounded-full border border-nudeEmber/60 hover:bg-silkIvory/10 text-silkIvory text-[11px] font-semibold uppercase tracking-[0.2em] inline-flex items-center justify-center gap-2 transition"
                      >
                        <span>Preencher Pré-Consulta</span>
                      </a>
                    </div>
                  </div>

                  <div className="lg:col-span-5 h-72 sm:h-96 lg:h-full overflow-hidden">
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

      {/* ==================== RODAPÉ EDITORIAL LIMPO (ZERO LOGINS) ==================== */}
      <footer className="bg-creamCard border-t border-silkIvory py-12 pb-24 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <OfficialLogoEA
              fg="#42201F"
              muted="#7C7358"
              subtitle="NUTRICIONISTA • SAÚDE DA MULHER"
              className="w-48 h-auto"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-full bg-paperIvory border border-silkIvory text-[11px] uppercase tracking-[0.18em] text-burgundy hover:border-nudeEmber transition"
            >
              {INSTAGRAM_HANDLE}
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-full bg-paperIvory border border-silkIvory text-[11px] uppercase tracking-[0.18em] text-burgundy hover:border-nudeEmber transition"
            >
              WhatsApp {WHATSAPP_DISPLAY}
            </a>
          </div>

          <p className="text-[11px] text-feathers text-center md:text-right">
            © Elen Azambuja • Nutrição Clínica em Saúde da Mulher.
            <br />
            Todos os direitos reservados.
          </p>
        </div>
      </footer>

      <FloatingActionDock />
    </div>
  );
}
