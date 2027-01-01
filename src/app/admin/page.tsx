import React from 'react';
import type { Metadata } from 'next';
import { AdminPortal } from '@/components/admin/AdminPortal';

export const metadata: Metadata = {
  title: 'Painel Admin — Elen Azambuja | Gestão Clínica',
  description:
    'Painel administrativo da nutricionista Elen Azambuja para gestão de pacientes, planos alimentares, exames funcionais, agenda e biblioteca VIP.',
};

export default function AdminPage() {
  return <AdminPortal />;
}
