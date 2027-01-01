'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  q: string;
  a: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    q: 'A consulta online tem a mesma qualidade da presencial?',
    a: 'Sim. Acontece por videochamada privativa com a mesma profundidade clínica, leitura funcional de exames, plano alimentar sob medida e acesso ao seu aplicativo exclusivo.',
  },
  {
    q: 'Vou precisar cortar glúten, lactose e tudo o que gosto?',
    a: 'Não. Meu acompanhamento é livre de terrorismo nutricional. Ajustes só acontecem quando fazem sentido clínico para reduzir sua dor ou inflamação — sempre com substituições possíveis.',
  },
  {
    q: 'Como funciona a Anamnese Pré-Consulta?',
    a: 'Assim que confirmamos o seu horário pelo WhatsApp, eu envio o seu link exclusivo. Você preenche antes do encontro para eu já chegar conhecendo seus sintomas e rotina.',
  },
  {
    q: 'Preciso já ter exames prontos para a primeira consulta?',
    a: 'Não é obrigatório. Se tiver exames recentes, fazemos a leitura funcional juntos; caso contrário, avaliamos seus sintomas e direciono exatamente o que vale investigar.',
  },
];

export function LandingFaq() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="divide-y divide-silkIvory rounded-[26px] bg-creamCard border border-silkIvory shadow-soft overflow-hidden">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q}>
            <button
              type="button"
              id={`faq-toggle-${idx}`}
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              className="w-full px-6 sm:px-7 py-4.5 flex items-center justify-between gap-4 text-left hover:bg-paperIvory/75 transition cursor-pointer"
            >
              <span className="font-display text-lg sm:text-xl text-burgundy leading-snug">
                {item.q}
              </span>
              <span
                className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                  isOpen
                    ? 'bg-burgundy border-burgundy text-silkIvory rotate-180'
                    : 'bg-paperIvory border-silkIvory text-blushed'
                }`}
              >
                <ChevronDown className="w-3.5 h-3.5" />
              </span>
            </button>
            <div className="accordion-grid" data-open={isOpen ? 'true' : 'false'}>
              <div className="accordion-inner">
                <div className="px-6 sm:px-7 pb-5 pt-0.5">
                  <p className="text-sm text-oliveDeep/90 font-light leading-relaxed max-w-2xl">
                    {item.a}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
