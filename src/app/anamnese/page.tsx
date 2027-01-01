import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { PreConsultPage } from '@/components/PreConsultPage';

export const metadata: Metadata = {
  title: 'Anamnese Pré-Consulta — Elen Azambuja | Nutricionista',
  description:
    'Preencha sua anamnese pré-consulta de Saúde da Mulher para a nutricionista Elen Azambuja analisar antes do seu atendimento.',
};

export default function AnamnesePublicRoute() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F5F2EC] flex items-center justify-center text-[#555749] text-sm">
          Carregando anamnese pré-consulta...
        </div>
      }
    >
      <PreConsultPage />
    </Suspense>
  );
}
