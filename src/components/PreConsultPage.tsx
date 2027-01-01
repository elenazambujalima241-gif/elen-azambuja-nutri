'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  CheckCircle2,
  Lock,
  MessageCircle,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import {
  calculateAnamnesisCompletion,
  DEFAULT_ANAMNESIS,
  INSTAGRAM_HANDLE,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from '@/lib/brand';
import type { AnamnesisData } from '@/lib/types';
import { MonogramEA, OfficialLogoEA } from '@/components/Monogram';
import { AnamnesisForm } from '@/components/patient/AnamnesisForm';

export function PreConsultPage() {
  const searchParams = useSearchParams();
  const [patientName, setPatientName] = useState(
    () => searchParams.get('nome') ?? '',
  );
  const [patientEmail, setPatientEmail] = useState(
    () => searchParams.get('email') ?? '',
  );
  const [patientPhone, setPatientPhone] = useState(
    () => searchParams.get('telefone') ?? '',
  );
  const [consultDate, setConsultDate] = useState(
    () => searchParams.get('data') ?? '',
  );
  const [anamnesis, setAnamnesis] = useState<AnamnesisData>({
    ...DEFAULT_ANAMNESIS,
  });
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (patientName.trim().length < 2) {
      setErrorMsg('Por favor, preencha seu nome completo no topo da página.');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    try {
      const supabase = createClient();
      const completionPct = calculateAnamnesisCompletion(anamnesis);

      // IMPORTANTE: não usamos .select() pois o visitante anônimo tem permissão apenas de INSERT (LGPD)
      const { error } = await supabase.from('pre_consult_anamneses').insert({
        patient_name: patientName.trim(),
        patient_email: patientEmail.trim() || null,
        patient_phone: patientPhone.trim() || null,
        consult_date: consultDate.trim(),
        anamnesis,
        completion_pct: completionPct,
        status: 'nova',
      });

      if (error) {
        setErrorMsg(
          'Não foi possível enviar agora. Verifique sua conexão e tente novamente.'
        );
        return;
      }

      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setErrorMsg('Erro inesperado ao enviar sua anamnese. Tente novamente.');
    }
  };

  const whatsappNotifyUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Olá, Elen! Acabei de preencher e enviar minha Anamnese Pré-Consulta${consultDate ? ` para a consulta do dia ${consultDate}` : ''}. Meu nome é ${patientName || 'Paciente'}.`
  )}`;

  return (
    <div className="min-h-screen bg-paperIvory text-burgundy flex flex-col">
      {/* Header Editorial Limpo */}
      <header className="sticky top-0 z-30 bg-paperIvory/95 backdrop-blur-md border-b border-silkIvory">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between gap-4 py-3">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-oliveBrand flex items-center justify-center p-1.5 shadow-soft">
              <MonogramEA stroke="#F4F1EA" className="w-full h-full" strokeWidth={2.3} />
            </div>
            <div className="leading-none">
              <p className="font-display text-lg tracking-[0.14em] text-burgundy">
                ELEN AZAMBUJA
              </p>
              <p className="text-[8.5px] uppercase tracking-[0.26em] text-sagebound mt-0.5">
                Anamnese Pré-Consulta • Saúde da Mulher
              </p>
            </div>
          </Link>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-silkIvory text-oliveDeep text-[9.5px] font-semibold uppercase tracking-wider">
            <Lock className="w-3 h-3" />
            <span>Sigilo Clínico</span>
          </span>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6">
        {submitted ? (
          /* TELA DE CONFIRMAÇÃO EDITORIAL */
          <section className="bg-olive-editorial text-silkIvory rounded-[32px] p-8 sm:p-12 shadow-luxury text-center space-y-6 animate-fade-in">
            <div className="w-16 h-16 mx-auto rounded-full bg-white/15 border border-nudeEmber/45 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-nudeEmber" />
            </div>

            <div className="space-y-2 max-w-lg mx-auto">
              <span className="text-[10px] uppercase tracking-[0.26em] text-nudeEmber font-semibold block">
                Anamnese Recebida com Sucesso
              </span>
              <h1 className="font-display text-4xl sm:text-5xl text-white">
                Obrigada, {patientName}!
              </h1>
              <p className="text-sm text-silkIvory/85 font-light leading-relaxed pt-1">
                Suas respostas já chegaram com total sigilo no painel clínico da
                nutricionista <strong className="font-semibold text-white">Elen Azambuja</strong>.
                Ela vai analisar cada detalhe antes da sua consulta
                {consultDate ? ` do dia ${consultDate}` : ''} para preparar um
                atendimento realmente individualizado.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <a
                href={whatsappNotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-silkIvory hover:bg-white text-burgundy text-[11px] font-semibold uppercase tracking-widest inline-flex items-center justify-center gap-2 transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Avisar a Elen no WhatsApp</span>
              </a>
              <Link
                href="/login"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full border border-nudeEmber/60 hover:bg-white/10 text-silkIvory text-[11px] font-semibold uppercase tracking-widest inline-flex items-center justify-center gap-2 transition"
              >
                <UserCheck className="w-4 h-4" />
                <span>Acessar Portal da Paciente</span>
              </Link>
            </div>

            <div className="pt-6 border-t border-white/15 flex flex-col items-center gap-2">
              <OfficialLogoEA
                fg="#F4F1EA"
                muted="#D5D0C3"
                subtitle="NUTRICIONISTA • SAÚDE DA MULHER"
                className="w-44 h-auto opacity-90"
              />
            </div>
          </section>
        ) : (
          <>
            {/* Banner Acolhedor de Boas-Vindas */}
            <section className="bg-satin-burgundy text-silkIvory rounded-3xl p-6 sm:p-8 shadow-luxury space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-nudeEmber text-[9.5px] font-semibold uppercase tracking-[0.22em]">
                <Sparkles className="w-3 h-3" />
                <span>Preparação para sua Consulta</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl text-white leading-tight">
                Anamnese Pré-Consulta —{' '}
                <span className="font-serif italic text-nudeEmber font-normal">
                  Saúde da Mulher
                </span>
              </h1>
              <p className="text-xs sm:text-sm text-silkIvory/85 font-light leading-relaxed max-w-2xl">
                Não precisa criar senha nem fazer login. Preencha os 5 blocos
                abaixo com calma antes da sua consulta — assim a Elen já conhece
                seus sintomas, ciclo, intestino e rotina antes mesmo de vocês se
                encontrarem.
              </p>
            </section>

            {errorMsg && (
              <div className="p-4 rounded-2xl bg-blushed/12 border border-blushed/35 text-xs text-blushed font-medium">
                {errorMsg}
              </div>
            )}

            {/* Identificação da Paciente */}
            <section className="bg-creamCard rounded-3xl p-6 sm:p-7 border border-silkIvory shadow-soft space-y-4">
              <div className="border-b border-silkIvory pb-3">
                <span className="text-[10px] uppercase tracking-[0.22em] text-oliveBrand font-semibold block">
                  Seus Dados de Identificação
                </span>
                <h2 className="font-display text-2xl text-burgundy mt-0.5">
                  Quem está preenchendo?
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="pre-name"
                    className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block"
                  >
                    Nome Completo *
                  </label>
                  <input
                    id="pre-name"
                    type="text"
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="Seu nome completo"
                    className="w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory focus:border-oliveBrand focus:outline-none text-sm text-burgundy"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="pre-phone"
                    className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block"
                  >
                    WhatsApp
                  </label>
                  <input
                    id="pre-phone"
                    type="text"
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    placeholder="(67) 99999-9999"
                    className="w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory focus:border-oliveBrand focus:outline-none text-sm text-burgundy"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="pre-email"
                    className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block"
                  >
                    E-mail (para vincular ao seu app depois)
                  </label>
                  <input
                    id="pre-email"
                    type="email"
                    value={patientEmail}
                    onChange={(e) => setPatientEmail(e.target.value)}
                    placeholder="voce@email.com"
                    className="w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory focus:border-oliveBrand focus:outline-none text-sm text-burgundy"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="pre-date"
                    className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block"
                  >
                    Data da Sua Consulta
                  </label>
                  <input
                    id="pre-date"
                    type="text"
                    value={consultDate}
                    onChange={(e) => setConsultDate(e.target.value)}
                    placeholder="Ex.: 18/05/2027 às 14h30"
                    className="w-full px-4 py-3 rounded-2xl bg-paperIvory border border-silkIvory focus:border-oliveBrand focus:outline-none text-sm text-burgundy"
                  />
                </div>
              </div>
            </section>

            {/* Formulário Completo em 5 Blocos */}
            <AnamnesisForm
              patientName={patientName || 'Paciente'}
              value={anamnesis}
              onChange={setAnamnesis}
              onSubmit={handleSubmit}
              submitLabel="Enviar Anamnese Pré-Consulta para a Elen"
              hideWhatsAppButton
            />
          </>
        )}
      </main>

      <footer className="border-t border-silkIvory bg-creamCard py-6 text-center text-[11px] text-feathers">
        Elen Azambuja • Nutricionista | Saúde da Mulher • {WHATSAPP_DISPLAY} •{' '}
        {INSTAGRAM_HANDLE}
      </footer>
    </div>
  );
}
