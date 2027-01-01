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
    title: 'Cólicas que travam a sua rotina',
    desc: 'Você organiza compromissos em volta da menstruação e sente que analgésicos já não dão conta das dores pélvicas.',
  },
  {
    number: '02',
    title: 'Barriga que acorda reta e termina o dia estufada',
    desc: 'Gases, digestão pesada e aquela sensação incômoda de inflamação intestinal que piora a partir das 18h.',
  },
  {
    number: '03',
    title: 'Pernas pesadas, sensíveis e inchadas',
    desc: 'Dor ao toque, hematomas fáceis e retenção que não responde a dietas genéricas nem a treinos exaustivos.',
  },
  {
    number: '04',
    title: 'Cansaço constante e urgência por doce às 16h',
    desc: 'Sono após o almoço, queda de cabelo, oscilação de humor e energia que despenca no meio da tarde.',
  },
  {
    number: '05',
    title: 'Exames “normais”, mas você continua se sentindo mal',
    desc: 'Você já ouviu que “está tudo bem nos exames”, mas sabe que viver cansada e inflamada não é normal.',
  },
  {
    number: '06',
    title: 'Exaustão de dietas restritivas e efeito sanfona',
    desc: 'Você não aguenta mais listas de alimentos proibidos que geram culpa e são impossíveis de manter na vida real.',
  },
];

const SPECIALTIES = [
  {
    code: '01',
    title: 'Endometriose',
    subtitle: 'Modulação Inflamatória & Dor',
    desc: 'A alimentação atua diretamente nas vias inflamatórias e no equilíbrio estrogênico. Trabalhamos com estratégias baseadas em evidências para reduzir cólicas, distensão abdominal e fadiga.',
    highlights: [
      'Redução de gatilhos inflamatórios sem extremismos',
      'Suporte intestinal e modulação hormonal natural',
      'Protocolo de nutrientes e chás para dias de crise',
    ],
    surface: 'bg-satin-burgundy text-silkIvory',
    accent: 'text-nudeEmber',
    bulletColor: 'text-nudeEmber',
  },
  {
    code: '02',
    title: 'Lipedema',
    subtitle: 'Conforto, Leveza & Alívio',
    desc: 'Tratar o lipedema não é apenas sobre estética — é sobre viver sem dor, diminuir o peso nas pernas e controlar o edema crônico com uma alimentação anti-inflamatória possível.',
    highlights: [
      'Estratégia anti-inflamatória focada em dor e edema',
      'Melhora da circulação linfática e microcirculação',
      'Autonomia alimentar fora de casa e em eventos',
    ],
    surface: 'bg-olive-editorial text-silkIvory',
    accent: 'text-nudeEmber',
    bulletColor: 'text-nudeEmber',
  },
  {
    code: '03',
    title: 'SOP & Resistência à Insulina',
    subtitle: 'Equilíbrio Hormonal & Metabólico',
    desc: 'Controle glicêmico inteligente que devolve previsibilidade ao ciclo, estabiliza a energia durante o dia e reduz acne, queda capilar e compulsão por doces sem terrorismo nutricional.',
    highlights: [
      'Combinações inteligentes de refeições (sem cortar carboidratos)',
      'Leitura funcional de insulina, ferritina e tireoide',
      'Suplementação direcionada para ovulação e disposição',
    ],
    surface: 'bg-creamCard text-burgundy border border-silkIvory',
    accent: 'text-blushed',
    bulletColor: 'text-oliveBrand',
  },
  {
    code: '04',
    title: 'Ciclo Menstrual, TPM & Intestino',
    subtitle: '4 Fases Hormonais & Microbiota',
    desc: 'Seu corpo não funciona igual os 28 dias do mês. Ajustamos sua nutrição às fases menstrual, folicular, ovulatória e lútea enquanto cuidamos da saúde intestinal.',
    highlights: [
      'Bússola alimentar para cada fase do ciclo feminino',
      'Manejo de enxaqueca menstrual, retenção e irritabilidade',
      'Reequilíbrio intestinal para desinchar de verdade',
    ],
    surface: 'bg-blushed-editorial text-silkIvory',
    accent: 'text-nudeEmber',
    bulletColor: 'text-nudeEmber',
  },
];

const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Anamnese Pré-Consulta (aqui na página)',
    desc: 'Antes do nosso encontro, você preenche um questionário em 5 passos rápidos. Eu estudo seu histórico, ciclo, intestino e rotina antecipadamente.',
  },
  {
    step: '02',
    title: 'Consulta Clínica Profunda (Online ou Presencial)',
    desc: 'Sem pressa e sem julgamentos. Investigamos a causa real dos seus sintomas e fazemos a leitura funcional dos seus exames laboratoriais.',
  },
  {
    step: '03',
    title: 'Plano Alimentar Real & Suplementação Sob Medida',
    desc: 'Um cardápio desenhado para seus horários, gostos e orçamento — com substituições práticas e foco em modulação inflamatória, nunca em punição.',
  },
  {
    step: '04',
    title: 'App Exclusivo de Acompanhamento no Dia a Dia',
    desc: 'Após a consulta, você recebe acesso privado ao seu app com plano alimentar interativo, lista de compras automática, diário de sintomas e biblioteca VIP.',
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
    <div className="min-h-screen bg-paperIvory text-burgundy flex flex-col selection:bg-nudeEmber/40 selection:text-burgundy">
      {/* ==================== HEADER EDITORIAL LIMPO (ZERO LOGINS) ==================== */}
      <header className="sticky top-0 z-40 bg-paperIvory/92 backdrop-blur-md border-b border-silkIvory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 rounded-full bg-oliveBrand flex items-center justify-center p-2 shadow-soft">
              <MonogramEA
                stroke="#F4F1EA"
                className="w-full h-full"
                strokeWidth={2.3}
              />
            </div>
            <div className="leading-none">
              <span className="font-display text-lg sm:text-xl tracking-[0.16em] text-burgundy block">
                ELEN AZAMBUJA
              </span>
              <span className="text-[8.5px] uppercase tracking-[0.28em] text-sagebound font-medium mt-1 block">
                Nutricionista • Saúde da Mulher
              </span>
            </div>
          </Link>

          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-7 text-[11px] font-medium uppercase tracking-[0.18em] text-sagebound"
          >
            <a href="#sinais" className="hover:text-burgundy transition">
              Para Quem É
            </a>
            <a href="#especialidades" className="hover:text-burgundy transition">
              Especialidades
            </a>
            <a href="#como-funciona" className="hover:text-burgundy transition">
              Como Funciona
            </a>
            <a href="#sobre" className="hover:text-burgundy transition">
              Sobre a Elen
            </a>
            <a href="#duvidas" className="hover:text-burgundy transition">
              Dúvidas
            </a>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="#pre-consulta"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-nudeEmber text-burgundy hover:bg-silkIvory/80 text-[10.5px] font-semibold uppercase tracking-[0.18em] transition"
            >
              <ClipboardList className="w-3.5 h-3.5 text-blushed" />
              <span>Pré-Consulta</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 sm:px-5 py-2.5 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[10.5px] font-semibold uppercase tracking-[0.18em] inline-flex items-center gap-1.5 transition shadow-soft"
            >
              <span>Agendar</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* ==================== DOBRA 1: HERO EDITORIAL COM FOTO REAL ==================== */}
        <section className="relative overflow-hidden border-b border-silkIvory">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-22">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Coluna Copy */}
              <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
                <p className="text-[10.5px] uppercase tracking-[0.28em] text-blushed font-semibold">
                  Nutrição Clínica Especializada • Saúde da Mulher
                </p>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[62px] text-burgundy leading-[1.04] tracking-[0.01em]">
                  Sentir dor, inchaço e cansaço todo mês{' '}
                  <span className="font-serif italic font-light text-blushed block sm:inline">
                    não precisa ser a sua rotina.
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-oliveDeep/90 font-light leading-relaxed max-w-2xl">
                  Acompanhamento nutricional individualizado para mulheres com{' '}
                  <strong className="font-medium text-burgundy">
                    Endometriose, Lipedema, SOP e alterações do Ciclo Menstrual
                  </strong>{' '}
                  — unindo ciência clínica, leitura funcional de exames e uma
                  alimentação possível para a sua vida real, sem terrorismo
                  nutricional.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                  <a
                    id="hero-cta-preconsulta"
                    href="#pre-consulta"
                    className="px-7 py-4 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[11px] font-semibold uppercase tracking-[0.2em] inline-flex items-center justify-center gap-2.5 transition shadow-luxury"
                  >
                    <span>Preencher Anamnese Pré-Consulta</span>
                    <ArrowDown className="w-4 h-4" />
                  </a>
                  <a
                    id="hero-cta-whatsapp"
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-7 py-4 rounded-full bg-creamCard hover:bg-silkIvory border border-nudeEmber text-burgundy text-[11px] font-semibold uppercase tracking-[0.2em] inline-flex items-center justify-center gap-2 transition"
                  >
                    <MessageCircle className="w-4 h-4 text-oliveBrand" />
                    <span>Agendar pelo WhatsApp</span>
                  </a>
                </div>

                {/* Faixa de Autoridade e Clareza */}
                <div className="pt-6 border-t border-silkIvory grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-sagebound font-semibold block">
                      Modalidade
                    </span>
                    <p className="font-display text-lg text-burgundy mt-0.5">
                      Online &amp; Presencial
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-sagebound font-semibold block">
                      Filosofia Clínica
                    </span>
                    <p className="font-display text-lg text-burgundy mt-0.5">
                      Zero Terrorismo Nutricional
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-sagebound font-semibold block">
                      Suporte Real
                    </span>
                    <p className="font-display text-lg text-burgundy mt-0.5">
                      App Exclusivo da Paciente
                    </p>
                  </div>
                </div>
              </div>

              {/* Coluna Retrato Editorial — Terno Burgundy Oficial */}
              <div className="lg:col-span-5 order-1 lg:order-2">
                <div className="relative rounded-[32px] overflow-hidden shadow-luxury border border-silkIvory bg-silkIvory aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/5]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/elen-burgundy.jpg"
                    alt="Elen Azambuja — Nutricionista especialista em Saúde da Mulher vestindo terno burgundy"
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(42,18,18,0) 0%, rgba(42,18,18,0.82) 100%)',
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
              </div>
            </div>
          </div>
        </section>

        {/* ==================== DOBRA 2: IDENTIFICAÇÃO DE DORES ==================== */}
        <section id="sinais" className="bg-silkIvory/45 border-b border-silkIvory py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="max-w-3xl space-y-3">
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
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {PAIN_SIGNS.map((item) => (
                <article
                  key={item.number}
                  className="rounded-[24px] bg-creamCard border border-silkIvory p-6 sm:p-7 shadow-soft space-y-3"
                >
                  <span className="font-serif italic text-xl text-blushed block">
                    {item.number}
                  </span>
                  <h3 className="font-display text-xl sm:text-[22px] text-burgundy leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-oliveDeep/85 font-light leading-relaxed">
                    {item.desc}
                  </p>
                </article>
              ))}
            </div>

            <div className="rounded-[26px] bg-creamCard border border-nudeEmber/40 px-6 sm:px-10 py-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 shadow-soft">
              <p className="font-serif italic text-2xl sm:text-[26px] text-burgundy leading-snug max-w-2xl">
                &ldquo;O seu corpo não está contra você — ele está pedindo uma
                estratégia pensada para a fisiologia feminina.&rdquo;
              </p>
              <a
                href="#pre-consulta"
                className="px-6 py-3.5 rounded-full bg-oliveBrand hover:bg-oliveDeep text-silkIvory text-[10.5px] font-semibold uppercase tracking-[0.2em] inline-flex items-center gap-2 shrink-0 transition"
              >
                <span>Contar Meu Caso</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* ==================== DOBRA 3: ESPECIALIDADES CLÍNICAS ==================== */}
        <section id="especialidades" className="py-16 sm:py-24 border-b border-silkIvory">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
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
                Cada diagnóstico exige uma condução clínica específica,
                respeitando seus exames, sintomas e fase de vida.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SPECIALTIES.map((spec) => (
                <article
                  key={spec.code}
                  className={`${spec.surface} rounded-[28px] p-7 sm:p-9 shadow-luxury flex flex-col justify-between gap-6`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={`text-[10px] uppercase tracking-[0.26em] font-semibold ${spec.accent}`}
                      >
                        {spec.subtitle}
                      </span>
                      <span
                        className={`font-serif italic text-2xl ${spec.accent}`}
                      >
                        {spec.code}
                      </span>
                    </div>

                    <h3 className="font-display text-3xl sm:text-4xl leading-tight">
                      {spec.title}
                    </h3>

                    <p className="text-sm sm:text-[15px] leading-relaxed font-light opacity-90">
                      {spec.desc}
                    </p>
                  </div>

                  <ul className="space-y-2.5 pt-4 border-t border-current/15">
                    {spec.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2.5 text-xs sm:text-[13.5px] font-light opacity-95"
                      >
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${spec.bulletColor}`}
                        />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== DOBRA 4: COMO FUNCIONA (FOTO NO SOFÁ CREME) ==================== */}
        <section
          id="como-funciona"
          className="bg-silkIvory/40 py-16 sm:py-24 border-b border-silkIvory"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Foto Real no Sofá Creme */}
              <div className="lg:col-span-5 space-y-5">
                <div className="rounded-[30px] overflow-hidden shadow-luxury border border-silkIvory bg-creamCard aspect-[4/3] lg:aspect-[4/5]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/elen-sofa.jpg"
                    alt="Elen Azambuja em ambiente acolhedor de consultório"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="rounded-[22px] bg-creamCard border border-silkIvory p-5 flex items-center gap-4 shadow-soft">
                  <div className="w-11 h-11 rounded-2xl bg-oliveBrand/12 flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5 text-oliveBrand" />
                  </div>
                  <div>
                    <p className="font-display text-lg text-burgundy leading-tight">
                      App Exclusivo Incluso no Acompanhamento
                    </p>
                    <p className="text-xs text-oliveDeep/85 font-light mt-0.5">
                      Cardápio com trocas em 1 toque, suplementação, leitura de
                      exames e biblioteca VIP.
                    </p>
                  </div>
                </div>
              </div>

              {/* 4 Etapas Claras */}
              <div className="lg:col-span-7 space-y-8">
                <div className="space-y-3">
                  <span className="text-[10.5px] uppercase tracking-[0.26em] text-sagebound font-semibold block">
                    Jornada da Paciente
                  </span>
                  <h2 className="font-display text-3xl sm:text-5xl text-burgundy leading-[1.08]">
                    Como funciona o seu{' '}
                    <span className="font-serif italic text-blushed">
                      acompanhamento
                    </span>
                  </h2>
                  <p className="text-sm sm:text-base text-oliveDeep/90 font-light leading-relaxed">
                    Um processo claro, acolhedor e organizado do início ao fim —
                    para você nunca sair da consulta perdida sobre o que comer
                    na segunda-feira.
                  </p>
                </div>

                <ol className="space-y-4">
                  {JOURNEY_STEPS.map((item) => (
                    <li
                      key={item.step}
                      className="rounded-[24px] bg-creamCard border border-silkIvory p-5 sm:p-6 shadow-soft flex items-start gap-4 sm:gap-5"
                    >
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
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== DOBRA 5: COMPARATIVO — SEM TERRORISMO ==================== */}
        <section className="py-16 sm:py-24 border-b border-silkIvory">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-[10.5px] uppercase tracking-[0.26em] text-blushed font-semibold block">
                O Diferencial do Método
              </span>
              <h2 className="font-display text-3xl sm:text-5xl text-burgundy leading-[1.08]">
                Por que este acompanhamento é{' '}
                <span className="font-serif italic text-blushed">
                  diferente de uma dieta comum
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-[28px] bg-silkIvory/55 border border-silkIvory p-7 sm:p-9 space-y-5">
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

              <div className="rounded-[28px] bg-creamCard border-2 border-oliveBrand/25 p-7 sm:p-9 shadow-luxury space-y-5">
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
            </div>
          </div>
        </section>

        {/* ==================== DOBRA 6: SOBRE A ELEN (FOTO NA POLTRONA DE COURO) ==================== */}
        <section
          id="sobre"
          className="bg-olive-editorial text-silkIvory py-16 sm:py-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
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
                  <div className="rounded-2xl bg-silkIvory/8 border border-silkIvory/15 p-4 space-y-1.5">
                    <Stethoscope className="w-4 h-4 text-nudeEmber" />
                    <p className="font-display text-lg text-silkIvory">
                      Olhar Funcional
                    </p>
                    <p className="text-xs text-silkIvory/75 font-light">
                      Exames e sintomas analisados juntos, na causa raiz.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-silkIvory/8 border border-silkIvory/15 p-4 space-y-1.5">
                    <Utensils className="w-4 h-4 text-nudeEmber" />
                    <p className="font-display text-lg text-silkIvory">
                      Rotina Real
                    </p>
                    <p className="text-xs text-silkIvory/75 font-light">
                      Comida de verdade, prazerosa e possível no dia a dia.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-silkIvory/8 border border-silkIvory/15 p-4 space-y-1.5">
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
                    className="px-7 py-3.5 rounded-full bg-silkIvory hover:bg-paperIvory text-burgundy text-[11px] font-semibold uppercase tracking-[0.2em] inline-flex items-center gap-2 transition shadow-soft"
                  >
                    <span>Falar com a Elen</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <CircularSealEA
                    color="#E9E5DE"
                    className="w-24 h-24 hidden sm:block"
                    idSuffix="about-elen"
                  />
                </div>
              </div>

              {/* Retrato Poltrona de Couro */}
              <div className="lg:col-span-5 order-1 lg:order-2">
                <div className="rounded-[30px] overflow-hidden shadow-luxury border border-silkIvory/20 aspect-[4/3] lg:aspect-[4/5]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/elen-chair.jpg"
                    alt="Elen Azambuja sorrindo em poltrona de couro com blazer marrom"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== DOBRA 7: ANAMNESE PRÉ-CONSULTA EM 5 PASSOS ==================== */}
        <section
          id="pre-consulta"
          className="py-16 sm:py-24 border-b border-silkIvory scroll-mt-20"
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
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
                <div className="rounded-[24px] overflow-hidden border border-silkIvory shadow-soft aspect-[4/3]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/elen-curtains.jpg"
                    alt="Elen Azambuja pronta para analisar sua anamnese pré-consulta"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <PreConsultWizard />
          </div>
        </section>

        {/* ==================== DOBRA 8: PERGUNTAS FREQUENTES ==================== */}
        <section
          id="duvidas"
          className="bg-silkIvory/40 py-16 sm:py-24 border-b border-silkIvory"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center space-y-3">
              <span className="text-[10.5px] uppercase tracking-[0.26em] text-sagebound font-semibold block">
                Transparência &amp; Segurança
              </span>
              <h2 className="font-display text-3xl sm:text-5xl text-burgundy leading-[1.08]">
                Perguntas{' '}
                <span className="font-serif italic text-blushed">
                  Frequentes
                </span>
              </h2>
            </div>

            <LandingFaq />
          </div>
        </section>

        {/* ==================== DOBRA 9: CHAMADA FINAL (TERNO OFF-WHITE) ==================== */}
        <section className="py-16 sm:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-[32px] bg-satin-burgundy text-silkIvory overflow-hidden shadow-luxury">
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
                    pré-consulta aqui mesmo na página. Será um prazer cuidar da
                    sua saúde.
                  </p>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-7 py-4 rounded-full bg-silkIvory hover:bg-paperIvory text-burgundy text-[11px] font-semibold uppercase tracking-[0.2em] inline-flex items-center justify-center gap-2 transition shadow-soft"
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

                <div className="lg:col-span-5 h-72 sm:h-96 lg:h-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/elen-white-suit.jpg"
                    alt="Nutricionista Elen Azambuja"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ==================== RODAPÉ EDITORIAL LIMPO (ZERO LINKS DE LOGIN) ==================== */}
      <footer className="bg-creamCard border-t border-silkIvory py-12">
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
    </div>
  );
}
