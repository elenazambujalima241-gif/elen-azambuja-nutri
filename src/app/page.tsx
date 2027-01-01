import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ClipboardList,
  Droplets,
  HeartPulse,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Utensils,
} from 'lucide-react';
import { MonogramEA, OfficialLogoEA } from '@/components/Monogram';
import {
  INSTAGRAM_HANDLE,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from '@/lib/brand';

const SPECIALTIES = [
  {
    code: '01',
    title: 'Endometriose',
    subtitle: 'Modulação Inflamatória',
    desc: 'Estratégias nutricionais baseadas em evidências para reduzir cólicas incapacitantes, estufamento e fadiga ao longo do ciclo.',
    tone: 'bg-satin-burgundy text-silkIvory',
    accent: 'text-nudeEmber',
  },
  {
    code: '02',
    title: 'Lipedema',
    subtitle: 'Conforto & Leveza',
    desc: 'Tratar o lipedema não é apenas sobre estética — é sobre viver sem dor, reduzir peso nas pernas e modular o edema crônico.',
    tone: 'bg-olive-editorial text-silkIvory',
    accent: 'text-nudeEmber',
  },
  {
    code: '03',
    title: 'SOP & Insulina',
    subtitle: 'Equilíbrio Hormonal',
    desc: 'Controle glicêmico inteligente sem terrorismo nutricional para regular ciclos, energia às 16h e saúde metabólica.',
    tone: 'bg-creamCard text-burgundy border border-silkIvory',
    accent: 'text-blushed',
  },
  {
    code: '04',
    title: 'Ciclo Menstrual',
    subtitle: '4 Fases Hormonais',
    desc: 'Alimentação viva que acompanha as fases menstrual, folicular, ovulatória e lútea respeitando a fisiologia feminina.',
    tone: 'bg-blushed-editorial text-silkIvory',
    accent: 'text-nudeEmber',
  },
];

const PATIENT_FEATURES = [
  {
    icon: Sparkles,
    title: 'Bússola do Ciclo Menstrual',
    desc: 'Orientações práticas para cada uma das 4 fases hormonais, com alimentos-chave e notas clínicas da Elen.',
  },
  {
    icon: Utensils,
    title: 'Plano Alimentar & Trocas em 1 Toque',
    desc: 'Cardápio personalizado sem contagem de calorias, com substituições equivalentes e lista de compras automática.',
  },
  {
    icon: HeartPulse,
    title: 'Evolução Além da Balança',
    desc: 'Check-in clínico de sintomas (cólica, inchaço, pernas, doce, energia, sono e intestino) com gráfico de progresso.',
  },
  {
    icon: Stethoscope,
    title: 'Leitura Funcional de Exames',
    desc: 'Comparativo visual entre referência comum de laboratório e a faixa ideal funcional para saúde da mulher.',
  },
  {
    icon: Droplets,
    title: 'Hidratação, Suplementos & Chás',
    desc: 'Protocolo diário individualizado de suplementação, chás moduladores e meta de água com registro em 1 clique.',
  },
  {
    icon: BookOpen,
    title: 'Biblioteca VIP Elen Azambuja',
    desc: 'Receitas anti-inflamatórias, guia prático de rótulos sem paranoia, restaurantes e protocolo intestinal.',
  },
];

export default function LandingPage() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Olá, Elen! Gostaria de saber mais sobre o acompanhamento nutricional em Saúde da Mulher.'
  )}`;

  return (
    <div className="min-h-screen bg-paperIvory text-burgundy flex flex-col">
      {/* HEADER EDITORIAL FIXO */}
      <header className="sticky top-0 z-40 bg-paperIvory/90 backdrop-blur-md border-b border-silkIvory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3.5 shrink-0">
            <div className="w-10 h-10 rounded-full bg-oliveBrand flex items-center justify-center p-2 shadow-soft">
              <MonogramEA stroke="#F4F1EA" className="w-full h-full" strokeWidth={2.3} />
            </div>
            <div className="leading-none">
              <span className="font-display text-lg sm:text-xl tracking-[0.16em] text-burgundy block">
                ELEN AZAMBUJA
              </span>
              <span className="text-[9px] uppercase tracking-[0.28em] text-sagebound font-medium mt-0.5 block">
                Nutricionista • Saúde da Mulher
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-[11px] font-medium uppercase tracking-[0.18em] text-sagebound">
            <a href="#especialidades" className="hover:text-burgundy transition">
              Especialidades
            </a>
            <a href="#plataforma" className="hover:text-burgundy transition">
              Portal da Paciente
            </a>
            <Link href="/anamnese" className="hover:text-burgundy transition text-blushed font-semibold">
              Anamnese Pré-Consulta
            </Link>
            <a href="#consultorio" className="hover:text-burgundy transition">
              Painel Clínico
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/admin"
              className="hidden sm:inline-flex px-4 py-2.5 rounded-full border border-nudeEmber/70 hover:bg-silkIvory text-burgundy text-[10.5px] font-semibold uppercase tracking-widest transition"
            >
              Painel Admin
            </Link>
            <Link
              href="/login"
              className="px-5 py-2.5 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[10.5px] font-semibold uppercase tracking-widest transition shadow-soft"
            >
              Entrar
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* HERO EDITORIAL DE LUXO */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 lg:pt-20 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-7">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-silkIvory border border-nudeEmber/45 text-oliveDeep text-[10px] font-semibold uppercase tracking-[0.22em]">
                <span className="w-1.5 h-1.5 rounded-full bg-oliveBrand" />
                Plataforma Clínica de Acompanhamento
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-burgundy leading-[1.06] tracking-tight">
                Nutrição clínica que respeita o seu ciclo —{' '}
                <span className="font-serif italic text-blushed font-normal">
                  sem restrições extremas.
                </span>
              </h1>

              <p className="text-sm sm:text-base text-burgundy/80 font-light leading-relaxed max-w-xl">
                Um ecossistema completo de cuidado contínuo para{' '}
                <strong className="font-medium text-burgundy">
                  Endometriose, Lipedema, SOP e Equilíbrio Hormonal
                </strong>
                . Plano alimentar inteligente, leitura funcional de exames,
                diário de sintomas e acompanhamento próximo entre consultas.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  href="/app"
                  className="px-7 py-4 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[11px] font-semibold uppercase tracking-widest transition shadow-luxury inline-flex items-center gap-2.5"
                >
                  <span>Acessar Portal da Paciente</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/admin"
                  className="px-7 py-4 rounded-full bg-oliveBrand hover:bg-oliveDeep text-silkIvory text-[11px] font-semibold uppercase tracking-widest transition shadow-soft inline-flex items-center gap-2"
                >
                  <span>Painel da Nutricionista</span>
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-silkIvory max-w-lg">
                <div>
                  <p className="font-display text-2xl sm:text-3xl text-oliveBrand">
                    4 Fases
                  </p>
                  <p className="text-[11px] text-sagebound font-light mt-0.5">
                    Bússola nutricional do ciclo
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl text-burgundy">
                    100% Real
                  </p>
                  <p className="text-[11px] text-sagebound font-light mt-0.5">
                    Zero terrorismo nutricional
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl text-blushed">
                    Nuvem
                  </p>
                  <p className="text-[11px] text-sagebound font-light mt-0.5">
                    Dados seguros em tempo real
                  </p>
                </div>
              </div>
            </div>

            {/* Fotografia Editorial Oficial */}
            <div className="lg:col-span-6 relative">
              <div className="rounded-[32px] overflow-hidden border border-silkIvory shadow-luxury bg-creamCard p-3">
                <div className="relative rounded-[24px] overflow-hidden aspect-[4/3]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/hero-editorial.jpg"
                    alt="Nutrição clínica e saúde feminina por Elen Azambuja"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-burgundyDeep/60 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                    <div className="bg-paperIvory/95 backdrop-blur-md rounded-2xl px-4 py-3 border border-silkIvory shadow-luxury max-w-xs">
                      <span className="text-[9px] uppercase tracking-[0.22em] text-blushed font-semibold block">
                        Método Elen Azambuja
                      </span>
                      <p className="font-serif italic text-base text-burgundy leading-snug mt-0.5">
                        “O que você coloca no prato conversa com seus hormônios
                        todos os dias.”
                      </p>
                    </div>
                    <div className="hidden sm:flex w-12 h-12 rounded-full bg-oliveBrand/95 border border-silkIvory/40 items-center justify-center p-2.5 shrink-0 shadow-luxury">
                      <MonogramEA stroke="#F4F1EA" className="w-full h-full" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ESPECIALIDADES EM SAÚDE DA MULHER */}
        <section
          id="especialidades"
          className="bg-silkIvory/55 border-y border-silkIvory py-20 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2">
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-sagebound block">
                  Nutrição Clínica Especializada
                </span>
                <h2 className="font-display text-3xl sm:text-5xl text-burgundy leading-tight">
                  Cuidado individualizado em{' '}
                  <span className="font-serif italic text-blushed">
                    Saúde da Mulher
                  </span>
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-burgundy/75 font-light max-w-md leading-relaxed">
                Cada protocolo é construído para a sua rotina real, respeitando
                sintomas cíclicos, exames laboratoriais e autonomia alimentar.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {SPECIALTIES.map((item) => (
                <article
                  key={item.code}
                  className={`${item.tone} rounded-3xl p-7 shadow-soft flex flex-col justify-between gap-6 min-h-[260px]`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-[0.22em] ${item.accent}`}
                    >
                      {item.subtitle}
                    </span>
                    <span className="font-display text-2xl opacity-50">
                      {item.code}
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    <h3 className="font-display text-3xl leading-none">
                      {item.title}
                    </h3>
                    <p className="text-xs font-light leading-relaxed opacity-85">
                      {item.desc}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PORTAL DA PACIENTE — RECURSOS DO SAAS */}
        <section
          id="plataforma"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 space-y-12"
        >
          <div className="max-w-2xl space-y-3">
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-blushed block">
              Experiência Digital da Paciente
            </span>
            <h2 className="font-display text-3xl sm:text-5xl text-burgundy leading-tight">
              Tudo o que acompanha a sua jornada entre consultas
            </h2>
            <p className="text-sm text-burgundy/75 font-light leading-relaxed">
              Do computador ou do celular, a paciente acessa o plano alimentar
              personalizado, substituições em 1 clique, exames comentados e
              evolução real além da balança.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PATIENT_FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="bg-creamCard rounded-3xl p-7 border border-silkIvory shadow-soft hover:border-nudeEmber transition space-y-4"
                >
                  <div className="w-11 h-11 rounded-2xl bg-oliveBrand/10 text-oliveBrand flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-2xl text-burgundy leading-snug">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-burgundy/75 font-light leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* PAINEL CLÍNICO DA NUTRICIONISTA */}
        <section
          id="consultorio"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 lg:pb-28"
        >
          <div className="bg-satin-burgundy text-silkIvory rounded-[32px] p-8 sm:p-12 lg:p-16 shadow-luxury grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="text-[10px] uppercase tracking-[0.26em] text-nudeEmber font-semibold block">
                Painel Administrativo • Gestão Clínica
              </span>
              <h2 className="font-display text-3xl sm:text-5xl text-white leading-tight">
                Gestão completa do consultório em um único lugar
              </h2>
              <p className="text-sm text-silkIvory/85 font-light leading-relaxed max-w-xl">
                Prontuário individualizado, construtor de planos alimentares com
                substituições, prescrição de suplementos &amp; chás, leitura
                funcional de exames, anotações clínicas privadas, agenda de
                retornos e publicação de materiais na Biblioteca VIP.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                {[
                  { icon: ClipboardList, text: 'Prontuário & Anamnese completa' },
                  { icon: Utensils, text: 'Construtor de Cardápio por paciente' },
                  { icon: Calendar, text: 'Agenda de consultas e retornos' },
                  { icon: ShieldCheck, text: 'Banco de dados protegido por RLS' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.text}
                      className="flex items-center gap-2.5 p-3 rounded-2xl bg-white/10 border border-white/10"
                    >
                      <Icon className="w-4 h-4 text-nudeEmber shrink-0" />
                      <span className="text-silkIvory/95">{item.text}</span>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-3 pt-3">
                <Link
                  href="/admin"
                  className="px-7 py-3.5 rounded-full bg-silkIvory hover:bg-white text-burgundy text-[11px] font-semibold uppercase tracking-widest transition inline-flex items-center gap-2"
                >
                  <span>Abrir Painel Admin</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-3.5 rounded-full border border-nudeEmber/50 hover:bg-white/10 text-silkIvory text-[11px] font-semibold uppercase tracking-widest transition"
                >
                  Agendar Consulta
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center justify-center bg-white/5 border border-white/10 rounded-3xl p-8 text-center space-y-5">
              <OfficialLogoEA
                fg="#F4F1EA"
                muted="#C1A298"
                subtitle="NUTRICIONISTA • SAÚDE DA MULHER"
                className="w-60 h-auto"
              />
              <p className="text-xs text-silkIvory/75 font-light max-w-xs leading-relaxed">
                Atendimento online e presencial com acompanhamento contínuo
                diretamente pela plataforma.
              </p>
              <span className="text-[10px] uppercase tracking-[0.24em] text-nudeEmber">
                {INSTAGRAM_HANDLE}
              </span>
            </div>
          </div>
        </section>
      </main>

      {/* RODAPÉ OFICIAL */}
      <footer className="border-t border-silkIvory bg-creamCard py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-sagebound">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-oliveBrand flex items-center justify-center p-1.5">
              <MonogramEA stroke="#F4F1EA" className="w-full h-full" strokeWidth={2.3} />
            </div>
            <div>
              <p className="font-display text-base tracking-[0.14em] text-burgundy">
                ELEN AZAMBUJA
              </p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-feathers">
                Nutrição Clínica &amp; Saúde da Mulher
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-[11px]">
            <Link href="/app" className="hover:text-burgundy transition">
              Portal da Paciente
            </Link>
            <Link href="/admin" className="hover:text-burgundy transition">
              Painel Admin
            </Link>
            <Link href="/login" className="hover:text-burgundy transition">
              Entrar
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blushed font-medium hover:underline"
            >
              WhatsApp {WHATSAPP_DISPLAY}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
