'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  q: string;
  a: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    q: 'Como funciona a consulta online? Tem a mesma profundidade da presencial?',
    a: 'Sim, exatamente a mesma profundidade clínica. A consulta acontece por videochamada em ambiente privativo, com análise completa da sua anamnese pré-consulta, leitura funcional de exames, construção do plano alimentar ao vivo e acesso posterior ao seu aplicativo exclusivo.',
  },
  {
    q: 'Preciso já ter exames de sangue prontos para a primeira consulta?',
    a: 'Não é obrigatório. Se você tiver exames dos últimos 6 a 12 meses, traga para fazermos a leitura funcional (olhando faixas ideais para a saúde feminina, não apenas o mínimo do laboratório). Caso não tenha, avaliamos seus sintomas e direciono exatamente o que vale investigar.',
  },
  {
    q: 'Vou precisar cortar glúten, lactose e tudo o que eu gosto?',
    a: 'De forma alguma. Meu trabalho é totalmente livre de terrorismo nutricional. Mudanças só acontecem quando fazem sentido clínico para reduzir sua dor, estufamento ou inflamação — sempre com substituições prazerosas, possíveis e adaptadas à sua rotina.',
  },
  {
    q: 'Por que preencher a Anamnese Pré-Consulta aqui na página antes do encontro?',
    a: 'Porque eu leio suas respostas antes mesmo de nos encontrarmos. Assim, não perdemos preciosos minutos de consulta preenchendo ficha básica e já vamos direto ao ponto: entender a raiz dos seus sintomas e montar sua estratégia.',
  },
  {
    q: 'O que está incluso no acompanhamento após a consulta?',
    a: 'Você recebe seu plano alimentar personalizado com opções de troca em 1 toque, protocolo individualizado de suplementação e chás moduladores, leitura funcional dos exames e acesso ao aplicativo exclusivo com lista de compras automática e biblioteca de receitas e guias.',
  },
  {
    q: 'Em quanto tempo começo a sentir melhora nas dores, inchaço ou cansaço?',
    a: 'Cada organismo tem seu ritmo, mas muitas pacientes já relatam redução de estufamento abdominal, melhora do intestino e mais energia nas primeiras 2 a 4 semanas. A modulação hormonal e inflamatória de endometriose, lipedema e SOP se consolida de forma consistente ao longo de 60 a 90 dias.',
  },
];

export function LandingFaq() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="divide-y divide-silkIvory rounded-[28px] bg-creamCard border border-silkIvory shadow-soft overflow-hidden">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q} className="transition-colors">
            <button
              type="button"
              id={`faq-toggle-${idx}`}
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              className="w-full px-6 sm:px-8 py-5 flex items-center justify-between gap-4 text-left hover:bg-paperIvory/75 transition cursor-pointer"
            >
              <span className="font-display text-lg sm:text-xl text-burgundy leading-snug">
                {item.q}
              </span>
              <span
                className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                  isOpen
                    ? 'bg-burgundy border-burgundy text-silkIvory rotate-180'
                    : 'bg-paperIvory border-silkIvory text-blushed'
                }`}
              >
                <ChevronDown className="w-4 h-4" />
              </span>
            </button>
            <div className="accordion-grid" data-open={isOpen ? 'true' : 'false'}>
              <div className="accordion-inner">
                <div className="px-6 sm:px-8 pb-6 pt-0.5">
                  <p className="text-sm text-oliveDeep/90 font-light leading-relaxed max-w-3xl">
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
