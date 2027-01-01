import type {
  AnamnesisData,
  CyclePhase,
  CyclePhaseId,
  GuideItem,
  LabExam,
  MealItem,
  MealOption,
  PatientAppState,
  RoutineItem,
  SymptomField,
} from './types';

export const WHATSAPP_NUMBER = '5567981310151';
export const WHATSAPP_DISPLAY = '(67) 98131-0151';
export const INSTAGRAM_HANDLE = '@elenazambuja.nutri';

export const CLINICAL_CONDITIONS = [
  'Endometriose',
  'Lipedema',
  'SOP (Ovários Policísticos)',
  'TPM / Ciclo Irregular',
  'Resistência à Insulina',
  'Inflamação Intestinal / Disbiose',
  'Fadiga & Queda Capilar',
  'Tireoide / Hipotireoidismo',
  'Candidíase de Repetição',
  'Enxaqueca Menstrual',
];

export const PMS_SYMPTOMS_OPTIONS = [
  'Inchaço / retenção de líquido',
  'Cólica ou dor pélvica',
  'Dor ou peso nas pernas',
  'Vontade intensa de doce',
  'Irritabilidade / alteração de humor',
  'Enxaqueca / dor de cabeça',
  'Acne hormonal',
  'Sensibilidade nas mamas',
  'Fadiga / cansaço extremo',
  'Queda de cabelo / unhas fracas',
];

export const DIGESTIVE_SYMPTOMS_OPTIONS = [
  'Estufamento abdominal às 18h',
  'Gases excessivos',
  'Intestino preso / constipação',
  'Azia ou refluxo',
  'Digestão lenta / peso no estômago',
  'Dor ou cólica intestinal após comer',
  'Fezes amolecidas / urgência',
  'Náuseas frequentes',
];

export const BRISTOL_OPTIONS = [
  'Tipo 1–2 • Ressecadas / em bolinhas (esforço para evacuar)',
  'Tipo 3–4 • Formadas, macias e lisas (padrão ideal)',
  'Tipo 5–6 • Pastosas / fragmentadas / amolecidas',
  'Tipo 7 • Líquidas / diarreia frequente',
  'Alterna entre preso e solto ao longo do ciclo',
];

export const EXAM_TEMPLATES: Omit<LabExam, 'id' | 'value' | 'date'>[] = [
  {
    code: 'ferritina',
    name: 'Ferritina',
    category: 'Energia & Queda Capilar',
    unit: 'ng/mL',
    labRange: '15 a 150 ng/mL',
    idealMin: 70,
    idealMax: 110,
    scaleMax: 140,
    idealLabel: '70 a 110 ng/mL',
    note: 'Ferritina abaixo de 70 costuma explicar fadiga, queda capilar e cansaço na fase menstrual. Reforçar ferro + vitamina C nas refeições principais.',
  },
  {
    code: 'vitd',
    name: 'Vitamina D (25-OH)',
    category: 'Imunidade & Inflamação',
    unit: 'ng/mL',
    labRange: 'Acima de 20 ng/mL',
    idealMin: 45,
    idealMax: 65,
    scaleMax: 85,
    idealLabel: '45 a 65 ng/mL',
    note: 'Fundamental para modulação inflamatória em endometriose, lipedema e SOP. Ajustar exposição solar e suplementação individualizada.',
  },
  {
    code: 'insulina',
    name: 'Insulina em Jejum',
    category: 'Metabolismo & SOP',
    unit: 'µU/mL',
    labRange: '2,0 a 25,0 µU/mL',
    idealMin: 2.0,
    idealMax: 6.0,
    scaleMax: 18,
    idealLabel: 'Abaixo de 6,0 µU/mL',
    note: 'Insulina acima de 6 pode favorecer sono pós-almoço, desejo urgente de doce às 16h e ciclos irregulares.',
  },
  {
    code: 'b12',
    name: 'Vitamina B12',
    category: 'Disposição & Foco',
    unit: 'pg/mL',
    labRange: '200 a 900 pg/mL',
    idealMin: 600,
    idealMax: 850,
    scaleMax: 950,
    idealLabel: '600 a 850 pg/mL',
    note: 'Níveis ótimos preservam memória, disposição e metabolismo celular.',
  },
  {
    code: 'tsh',
    name: 'TSH (Tireoide)',
    category: 'Ritmo Metabólico',
    unit: 'mUI/L',
    labRange: '0,4 a 4,5 mUI/L',
    idealMin: 0.8,
    idealMax: 2.2,
    scaleMax: 5,
    idealLabel: '0,8 a 2,2 mUI/L',
    note: 'Avaliação funcional da tireoide junto a selênio, zinco e aporte proteico adequado.',
  },
  {
    code: 'pcr',
    name: 'PCR Ultrassensível',
    category: 'Marcador Inflamatório',
    unit: 'mg/L',
    labRange: 'Abaixo de 5,0 mg/L',
    idealMin: 0,
    idealMax: 1.0,
    scaleMax: 4,
    idealLabel: 'Abaixo de 1,0 mg/L',
    note: 'Indica nível de inflamação sistêmica de baixo grau, essencial no acompanhamento de lipedema e endometriose.',
  },
  {
    code: 'homocisteina',
    name: 'Homocisteína',
    category: 'Metilação & Inflamação',
    unit: 'µmol/L',
    labRange: '5,0 a 15,0 µmol/L',
    idealMin: 5.0,
    idealMax: 7.5,
    scaleMax: 16,
    idealLabel: 'Abaixo de 7,5 µmol/L',
    note: 'Marcador sensível de vitaminas do complexo B (B6, B9, B12) e saúde vascular.',
  },
  {
    code: 'zinco',
    name: 'Zinco Sérico',
    category: 'Pele, Ciclo & Imunidade',
    unit: 'µg/dL',
    labRange: '70 a 120 µg/dL',
    idealMin: 90,
    idealMax: 115,
    scaleMax: 140,
    idealLabel: '90 a 115 µg/dL',
    note: 'Cofator crucial para ovulação, controle de acne na SOP e saúde capilar.',
  },
];

export const SUPPLEMENT_TEMPLATES = [
  {
    time: '07h30',
    title: 'Shot Anti-inflamatório',
    desc: 'Cúrcuma, pimenta-do-reino e meio limão em 50 ml de água',
  },
  {
    time: '12h30',
    title: 'Ômega-3 EPA/DHA',
    desc: '2 cápsulas logo após o almoço para melhor absorção',
  },
  {
    time: '16h30',
    title: 'Chá Digestivo & Desinchaço',
    desc: 'Infusão morna de erva-doce com gengibre (ou cavalinha)',
  },
  {
    time: '21h30',
    title: 'Magnésio Inositol + Camomila',
    desc: 'Apoio ao relaxamento muscular, sono reparador e TPM',
  },
  {
    time: '08h00',
    title: 'Mio-Inositol 2g',
    desc: 'Diluído em água para sensibilidade à insulina e SOP',
  },
  {
    time: '12h30',
    title: 'Vitamina D3 + K2',
    desc: 'Junto ao almoço com fonte de gordura boa (azeite)',
  },
];

export const CYCLE_PHASES: Record<CyclePhaseId, CyclePhase> = {
  menstrual: {
    id: 'menstrual',
    short: 'Menstrual',
    name: 'Fase Menstrual',
    days: 'Dias 1 a 5 • Acolhimento',
    themeClass: 'bg-satin-burgundy',
    tag: 'Acolhimento & Anti-inflamação',
    hormones:
      'Estrogênio e progesterona em níveis baixos; maior sensibilidade inflamatória e necessidade de conforto digestivo.',
    focus:
      'Priorizar refeições mornas, ferro associado à vitamina C, gorduras anti-inflamatórias e chás calmantes para suavizar cólicas.',
    foods: [
      'Feijão + gotas de limão',
      'Salmão ou sardinha',
      'Cacau 70%',
      'Chá de camomila e gengibre',
    ],
    elenTip:
      '“Nos dias de fluxo, desacelere a cobrança. Pratos mornos, cúrcuma e hidratação constante aliviam o desconforto pélvico.”',
  },
  folicular: {
    id: 'folicular',
    short: 'Folicular',
    name: 'Fase Folicular',
    days: 'Dias 6 a 13 • Renovação',
    themeClass: 'bg-olive-editorial',
    tag: 'Vitalidade & Renovação',
    hormones:
      'Estrogênio em ascensão gradual, favorecendo energia, foco mental e melhor sensibilidade à insulina.',
    focus:
      'Investir em vegetais frescos, sementes de linhaça e abóbora, proteínas leves e carboidratos complexos para nutrir os folículos.',
    foods: [
      'Brócolis e folhas verdes',
      'Semente de abóbora',
      'Ovos e carnes magras',
      'Frutas frescas da estação',
    ],
    elenTip:
      '“É uma ótima fase para incluir saladas crocantes, sementes e testar receitas novas com leveza e disposição.”',
  },
  ovulatoria: {
    id: 'ovulatoria',
    short: 'Ovulatória',
    name: 'Fase Ovulatória',
    days: 'Dias 14 a 16 • Vitalidade',
    themeClass: 'bg-sage-editorial',
    tag: 'Antioxidantes & Intestino',
    hormones:
      'Pico de estrogênio e LH; disposição elevada enquanto fígado e intestino trabalham na metabolização hormonal.',
    focus:
      'Reforçar fibras prebióticas, polifenóis antioxidantes e água para manter o intestino ativo e prevenir inchaço.',
    foods: [
      'Frutas vermelhas',
      'Azeite extravirgem',
      'Chia e aveia',
      'Vegetais bem coloridos',
    ],
    elenTip:
      '“Capriche nas fibras e na água nesta janela — um intestino regular é o maior aliado do seu equilíbrio estrogênico.”',
  },
  lutea: {
    id: 'lutea',
    short: 'Lútea',
    name: 'Fase Lútea',
    days: 'Dias 17 a 28 • Estabilidade',
    themeClass: 'bg-blushed-editorial',
    tag: 'Saciedade & Estabilidade',
    hormones:
      'Progesterona predominante; leve aumento do gasto energético e maior sensibilidade a quedas de glicemia à tarde.',
    focus:
      'Garantir proteína + fibra desde o café da manhã, magnésio e vitamina B6 para reduzir TPM, retenção e urgência por doces.',
    foods: [
      'Abacate e castanhas',
      'Banana + canela',
      'Grão-de-bico',
      'Água + chá de erva-doce',
    ],
    elenTip:
      '“Sentir um pouco mais de fome na fase lútea é fisiológico. Estruture seu lanche das 16h para evitar o ciclo de culpa com doces.”',
  },
};

export const DEFAULT_ROUTINE: RoutineItem[] = [
  {
    id: 'r1',
    time: '07h30',
    title: 'Shot Anti-inflamatório',
    desc: 'Cúrcuma, pimenta-do-reino e meio limão em 50 ml de água',
    done: true,
    sortOrder: 1,
  },
  {
    id: 'r2',
    time: '12h30',
    title: 'Ômega-3 EPA/DHA',
    desc: '2 cápsulas logo após o almoço para melhor absorção',
    done: true,
    sortOrder: 2,
  },
  {
    id: 'r3',
    time: '16h30',
    title: 'Chá Digestivo & Desinchaço',
    desc: 'Infusão morna de erva-doce com gengibre (ou cavalinha)',
    done: false,
    sortOrder: 3,
  },
  {
    id: 'r4',
    time: '21h30',
    title: 'Magnésio Inositol + Camomila',
    desc: 'Apoio ao relaxamento muscular, sono reparador e TPM',
    done: false,
    sortOrder: 4,
  },
];

export const MEAL_CATALOG: MealItem[] = [
  {
    id: 'cafe',
    time: '07h45',
    name: 'Café da Manhã',
    goal: 'Estabilidade Glicêmica',
    slots: [
      {
        slotId: 'cafe-prot',
        options: [
          {
            id: 'ovos-curcuma',
            name: 'Ovos mexidos com cúrcuma e azeite',
            portion: '2 unidades',
            shopping: [
              { item: 'Ovos caipiras (dúzia)', cat: 'Proteínas & Ovos' },
              {
                item: 'Cúrcuma em pó + azeite extravirgem',
                cat: 'Sementes, Grãos & Chás',
              },
            ],
          },
          {
            id: 'omelete-espinafre',
            name: 'Omelete macio com espinafre e tomate',
            portion: '2 ovos + 1 punhado',
            shopping: [
              { item: 'Ovos caipiras (dúzia)', cat: 'Proteínas & Ovos' },
              { item: 'Espinafre fresco e tomate-cereja', cat: 'Hortifruti' },
            ],
          },
          {
            id: 'tofu-curcuma',
            name: 'Tofu mexido temperado com cúrcuma e ervas',
            portion: '120 g',
            shopping: [
              { item: 'Tofu firme natural', cat: 'Proteínas & Ovos' },
              {
                item: 'Cúrcuma em pó + azeite extravirgem',
                cat: 'Sementes, Grãos & Chás',
              },
            ],
          },
          {
            id: 'crepioca-sementes',
            name: 'Crepioca fina com linhaça e chia',
            portion: '1 ovo + 2 col. goma',
            shopping: [
              { item: 'Ovos caipiras (dúzia)', cat: 'Proteínas & Ovos' },
              {
                item: 'Goma de tapioca + sementes de chia e linhaça',
                cat: 'Sementes, Grãos & Chás',
              },
            ],
          },
        ],
      },
      {
        slotId: 'cafe-fruta',
        options: [
          {
            id: 'frutas-vermelhas',
            name: 'Frutas vermelhas com semente de abóbora',
            portion: '1 xícara + 1 col. sopa',
            shopping: [
              { item: 'Morangos e mirtilos', cat: 'Hortifruti' },
              {
                item: 'Semente de abóbora tostada',
                cat: 'Sementes, Grãos & Chás',
              },
            ],
          },
          {
            id: 'mamao-chia',
            name: 'Mamão papaia com chia e gotas de limão',
            portion: '½ unidade + 1 col. sopa',
            shopping: [
              { item: 'Mamão papaia e limão taiti', cat: 'Hortifruti' },
              { item: 'Sementes de chia', cat: 'Sementes, Grãos & Chás' },
            ],
          },
          {
            id: 'kiwi-aveia',
            name: 'Kiwi fatiado com farelo de aveia',
            portion: '2 unid. + 1 col. sopa',
            shopping: [
              { item: 'Kiwi maduro', cat: 'Hortifruti' },
              { item: 'Farelo de aveia', cat: 'Sementes, Grãos & Chás' },
            ],
          },
          {
            id: 'banana-canela',
            name: 'Banana morna com canela e castanhas',
            portion: '1 unid. + 3 castanhas',
            shopping: [
              { item: 'Banana prata', cat: 'Hortifruti' },
              {
                item: 'Canela em pó e castanha-do-pará',
                cat: 'Sementes, Grãos & Chás',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'almoco',
    time: '12h30',
    name: 'Almoço Anti-inflamatório',
    goal: 'Modulação Inflamatória',
    slots: [
      {
        slotId: 'almoco-veg',
        options: [
          {
            id: 'salada-brocolis',
            name: 'Folhas verde-escuras + brócolis no vapor + azeite',
            portion: '½ do prato',
            shopping: [{ item: 'Rúcula, agrião e brócolis', cat: 'Hortifruti' }],
          },
          {
            id: 'legumes-assados',
            name: 'Abobrinha, cenoura e couve-flor assadas com alecrim',
            portion: '½ do prato',
            shopping: [
              { item: 'Abobrinha, cenoura e couve-flor', cat: 'Hortifruti' },
            ],
          },
          {
            id: 'salada-morna',
            name: 'Salada morna de folhas com tomate-cereja e sementes',
            portion: '½ do prato',
            shopping: [
              { item: 'Mix de folhas e tomate-cereja', cat: 'Hortifruti' },
            ],
          },
          {
            id: 'couve-refogada',
            name: 'Couve manteiga refogada no alho + salada de pepino',
            portion: '½ do prato',
            shopping: [
              { item: 'Couve manteiga e pepino japonês', cat: 'Hortifruti' },
            ],
          },
        ],
      },
      {
        slotId: 'almoco-prot',
        options: [
          {
            id: 'salmao-ervas',
            name: 'Filé de salmão ou tilápia assada com ervas',
            portion: '1 filé médio (130 g)',
            shopping: [
              { item: 'Filé de salmão ou tilápia', cat: 'Proteínas & Ovos' },
            ],
          },
          {
            id: 'frango-desfiado',
            name: 'Peito de frango grelhado com limão e cúrcuma',
            portion: '1 filé médio (130 g)',
            shopping: [{ item: 'Peito de frango', cat: 'Proteínas & Ovos' }],
          },
          {
            id: 'patinho-acebolado',
            name: 'Iscas de patinho grelhadas com cebola roxa',
            portion: '120 g',
            shopping: [{ item: 'Patinho em iscas', cat: 'Proteínas & Ovos' }],
          },
          {
            id: 'grao-bico-quinoa',
            name: 'Bowl proteico de grão-de-bico com quinoa',
            portion: '1 concha cheia',
            shopping: [
              {
                item: 'Grão-de-bico e quinoa em grãos',
                cat: 'Sementes, Grãos & Chás',
              },
            ],
          },
        ],
      },
      {
        slotId: 'almoco-carbo',
        options: [
          {
            id: 'arroz-feijao',
            name: 'Arroz integral ou parboilizado + feijão com limão',
            portion: '3 col. + 1 concha',
            shopping: [
              {
                item: 'Arroz parboilizado/integral e feijão carioca',
                cat: 'Sementes, Grãos & Chás',
              },
            ],
          },
          {
            id: 'pure-abobora',
            name: 'Purê cremoso de abóbora cabotiá com gengibre',
            portion: '4 col. sopa',
            shopping: [
              { item: 'Abóbora cabotiá e gengibre fresco', cat: 'Hortifruti' },
            ],
          },
          {
            id: 'batata-doce',
            name: 'Batata-doce assada em rodelas com azeite',
            portion: '1 unidade média',
            shopping: [{ item: 'Batata-doce rosada', cat: 'Hortifruti' }],
          },
          {
            id: 'mandioquinha',
            name: 'Mandioquinha cozida com salsinha fresca',
            portion: '3 col. sopa',
            shopping: [{ item: 'Mandioquinha e salsinha', cat: 'Hortifruti' }],
          },
        ],
      },
    ],
  },
  {
    id: 'lanche',
    time: '16h00',
    name: 'Lanche Estratégico das 16h',
    goal: 'Controle do Doce & Energia',
    slots: [
      {
        slotId: 'lanche-item',
        options: [
          {
            id: 'iogurte-cacau',
            name: 'Iogurte natural integral + nibs de cacau + chia + morango',
            portion: '1 pote + 1 col. chá',
            shopping: [
              {
                item: 'Iogurte natural integral (2 ingredientes)',
                cat: 'Proteínas & Ovos',
              },
              { item: 'Nibs de cacau 100%', cat: 'Sementes, Grãos & Chás' },
            ],
          },
          {
            id: 'abacate-cacau',
            name: 'Creme de abacate com cacau 100% e canela',
            portion: '3 col. sopa + 1 col. chá',
            shopping: [
              { item: 'Abacate avocado', cat: 'Hortifruti' },
              { item: 'Cacau em pó 100%', cat: 'Sementes, Grãos & Chás' },
            ],
          },
          {
            id: 'maca-pasta',
            name: 'Maçã fatiada com pasta de amendoim integral e canela',
            portion: '1 unid. + 1 col. sopa',
            shopping: [
              { item: 'Maçã fuji', cat: 'Hortifruti' },
              {
                item: 'Pasta de amendoim integral sem açúcar',
                cat: 'Sementes, Grãos & Chás',
              },
            ],
          },
          {
            id: 'mix-castanhas',
            name: 'Mix de castanhas + 2 quadradinhos de chocolate 70%',
            portion: '1 punhado pequeno',
            shopping: [
              {
                item: 'Castanhas variadas + chocolate 70% cacau',
                cat: 'Sementes, Grãos & Chás',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'jantar',
    time: '19h45',
    name: 'Jantar Leve & Reparador',
    goal: 'Conforto Digestivo & Sono',
    slots: [
      {
        slotId: 'jantar-item',
        options: [
          {
            id: 'creme-abobora-frango',
            name: 'Creme morno de abóbora com frango desfiado e semente de abóbora',
            portion: '1 bowl fundo',
            shopping: [
              { item: 'Abóbora cabotiá e gengibre fresco', cat: 'Hortifruti' },
              { item: 'Peito de frango', cat: 'Proteínas & Ovos' },
            ],
          },
          {
            id: 'wrap-omelete',
            name: 'Panqueca de aveia com recheio de frango e folhas verdes',
            portion: '1 unidade média',
            shopping: [
              { item: 'Farelo de aveia', cat: 'Sementes, Grãos & Chás' },
              { item: 'Mix de folhas verdes', cat: 'Hortifruti' },
            ],
          },
          {
            id: 'peixe-legumes',
            name: 'Peixe grelhado leve com legumes salteados no azeite',
            portion: '1 filé + 1 xícara',
            shopping: [
              { item: 'Filé de tilápia', cat: 'Proteínas & Ovos' },
              { item: 'Abobrinha e cenoura', cat: 'Hortifruti' },
            ],
          },
          {
            id: 'salada-completa',
            name: 'Salada completa morna com ovos cozidos, abacate e quinoa',
            portion: '1 prato fundo',
            shopping: [
              { item: 'Ovos caipiras (dúzia)', cat: 'Proteínas & Ovos' },
              { item: 'Abacate avocado', cat: 'Hortifruti' },
            ],
          },
        ],
      },
    ],
  },
];

export const SYMPTOM_FIELDS: SymptomField[] = [
  {
    id: 'colica',
    label: 'Cólica / Dor Pélvica',
    type: 'pain',
    scale: ['Nenhuma', 'Leve', 'Moderada', 'Intensa'],
  },
  {
    id: 'inchaco',
    label: 'Inchaço Abdominal às 18h',
    type: 'pain',
    scale: ['Nenhum', 'Leve', 'Moderado', 'Intenso'],
  },
  {
    id: 'pernas',
    label: 'Peso / Dor nas Pernas',
    type: 'pain',
    scale: ['Nenhum', 'Leve', 'Moderado', 'Intenso'],
  },
  {
    id: 'doce',
    label: 'Vontade de Doce à Tarde',
    type: 'pain',
    scale: ['Tranquila', 'Leve', 'Forte', 'Urgente'],
  },
  {
    id: 'energia',
    label: 'Nível de Energia Hoje',
    type: 'positive',
    scale: ['Baixa', 'Oscilando', 'Boa', 'Ótima'],
  },
  {
    id: 'sono',
    label: 'Qualidade do Sono',
    type: 'positive',
    scale: ['Ruim', 'Agitado', 'Bom', 'Reparador'],
  },
  {
    id: 'intestino',
    label: 'Funcionamento Intestinal',
    type: 'positive',
    scale: ['Preso', 'Lento', 'Regular', 'Ótimo'],
  },
];

export const DEFAULT_EXAMS: LabExam[] = [
  {
    id: 'ferritina',
    code: 'ferritina',
    name: 'Ferritina',
    category: 'Energia & Queda Capilar',
    value: 34,
    unit: 'ng/mL',
    date: '12/12/2026',
    labRange: '15 a 150 ng/mL',
    idealMin: 70,
    idealMax: 110,
    scaleMax: 140,
    idealLabel: '70 a 110 ng/mL',
    note: 'Mesmo estando dentro da referência comum do laboratório, ferritina abaixo de 70 costuma explicar fadiga persistente, queda capilar e cansaço na fase menstrual. Vamos reforçar ferro + vitamina C no almoço.',
  },
  {
    id: 'vitd',
    code: 'vitd',
    name: 'Vitamina D (25-OH)',
    category: 'Imunidade & Inflamação',
    value: 29,
    unit: 'ng/mL',
    date: '12/12/2026',
    labRange: 'Acima de 20 ng/mL',
    idealMin: 45,
    idealMax: 65,
    scaleMax: 85,
    idealLabel: '45 a 65 ng/mL',
    note: 'Essencial para modular inflamação em quadros de endometriose, lipedema e SOP. O valor atual está subótimo — manteremos a exposição solar estratégica e a suplementação ajustada.',
  },
  {
    id: 'insulina',
    code: 'insulina',
    name: 'Insulina em Jejum',
    category: 'Metabolismo & SOP',
    value: 9.4,
    unit: 'µU/mL',
    date: '12/12/2026',
    labRange: '2,0 a 25,0 µU/mL',
    idealMin: 2.0,
    idealMax: 6.0,
    scaleMax: 18,
    idealLabel: 'Abaixo de 6,0 µU/mL',
    note: 'A insulina acima de 6 já pode favorecer sono pós-almoço, desejo urgente de doce às 16h e ciclos irregulares. A ordem inteligente do prato (fibras + proteína antes do carboidrato) atua direto aqui.',
  },
  {
    id: 'b12',
    code: 'b12',
    name: 'Vitamina B12',
    category: 'Disposição & Foco',
    value: 430,
    unit: 'pg/mL',
    date: '12/12/2026',
    labRange: '200 a 900 pg/mL',
    idealMin: 600,
    idealMax: 850,
    scaleMax: 950,
    idealLabel: '600 a 850 pg/mL',
    note: 'Valores intermediários podem manter sensação de névoa mental e baixa energia. Vamos acompanhar a evolução com ajuste proteico e reavaliar no próximo ciclo de exames.',
  },
  {
    id: 'tsh',
    code: 'tsh',
    name: 'TSH (Tireoide)',
    category: 'Ritmo Metabólico',
    value: 1.8,
    unit: 'mUI/L',
    date: '12/12/2026',
    labRange: '0,4 a 4,5 mUI/L',
    idealMin: 0.8,
    idealMax: 2.2,
    scaleMax: 5,
    idealLabel: '0,8 a 2,2 mUI/L',
    note: 'Excelente resultado dentro da faixa funcional! Continuaremos garantindo aporte de selênio (castanha-do-pará), zinco e proteína para preservar a saúde da tireoide.',
  },
  {
    id: 'pcr',
    code: 'pcr',
    name: 'PCR Ultrassensível',
    category: 'Marcador Inflamatório',
    value: 0.7,
    unit: 'mg/L',
    date: '12/12/2026',
    labRange: 'Abaixo de 5,0 mg/L',
    idealMin: 0,
    idealMax: 1.0,
    scaleMax: 4,
    idealLabel: 'Abaixo de 1,0 mg/L',
    note: 'Inflamação sistêmica sob excelente controle! Reflexo direto da constância com ômega-3, frutas vermelhas, cúrcuma e hidratação.',
  },
];

export const DEFAULT_GUIDES: GuideItem[] = [
  {
    id: 'g1',
    slug: 'overnight-anti-inflamatorio',
    category: 'Receitas',
    readTime: '3 min',
    tag: 'Café da Manhã • Fase Lútea',
    title: 'Overnight Anti-inflamatório de Frutas Vermelhas e Chia',
    summary:
      'Café da manhã pronto em 2 minutos na noite anterior, rico em antocianinas, fibras e saciedade.',
    sections: [
      {
        heading: 'Ingredientes',
        items: [
          '1 pote de iogurte natural integral (apenas leite e fermento)',
          '1 colher de sopa de sementes de chia',
          '2 colheres de sopa de aveia em flocos finos',
          '½ xícara de morangos e mirtilos picados',
          '1 pitada de canela e 1 colher de chá de semente de abóbora',
        ],
      },
      {
        heading: 'Modo de Preparo',
        items: [
          'Misture o iogurte, a chia, a aveia e a canela em um potinho de vidro com tampa.',
          'Disponha as frutas vermelhas por cima e deixe na geladeira durante a noite.',
          'Pela manhã, finalize com as sementes de abóbora crocantes.',
        ],
      },
    ],
    elenNote:
      'Excelente opção para manhãs corridas na fase lútea ou na SOP: a combinação de proteína + fibras evita o pico de insulina logo cedo.',
  },
  {
    id: 'g2',
    slug: 'creme-abobora-gengibre-curcuma',
    category: 'Receitas',
    readTime: '4 min',
    tag: 'Jantar • Fase Menstrual',
    title: 'Creme de Abóbora com Gengibre e Cúrcuma para Cólicas',
    summary:
      'Refeição morna, leve e acolhedora pensada para aliviar inflamação pélvica e inchaço.',
    sections: [
      {
        heading: 'Ingredientes',
        items: [
          '300 g de abóbora cabotiá picada',
          '1 pedaço pequeno (2 cm) de gengibre fresco ralado',
          '1 colher de chá de cúrcuma + pitada de pimenta-do-reino',
          '1 colher de sopa de azeite extravirgem',
          '100 g de frango desfiado (ou grão-de-bico cozido) para finalizar',
        ],
      },
      {
        heading: 'Modo de Preparo',
        items: [
          'Cozinhe a abóbora com alho, cebola e gengibre até ficar bem macia.',
          'Bata até formar um creme aveludado, acerte o sal e adicione a cúrcuma com pimenta.',
          'Sirva quente com o frango desfiado e um fio generoso de azeite extravirgem.',
        ],
      },
    ],
    elenNote:
      'Alimentos mornos e especiarias bioativas reduzem a cascata de prostaglandinas que intensificam as cólicas menstruais.',
  },
  {
    id: 'g3',
    slug: 'guia-ler-rotulos-sem-paranoia',
    category: 'Rótulos',
    readTime: '3 min',
    tag: 'Autonomia no Mercado',
    title: 'Guia Prático: Como Ler Rótulos sem Paranoia',
    summary:
      '3 passos rápidos para escolher produtos melhores no supermercado em menos de 15 segundos.',
    sections: [
      {
        heading: 'Checklist da Elen no Corredor',
        items: [
          '1. Ignore a tabela de calorias na frente e olhe direto para a Lista de Ingredientes.',
          '2. Os ingredientes aparecem em ordem decrescente: os 3 primeiros compõem a maior parte do produto.',
          '3. Prefira listas curtas com nomes que você reconhece na cozinha (evite excesso de xaropes, maltodextrina e gordura vegetal hidrogenada).',
        ],
      },
      {
        heading: 'Atenção aos “Disfarces” do Açúcar',
        items: [
          'Fique atenta a termos como xarope de glicose, açúcar invertido, maltodextrina e dextrose — comuns em produtos rotulados como “fit” ou “integral”.',
        ],
      },
    ],
    elenNote:
      'Ler rótulos serve para te dar clareza e liberdade de escolha, nunca para gerar medo ou ansiedade ao fazer compras.',
  },
  {
    id: 'g4',
    slug: 'sobrevivencia-restaurantes-viagens',
    category: 'Restaurantes',
    readTime: '3 min',
    tag: 'Vida Social Real',
    title: 'Sobrevivência em Restaurantes, Viagens e Eventos',
    summary:
      'Como aproveitar jantares fora com prazer mantendo o conforto digestivo e a energia no dia seguinte.',
    sections: [
      {
        heading: 'Antes e Durante o Evento',
        items: [
          'Não passe o dia em jejum para “compensar” o jantar — chegar com muita fome aumenta desconforto e distensão.',
          'Comece por uma entrada de folhas ou legumes (a fibra protege a curva glicêmica).',
          'Intercale cada taça de bebida com um copo de água com gás e limão.',
        ],
      },
      {
        heading: 'No Dia Seguinte',
        items: [
          'Nada de punição ou detox radical! Apenas retome normalmente a hidratação, frutas ricas em água e seu café da manhã proteico.',
        ],
      },
    ],
    elenNote:
      'Vida social saudável faz parte da saúde da mulher. Uma refeição especial nunca anula a sua constância da semana.',
  },
  {
    id: 'g5',
    slug: 'protocolo-gentil-intestino-preso',
    category: 'Intestino',
    readTime: '4 min',
    tag: 'Desinchaço & Leveza',
    title: 'Protocolo Gentil para Intestino Preso e Estufamento',
    summary:
      'Ajustes simples de rotina que ativam a motilidade intestinal sem depender de laxantes.',
    sections: [
      {
        heading: '4 Pilares Diários',
        items: [
          'Hidratação real: fibra sem água piora o ressecamento. Busque atingir sua meta de água no app.',
          'Fibras solúveis gentis: kiwi, mamão, chia hidratada e aveia ajudam a formar o bolo fecal sem excesso de gases.',
          'Mastigação consciente: reserve ao menos 15 minutos longe das telas nas refeições principais.',
          'Posição fisiológica: usar um banquinho para elevar os joelhos ao ir ao banheiro facilita o esvaziamento.',
        ],
      },
    ],
    elenNote:
      'O intestino é a principal via de eliminação do excesso de estrogênio. Cuidar dele melhora tanto o inchaço quanto a TPM e a endometriose.',
  },
  {
    id: 'g6',
    slug: 'estrategia-das-16h-doce',
    category: 'Receitas',
    readTime: '3 min',
    tag: 'SOP & TPM',
    title: 'A Estratégia das 16h contra a Vontade Urgente de Doce',
    summary:
      'Por que o desejo por açúcar aparece no fim da tarde e 3 combinações práticas para a bolsa.',
    sections: [
      {
        heading: '3 Combinações Anti-Compulsão',
        items: [
          'Opção 1: 1 maçã + 1 colher de sopa de pasta de amendoim integral com canela.',
          'Opção 2: Iogurte natural + 1 colher de chá de cacau 100% + frutas vermelhas.',
          'Opção 3: 1 punhado de castanhas + 2 quadradinhos de chocolate 70% saboreados devagar com chá morno.',
        ],
      },
    ],
    elenNote:
      'Planejar o lanche das 16h antes de a fome apertar transforma completamente a sua tranquilidade à noite.',
  },
];

export const DEFAULT_SELECTED_OPTIONS: Record<string, string> = {
  'cafe-prot': 'ovos-curcuma',
  'cafe-fruta': 'frutas-vermelhas',
  'almoco-veg': 'salada-brocolis',
  'almoco-prot': 'salmao-ervas',
  'almoco-carbo': 'arroz-feijao',
  'lanche-item': 'iogurte-cacau',
  'jantar-item': 'creme-abobora-frango',
};

export const DEFAULT_ANAMNESIS: AnamnesisData = {
  age: '',
  occupation: '',
  main_complaint: '',
  goal_90_days: '',
  conditions: [],
  family_history: '',

  menstruates: '',
  contraceptive_method: '',
  cycle_duration_days: '',
  flow_duration_days: '',
  flow_intensity: '',
  cramp_intensity: '',
  pms_symptoms: [],
  hormonal_diagnoses_notes: '',

  bowel_frequency: '',
  bristol_scale: '',
  digestive_symptoms: [],
  trigger_foods: '',

  wake_sleep_schedule: '',
  meals_per_day: '',
  cooking_routine: '',
  typical_day_food: '',
  craving_peak_time: '',
  food_relationship: '',
  water_habit: '',
  caffeine_alcohol: '',
  allergies: '',
  food_preferences: '',

  sleep_hours: '',
  sleep_quality: '',
  stress_level: '',
  physical_activity: '',
  medications: '',
  supplements_in_use: '',
  surgeries_and_notes: '',
  routine_notes: '',
};

export function calculateAnamnesisCompletion(a: AnamnesisData): number {
  const checks = [
    Boolean(a.age?.trim()),
    Boolean(a.main_complaint?.trim()),
    Boolean(a.goal_90_days?.trim()),
    a.conditions.length > 0,
    Boolean(a.menstruates?.trim()),
    Boolean(a.cramp_intensity?.trim()),
    a.pms_symptoms.length > 0,
    Boolean(a.bowel_frequency?.trim()),
    Boolean(a.bristol_scale?.trim()),
    Boolean(a.typical_day_food?.trim()),
    Boolean(a.water_habit?.trim()),
    Boolean(a.sleep_hours?.trim()),
    Boolean(a.stress_level?.trim()),
    Boolean(a.physical_activity?.trim()),
    Boolean(a.medications?.trim()),
  ];
  const filled = checks.filter(Boolean).length;
  return Math.round((filled / checks.length) * 100);
}

export function createDefaultPatientState(): PatientAppState {
  return {
    profile: {
      role: 'patient',
      fullName: 'Marina Silva',
      status: 'ativa',
      focusTags: ['Modulação Inflamatória', 'Ciclo Menstrual'],
      cycleDay: 22,
      cycleLength: 28,
      planType: 'Plano Trimestral Ativo',
      cycleObjective:
        'Reduzir cólicas e inchaço pré-menstrual através de densidade nutricional e controle glicêmico.',
      bioactiveFocus:
        'Ômega-3, magnésio, fibras prebióticas, cúrcuma e chás moduladores (camomila e erva-doce).',
      nextConsultTitle: 'Retorno de 30 Dias',
      nextConsultDate: '18 de Maio',
      nextConsultTime: '14h30 (MS)',
      nextConsultMode: 'On-line',
      anamnesis: { ...DEFAULT_ANAMNESIS },
    },
    cyclePhase: 'lutea',
    waterMl: 1500,
    waterGoalMl: 2250,
    routine: DEFAULT_ROUTINE.map((r) => ({ ...r })),
    exams: DEFAULT_EXAMS.map((e) => ({ ...e })),
    mealPlan: {
      title: 'Plano Alimentar Anti-inflamatório',
      phaseFocus: 'Adaptação por Fases do Ciclo',
      notes:
        'Priorize mastigação consciente, ordem inteligente do prato (fibras + proteína) e substituições livres conforme sua rotina — sem contagem de calorias.',
      meals: MEAL_CATALOG,
    },
    mealsDone: { cafe: true, almoco: true, lanche: false, jantar: false },
    selectedOptions: { ...DEFAULT_SELECTED_OPTIONS },
    shoppingChecked: {},
    todaySymptoms: {
      colica: 1,
      inchaco: 1,
      pernas: 0,
      doce: 1,
      energia: 2,
      sono: 2,
      intestino: 3,
    },
    symptomNote: '',
    symptomLoggedToday: false,
    weeklyHistory: [
      { date: 'Sem 1', label: 'Sem 1', discomfort: 82, energy: 38 },
      { date: 'Sem 2', label: 'Sem 2', discomfort: 64, energy: 55 },
      { date: 'Sem 3', label: 'Sem 3', discomfort: 46, energy: 72 },
      { date: 'Sem 4', label: 'Sem 4', discomfort: 32, energy: 84 },
      { date: 'Hoje', label: 'Hoje', discomfort: 25, energy: 88 },
    ],
    preConsultChecks: {
      exames: true,
      duvidas: false,
      diario: true,
    },
    appointments: [],
  };
}

export function getOptionForSlot(
  slotId: string,
  selectedOptions: Record<string, string>,
  meals: MealItem[] = MEAL_CATALOG
): MealOption | null {
  for (const meal of meals) {
    for (const slot of meal.slots) {
      if (slot.slotId === slotId) {
        const chosenId = selectedOptions[slotId];
        return slot.options.find((o) => o.id === chosenId) || slot.options[0] || null;
      }
    }
  }
  return null;
}

export function buildShoppingList(
  selectedOptions: Record<string, string>,
  meals: MealItem[] = MEAL_CATALOG
): Record<string, string[]> {
  const grouped: Record<string, string[]> = {
    Hortifruti: [],
    'Proteínas & Ovos': [],
    'Sementes, Grãos & Chás': ['Chá de camomila, erva-doce e melissa'],
  };
  const seen = new Set<string>(['Chá de camomila, erva-doce e melissa']);

  for (const meal of meals) {
    for (const slot of meal.slots) {
      const opt = getOptionForSlot(slot.slotId, selectedOptions, meals);
      if (opt) {
        if (opt.shopping && opt.shopping.length > 0) {
          for (const entry of opt.shopping) {
            if (!seen.has(entry.item)) {
              seen.add(entry.item);
              if (!grouped[entry.cat]) grouped[entry.cat] = [];
              grouped[entry.cat].push(entry.item);
            }
          }
        } else if (!seen.has(opt.name)) {
          seen.add(opt.name);
          if (!grouped['Itens do Plano']) grouped['Itens do Plano'] = [];
          grouped['Itens do Plano'].push(opt.name);
        }
      }
    }
  }

  return grouped;
}

export function evaluateExamStatus(exam: LabExam): {
  label: string;
  tone: 'ideal' | 'warn' | 'alert' | 'neutral';
  pct: number;
} {
  const val = Number(exam.value);
  if (Number.isNaN(val)) return { label: 'Pendente', tone: 'neutral', pct: 50 };

  const inIdeal = val >= exam.idealMin && val <= exam.idealMax;
  const pct = Math.max(
    6,
    Math.min(96, Math.round((val / (exam.scaleMax || 100)) * 100))
  );

  if (inIdeal) {
    return { label: 'Faixa Ideal', tone: 'ideal', pct };
  }

  const distLow =
    val < exam.idealMin ? (exam.idealMin - val) / (exam.idealMin || 1) : 0;
  const distHigh =
    val > exam.idealMax ? (val - exam.idealMax) / (exam.idealMax || 1) : 0;

  if (distLow > 0.45 || distHigh > 0.45) {
    return { label: 'Atenção Clínica', tone: 'alert', pct };
  }
  return { label: 'Subótimo', tone: 'warn', pct };
}

export function formatLiters(ml: number): string {
  return `${(ml / 1000).toFixed(2).replace('.', ',')}L`;
}

export function todayISODate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function todayBRDate(): string {
  const now = new Date();
  const d = String(now.getDate()).padStart(2, '0');
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const y = now.getFullYear();
  return `${d}/${m}/${y}`;
}

export function formatISODateToBR(iso: string): string {
  if (!iso || iso.length < 10) return iso;
  const [y, m, d] = iso.slice(0, 10).split('-');
  return `${d}/${m}/${y}`;
}
