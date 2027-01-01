import React from 'react';
import type { Metadata } from 'next';
import { AuthScreen } from '@/components/AuthScreen';

export const metadata: Metadata = {
  title: 'Entrar — Elen Azambuja | Saúde da Mulher',
  description: 'Acesse o portal da paciente ou o painel clínico da nutricionista Elen Azambuja.',
};

export default function LoginPage() {
  return <AuthScreen defaultMode="login" />;
}
