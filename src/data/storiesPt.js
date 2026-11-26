// Portuguese localization: stories, daily myths & icebreakers (pt)

export const STORIES_DATA_PT = [
  // ---------------- 5-7 YEARS STORIES (PT) ----------------
  {
    id: 'body-boss-5',
    targetAges: ['5-7'],
    categoryId: 'safety',
    categoryTitle: 'O meu corpo é meu',
    categoryIcon: 'Shield',
    categoryColor: 'mint',
    title: 'Regra da Roupa Íntima: o meu corpo pertence-me!',
    subtitle: 'Como proteger os teus limites e distinguir bons e maus segredos',
    readTime: '2 min',
    slidesCount: 5,
    badge: 'Para 5–7 anos',
    sources: [
      { label: 'Conselho da Europa — The Underwear Rule', url: 'https://www.coe.int/en/web/children/the-underwear-rule' },
      { label: 'Linha de Apoio 116 111 (Europa) / Disque 100 (Brasil)', url: 'https://findahelpline.com/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'O teu corpo pertence só a ti! 🛡️',
        subtitle: 'Uma regra simples e importante de segurança',
        illustration: 'shield-heart',
        text: 'Da cabeça aos pés, o teu corpo pertence apenas a ti. Ninguém tem o direito de te tocar se tu não quiseres!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Regra da Roupa Íntima',
        text: 'As partes cobertas pela roupa íntima (peito, vulva e nádegas) são privadas. Ninguém pode pedir para ver ou tocar. A única exceção é ajuda necessária no banho de crianças pequenas por um adulto de confiança ou exame médico com um adulto de confiança presente.',
        highlight: 'Debaixo da roupa íntima é a tua zona privada',
        illustration: 'swimsuit',
        tip: 'Se alguém pedir para ver ou tocar nas tuas partes íntimas, diz "NÃO!" bem alto e conta a um adulto de confiança (professora, psicóloga escolar, avó ou outro adulto em quem confies).'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Bons e maus segredos',
        text: 'Um bom segredo é uma surpresa de aniversário que traz alegria. Um mau segredo faz-te sentir medo ou pede para nunca contares a ninguém. Maus segredos NUNCA se guardam!',
        highlight: 'Conta sempre maus segredos a um adulto de confiança!',
        illustration: 'open-lock',
        tip: 'Podes falar com um adulto de confiança (professora, psicóloga escolar, avó) ou ligar gratuitamente, de forma anónima e 24h por dia, para o 116 111 (Portugal/Europa) ou Disque 100 (Brasil).'
      },
      {
        id: 4,
        type: 'quiz',
        title: 'Mini-jogo',
        question: 'Verdade ou Mito: Se um familiar quiser abraçar-te ou fazer cócegas e tu não quiseres, deves aceitar por educação?',
        options: [
          { text: 'Verdade — com a família é melhor não recusar para não magoar ninguém', isCorrect: false },
          { text: 'Mito — podes sempre recusar e acenar ou dar um toque de mão em vez disso', isCorrect: true }
        ],
        explanation: 'Mito! Mesmo com familiares, podes sempre dizer "Para!" ou "Agora não quero um abraço". Ser educada nunca exige aceitar toques indesejados.'
      },
      {
        id: 5,
        type: 'completion',
        title: 'Muito bem! 🌟',
        text: 'Agora conheces a Regra da Roupa Íntima e sabes a quem pedir ajuda (um adulto de confiança ou a linha gratuita 116 111 / Disque 100).',
        promptContext: 'Explica de forma simples a diferença entre bons e maus segredos',
        ctaText: 'Perguntar à irmã mais velha'
      }
    ]
  },
  {
    id: 'clean-superhero-5',
    targetAges: ['5-7'],
    categoryId: 'hygiene',
    categoryTitle: 'Higiene e cuidado',
    categoryIcon: 'Sparkles',
    categoryColor: 'peach',
    title: 'Hábitos diários de higiene',
    subtitle: 'Como lavar as mãos, cuidar da higiene íntima e proteger a saúde',
    readTime: '2 min',
    slidesCount: 5,
    badge: 'Para 5–7 anos',
    sources: [
      { label: 'WHO — Hand Hygiene', url: 'https://www.who.int/campaigns/world-hand-hygiene-day' },
      { label: 'NHS — Keeping your vagina and vulva clean and healthy', url: 'https://www.nhs.uk/live-well/sexual-health/keeping-your-vagina-clean-and-healthy/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Cuidar do corpo é um ótimo hábito! ✨',
        subtitle: 'Regras simples para todos os dias',
        illustration: 'shield-heart',
        text: 'Todos os dias o teu corpo corre, salta e brinca. Vamos aprender como mantê-lo limpo e saudável!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Mãos limpas e roupa íntima fresca',
        text: 'Depois de brincar fora, ir à casa de banho e antes de comer, água e sabão eliminam micróbios invisíveis. Todas as manhãs vestimos roupa íntima de algodão limpa.',
        highlight: 'Roupa íntima limpa todos os dias!',
        illustration: 'swimsuit',
        tip: 'Lava as mãos durante cerca de 20 segundos — o tempo de cantar "Parabéns" duas vezes.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'A direção certa: da frente para trás',
        text: 'Quando lavas a vulva no banho ou te limpas na casa de banho, faz sempre o movimento da frente para trás. Isso protege o trato urinário contra bactérias.',
        highlight: 'Sempre da frente para trás 🌿',
        illustration: 'open-lock',
        tip: 'Para lavar a zona íntima por fora basta água morna limpa — sabonetes perfumados comuns podem irritar a pele delicada.'
      },
      {
        id: 4,
        type: 'quiz',
        title: 'Mini-jogo',
        question: 'Qual é a melhor forma de fazer a higiene íntima diária?',
        options: [
          { text: 'Usar sabonete perfumado comum porque faz mais espuma', isCorrect: false },
          { text: 'Usar água morna limpa e lavar sempre da frente para trás', isCorrect: true }
        ],
        explanation: 'Para lavar a vulva por fora basta água morna limpa (sabonetes perfumados podem irritar). Lavar da frente para trás ajuda a evitar infeções.'
      },
      {
        id: 5,
        type: 'completion',
        title: 'Parabéns! 🫧',
        text: 'Agora conheces os principais hábitos de higiene diária!',
        promptContext: 'Como cuidar bem da higiene todos os dias?',
        ctaText: 'Conversar com a irmã'
      }
    ]
  },
  {
    id: 'big-feelings-5',
    targetAges: ['5-7'],
    categoryId: 'emotions',
    categoryTitle: 'As minhas emoções',
    categoryIcon: 'Heart',
    categoryColor: 'lavender',
    title: 'Grandes sentimentos: raiva, medo e coragem',
    subtitle: 'Porque todas as emoções são válidas e como acalmar em 3 respirações',
    readTime: '2 min',
    slidesCount: 5,
    badge: 'Para 5–7 anos',
    sources: [
      { label: 'UNICEF — Supporting children’s emotional well-being', url: 'https://www.unicef.org/parenting/mental-health' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Todos os teus sentimentos são normais! 💜',
        subtitle: 'Alegria, tristeza, medo e raiva fazem parte da vida',
        illustration: 'shield-heart',
        text: 'Às vezes faz sol por dentro e outras vezes aparece uma nuvem. Sentir tristeza, medo ou raiva não é motivo de vergonha!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Respiração "Flor e Vela"',
        text: 'Quando sentires medo ou tristeza, imagina uma flor: inspira devagar pelo nariz e depois sopra suavemente pela boca como se apagasses uma vela. Repete 3 vezes!',
        highlight: 'Inspira a flor, sopra a vela 🌸',
        illustration: 'loud-voice',
        tip: 'Abraçar um peluche ou pedir apoio a um adulto de confiança também ajuda.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Pedir ajuda é coragem',
        text: 'Se alguém te tratou mal na escola ou tiveste um pesadelo, contar a um adulto de confiança é um ato de coragem!',
        highlight: 'Não estás sozinha, podes pedir ajuda',
        illustration: 'open-lock',
        tip: 'Escolhe 3 adultos de confiança (professora, psicóloga escolar, avó, pais) com quem podes falar quando algo te preocupa.'
      },
      {
        id: 4,
        type: 'quiz',
        title: 'Mini-jogo',
        question: 'Verdade ou Mito: Quando sentes raiva, é melhor escondê-la para não incomodar ninguém?',
        options: [
          { text: 'Verdade — é melhor fingir que está tudo bem', isCorrect: false },
          { text: 'Mito — a raiva é natural e ajuda expressá-la com palavras', isCorrect: true }
        ],
        explanation: 'Mito! Crianças e adultos sentem raiva e choram às vezes. O importante é não magoar ninguém e falar sobre o que sentes.'
      },
      {
        id: 5,
        type: 'completion',
        title: 'És muito corajosa! 🌈',
        text: 'Agora sabes reconhecer as tuas emoções e acalmar a respiração!',
        promptContext: 'Estou um pouco triste ou com medo, ajuda-me a acalmar',
        ctaText: 'Conversar com a irmã'
      }
    ]
  },

  // ---------------- 8-9 YEARS STORIES (PT) ----------------
  {
    id: 'swimsuit-rule-8',
    targetAges: ['8-9'],
    categoryId: 'safety',
    categoryTitle: 'O meu corpo — os meus limites',
    categoryIcon: 'Shield',
    categoryColor: 'mint',
    title: 'Regra da Roupa Íntima e limites pessoais',
    subtitle: 'Porque as zonas íntimas pertencem só a ti',
    readTime: '2 min',
    slidesCount: 6,
    badge: 'Para 8–9 anos',
    sources: [
      { label: 'Conselho da Europa — The Underwear Rule', url: 'https://www.coe.int/en/web/children/the-underwear-rule' },
      { label: 'Linha de Apoio 116 111 / Disque 100', url: 'https://findahelpline.com/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'O teu corpo pertence só a ti',
        subtitle: 'Conhece a regra mais importante de segurança',
        illustration: 'shield-heart',
        text: 'Estás a crescer, aprender e descobrir o mundo. Lembra-te do mais importante: o teu corpo pertence apenas a ti e ninguém tem o direito de te deixar desconfortável.'
      },
      {
        id: 2,
        type: 'fact',
        title: 'O que é a "Regra da Roupa Íntima"?',
        text: 'As zonas cobertas pela roupa íntima — peito, vulva e nádegas — são as tuas zonas privadas. Pertencem exclusivamente a ti.',
        highlight: 'Debaixo da roupa íntima é a tua zona privada',
        illustration: 'swimsuit',
        tip: 'Ninguém pode tocar ou pedir para ver. A única exceção é um exame médico na presença de um adulto de confiança ou cuidados necessários.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Bons e maus segredos',
        text: 'Um bom segredo é uma surpresa de aniversário. Se alguém pedir para não contares a ninguém sobre um toque desconfortável ou algo que te assusta, isso é um "mau segredo". Conta SEMPRE a um adulto de confiança!',
        highlight: 'Nunca guardes maus segredos sozinha!',
        illustration: 'open-lock',
        tip: 'Um adulto de confiança pode ser uma professora, psicóloga escolar, avó ou outro familiar. Também podes ligar gratuitamente e de forma anónima 24h para 116 111 (Europa) ou Disque 100 (Brasil).'
      },
      {
        id: 4,
        type: 'fact',
        title: 'O teu "NÃO!" firme e claro',
        text: 'Se alguém te abraça com força, faz cócegas ou toca quando não queres, tens todo o direito de dizer: "Não gosto disso, para!". Mesmo que seja um adulto conhecido ou familiar.',
        highlight: 'A palavra "NÃO" protege-te',
        illustration: 'loud-voice',
        tip: 'Nunca precisas de ficar calada à custa do teu conforto ou segurança.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Quiz interativo',
        question: 'Se alguém conhecido te pedir para não contares a ninguém sobre um toque porque "é segredo vosso", o que deves fazer?',
        options: [
          { text: 'Manter a promessa, porque segredos de conhecidos não se contam', isCorrect: false },
          { text: 'Contar a um adulto de confiança (professora, psicóloga escolar, avó) ou ligar 116 111 / Disque 100', isCorrect: true }
        ],
        explanation: 'Isso é um "mau segredo" e nunca deve ser guardado. Contar a um adulto de confiança ou ligar para a linha de apoio gratuita e anónima é o passo mais seguro.'
      },
      {
        id: 6,
        type: 'completion',
        title: 'Conheces os teus limites! 🛡️',
        text: 'Agora conheces a Regra da Roupa Íntima e sabes que podes sempre recorrer a um adulto de confiança ou ao 116 111 / Disque 100.',
        promptContext: 'O que é a regra da roupa íntima e como dizer não quando me sinto desconfortável?',
        ctaText: 'Tens dúvidas sobre segurança? Pergunta à irmã'
      }
    ]
  },
  {
    id: 'growing-teeth-8',
    targetAges: ['8-9'],
    categoryId: 'body',
    categoryTitle: 'Como crescemos',
    categoryIcon: 'Sparkles',
    categoryColor: 'peach',
    title: 'Porque caem os dentes de leite e os pés crescem',
    subtitle: 'Para onde vão os dentes de leite e o que ajuda a crescer saudável',
    readTime: '2 min',
    slidesCount: 6,
    badge: 'Para 8–9 anos',
    sources: [
      { label: 'NHS — Taking care of children’s teeth', url: 'https://www.nhs.uk/live-well/healthy-teeth-and-gums/taking-care-of-childrens-teeth/' },
      { label: 'NHS — Food for strong bones', url: 'https://www.nhs.uk/live-well/bone-health/food-for-strong-bones/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Como o teu corpo cresce',
        subtitle: 'Dentes, pés, sono e novos centímetros',
        illustration: 'sprout',
        text: 'Já reparaste que os sapatos que serviam na primavera ficam apertados no outono? O teu corpo está a construir novos centímetros!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Para onde vão os dentes de leite?',
        text: 'Os dentes de leite são ajudantes temporários. À medida que o maxilar cresce, nascem dentes definitivos fortes por baixo e empurram os de leite para fora!',
        highlight: 'Os dentes definitivos ficam contigo para a vida toda',
        illustration: 'tooth-sparkle',
        tip: 'Escova os dentes de manhã e à noite durante 2 minutos com pasta com flúor.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Porque o sono apoia o crescimento?',
        text: 'Durante o sono profundo, o organismo liberta hormona do crescimento e recupera músculos e ossos.',
        highlight: 'Sono regular apoia crescimento e recuperação',
        illustration: 'moon-stars',
        tip: 'Entre os 8 e os 9 anos, o corpo precisa de cerca de 9 a 11 horas de sono por noite.'
      },
      {
        id: 4,
        type: 'fact',
        title: 'Cada pessoa cresce ao seu ritmo',
        text: 'Na mesma turma há colegas mais altos e mais baixos — é genética! Cada corpo segue o seu ritmo e atinge a sua altura natural.',
        highlight: 'Cada corpo tem o seu ritmo natural',
        illustration: 'ladder-steps',
        tip: 'Para ossos fortes são essenciais cálcio (iogurte, queijo, vegetais verdes), vitamina D e atividade física ao ar livre.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Quiz interativo',
        question: 'O que ajuda mais a construir ossos fortes durante o crescimento?',
        options: [
          { text: 'Comer apenas fruta, como maçãs todos os dias', isCorrect: false },
          { text: 'Movimento, bom sono, além de cálcio e vitamina D na alimentação', isCorrect: true }
        ],
        explanation: 'A fruta é saudável, mas ossos fortes precisam sobretudo de cálcio (laticínios, vegetais verdes), vitamina D, movimento e sono adequado.'
      },
      {
        id: 6,
        type: 'completion',
        title: 'Estás a crescer ao teu ritmo! 🌱',
        text: 'O teu corpo trabalha todos os dias para se desenvolver.',
        promptContext: 'Porque caem os dentes de leite e como apoiar um crescimento saudável?',
        ctaText: 'Tens dúvidas sobre o corpo? Pergunta à irmã'
      }
    ]
  },
  {
    id: 'emotions-friends-8',
    targetAges: ['8-9'],
    categoryId: 'emotions',
    categoryTitle: 'As minhas emoções',
    categoryIcon: 'Heart',
    categoryColor: 'lavender',
    title: 'Lágrimas, raiva e amizades saudáveis',
    subtitle: 'O que fazer quando há uma discussão na escola',
    readTime: '2 min',
    slidesCount: 6,
    badge: 'Para 8–9 anos',
    sources: [
      { label: 'UNICEF — Mental health and emotions', url: 'https://www.unicef.org/parenting/mental-health' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Todas as pessoas sentem várias emoções',
        subtitle: 'Alegria, tristeza, raiva e medo — para que servem?',
        illustration: 'rainbow-cloud',
        text: 'Às vezes rimos até chorar e outras vezes apetece ficar debaixo do cobertor. Todas as emoções são naturais!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Chorar não é vergonha!',
        text: 'Chorar é uma reação natural a emoções intensas. Ajuda a aliviar a tensão emocional e mostra a quem está perto que precisas de apoio.',
        highlight: 'Chorar ajuda a aliviar a tensão',
        illustration: 'tear-smile',
        tip: 'Conversar com um adulto de confiança ou uma amiga traz muitas vezes alívio.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Como acalmar a raiva?',
        text: 'Quando tudo irrita, faz o exercício "Arrefecer o chocolate quente": inspira devagar pelo nariz (conta até 3) e expira suavemente pela boca (conta até 5). Repete 3 vezes!',
        highlight: 'Inspiração calma — expiração mais longa',
        illustration: 'cocoa-cup',
        tip: 'Sentir raiva é normal, mas bater ou insultar não é aceitável.'
      },
      {
        id: 4,
        type: 'fact',
        title: 'Como fazer as pazes com uma amiga?',
        text: 'Até as melhores amigas discutem. Experimenta dizer: "Fiquei triste com o que aconteceu, mas a nossa amizade importa-me. Podemos conversar?".',
        highlight: 'Conversar em vez de guardar mágoa',
        illustration: 'hand-hug',
        tip: 'Uma amizade verdadeira respeita a tua opinião.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Quiz interativo',
        question: 'Qual é a reação mais saudável quando ficas muito zangada com uma amiga?',
        options: [
          { text: 'Fingir que nada aconteceu para não parecer mal-educada', isCorrect: false },
          { text: 'Respirar fundo e dizer: "Estou zangada e preciso de uns minutos"', isCorrect: true }
        ],
        explanation: 'A raiva é natural e sinaliza os nossos limites. Respirar fundo e expressar o que sentes com calma ajuda a resolver conflitos sem magoar ninguém.'
      },
      {
        id: 6,
        type: 'completion',
        title: 'Os teus sentimentos importam! 💜',
        text: 'Compreender as emoções ajuda na escola, nas amizades e em casa.',
        promptContext: 'O que fazer quando alguém me provoca na escola?',
        ctaText: 'Queres conversar? Pergunta à irmã'
      }
    ]
  },
  {
    id: 'hygiene-superpower-8',
    targetAges: ['8-9'],
    categoryId: 'hygiene',
    categoryTitle: 'Higiene diária',
    categoryIcon: 'Sparkles',
    categoryColor: 'mint',
    title: 'Higiene: mãos limpas e frescura diária',
    subtitle: 'Como proteger-te de micróbios invisíveis todos os dias',
    readTime: '2 min',
    slidesCount: 6,
    badge: 'Para 8–9 anos',
    sources: [
      { label: 'WHO — Hand Hygiene', url: 'https://www.who.int/campaigns/world-hand-hygiene-day' },
      { label: 'NHS — Keeping your vagina and vulva clean and healthy', url: 'https://www.nhs.uk/live-well/sexual-health/keeping-your-vagina-clean-and-healthy/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'O mundo dos micróbios invisíveis',
        subtitle: 'Regras simples de higiene para o dia a dia',
        illustration: 'soap-bubble',
        text: 'Em maçanetas, lápis e baloiços existem milhões de bactérias. A tua melhor proteção é sabão para as mãos, água morna e uma toalha limpa!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'A regra dos 20 segundos',
        text: 'Lava as mãos com sabão durante pelo menos 20 segundos, incluindo entre os dedos e debaixo das unhas.',
        highlight: '20 segundos com água e sabão',
        illustration: 'hands-wash',
        tip: 'Seca as mãos com uma toalha limpa.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Roupa íntima fresca todos os dias',
        text: 'Troca de roupa íntima todos os dias. O algodão respirável protege a pele contra irritações.',
        highlight: 'Roupa íntima limpa todos os dias',
        illustration: 'clean-clothes',
        tip: 'Escolhe roupa íntima de algodão macio.'
      },
      {
        id: 4,
        type: 'fact',
        title: 'Duche morno ao fim do dia',
        text: 'Um duche morno remove o suor e o pó do dia. Para lavar a vulva por fora basta água morna limpa, sempre da frente para trás.',
        highlight: 'Da frente para trás — regra simples de saúde',
        illustration: 'shower-duck',
        tip: 'Usa a tua própria toalha limpa e evita sabonete perfumado comum na zona íntima.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Quiz interativo',
        question: 'Se as mãos não têm sujidade visível, é preciso lavá-las antes de comer?',
        options: [
          { text: 'Não, basta passar rapidamente por água', isCorrect: false },
          { text: 'Sim — as bactérias são microscópicas e precisam de 20 segundos com sabão', isCorrect: true }
        ],
        explanation: 'Os micróbios não se veem a olho nu, por isso as mãos podem parecer limpas mesmo cheias de bactérias. Só água não chega.'
      },
      {
        id: 6,
        type: 'completion',
        title: 'Excelente conhecimento de higiene! 🧼',
        text: 'Cuidar do teu corpo é um hábito simples que protege a tua saúde.',
        promptContext: 'Como cuidar bem da higiene todos os dias?',
        ctaText: 'Tens dúvidas sobre higiene? Pergunta à irmã'
      }
    ]
  },

  // ---------------- 10-12 & 13-15 & 16+ STORIES (PT) ----------------
  {
    id: 'periods-101',
    targetAges: ['10-12', '13-15', '16+'],
    categoryId: 'periods',
    categoryTitle: 'Menstruação',
    categoryIcon: 'Droplet',
    categoryColor: 'peach',
    title: 'Primeira menstruação: guia calmo',
    subtitle: 'O que é, quanto sangue sai e como te preparares',
    readTime: '2 min',
    slidesCount: 6,
    badge: 'Essencial',
    sources: [
      { label: 'NHS — Starting your periods', url: 'https://www.nhs.uk/conditions/periods/starting-periods/' },
      { label: 'NI Direct (NHS) — Periods & blood volume', url: 'https://www.nidirect.gov.uk/conditions/periods' },
      { label: 'NHS Inform — Safe tampon use & TSS', url: 'https://www.nhsinform.scot/healthy-living/womens-health/girls-and-young-women-puberty-to-around-25/periods-and-menstrual-health/stuck-or-lost-tampon/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Primeira menstruação: guia tranquilo',
        subtitle: 'Sem medo, vergonha ou termos complicados',
        illustration: 'calendar-bloom',
        text: 'A primeira menstruação surge em média por volta dos 12 anos, mas é normal começar já a partir dos 8 anos (ou até aos 15–16). Se notaste sangue na roupa íntima, respira fundo — está tudo bem contigo.'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Quanto sangue é normal?',
        text: 'Muitas vezes parece imenso! A maioria das pessoas perde menos de 80 ml durante todo o período (3–7 dias) — em média cerca de 6 a 8 colheres de chá — mas o fluxo varia de pessoa para pessoa.',
        highlight: 'Normalmente menos de 80 ml (média de 6–8 colheres de chá)',
        illustration: 'spoon-drop',
        tip: 'Se precisares de trocar de penso a cada 1–2 horas ou notares coágulos grandes, fala com um adulto de confiança e consulta um médico.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'O que levar na mochila da escola?',
        text: 'Prepara um pequeno "kit de emergência": uma bolsinha com 2–3 pensos higiénicos, roupa íntima suplente e toalhitas sem perfume.',
        highlight: 'Pequena bolsa = tranquilidade na escola',
        illustration: 'pouch-kit',
        tip: 'Se começar na escola, pede ajuda à enfermeira escolar, a uma professora ou a uma amiga — acontece a todas!'
      },
      {
        id: 4,
        type: 'fact',
        title: 'Higiene durante o período',
        text: 'Troca o penso a cada 3–4 horas. Se usares tampões, escolhe a menor absorção necessária, lava as mãos, troca a cada 4–6 horas e nunca deixes mais de 8 horas (reduz o risco raro de Síndrome do Choque Tóxico — SCT / TSS).',
        highlight: 'Penso a cada 3–4h • Tampão máx. 8h',
        illustration: 'water-sparkle',
        tip: 'Para lavar a vulva por fora basta água morna limpa (da frente para trás). Sabonetes perfumados podem irritar e a vagina limpa-se sozinha.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Quiz interativo',
        question: 'Qual regra sobre tampões e higiene menstrual está correta?',
        options: [
          { text: 'Tampões de absorção máxima são melhores porque podem ficar 12 horas seguidas', isCorrect: false },
          { text: 'Usar a menor absorção necessária, trocar a cada 4–6 horas e nunca ultrapassar 8 horas', isCorrect: true }
        ],
        explanation: 'Seguir as recomendações do NHS (menor absorção necessária e máximo de 8 horas) reduz ao mínimo o risco raro mas grave de Síndrome do Choque Tóxico (TSS).'
      },
      {
        id: 6,
        type: 'completion',
        title: 'Excelente! 🌸',
        text: 'Agora conheces factos fiáveis sobre a menstruação. O conhecimento traz tranquilidade.',
        promptContext: 'Tenho dúvidas sobre a primeira menstruação: como me preparar?',
        ctaText: 'Tens perguntas sobre o período? Pergunta à irmã'
      }
    ]
  },
  {
    id: 'body-changing',
    targetAges: ['10-12', '13-15', '16+'],
    categoryId: 'body',
    categoryTitle: 'O meu corpo muda',
    categoryIcon: 'Sparkles',
    categoryColor: 'mint',
    title: 'Peito, crescimento e pelos novos',
    subtitle: 'Quando começa a puberdade e porque a assimetria é normal',
    readTime: '2 min',
    slidesCount: 6,
    badge: 'O teu corpo',
    sources: [
      { label: 'NHS — Puberty (normal start 8–14)', url: 'https://www.nhs.uk/conditions/puberty/' },
      { label: 'WHO — Adolescent health', url: 'https://www.who.int/health-topics/adolescent-health' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'O meu corpo está a mudar: olá, puberdade!',
        subtitle: 'Peito, altura, pelos e novos odores',
        illustration: 'flower-growth',
        text: 'A puberdade começa normalmente entre os 8 e os 14 anos. As hormonas transformam o corpo gradualmente — cada rapariga desenvolve-se ao seu próprio ritmo.'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Um peito maior do que o outro?',
        text: 'Quase nunca crescem ao mesmo tempo! Pode surgir primeiro sensibilidade de um lado e o outro acompanha meses depois. É totalmente normal.',
        highlight: 'A assimetria é natural',
        illustration: 'mirror-balance',
        tip: 'Mesmo em mulheres adultas, os dois lados são ligeiramente diferentes.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Pelos corporais e transpiração',
        text: 'Os pelos nas axilas e zona púbica são parte natural do crescimento. As glândulas sudoríparas ficam mais ativas, por isso um duche diário e desodorizante suave ajudam a sentir frescura.',
        highlight: 'Etapa natural do crescimento',
        illustration: 'shower-fresh',
        tip: 'A depilação é sempre uma escolha pessoal, nunca uma obrigação.'
      },
      {
        id: 4,
        type: 'fact',
        title: 'Estirões de crescimento',
        text: 'Às vezes braços e pernas crescem mais depressa que o tronco, causando alguma falta de jeito temporária. O cérebro adapta-se rapidamente às novas medidas!',
        highlight: 'O cérebro adapta-se às novas proporções',
        illustration: 'growing-plant',
        tip: 'Dormir 8–10 horas, beber água e mexer-te apoia o teu corpo durante o crescimento.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Quiz interativo',
        question: 'Se uma rapariga começa a puberdade aos 9 anos e uma amiga só aos 13 anos, o que significa isso?',
        options: [
          { text: 'Uma delas começou cedo ou tarde demais e precisa de tratamento', isCorrect: false },
          { text: 'Ambas estão dentro da norma (a puberdade começa entre os 8 e os 14 anos)', isCorrect: true }
        ],
        explanation: 'Segundo o NHS, a puberdade nas raparigas começa normalmente entre os 8 e os 14 anos. Cada corpo tem o seu relógio genético.'
      },
      {
        id: 6,
        type: 'completion',
        title: 'Conheces melhor o teu corpo 🌱',
        text: 'O teu corpo desenvolve-se ao seu ritmo. Evita comparar-te com colegas ou fotos editadas online.',
        promptContext: 'É normal um peito crescer mais depressa e ficar sensível?',
        ctaText: 'Tens dúvidas sobre o corpo? Pergunta à irmã'
      }
    ]
  },
  {
    id: 'emotions-pms',
    targetAges: ['10-12', '13-15', '16+'],
    categoryId: 'emotions',
    categoryTitle: 'As minhas emoções',
    categoryIcon: 'Heart',
    categoryColor: 'lavender',
    title: 'TPM, variações de humor e limites',
    subtitle: 'Porque o humor muda antes do período e como proteger os teus limites',
    readTime: '2 min',
    slidesCount: 6,
    badge: 'Psicologia',
    sources: [
      { label: 'NHS — Premenstrual syndrome (PMS)', url: 'https://www.nhs.uk/conditions/pre-menstrual-syndrome/' },
      { label: 'Linha de Apoio 116 111 / Disque 100', url: 'https://findahelpline.com/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Montanha-russa emocional',
        subtitle: 'TPM, irritabilidade, lágrimas e limites pessoais',
        illustration: 'storm-rainbow',
        text: 'Estavas bem e de repente apetece chorar por algo pequeno? As flutuações de estrogénio e progesterona influenciam o humor — é normal!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'O que é a TPM (síndrome pré-menstrual)?',
        text: 'Acontece alguns dias antes da menstruação. Podes sentir cansaço, irritabilidade ou maior apetite. É uma reação biológica às hormonas, não um defeito de personalidade.',
        highlight: 'Costuma aliviar quando o período começa',
        illustration: 'tea-relax',
        tip: 'Descanso, sono, movimento leve e chá morno ajudam. Se a TPM afetar muito a rotina, fala com um médico.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Comunica as tuas necessidades',
        text: 'Quando te sentires sobrecarregada, diz com calma: "Preciso de um momento de silêncio para mim". Tens direito ao teu espaço.',
        highlight: 'Comunicar protege o teu bem-estar',
        illustration: 'heart-bubble',
        tip: 'Escrever, ouvir música ou falar com alguém de confiança ajuda a aliviar a tensão.'
      },
      {
        id: 4,
        type: 'fact',
        title: 'Os teus limites pessoais',
        text: 'Ninguém tem o direito de te tocar sem consentimento, ultrapassar os teus limites online ou pressionar-te a fazer algo desconfortável. O teu "NÃO" merece respeito total.',
        highlight: 'Os teus limites merecem respeito',
        illustration: 'shield-star',
        tip: 'Se alguém desrespeitar os teus limites (em casa, na escola ou online), fala com um adulto de confiança ou liga gratuitamente 24h para 116 111 (Europa) ou Disque 100 (Brasil).'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Quiz interativo',
        question: 'Se alguém próximo insiste em algo que não queres e diz "estás a exagerar", o que é verdade?',
        options: [
          { text: 'É melhor ceder para não estragar a relação', isCorrect: false },
          { text: 'Tens todo o direito de manter o teu "não" — relações saudáveis respeitam limites', isCorrect: true }
        ],
        explanation: 'Em relações saudáveis ninguém pressiona ou envergonha por dizeres não. Se sentires pressão ou medo, fala com um adulto de confiança ou liga 116 111 / Disque 100.'
      },
      {
        id: 6,
        type: 'completion',
        title: 'Cuida de ti e dos teus limites! 💜',
        text: 'Respeitar as tuas emoções e limites é essencial. Lembra-te que há sempre apoio no 116 111 / Disque 100.',
        promptContext: 'Como lidar com a irritabilidade e variações de humor antes do período?',
        ctaText: 'Queres falar sobre emoções? Pergunta à irmã'
      }
    ]
  }
];

export const DAILY_MYTHS_BY_AGE_PT = {
  '5-7': [
    {
      id: 'myth-hugs-5-pt',
      dateLabel: 'Mito do dia (5–7 anos)',
      question: 'É verdade que tens de abraçar todos os adultos mesmo sem vontade?',
      isFact: false,
      shortAnswer: 'É Mito!',
      fullExplanation: 'O teu corpo pertence só a ti! Podes acenar ou dar um toque de mão quando não quiseres um abraço.',
      actionText: 'Ver a verdade'
    },
    {
      id: 'myth-crying-5-pt',
      dateLabel: 'Mito do dia (5–7 anos)',
      question: 'É verdade que meninas corajosas nunca choram nem têm medo do escuro?',
      isFact: false,
      shortAnswer: 'É Mito!',
      fullExplanation: 'Sentir medo e chorar é completamente normal! Coragem também é pedir ajuda a um adulto de confiança.',
      actionText: 'Verificar'
    },
    {
      id: 'myth-front-back-5-pt',
      dateLabel: 'Facto do dia (5–7 anos)',
      question: 'Lavar as mãos com sabão e lavar a vulva com água morna da frente para trás protege contra micróbios?',
      isFact: true,
      shortAnswer: 'É Verdade!',
      fullExplanation: 'Água e sabão limpam as mãos, e lavar a vulva com água morna da frente para trás protege o trato urinário.',
      actionText: 'Verificar'
    }
  ],
  '8-9': [
    {
      id: 'myth-gum-stomach-8-pt',
      dateLabel: 'Mito do dia (8–9 anos)',
      question: 'Se engolires pastilha elástica, fica colada no estômago durante 7 anos?',
      isFact: false,
      shortAnswer: 'É Mito!',
      fullExplanation: 'Não convém engolir pastilhas, mas o sistema digestivo elimina-as naturalmente em 1–2 dias.',
      actionText: 'Ver a verdade'
    },
    {
      id: 'myth-teeth-fall-8-pt',
      dateLabel: 'Mito do dia (8–9 anos)',
      question: 'Os dentes definitivos voltam a crescer se não os escovarmos?',
      isFact: false,
      shortAnswer: 'É Mito!',
      fullExplanation: 'Os dentes de leite caem uma vez, mas os definitivos são para a vida toda. Por isso escovamos duas vezes ao dia.',
      actionText: 'Desmentir'
    },
    {
      id: 'myth-cry-weakness-8-pt',
      dateLabel: 'Mito do dia (8–9 anos)',
      question: 'Chorar de tristeza ou dor significa fraqueza?',
      isFact: false,
      shortAnswer: 'É Mito!',
      fullExplanation: 'Chorar é uma reação emocional natural que alivia a tensão. Crianças e adultos choram — não há motivo para vergonha.',
      actionText: 'Verificar'
    }
  ],
  default: [
    {
      id: 'myth-sweets-acne-pt',
      dateLabel: 'Mito do dia',
      question: 'Comer chocolate provoca borbulhas imediatamente?',
      isFact: false,
      shortAnswer: 'É Mito!',
      fullExplanation: 'A principal causa da acne na adolescência são as alterações hormonais nas glândulas sebáceas e bactérias, não um quadrado de chocolate.',
      actionText: 'Verificar'
    },
    {
      id: 'myth-hair-wash-pt',
      dateLabel: 'Mito do dia',
      question: 'Durante a menstruação não se pode lavar o cabelo nem tomar duche?',
      isFact: false,
      shortAnswer: 'É Mito!',
      fullExplanation: 'Tomar duche durante a menstruação é seguro e importante para a higiene. A água morna até ajuda a relaxar os músculos e aliviar cólicas.',
      actionText: 'Ver a verdade'
    },
    {
      id: 'myth-tampons-virginity-pt',
      dateLabel: 'Mito do dia',
      question: 'Adolescentes não podem usar tampões?',
      isFact: false,
      shortAnswer: 'É Mito!',
      fullExplanation: 'Adolescentes podem usar tampões se se sentirem confortáveis, seguindo as regras do NHS: usar a menor absorção necessária, lavar as mãos, trocar a cada 4–6h e nunca exceder 8h para reduzir o risco raro de TSS.',
      actionText: 'Desmentir'
    }
  ]
};

export const ICE_BREAKER_PROMPTS_BY_AGE_PT = {
  '5-7': [
    {
      text: 'O que é a Regra da Roupa Íntima?',
      tag: 'Segurança',
      answer: 'As partes cobertas pela roupa íntima (peito, vulva, nádegas) pertencem só a ti! Ninguém pode tocar ou pedir para ver. Se algo te incomodar, conta a um adulto de confiança ou liga 116 111 / Disque 100 🛡️'
    },
    {
      text: 'Tenho medo do escuro, ajuda!',
      tag: 'Coragem',
      answer: 'Ter medo do escuro é muito comum! Faz 3 respirações lentas "flor e vela", abraça o teu peluche e pede uma pequena luz de presença 🌟'
    },
    {
      text: 'Porque fico zangada às vezes?',
      tag: 'Emoções',
      answer: 'Sentir raiva é normal — mostra que algo não te agradou. Respira fundo e usa palavras: "Estou zangada agora!" 💜'
    }
  ],
  '8-9': [
    {
      text: 'O que é a Regra da Roupa Íntima?',
      tag: 'Segurança',
      answer: 'As zonas sob a roupa íntima (peito, vulva, nádegas) são privadas! Ninguém pode pedir para ver ou tocar. Se sentires desconforto, fala com um adulto de confiança (professora, psicóloga escolar, avó) ou liga 116 111 / Disque 100 🛡️'
    },
    {
      text: 'Porque abanam e caem os dentes de leite?',
      tag: 'Corpo',
      answer: 'É sinal de crescimento! Os dentes de leite dão lugar aos dentes definitivos, que ficam contigo para a vida toda. Escova-os de manhã e à noite.'
    },
    {
      text: 'Às vezes tenho medo de dormir no escuro, o que faço?',
      tag: 'Emoções',
      answer: 'É totalmente normal! Uma luz de presença suave, a porta entreaberta e respirações calmas ajudam a relaxar 🧸'
    },
    {
      text: 'Como fazer as pazes com uma amiga?',
      tag: 'Amizade',
      answer: 'Discussões acontecem a toda a gente. Experimenta dizer: "Fiquei triste com a discussão, mas a nossa amizade importa-me. Podemos falar?" 🫂'
    }
  ],
  '10-12': [
    {
      text: 'Quando começa a primeira menstruação?',
      tag: 'Menstruação',
      answer: 'A puberdade começa normalmente entre os 8 e os 14 anos. A primeira menstruação aparece em média por volta dos 12 anos, mas pode começar já aos 8 (ou até aos 15–16) — tudo isso é normal!'
    },
    {
      text: 'Porque um peito cresce mais depressa do que o outro?',
      tag: 'Corpo',
      answer: 'Quase nunca crescem ao mesmo ritmo! A diferença de tamanho e ligeira sensibilidade são normais na puberdade e costumam equilibrar-se com o tempo.'
    },
    {
      text: 'E se o período começar na escola?',
      tag: 'Dica SOS',
      answer: 'Sem pânico! Leva na mochila uma bolsinha com 2–3 pensos e roupa íntima suplente. Se não tiveres, pede à enfermeira escolar, a uma professora ou amiga.'
    }
  ],
  '13-15': [
    {
      text: 'Como aliviar cólicas menstruais?',
      tag: 'Saúde',
      answer: 'Ajuda aplicar calor suave na barriga, beber chá de camomila, caminhar um pouco e descansar. Se a dor for muito forte, fala com um adulto de confiança e um médico.'
    },
    {
      text: 'Porque tudo me irrita antes do período?',
      tag: 'TPM',
      answer: 'Pode ser TPM — reação às oscilações de estrogénio e progesterona. Não te culpes: prioriza o descanso, o sono e momentos calmos.'
    },
    {
      text: 'Como dizer "não" à pressão de amigos?',
      tag: 'Limites',
      answer: 'Os teus limites são um direito teu. Podes dizer com calma: "Não me sinto confortável com isso". Em amizades saudáveis a tua decisão é respeitada.'
    }
  ],
  default: [
    {
      text: 'Como acompanhar o meu ciclo menstrual?',
      tag: 'Ciclo',
      answer: 'Anota o primeiro dia de cada menstruação num calendário. Em adolescentes, um ciclo normal dura entre 21 e 45 dias (mais amplo do que em adultas), e a irregularidade nos primeiros 1–2 anos é comum.'
    },
    {
      text: 'Tampões são seguros para adolescentes?',
      tag: 'Higiene',
      answer: 'Sim, seguindo as regras do NHS: lava as mãos, usa a menor absorção necessária, troca a cada 4–6 horas e nunca deixes mais de 8 horas para reduzir o risco raro de Síndrome do Choque Tóxico (TSS).'
    }
  ]
};
