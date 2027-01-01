import React from 'react';
import type { Metadata } from 'next';
import { NutriDashboard } from '@/components/NutriDashboard';

export const metadata: Metadata = {
  title: 'Painel Clínico — Elen Azambuja | Nutricionista',
  description:
    'Área exclusiva da nutricionista Elen Azambuja para acompanhamento de pacientes, exames funcionais e biblioteca.',
};

export default function NutriPage() {
  return <NutriDashboard />;
}
