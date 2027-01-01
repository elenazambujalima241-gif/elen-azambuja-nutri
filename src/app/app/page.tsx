import React from 'react';
import type { Metadata } from 'next';
import { PatientPortal } from '@/components/patient/PatientPortal';

export const metadata: Metadata = {
  title: 'Portal da Paciente — Elen Azambuja | Saúde da Mulher',
  description:
    'Acompanhamento nutricional completo: bússola do ciclo menstrual, plano alimentar inteligente, sintomas, exames funcionais e biblioteca VIP.',
};

export default function PatientAppPage() {
  return <PatientPortal />;
}
