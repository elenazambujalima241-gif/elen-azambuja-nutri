'use client';

import React from 'react';
import Link from 'next/link';
import {
  INSTAGRAM_HANDLE,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from '@/lib/brand';
import type { AppState, PreConsultChecks } from '@/lib/types';
import { MonogramEA } from '@/components/Monogram';

interface TabElenProps {
  state: AppState;
  isAuthenticated: boolean;
  userEmail: string | null;
  onTogglePreConsult: (id: keyof PreConsultChecks) => void;
  onOpenNameModal: () => void;
  onOpenResetModal: () => void;
  onOpenAuthModal: () => void;
  onOpenActivateNutriModal: () => void;
  onSignOut: () => void;
}

const PRE_CHECKS: { id: keyof PreConsultChecks; label: string }[] = [
  { id: 'exames', label: 'Enviar exames laboratoriais recentes em PDF' },
  { id: 'diario', label: 'Manter o check-in de sintomas atualizado' },
  { id: 'duvidas', label: 'Anotar dúvidas da rotina e adaptações desejadas' },
];

export function TabElen({
  state,
  isAuthenticated,
  userEmail,
  onTogglePreConsult,
  onOpenNameModal,
  onOpenResetModal,
  onOpenAuthModal,
  onOpenActivateNutriModal,
  onSignOut,
}: TabElenProps) {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Olá, Elen! Sou a ${state.profile.fullName} (pelo App de Acompanhamento) e gostaria de tirar uma dúvida sobre o meu plano.`
  )}`;

  return (
    <div className="tab-animate space-y-5">
      {/* Cartão Editorial da Nutricionista */}
      <section className="bg-olive-editorial text-silkIvory rounded-3xl p-6 shadow-luxury text-center space-y-3 relative overflow-hidden">
        <div className="w-16 h-16 mx-auto rounded-full bg-white/10 border border-nudeEmber/45 flex items-center justify-center p-3">
          <MonogramEA stroke="#F4F1EA" className="w-full h-full" />
        </div>
        <div>
          <h1 className="font-display text-2xl tracking-[0.16em] text-white">
            ELEN AZAMBUJA
          </h1>
          <p className="text-[9px] uppercase tracking-[0.3em] text-nudeEmber mt-1">
            Nutricionista • Saúde da Mulher
          </p>
        </div>
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] text-silkIvory">
          <span className="w-1.5 h-1.5 rounded-full bg-nudeEmber" />
          {state.profile.planType} • {state.profile.fullName}
        </div>
      </section>

      {/* Acesso ao Painel da Nutricionista (quando autenticada como Elen) */}
      {isAuthenticated && state.profile.role === 'nutritionist' && (
        <section className="bg-satin-burgundy text-silkIvory rounded-3xl p-5 shadow-luxury space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-[9px] uppercase tracking-[0.22em] text-nudeEmber font-semibold block">
                Área Exclusiva da Nutricionista
              </span>
              <h2 className="font-display text-2xl text-white mt-0.5">
                Painel Clínico Elen
              </h2>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-white/12 text-nudeEmber text-[9px] font-semibold uppercase tracking-wider">
              Ativo
            </span>
          </div>
          <p className="text-[11px] text-silkIvory/85 font-light leading-relaxed">
            Gerencie suas pacientes, personalize exames funcionais, consultas,
            suplementos e publique novos guias na biblioteca.
          </p>
          <Link
            href="/nutri"
            className="w-full py-3 rounded-full bg-silkIvory hover:bg-white text-burgundy text-[10.5px] font-semibold uppercase tracking-widest transition flex items-center justify-center gap-2"
          >
            <span>Abrir Painel da Nutricionista →</span>
          </Link>
        </section>
      )}

      {/* Card Próxima Consulta */}
      <section className="bg-creamCard rounded-3xl p-5 border border-silkIvory shadow-soft space-y-4">
        <div className="flex items-start justify-between gap-2 border-b border-silkIvory pb-3.5">
          <div>
            <span className="text-[9.5px] uppercase tracking-[0.22em] text-blushed font-semibold block">
              Próximo Encontro
            </span>
            <h2 className="font-display text-2xl text-burgundy mt-0.5">
              {state.profile.nextConsultTitle}
            </h2>
          </div>
          <span className="px-3 py-1 rounded-full bg-silkIvory text-oliveDeep text-[10px] font-semibold">
            {state.profile.nextConsultMode}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="p-3 rounded-2xl bg-paperIvory border border-silkIvory">
            <span className="text-[9px] uppercase tracking-widest text-feathers block">
              Data Prevista
            </span>
            <p className="font-display text-xl text-burgundy mt-0.5">
              {state.profile.nextConsultDate}
            </p>
          </div>
          <div className="p-3 rounded-2xl bg-paperIvory border border-silkIvory">
            <span className="text-[9px] uppercase tracking-widest text-feathers block">
              Horário
            </span>
            <p className="font-display text-xl text-burgundy mt-0.5">
              {state.profile.nextConsultTime}
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <span className="text-[9.5px] uppercase tracking-[0.2em] text-sagebound font-semibold block">
            Checklist de Pré-consulta
          </span>
          {PRE_CHECKS.map((item) => {
            const checked = !!state.preConsultChecks[item.id];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTogglePreConsult(item.id)}
                className="w-full text-left px-3.5 py-2.5 rounded-2xl bg-paperIvory/80 border border-silkIvory flex items-center gap-3 transition"
              >
                <span
                  className={`w-4 h-4 rounded-full border flex items-center justify-center text-[10px] shrink-0 ${
                    checked
                      ? 'bg-oliveBrand border-oliveBrand text-silkIvory font-bold'
                      : 'border-nudeEmber bg-creamCard text-transparent'
                  }`}
                >
                  ✓
                </span>
                <span
                  className={`text-xs ${
                    checked ? 'line-through text-feathers' : 'text-burgundy'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Canal de Suporte Direto WhatsApp */}
      <section className="bg-creamCard rounded-3xl p-5 border border-silkIvory shadow-soft space-y-3.5">
        <div>
          <span className="text-[9.5px] uppercase tracking-[0.22em] text-sagebound font-semibold block">
            Suporte entre Consultas
          </span>
          <h3 className="font-display text-2xl text-burgundy">
            Ficou com alguma dúvida?
          </h3>
          <p className="text-xs text-burgundy/75 font-light leading-relaxed mt-1">
            Você tem canal direto para dúvidas pontuais sobre substituições,
            suplementos ou ajustes de rotina.
          </p>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3.5 px-5 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[11px] font-semibold uppercase tracking-widest transition shadow-soft flex items-center justify-center gap-2"
        >
          <span>Falar com a Elen no WhatsApp</span>
        </a>

        <div className="flex items-center justify-between text-[11px] text-feathers pt-1">
          <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
          <span className="text-blushed font-medium">{INSTAGRAM_HANDLE}</span>
        </div>
      </section>

      {/* Conta & Sincronização Nuvem (Supabase) */}
      <section className="bg-creamCard rounded-3xl p-5 border border-silkIvory shadow-soft space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="text-[9.5px] uppercase tracking-[0.22em] text-sagebound font-semibold block">
              Sincronização na Nuvem
            </span>
            <h3 className="font-display text-xl text-burgundy">
              {isAuthenticated ? 'Conta Conectada' : 'Modo Demonstração'}
            </h3>
          </div>
          <span
            className={`px-2.5 py-1 rounded-full text-[9px] font-semibold uppercase tracking-wider ${
              isAuthenticated
                ? 'bg-oliveBrand/15 text-oliveDeep'
                : 'bg-silkIvory text-sagebound'
            }`}
          >
            {isAuthenticated ? 'Supabase Ativo' : 'Local'}
          </span>
        </div>

        {isAuthenticated ? (
          <div className="space-y-2.5">
            <p className="text-[11px] text-burgundy/75 font-light">
              Seus registros ficam salvos com segurança na conta{' '}
              <strong className="font-semibold text-burgundy">
                {userEmail}
              </strong>
              .
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onOpenNameModal}
                className="py-2.5 px-3 rounded-full bg-silkIvory hover:bg-nudeEmber/35 text-burgundy text-[10px] font-semibold uppercase tracking-wider transition"
              >
                Editar Perfil
              </button>
              <button
                type="button"
                onClick={onSignOut}
                className="py-2.5 px-3 rounded-full border border-nudeEmber/60 hover:bg-silkIvory text-blushed text-[10px] font-semibold uppercase tracking-wider transition"
              >
                Sair da Conta
              </button>
            </div>
            {state.profile.role !== 'nutritionist' && (
              <button
                type="button"
                onClick={onOpenActivateNutriModal}
                className="w-full py-2.5 px-3 rounded-full border border-oliveBrand/40 text-oliveDeep hover:bg-oliveBrand/10 text-[10px] font-semibold uppercase tracking-wider transition"
              >
                Sou a Nutricionista Elen (Ativar Painel)
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-2.5">
            <p className="text-[11px] text-burgundy/75 font-light leading-relaxed">
              Crie sua conta ou faça login para salvar hidratação, sintomas,
              exames e plano alimentar na nuvem e acessar de qualquer celular.
            </p>
            <button
              type="button"
              onClick={onOpenAuthModal}
              className="w-full py-3 rounded-full bg-oliveBrand hover:bg-oliveDeep text-silkIvory text-[10.5px] font-semibold uppercase tracking-widest transition"
            >
              Entrar ou Criar Conta
            </button>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onOpenNameModal}
                className="py-2.5 px-3 rounded-full bg-silkIvory hover:bg-nudeEmber/35 text-burgundy text-[10px] font-semibold uppercase tracking-wider transition"
              >
                Editar Paciente
              </button>
              <button
                type="button"
                onClick={onOpenResetModal}
                className="py-2.5 px-3 rounded-full border border-nudeEmber/60 hover:bg-silkIvory text-blushed text-[10px] font-semibold uppercase tracking-wider transition"
              >
                Resetar Demo
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
