'use client';

import React, { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { MonogramEA } from '@/components/Monogram';

interface AuthModalProps {
  onSuccess: () => void;
  onClose: () => void;
}

export function AuthModal({ onSuccess, onClose }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);
    setLoading(true);

    try {
      const supabase = createClient();
      if (mode === 'login') {
        const { error: signInErr } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (signInErr) {
          setError(
            signInErr.message.includes('Invalid login credentials')
              ? 'E-mail ou senha incorretos. Verifique seus dados e tente novamente.'
              : signInErr.message
          );
          setLoading(false);
          return;
        }
        setLoading(false);
        onSuccess();
      } else {
        const { data, error: signUpErr } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              full_name: fullName.trim() || 'Paciente',
            },
          },
        });
        if (signUpErr) {
          setError(signUpErr.message);
          setLoading(false);
          return;
        }
        if (data.session) {
          setLoading(false);
          onSuccess();
        } else {
          setLoading(false);
          setNotice(
            'Conta criada! Enviamos um link de confirmação para o seu e-mail. Após confirmar, faça login abaixo.'
          );
          setMode('login');
        }
      }
    } catch {
      setLoading(false);
      setError('Não foi possível conectar ao servidor agora. Tente novamente.');
    }
  };

  return (
    <div className="absolute inset-0 z-50 bg-burgundyDeep/70 backdrop-blur-[2px] flex items-end sm:items-center justify-center sm:p-5">
      <div className="sheet-animate w-full bg-paperIvory rounded-t-[30px] sm:rounded-3xl p-6 shadow-luxury border border-nudeEmber/40 space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-oliveBrand flex items-center justify-center p-2 shrink-0">
              <MonogramEA stroke="#F4F1EA" className="w-full h-full" />
            </div>
            <div>
              <span className="text-[9px] uppercase tracking-[0.24em] text-sagebound font-semibold block">
                Elen Azambuja • Nuvem
              </span>
              <h3 className="font-display text-2xl text-burgundy leading-tight">
                {mode === 'login' ? 'Acessar Meu Plano' : 'Criar Conta da Paciente'}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-silkIvory text-burgundy flex items-center justify-center text-xs font-semibold"
            aria-label="Fechar"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-2 gap-1.5 bg-silkIvory p-1 rounded-full">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError(null);
            }}
            className={`py-2 rounded-full text-[10px] font-semibold uppercase tracking-widest transition ${
              mode === 'login'
                ? 'bg-burgundy text-silkIvory'
                : 'text-burgundy/75'
            }`}
          >
            Entrar
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setError(null);
            }}
            className={`py-2 rounded-full text-[10px] font-semibold uppercase tracking-widest transition ${
              mode === 'signup'
                ? 'bg-burgundy text-silkIvory'
                : 'text-burgundy/75'
            }`}
          >
            Criar Conta
          </button>
        </div>

        {notice && (
          <div className="p-3 rounded-2xl bg-oliveBrand/12 border border-oliveBrand/30 text-xs text-oliveDeep leading-relaxed">
            {notice}
          </div>
        )}

        {error && (
          <div className="p-3 rounded-2xl bg-blushed/12 border border-blushed/30 text-xs text-blushed leading-relaxed">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          {mode === 'signup' && (
            <div className="space-y-1">
              <label
                htmlFor="auth-name"
                className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block"
              >
                Seu Nome
              </label>
              <input
                id="auth-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Ex.: Marina Silva"
                className="w-full px-4 py-3 rounded-2xl bg-creamCard border border-silkIvory focus:border-oliveBrand focus:outline-none text-xs text-burgundy"
              />
            </div>
          )}

          <div className="space-y-1">
            <label
              htmlFor="auth-email"
              className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block"
            >
              E-mail
            </label>
            <input
              id="auth-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="voce@email.com"
              className="w-full px-4 py-3 rounded-2xl bg-creamCard border border-silkIvory focus:border-oliveBrand focus:outline-none text-xs text-burgundy"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="auth-password"
              className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block"
            >
              Senha (mínimo 6 caracteres)
            </label>
            <input
              id="auth-password"
              type="password"
              required
              minLength={6}
              autoComplete={
                mode === 'login' ? 'current-password' : 'new-password'
              }
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••"
              className="w-full px-4 py-3 rounded-2xl bg-creamCard border border-silkIvory focus:border-oliveBrand focus:outline-none text-xs text-burgundy"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[11px] font-semibold uppercase tracking-widest transition shadow-soft disabled:opacity-60 mt-1"
          >
            {loading
              ? 'Conectando...'
              : mode === 'login'
                ? 'Entrar no App'
                : 'Criar Minha Conta'}
          </button>
        </form>

        <p className="text-[10.5px] text-center text-feathers font-light">
          Seus dados de saúde ficam protegidos com criptografia e acesso
          exclusivo para você e a nutricionista Elen Azambuja.
        </p>
      </div>
    </div>
  );
}
