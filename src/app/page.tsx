import React from 'react';
import { AppShell } from '@/components/AppShell';
import { DEFAULT_GUIDES } from '@/lib/brand';

export default function HomePage() {
  return <AppShell initialGuides={DEFAULT_GUIDES} />;
}
