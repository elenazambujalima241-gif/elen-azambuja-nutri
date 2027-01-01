'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { MonogramEA, OfficialLogoEA } from '@/components/Monogram';

interface AuthScreenProps {
  defaultMode?: 'login' | 'signup';
  defaultRole?: 'patient' | 'nutritionist';
  redirectAfter?: string;
}

export function AuthScreen({
  defaultMode = 'login',
  defaultRole = 'patient',
  redirectAfter,
}: AuthScreenProps) {
  const router = useRouter();
  const [mode, setMode] = useState<'login' | 'signup'>(defaultMode);
  const [asNutri, setAsNutri] = useState(defaultRole === 'nutritionist');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [clinicCode, setClinicCode] = useState('');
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
        const { data, error: signInErr } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (signInErr) {
          setError(
            signInErr.message.includes('Invalid login credentials')
              ? 'E-mail ou senha incorretos. Confira seus dados e tente novamente.'
              : signInErr.message
          );
          setLoading(false);
          return;
        }

        const uid = data.user?.id;
        if (uid && asNutri && clinicCode.trim()) {
          const { error: actErr } = await supabase
            .from('nutritionist_activations')
            .insert({ user_id: uid, submitted_code: clinicCode.trim() });
          if (actErr && !actErr.message.includes('duplicate')) {
            setError('Código da clínica inválido. Verifique e tente novamente.');
            setLoading(false);
            return;
          }
        }

        if (uid) {
          const { data: prof } = await supabase
            .from('profiles')
            .select('role')
            .eq('id', uid)
            .maybeSingle();

          if (prof?.role === 'nutritionist' || asNutri) {
            router.push(redirectAfter || '/admin');
          } else {
            router.push(redirectAfter || '/app');
          }
          router.refresh();
          return;
        }
      } else {
        const { data, error: signUpErr } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              full_name:
                fullName.trim() || (asNutri ? 'Elen Azambuja' : 'Paciente'),
            },
          },
        });

        if (signUpErr) {
          setError(signUpErr.message);
          setLoading(false);
          return;
        }

        if (data.session && data.user) {
          if (asNutri && clinicCode.trim()) {
            const { error: actErr } = await supabase
              .from('nutritionist_activations')
              .insert({
                user_id: data.user.id,
                submitted_code: clinicCode.trim(),
              });
            if (actErr) {
              setError(
                'Conta criada, mas o código da clínica é inválido. Tente ativar novamente em /admin.'
              );
              setLoading(false);
              return;
            }
            router.push('/admin');
            router.refresh();
            return;
          }

          router.push(redirectAfter || '/app');
          router.refresh();
          return;
        }

        setNotice(
          'Conta criada! Confirme o link enviado ao seu e-mail e depois faça login abaixo.'
        );
        setMode('login');
      }
    } catch {
      setError('Erro ao conectar com o servidor. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-paperIvory grid grid-cols-1 lg:grid-cols-12">
      {/* Lado Esquerdo — Editorial de Luxo */}
      <div className="hidden lg:flex lg:col-span-5 relative bg-satin-burgundy text-silkIvory flex-col justify-between p-12 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/auth-silk.jpg"
          alt="Identidade Editorial Elen Azambuja"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-burgundyDeep via-burgundy/65 to-burgundyDeep/40" />

        <div className="relative z-10 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs text-silkIvory/85 hover:text-white transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar ao início</span>
          </Link>
          <span className="text-[9.5px] uppercase tracking-[0.26em] text-nudeEmber">
            Saúde da Mulher
          </span>
        </div>

        <div className="relative z-10 flex flex-col items-center text-center space-y-6 my-auto">
          <OfficialLogoEA
            fg="#F4F1EA"
            muted="#C1A298"
            subtitle="NUTRICIONISTA"
            className="w-60 h-auto"
          />
          <div className="w-12 h-[1px] bg-nudeEmber/50" />
          <p className="font-serif italic text-2xl text-silkIvory leading-snug max-w-sm">
            “Não é sobre cortar tudo. É sobre estratégia, acolhimento e rotina
            real.”
          </p>
        </div>

        <div className="relative z-10 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-nudeEmber">
          <span>@elenazambuja.nutri</span>
          <span>Plataforma Segura</span>
        </div>
      </div>

      {/* Lado Direito — Formulário */}
      <div className="lg:col-span-7 flex flex-col justify-center items-center p-6 sm:p-12">
        <div className="w-full max-w-md space-y-7">
          <div className="flex items-center justify-between lg:hidden">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-sagebound hover:text-burgundy"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Voltar</span>
            </Link>
            <div className="w-9 h-9 rounded-full bg-oliveBrand flex items-center justify-center p-1.5">
              <MonogramEA stroke="#F4F1EA" className="w-full h-full" />
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-[10px] uppercase tracking-[0.24em] text-blushed font-semibold block">
              {asNutri ? 'Acesso da Nutricionista (Admin)' : 'Acesso à Plataforma'}
            </span>
            <h1 className="font-display text-4xl text-burgundy leading-tight">
              {mode === 'login' ? 'Bem-vinda de volta' : 'Crie sua conta'}
            </h1>
            <p className="text-xs text-burgundy/75 font-light leading-relaxed">
              {mode === 'login'
                ? 'Entre com seu e-mail e senha para acessar seu plano ou o painel clínico.'
                : 'Cadastre-se em segundos para salvar seus dados com segurança na nuvem.'}
            </p>
          </div>

          {/* Alternador Entrar / Criar Conta */}
          <div className="grid grid-cols-2 gap-1.5 bg-silkIvory p-1.5 rounded-full">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError(null);
              }}
              className={`py-2.5 rounded-full text-[10.5px] font-semibold uppercase tracking-widest transition ${
                mode === 'login'
                  ? 'bg-burgundy text-silkIvory shadow-soft'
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
              className={`py-2.5 rounded-full text-[10.5px] font-semibold uppercase tracking-widest transition ${
                mode === 'signup'
                  ? 'bg-burgundy text-silkIvory shadow-soft'
                  : 'text-burgundy/75'
              }`}
            >
              Criar Conta
            </button>
          </div>

          {notice && (
            <div className="p-4 rounded-2xl bg-oliveBrand/12 border border-oliveBrand/30 text-xs text-oliveDeep leading-relaxed">
              {notice}
            </div>
          )}

          {error && (
            <div className="p-4 rounded-2xl bg-blushed/12 border border-blushed/30 text-xs text-blushed leading-relaxed">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div className="space-y-1.5">
                <label
                  htmlFor="auth-fullname"
                  className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block"
                >
                  Nome Completo
                </label>
                <input
                  id="auth-fullname"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={asNutri ? 'Elen Azambuja' : 'Ex.: Marina Silva'}
                  className="w-full px-4 py-3.5 rounded-2xl bg-creamCard border border-silkIvory focus:border-oliveBrand focus:outline-none text-sm text-burgundy"
                />
              </div>
            )}

            <div className="space-y-1.5">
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
                placeholder="seu@email.com"
                className="w-full px-4 py-3.5 rounded-2xl bg-creamCard border border-silkIvory focus:border-oliveBrand focus:outline-none text-sm text-burgundy"
              />
            </div>

            <div className="space-y-1.5">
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
                className="w-full px-4 py-3.5 rounded-2xl bg-creamCard border border-silkIvory focus:border-oliveBrand focus:outline-none text-sm text-burgundy"
              />
            </div>

            {/* Opção Acesso Nutricionista Admin */}
            <div className="p-4 rounded-2xl bg-creamCard border border-silkIvory space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={asNutri}
                  onChange={(e) => setAsNutri(e.target.checked)}
                  className="w-4 h-4 accent-oliveBrand rounded"
                />
                <span className="text-xs font-medium text-burgundy flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-oliveBrand" />
                  Sou a nutricionista Elen Azambuja (Painel Admin)
                </span>
              </label>

              {asNutri && (
                <div className="space-y-1 pt-1">
                  <label
                    htmlFor="clinic-code"
                    className="text-[10px] font-semibold uppercase tracking-widest text-sagebound block"
                  >
                    Código da Clínica (obrigatório na 1ª ativação)
                  </label>
                  <input
                    id="clinic-code"
                    type="password"
                    value={clinicCode}
                    onChange={(e) => setClinicCode(e.target.value)}
                    placeholder="Digite o código da clínica (ex.: ELEN-NUTRI-2027)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-paperIvory border border-silkIvory focus:border-oliveBrand focus:outline-none text-xs text-burgundy"
                  />
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[11px] font-semibold uppercase tracking-widest transition shadow-luxury disabled:opacity-60"
            >
              {loading
                ? 'Conectando...'
                : mode === 'login'
                  ? 'Entrar na Plataforma'
                  : 'Criar Conta & Entrar'}
            </button>
          </form>

          <div className="pt-4 border-t border-silkIvory flex flex-wrap items-center justify-between gap-2 text-xs text-sagebound">
            <span>Quer explorar primeiro?</span>
            <Link
              href="/app"
              className="font-semibold text-blushed hover:underline"
            >
              Visualizar Portal da Paciente →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
