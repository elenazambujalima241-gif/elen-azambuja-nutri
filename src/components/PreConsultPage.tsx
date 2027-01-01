'use client';

import React from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { MonogramEA } from '@/components/Monogram';
import { PreConsultWizard } from '@/components/PreConsultWizard';
import {
  INSTAGRAM_HANDLE,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from '@/lib/brand';

export function PreConsultPage() {
  const searchParams = useSearchParams();
  const initialName = searchParams.get('nome') ?? '';
  const initialEmail = searchParams.get('email') ?? '';
  const initialPhone = searchParams.get('telefone') ?? '';
  const initialConsultDate = searchParams.get('data') ?? '';
  const appointmentToken = searchParams.get('token') ?? '';

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Olá, Elen! Estou preenchendo minha Anamnese Pré-Consulta e tenho uma dúvida.',
  )}`;

  return (
    <div className="min-h-screen bg-paperIvory text-burgundy flex flex-col">
      {/* Header limpo — sem links de login */}
      <header className="sticky top-0 z-40 bg-paperIvory/90 backdrop-blur-md border-b border-silkIvory">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-oliveBrand flex items-center justify-center p-1.5 shadow-soft">
              <MonogramEA
                stroke="#F4F1EA"
                className="w-full h-full"
                strokeWidth={2.3}
              />
            </div>
            <div className="leading-none">
              <span className="font-display text-base sm:text-lg tracking-[0.15em] text-burgundy block">
                ELEN AZAMBUJA
              </span>
              <span className="text-[8.5px] uppercase tracking-[0.26em] text-sagebound block mt-0.5">
                Anamnese Pré-Consulta
              </span>
            </div>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.18em] font-medium text-sagebound hover:text-burgundy transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Voltar ao Site</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.26em] text-blushed font-semibold block">
              {initialConsultDate
                ? `Preparação para sua consulta • ${initialConsultDate}`
                : 'Preparação para o Seu Atendimento'}
            </span>
            <h1 className="font-display text-3xl sm:text-5xl text-burgundy leading-[1.08]">
              Conte sua história{' '}
              <span className="font-serif italic text-blushed">
                antes da consulta.
              </span>
            </h1>
            <p className="text-sm text-oliveDeep/90 font-light leading-relaxed">
              Preencha os 5 passos abaixo com tranquilidade. Suas respostas vão
              direto para o painel clínico da Elen com sigilo total — sem
              precisar criar conta ou senha.
            </p>
          </div>
          <div className="md:col-span-4 hidden md:block">
            <div className="rounded-[24px] overflow-hidden border border-silkIvory shadow-soft aspect-[4/3]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/elen-curtains.jpg"
                alt="Nutricionista Elen Azambuja"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        <PreConsultWizard
          initialName={initialName}
          initialEmail={initialEmail}
          initialPhone={initialPhone}
          initialConsultDate={initialConsultDate}
          appointmentToken={appointmentToken}
        />

        <footer className="pt-4 pb-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-feathers border-t border-silkIvory">
          <span>
            Elen Azambuja • Nutricionista • {INSTAGRAM_HANDLE}
          </span>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-oliveBrand hover:text-burgundy font-medium transition"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Precisa de ajuda? WhatsApp {WHATSAPP_DISPLAY}</span>
          </a>
        </footer>
      </main>
    </div>
  );
}
