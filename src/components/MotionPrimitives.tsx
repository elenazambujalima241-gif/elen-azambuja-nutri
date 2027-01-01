'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ClipboardList, MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '@/lib/brand';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  direction?: 'up' | 'left' | 'right' | 'scale';
}

/**
 * Scroll-triggered editorial reveal using IntersectionObserver.
 * Smooth cubic-bezier glide with automatic reduced-motion safety.
 */
export function Reveal({
  children,
  className = '',
  delayMs = 0,
  direction = 'up',
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      const id = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform =
    direction === 'left'
      ? 'translate3d(-24px, 0, 0)'
      : direction === 'right'
        ? 'translate3d(24px, 0, 0)'
        : direction === 'scale'
          ? 'scale(0.96)'
          : 'translate3d(0, 26px, 0)';

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0) scale(1)' : hiddenTransform,
        transition: `opacity 0.75s cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
        willChange: visible ? 'auto' : 'opacity, transform',
      }}
    >
      {children}
    </div>
  );
}

/**
 * Hairline scroll reading progress indicator at the very top of the viewport.
 */
export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[2.5px] bg-transparent pointer-events-none"
    >
      <div
        className="h-full bg-gradient-to-r from-oliveBrand via-blushed to-nudeEmber transition-[width] duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

const MARQUEE_TERMS = [
  'Endometriose',
  'Lipedema',
  'SOP & Resistência à Insulina',
  '4 Fases do Ciclo Menstrual',
  'Modulação Inflamatória',
  'Leitura Funcional de Exames',
  'Saúde Intestinal Feminina',
  'Zero Terrorismo Nutricional',
];

/**
 * Slow, continuous editorial ribbon below the Hero (pauses smoothly on hover).
 */
export function EditorialMarquee() {
  return (
    <div
      aria-label="Especialidades e pilares do atendimento"
      className="marquee-wrapper overflow-hidden bg-satin-burgundy text-silkIvory py-4 border-y border-blushed/30 select-none"
    >
      <div className="marquee-track items-center gap-10">
        {[...MARQUEE_TERMS, ...MARQUEE_TERMS].map((term, idx) => (
          <div
            key={`${term}-${idx}`}
            className="flex items-center gap-10 shrink-0"
          >
            <span className="font-display text-sm sm:text-base uppercase tracking-[0.24em] text-silkIvory/92">
              {term}
            </span>
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-nudeEmber/80"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Floating bottom conversion dock that glides in gently after scrolling past the hero.
 */
export function FloatingActionDock() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 520);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Olá, Elen! Vim pelo seu site e gostaria de agendar minha consulta nutricional em Saúde da Mulher.',
  )}`;

  return (
    <div
      className={`fixed bottom-4 sm:bottom-6 inset-x-0 z-40 flex justify-center px-4 pointer-events-none transition-all duration-500 ${
        visible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-6 pointer-events-none'
      }`}
    >
      <div className="pointer-events-auto glass-ivory border border-nudeEmber/55 rounded-full px-2.5 py-2 shadow-luxury flex items-center gap-2">
        <a
          href="#pre-consulta"
          className="btn-luxury px-4 sm:px-5 py-2.5 rounded-full bg-burgundy hover:bg-burgundyDeep text-silkIvory text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-[0.18em] inline-flex items-center gap-1.5"
        >
          <ClipboardList className="w-3.5 h-3.5 text-nudeEmber" />
          <span>Pré-Consulta</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-luxury px-4 sm:px-5 py-2.5 rounded-full bg-oliveBrand hover:bg-oliveDeep text-silkIvory text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-[0.18em] inline-flex items-center gap-1.5"
        >
          <MessageCircle className="w-3.5 h-3.5 text-silkIvory" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
