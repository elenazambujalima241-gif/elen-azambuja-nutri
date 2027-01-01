'use client';

import React, { useState } from 'react';
import {
  CheckCircle2,
  Copy,
  Link2,
  MessageCircle,
  Send,
  Trash2,
  UserPlus,
} from 'lucide-react';
import { formatISODateToBR } from '@/lib/brand';
import type { PreConsultAnamnesis } from '@/lib/types';
import { AnamnesisSummary } from '@/components/admin/AnamnesisSummary';

interface PreConsultInboxProps {
  items: PreConsultAnamnesis[];
  onUpdateStatus: (
    id: string,
    status: PreConsultAnamnesis['status']
  ) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onCopySuccess: (msg: string) => void;
  onConvertToPatient?: (item: PreConsultAnamnesis) => void;
}

export function PreConsultInbox({
  items,
  onUpdateStatus,
  onDelete,
  onCopySuccess,
  onConvertToPatient,
}: PreConsultInboxProps) {
  const [filter, setFilter] = useState<'todas' | 'nova' | 'lida' | 'revisada'>(
    'todas'
  );
  const [selectedId, setSelectedId] = useState<string | null>(
    items[0]?.id ?? null
  );

  // Gerador rápido de link personalizado pré-consulta
  const [genName, setGenName] = useState('');
  const [genEmail, setGenEmail] = useState('');
  const [genPhone, setGenPhone] = useState('');
  const [genDate, setGenDate] = useState('');

  const filtered = items.filter(
    (item) => filter === 'todas' || item.status === filter
  );
  const selected =
    items.find((i) => i.id === selectedId) || filtered[0] || null;

  const buildPersonalizedUrl = () => {
    const origin =
      typeof window !== 'undefined'
        ? window.location.origin
        : 'https://elen-azambuja-nutri.vercel.app';
    const params = new URLSearchParams();
    if (genName.trim()) params.set('nome', genName.trim());
    if (genEmail.trim()) params.set('email', genEmail.trim());
    if (genPhone.trim()) params.set('telefone', genPhone.trim());
    if (genDate.trim()) params.set('data', genDate.trim());
    const qs = params.toString();
    return `${origin}/anamnese${qs ? `?${qs}` : ''}`;
  };

  const handleCopyLink = async () => {
    const url = buildPersonalizedUrl();
    try {
      await navigator.clipboard.writeText(url);
      onCopySuccess(
        'Link da Anamnese Pré-Consulta copiado! Envie para sua paciente antes da consulta.'
      );
    } catch {
      onCopySuccess(url);
    }
  };

  const handleSendWhatsAppInvite = () => {
    const url = buildPersonalizedUrl();
    const greeting = genName.trim() ? `Olá, ${genName.trim()}!` : 'Olá!';
    const datePart = genDate.trim()
      ? ` para a nossa consulta do dia ${genDate.trim()}`
      : ' antes da nossa consulta';
    const msg = `${greeting} Tudo bem?\n\nPara prepararmos um atendimento 100% personalizado${datePart}, por favor preencha sua Anamnese Pré-Consulta neste link exclusivo (não precisa criar senha):\n\n${url}\n\nAssim que enviar, suas respostas chegam direto para mim com total sigilo. Qualquer dúvida estou por aqui!`;
    const cleanPhone = genPhone.replace(/\D/g, '');
    const waTarget = cleanPhone
      ? cleanPhone.startsWith('55')
        ? cleanPhone
        : `55${cleanPhone}`
      : '';
    window.open(
      `https://wa.me/${waTarget}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleSelectItem = (item: PreConsultAnamnesis) => {
    setSelectedId(item.id);
    if (item.status === 'nova') {
      void onUpdateStatus(item.id, 'lida');
    }
  };

  const newCount = items.filter((i) => i.status === 'nova').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-silkIvory pb-5">
        <div>
          <span className="text-[10px] uppercase tracking-[0.24em] text-blushed font-semibold block">
            Recebidas Antes do Atendimento • Sem Login
          </span>
          <h1 className="font-display text-3xl sm:text-5xl text-burgundy mt-1">
            Anamneses{' '}
            <span className="font-serif italic text-blushed">Pré-Consulta</span>
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3.5 py-1.5 rounded-full bg-blushed/15 text-blushed text-[10.5px] font-semibold uppercase tracking-wider">
            {newCount} {newCount === 1 ? 'nova' : 'novas'}
          </span>
          <button
            type="button"
            onClick={() => void handleCopyLink()}
            className="px-4 py-2 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[10.5px] font-semibold uppercase tracking-widest inline-flex items-center gap-1.5 transition shadow-soft"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Copiar Link /anamnese</span>
          </button>
        </div>
      </div>

      {/* Gerador de Link Personalizado para Enviar Antes da Consulta */}
      <section className="bg-satin-burgundy text-silkIvory rounded-3xl p-6 shadow-luxury space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="text-[9.5px] uppercase tracking-[0.24em] text-nudeEmber font-semibold block">
              Enviar para a Paciente Antes da Consulta
            </span>
            <h2 className="font-display text-2xl sm:text-3xl text-white mt-0.5">
              Gerar Link de Anamnese Pré-Consulta
            </h2>
            <p className="text-xs text-silkIvory/80 font-light mt-1">
              Opcional: preencha o nome e a data da consulta para o formulário
              já abrir personalizado para ela. Ela responde sem senha e tudo
              aparece aqui abaixo na hora!
            </p>
          </div>
          <Link2 className="w-6 h-6 text-nudeEmber shrink-0" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <input
            type="text"
            value={genName}
            onChange={(e) => setGenName(e.target.value)}
            placeholder="Nome da paciente (opcional)"
            className="px-4 py-2.5 rounded-2xl bg-white/10 border border-white/15 text-xs text-white placeholder:text-silkIvory/55 focus:outline-none focus:border-nudeEmber"
          />
          <input
            type="text"
            value={genPhone}
            onChange={(e) => setGenPhone(e.target.value)}
            placeholder="WhatsApp (opcional)"
            className="px-4 py-2.5 rounded-2xl bg-white/10 border border-white/15 text-xs text-white placeholder:text-silkIvory/55 focus:outline-none focus:border-nudeEmber"
          />
          <input
            type="email"
            value={genEmail}
            onChange={(e) => setGenEmail(e.target.value)}
            placeholder="E-mail (opcional)"
            className="px-4 py-2.5 rounded-2xl bg-white/10 border border-white/15 text-xs text-white placeholder:text-silkIvory/55 focus:outline-none focus:border-nudeEmber"
          />
          <input
            type="text"
            value={genDate}
            onChange={(e) => setGenDate(e.target.value)}
            placeholder="Data consulta (ex.: 18/05 14h30)"
            className="px-4 py-2.5 rounded-2xl bg-white/10 border border-white/15 text-xs text-white placeholder:text-silkIvory/55 focus:outline-none focus:border-nudeEmber"
          />
        </div>

        <div className="flex flex-wrap gap-2.5 pt-1">
          <button
            type="button"
            onClick={handleSendWhatsAppInvite}
            className="px-5 py-2.5 rounded-full bg-silkIvory hover:bg-white text-burgundy text-[10.5px] font-semibold uppercase tracking-widest inline-flex items-center gap-2 transition"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Enviar no WhatsApp da Paciente</span>
          </button>
          <button
            type="button"
            onClick={() => void handleCopyLink()}
            className="px-5 py-2.5 rounded-full border border-nudeEmber/60 hover:bg-white/10 text-silkIvory text-[10.5px] font-semibold uppercase tracking-widest inline-flex items-center gap-2 transition"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Copiar Link Personalizado</span>
          </button>
        </div>
      </section>

      {/* Caixa de Entrada + Leitor Completo */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Lista de Anamneses Recebidas */}
        <aside className="xl:col-span-4 bg-creamCard rounded-3xl p-5 border border-silkIvory shadow-soft space-y-4">
          <div className="grid grid-cols-4 gap-1 bg-silkIvory p-1 rounded-full text-[9.5px] font-semibold">
            {(['todas', 'nova', 'lida', 'revisada'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setFilter(st)}
                className={`py-1.5 rounded-full uppercase tracking-wider transition ${
                  filter === st
                    ? 'bg-burgundy text-silkIvory'
                    : 'text-burgundy/70'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="p-6 rounded-2xl bg-paperIvory border border-silkIvory text-center space-y-2">
              <p className="font-display text-xl text-burgundy">
                Nenhuma anamnese aqui ainda
              </p>
              <p className="text-xs text-feathers font-light">
                Envie o link acima para sua paciente antes da consulta — assim
                que ela responder, aparecerá aqui imediatamente!
              </p>
            </div>
          ) : (
            <div className="space-y-2 max-h-[640px] overflow-y-auto no-scrollbar">
              {filtered.map((item) => {
                const active = selected?.id === item.id;
                const badgeCls =
                  item.status === 'nova'
                    ? 'bg-blushed text-silkIvory'
                    : item.status === 'revisada'
                      ? 'bg-oliveBrand/20 text-oliveDeep'
                      : 'bg-silkIvory text-sagebound';

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectItem(item)}
                    className={`w-full text-left p-4 rounded-2xl border transition space-y-1.5 ${
                      active
                        ? 'bg-oliveBrand text-silkIvory border-oliveBrand shadow-soft'
                        : 'bg-paperIvory text-burgundy border-silkIvory hover:border-nudeEmber'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold truncate">
                        {item.patient_name}
                      </p>
                      <span
                        className={`text-[9px] px-2 py-0.5 rounded-full uppercase font-semibold shrink-0 ${
                          active ? 'bg-white/20 text-white' : badgeCls
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <p
                      className={`text-[11px] truncate ${
                        active ? 'text-silkIvory/85' : 'text-sagebound'
                      }`}
                    >
                      {item.consult_date
                        ? `Consulta: ${item.consult_date}`
                        : `Enviada em ${formatISODateToBR(item.created_at)}`}
                    </p>
                    <div
                      className={`flex items-center justify-between text-[10px] ${
                        active ? 'text-nudeEmber' : 'text-feathers'
                      }`}
                    >
                      <span>{item.completion_pct}% preenchida</span>
                      <span>{formatISODateToBR(item.created_at)}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </aside>

        {/* Visualização Completa da Anamnese Selecionada */}
        <div className="xl:col-span-8 space-y-4">
          {selected ? (
            <>
              <div className="bg-creamCard rounded-3xl p-5 border border-silkIvory shadow-soft flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="text-sm font-semibold text-burgundy">
                    {selected.patient_name}{' '}
                    {selected.consult_date && (
                      <span className="font-normal text-blushed ml-1">
                        • Consulta: {selected.consult_date}
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-feathers">
                    {selected.patient_email || 'Sem e-mail'} •{' '}
                    {selected.patient_phone || 'Sem WhatsApp'} • Enviada em{' '}
                    {formatISODateToBR(selected.created_at)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {onConvertToPatient && (
                    <button
                      type="button"
                      onClick={() => onConvertToPatient(selected)}
                      className="px-4 py-2 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[10px] font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 transition shadow-soft cursor-pointer"
                    >
                      <UserPlus className="w-3.5 h-3.5" />
                      <span>Cadastrar no App →</span>
                    </button>
                  )}
                  {selected.patient_phone && (
                    <a
                      href={`https://wa.me/${selected.patient_phone.replace(/\D/g, '').startsWith('55') ? selected.patient_phone.replace(/\D/g, '') : `55${selected.patient_phone.replace(/\D/g, '')}`}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 rounded-full bg-oliveBrand hover:bg-oliveDeep text-silkIvory text-[10px] font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 transition"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      void onUpdateStatus(
                        selected.id,
                        selected.status === 'revisada' ? 'lida' : 'revisada'
                      )
                    }
                    className="px-3.5 py-2 rounded-full bg-silkIvory hover:bg-nudeEmber/35 text-burgundy text-[10px] font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-oliveBrand" />
                    <span>
                      {selected.status === 'revisada'
                        ? 'Revisada ✓'
                        : 'Marcar como Revisada'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void onDelete(selected.id)}
                    className="p-2 rounded-full border border-nudeEmber/50 text-feathers hover:text-blushed transition cursor-pointer"
                    title="Excluir anamnese"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <AnamnesisSummary
                patientName={selected.patient_name}
                anamnesis={selected.anamnesis}
              />
            </>
          ) : (
            <div className="bg-creamCard rounded-3xl p-10 border border-silkIvory text-center text-sm text-feathers">
              Selecione uma anamnese pré-consulta à esquerda para ler todos os 5
              blocos preenchidos pela paciente antes do atendimento.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
