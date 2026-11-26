// Italian localization: stories, daily myths & icebreakers (it)

export const STORIES_DATA_IT = [
  // ---------------- 5-7 YEARS STORIES (IT) ----------------
  {
    id: 'body-boss-5',
    targetAges: ['5-7'],
    categoryId: 'safety',
    categoryTitle: 'Il mio corpo è mio',
    categoryIcon: 'Shield',
    categoryColor: 'mint',
    title: 'Regola della Biancheria Intima: il mio corpo appartiene a me!',
    subtitle: 'Come proteggere i tuoi confini e distinguere i segreti buoni da quelli cattivi',
    readTime: '2 min',
    slidesCount: 5,
    badge: 'Per 5–7 anni',
    sources: [
      { label: 'Consiglio d’Europa — The Underwear Rule', url: 'https://www.coe.int/en/web/children/the-underwear-rule' },
      { label: 'Telefono Azzurro 19696 / 116 111', url: 'https://azzurro.it/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Il tuo corpo appartiene solo a te! 🛡️',
        subtitle: 'Una regola semplice e importante per la sicurezza',
        illustration: 'shield-heart',
        text: 'Dalla testa ai piedi il tuo corpo appartiene solo a te. Nessuno ha il diritto di toccarti se non lo vuoi!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Regola della Biancheria Intima',
        text: 'Le parti coperte dalla biancheria intima (petto, vulva e glutei) sono private. Nessuno può chiedere di vederle o toccarle, tranne un adulto di fiducia quando aiuta i bimbi piccoli nel bagnetto o un medico in presenza di un adulto di fiducia.',
        highlight: 'Sotto la biancheria è la tua zona privata',
        illustration: 'swimsuit',
        tip: 'Se qualcuno ti chiede di mostrare o toccare le parti intime, di’ "NO!" ad alta voce e parlane con un adulto di fiducia (insegnante, psicologa scolastica, nonna o un altro adulto di cui ti fidi).'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Segreti buoni e segreti cattivi',
        text: 'Un segreto buono è una sorpresa di compleanno che porta gioia. Un segreto cattivo ti fa paura o ti chiede di non dirlo a nessuno. I segreti cattivi NON vanno mai tenuti!',
        highlight: 'Racconta sempre i segreti cattivi a un adulto di fiducia!',
        illustration: 'open-lock',
        tip: 'Puoi rivolgerti a un adulto di fiducia (insegnante, psicologa scolastica, nonna) oppure chiamare gratuitamente, in modo anonimo e 24 ore su 24, il Telefono Azzurro al 19696 (o il 116 111).'
      },
      {
        id: 4,
        type: 'quiz',
        title: 'Mini-gioco',
        question: 'Vero o Falso: Se un parente vuole abbracciarti o farti il solletico e tu non vuoi, devi accettare per educazione?',
        options: [
          { text: 'Vero — ai parenti è meglio non dire di no per non offenderli', isCorrect: false },
          { text: 'Falso — puoi sempre dire di no e salutare con la mano o dare il cinque', isCorrect: true }
        ],
        explanation: 'Falso! Anche con i parenti puoi sempre dire "Basta!" o "Adesso non voglio abbracci". L’educazione non richiede mai di sopportare contatti indesiderati.'
      },
      {
        id: 5,
        type: 'completion',
        title: 'Ottimo lavoro! 🌟',
        text: 'Ora conosci la Regola della Biancheria Intima e sai a chi chiedere aiuto (un adulto di fiducia o il numero gratuito 19696 / 116 111).',
        promptContext: 'Spiegami in modo semplice i segreti buoni e quelli cattivi',
        ctaText: 'Chiedi alla sorella maggiore'
      }
    ]
  },
  {
    id: 'clean-superhero-5',
    targetAges: ['5-7'],
    categoryId: 'hygiene',
    categoryTitle: 'Igiene e cura',
    categoryIcon: 'Sparkles',
    categoryColor: 'peach',
    title: 'Abitudini quotidiane di igiene',
    subtitle: 'Come lavare le mani, prendersi cura dell’igiene intima e stare bene',
    readTime: '2 min',
    slidesCount: 5,
    badge: 'Per 5–7 anni',
    sources: [
      { label: 'WHO — Hand Hygiene', url: 'https://www.who.int/campaigns/world-hand-hygiene-day' },
      { label: 'NHS — Keeping your vagina and vulva clean and healthy', url: 'https://www.nhs.uk/live-well/sexual-health/keeping-your-vagina-clean-and-healthy/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Prendersi cura del corpo è una buona abitudine! ✨',
        subtitle: 'Semplici regole per ogni giorno',
        illustration: 'shield-heart',
        text: 'Ogni giorno il tuo corpo corre, salta e gioca. Scopriamo come mantenerlo pulito e in salute!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Mani pulite e biancheria fresca',
        text: 'Dopo aver giocato fuori, usato il bagno e prima di mangiare, acqua e sapone lavano via i germi invisibili. Ogni mattina indossiamo biancheria di cotone pulita.',
        highlight: 'Biancheria pulita ogni giorno!',
        illustration: 'swimsuit',
        tip: 'Lava le mani per circa 20 secondi — il tempo di cantare "Tanti auguri" due volte.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'La direzione giusta: dal davanti all’indietro',
        text: 'Quando lavi la vulva o ti asciughi in bagno, fai sempre il movimento dal davanti all’indietro. Così proteggi le vie urinarie dai batteri.',
        highlight: 'Sempre dal davanti all’indietro 🌿',
        illustration: 'open-lock',
        tip: 'Per lavare la zona intima esternamente basta acqua tiepida pulita — i normali saponi profumati possono irritare la pelle delicata.'
      },
      {
        id: 4,
        type: 'quiz',
        title: 'Mini-gioco',
        question: 'Qual è la scelta migliore per il lavaggio quotidiano della zona intima?',
        options: [
          { text: 'Un normale sapone profumato perché fa più schiuma', isCorrect: false },
          { text: 'Acqua tiepida pulita e movimento sempre dal davanti all’indietro', isCorrect: true }
        ],
        explanation: 'Per lavare la vulva esternamente basta acqua tiepida pulita (il sapone profumato può irritare). La direzione dal davanti all’indietro previene le infezioni.'
      },
      {
        id: 5,
        type: 'completion',
        title: 'Bravissima! 🫧',
        text: 'Ora conosci le regole principali dell’igiene quotidiana!',
        promptContext: 'Come prendermi cura dell’igiene ogni giorno?',
        ctaText: 'Parla con la sorella'
      }
    ]
  },
  {
    id: 'big-feelings-5',
    targetAges: ['5-7'],
    categoryId: 'emotions',
    categoryTitle: 'Le mie emozioni',
    categoryIcon: 'Heart',
    categoryColor: 'lavender',
    title: 'Grandi emozioni: rabbia, paura e coraggio',
    subtitle: 'Perché ogni emozione è valida e come calmarsi in 3 respiri',
    readTime: '2 min',
    slidesCount: 5,
    badge: 'Per 5–7 anni',
    sources: [
      { label: 'UNICEF — Supporting children’s emotional well-being', url: 'https://www.unicef.org/parenting/mental-health' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Tutte le tue emozioni sono normali! 💜',
        subtitle: 'Gioia, tristezza, paura e rabbia hanno tutte spazio',
        illustration: 'shield-heart',
        text: 'A volte dentro c’è il sole e altre volte arriva una nuvola. Provare tristezza, paura o rabbia non è mai motivo di vergogna!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Respiro "Fiore e Candela"',
        text: 'Quando hai paura o sei triste, immagina un fiore: inspira lentamente dal naso e poi soffia piano dalla bocca come per spegnere una candela. Ripeti 3 volte!',
        highlight: 'Inspira il fiore, soffia la candela 🌸',
        illustration: 'loud-voice',
        tip: 'Abbracciare un peluche o chiedere sostegno a un adulto di fiducia aiuta molto.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Chiedere aiuto è coraggio',
        text: 'Se qualcuno ti ha trattato male a scuola o hai fatto un brutto sogno, parlarne con un adulto di fiducia è un gesto di coraggio!',
        highlight: 'Non sei sola, puoi chiedere aiuto',
        illustration: 'open-lock',
        tip: 'Scegli 3 adulti di fiducia (insegnante, psicologa scolastica, nonna, genitori) a cui rivolgerti se qualcosa ti preoccupa.'
      },
      {
        id: 4,
        type: 'quiz',
        title: 'Mini-gioco',
        question: 'Vero o Falso: Quando provi rabbia, è meglio nasconderla per non disturbare nessuno?',
        options: [
          { text: 'Vero — è meglio fingere che vada tutto bene', isCorrect: false },
          { text: 'Falso — la rabbia è naturale ed è utile esprimerla a parole', isCorrect: true }
        ],
        explanation: 'Falso! Bambini e adulti provano rabbia e piangono a volte. L’importante è non fare male agli altri e parlare con calma di ciò che si prova.'
      },
      {
        id: 5,
        type: 'completion',
        title: 'Sei molto coraggiosa! 🌈',
        text: 'Ora sai riconoscere le tue emozioni e calmare il respiro!',
        promptContext: 'Sono un po’ triste o spaventata, aiutami a calmarmi',
        ctaText: 'Parla con la sorella'
      }
    ]
  },

  // ---------------- 8-9 YEARS STORIES (IT) ----------------
  {
    id: 'swimsuit-rule-8',
    targetAges: ['8-9'],
    categoryId: 'safety',
    categoryTitle: 'Il mio corpo — i miei confini',
    categoryIcon: 'Shield',
    categoryColor: 'mint',
    title: 'Regola della Biancheria Intima e confini',
    subtitle: 'Perché le zone intime appartengono solo a te',
    readTime: '2 min',
    slidesCount: 6,
    badge: 'Per 8–9 anni',
    sources: [
      { label: 'Consiglio d’Europa — The Underwear Rule', url: 'https://www.coe.int/en/web/children/the-underwear-rule' },
      { label: 'Telefono Azzurro 19696 / 116 111', url: 'https://azzurro.it/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Il tuo corpo appartiene solo a te',
        subtitle: 'Scopri la regola più importante di sicurezza',
        illustration: 'shield-heart',
        text: 'Stai crescendo, imparando e scoprendo il mondo. Ricorda: il tuo corpo appartiene solo a te e nessuno ha il diritto di farti sentire a disagio.'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Cos’è la "Regola della Biancheria Intima"?',
        text: 'Le parti coperte dalla biancheria intima — petto, vulva e glutei — sono le tue zone private. Appartengono esclusivamente a te.',
        highlight: 'Sotto la biancheria è la tua zona privata',
        illustration: 'swimsuit',
        tip: 'Nessuno ha il diritto di toccarle o chiedere di vederle. Le uniche eccezioni sono una visita medica con un adulto di fiducia presente o cure necessarie.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Segreti buoni e segreti cattivi',
        text: 'Un segreto buono è una sorpresa di compleanno. Se qualcuno ti chiede di non dire a nessuno di un contatto sgradevole o qualcosa che ti spaventa, è un "segreto cattivo". Parlane SEMPRE con un adulto di fiducia!',
        highlight: 'Non tenere mai un segreto cattivo da sola!',
        illustration: 'open-lock',
        tip: 'Un adulto di fiducia può essere un’insegnante, una psicologa scolastica, una nonna o un altro adulto di cui ti fidi. Puoi anche chiamare gratuitamente, in modo anonimo 24/7, il 19696 (Telefono Azzurro) o il 116 111.'
      },
      {
        id: 4,
        type: 'fact',
        title: 'Il tuo "NO!" chiaro e coraggioso',
        text: 'Se qualcuno ti abbraccia forte, ti fa il solletico o ti tocca quando non vuoi, hai pieno diritto di dire: "Non mi piace, smettila!". Anche se è un adulto conosciuto o un parente.',
        highlight: 'La parola "NO" ti protegge',
        illustration: 'loud-voice',
        tip: 'Non devi mai restare in silenzio a scapito del tuo benessere o della tua sicurezza.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Quiz interattivo',
        question: 'Se una persona conosciuta ti chiede di non dire a nessuno di un suo contatto perché "è un vostro segreto", cosa devi fare?',
        options: [
          { text: 'Mantenere la promessa, perché i segreti dei conoscenti non si rivelano', isCorrect: false },
          { text: 'Parlarne con un adulto di fiducia (insegnante, psicologa scolastica, nonna) o chiamare il 19696 / 116 111', isCorrect: true }
        ],
        explanation: 'È un "segreto cattivo" e non va mai tenuto. Parlarne con un adulto di fiducia o chiamare il numero gratuito e anonimo 19696 / 116 111 è il passo più sicuro.'
      },
      {
        id: 6,
        type: 'completion',
        title: 'Conosci i tuoi confini! 🛡️',
        text: 'Ora conosci la Regola della Biancheria Intima e ricordi che puoi sempre rivolgerti a un adulto di fiducia o al 19696 / 116 111.',
        promptContext: 'Cos’è la regola della biancheria intima e come dire di no se mi sento a disagio?',
        ctaText: 'Hai domande sulla sicurezza? Chiedi alla sorella'
      }
    ]
  },
  {
    id: 'growing-teeth-8',
    targetAges: ['8-9'],
    categoryId: 'body',
    categoryTitle: 'Come cresciamo',
    categoryIcon: 'Sparkles',
    categoryColor: 'peach',
    title: 'Perché cadono i denti da latte e crescono i piedi',
    subtitle: 'Dove vanno i denti da latte e cosa sostiene una crescita sana',
    readTime: '2 min',
    slidesCount: 6,
    badge: 'Per 8–9 anni',
    sources: [
      { label: 'NHS — Taking care of children’s teeth', url: 'https://www.nhs.uk/live-well/healthy-teeth-and-gums/taking-care-of-childrens-teeth/' },
      { label: 'NHS — Food for strong bones', url: 'https://www.nhs.uk/live-well/bone-health/food-for-strong-bones/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Come cresce il tuo corpo',
        subtitle: 'Denti, piedi, sonno e nuovi centimetri',
        illustration: 'sprout',
        text: 'Hai notato che le scarpe comode in primavera diventano strette in autunno? Il tuo corpo sta costruendo nuovi centimetri!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Dove vanno i denti da latte?',
        text: 'I denti da latte sono aiutanti temporanei. Quando la mascella cresce, sotto spuntano denti permanenti forti che li spingono fuori per restare con te tutta la vita!',
        highlight: 'I denti permanenti restano con te tutta la vita',
        illustration: 'tooth-sparkle',
        tip: 'Lava i denti mattina e sera per 2 minuti con dentifricio al fluoro.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Perché il sonno sostiene la crescita?',
        text: 'Durante il sonno profondo il corpo rilascia ormone della crescita e rigenera muscoli e ossa.',
        highlight: 'Il sonno regolare sostiene crescita e recupero',
        illustration: 'moon-stars',
        tip: 'Tra gli 8 e i 9 anni servono circa 9–11 ore di sonno a notte.'
      },
      {
        id: 4,
        type: 'fact',
        title: 'Ognuna cresce al proprio ritmo',
        text: 'Nella stessa classe c’è chi è più alta e chi più bassa — è genetica! Ogni corpo segue il proprio ritmo e raggiunge la sua altezza naturale.',
        highlight: 'Ogni corpo ha il proprio ritmo naturale',
        illustration: 'ladder-steps',
        tip: 'Per ossa forti servono calcio (yogurt, formaggio, verdure verdi), vitamina D e movimento all’aria aperta.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Quiz interattivo',
        question: 'Cosa aiuta di più a costruire ossa forti durante la crescita?',
        options: [
          { text: 'Mangiare solo frutta, come mele ogni giorno', isCorrect: false },
          { text: 'Movimento, buon sonno, oltre a calcio e vitamina D nell’alimentazione', isCorrect: true }
        ],
        explanation: 'La frutta è sana, ma per ossa forti servono soprattutto calcio (latticini, verdure verdi), vitamina D, movimento e sonno regolare.'
      },
      {
        id: 6,
        type: 'completion',
        title: 'Cresci al tuo ritmo! 🌱',
        text: 'Il tuo corpo lavora ogni giorno per svilupparsi al meglio.',
        promptContext: 'Perché cadono i denti da latte e come sostenere una crescita sana?',
        ctaText: 'Hai domande sul corpo? Chiedi alla sorella'
      }
    ]
  },
  {
    id: 'emotions-friends-8',
    targetAges: ['8-9'],
    categoryId: 'emotions',
    categoryTitle: 'Le mie emozioni',
    categoryIcon: 'Heart',
    categoryColor: 'lavender',
    title: 'Lacrime, rabbia e amicizie sane',
    subtitle: 'Cosa fare dopo una discussione a scuola',
    readTime: '2 min',
    slidesCount: 6,
    badge: 'Per 8–9 anni',
    sources: [
      { label: 'UNICEF — Mental health and emotions', url: 'https://www.unicef.org/parenting/mental-health' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Tutti proviamo emozioni diverse',
        subtitle: 'Gioia, tristezza, rabbia e paura — a cosa servono?',
        illustration: 'rainbow-cloud',
        text: 'A volte ridiamo fino alle lacrime e altre volte vorremmo stare sotto le coperte. Tutte le emozioni sono naturali!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Piangere non è una vergogna!',
        text: 'Piangere è una reazione naturale a emozioni forti. Aiuta a scaricare la tensione e fa capire a chi ci è vicino che abbiamo bisogno di sostegno.',
        highlight: 'Piangere aiuta a scaricare la tensione',
        illustration: 'tear-smile',
        tip: 'Parlare con un adulto di fiducia o un’amica spesso porta sollievo.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Come calmare la rabbia?',
        text: 'Quando tutto ti innervosisce, prova l’esercizio "Raffredda la cioccolata calda": inspira lentamente dal naso (conta fino a 3) ed espira piano dalla bocca (conta fino a 5). Ripeti 3 volte!',
        highlight: 'Inspiro calmo — espiro più lungo',
        illustration: 'cocoa-cup',
        tip: 'Arrabbiarsi è normale, ma picchiare o insultare non va bene.'
      },
      {
        id: 4,
        type: 'fact',
        title: 'Come fare pace con un’amica?',
        text: 'Anche le migliori amiche litigano. Prova a dire: "Ci sono rimasta male, ma tengo alla nostra amicizia. Possiamo parlarne?".',
        highlight: 'Parlare invece di tenere il broncio',
        illustration: 'hand-hug',
        tip: 'La vera amicizia rispetta sempre la tua opinione.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Quiz interattivo',
        question: 'Qual è la reazione più sana quando sei molto arrabbiata con un’amica?',
        options: [
          { text: 'Fingere che non sia successo nulla per non sembrare scortese', isCorrect: false },
          { text: 'Fare qualche respiro profondo e dire: "Sono arrabbiata, ho bisogno di una pausa"', isCorrect: true }
        ],
        explanation: 'La rabbia è naturale e segnala i tuoi confini. Calmare il respiro ed esprimere ciò che provi con chiarezza aiuta a risolvere i conflitti senza ferire nessuno.'
      },
      {
        id: 6,
        type: 'completion',
        title: 'Le tue emozioni contano! 💜',
        text: 'Capire le proprie emozioni aiuta a scuola, con le amiche e a casa.',
        promptContext: 'Cosa fare se qualcuno mi prende in giro a scuola?',
        ctaText: 'Vuoi parlarne? Chiedi alla sorella'
      }
    ]
  },
  {
    id: 'hygiene-superpower-8',
    targetAges: ['8-9'],
    categoryId: 'hygiene',
    categoryTitle: 'Igiene quotidiana',
    categoryIcon: 'Sparkles',
    categoryColor: 'mint',
    title: 'Igiene: mani pulite e freschezza ogni giorno',
    subtitle: 'Come difendersi dai germi invisibili',
    readTime: '2 min',
    slidesCount: 6,
    badge: 'Per 8–9 anni',
    sources: [
      { label: 'WHO — Hand Hygiene', url: 'https://www.who.int/campaigns/world-hand-hygiene-day' },
      { label: 'NHS — Keeping your vagina and vulva clean and healthy', url: 'https://www.nhs.uk/live-well/sexual-health/keeping-your-vagina-clean-and-healthy/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Il mondo dei germi invisibili',
        subtitle: 'Semplici regole di igiene quotidiana',
        illustration: 'soap-bubble',
        text: 'Su maniglie, matite e altalene vivono milioni di batteri. La tua difesa migliore sono sapone per le mani, acqua tiepida e un asciugamano pulito!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'La regola dei 20 secondi',
        text: 'Lava le mani con sapone per almeno 20 secondi, anche tra le dita e sotto le unghie.',
        highlight: '20 secondi con acqua e sapone',
        illustration: 'hands-wash',
        tip: 'Asciuga le mani con un asciugamano personale pulito.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Biancheria pulita ogni giorno',
        text: 'Cambia la biancheria intima ogni giorno. Il cotone traspirante protegge la pelle dalle irritazioni.',
        highlight: 'Biancheria pulita ogni giorno',
        illustration: 'clean-clothes',
        tip: 'Scegli biancheria in morbido cotone.'
      },
      {
        id: 4,
        type: 'fact',
        title: 'Doccia tiepida alla sera',
        text: 'Una doccia tiepida rimuove sudore e polvere della giornata. Per lavare la vulva esternamente basta acqua tiepida pulita, sempre dal davanti all’indietro.',
        highlight: 'Dal davanti all’indietro — regola semplice di salute',
        illustration: 'shower-duck',
        tip: 'Usa il tuo asciugamano pulito ed evita saponi profumati comuni nella zona intima.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Quiz interattivo',
        question: 'Se le mani non sembrano sporche, bisogna comunque lavarle prima di mangiare?',
        options: [
          { text: 'No, basta sciacquarle velocemente solo con acqua', isCorrect: false },
          { text: 'Sì — i batteri sono microscopici e servono 20 secondi con sapone', isCorrect: true }
        ],
        explanation: 'I germi non si vedono a occhio nudo: le mani possono sembrare pulite anche quando ospitano molti batteri. La sola acqua non li rimuove.'
      },
      {
        id: 6,
        type: 'completion',
        title: 'Ottima conoscenza dell’igiene! 🧼',
        text: 'Prenderti cura del tuo corpo è un’abitudine semplice che protegge la salute.',
        promptContext: 'Come prendermi cura dell’igiene ogni giorno?',
        ctaText: 'Hai domande sull’igiene? Chiedi alla sorella'
      }
    ]
  },

  // ---------------- 10-12 & 13-15 & 16+ STORIES (IT) ----------------
  {
    id: 'periods-101',
    targetAges: ['10-12', '13-15', '16+'],
    categoryId: 'periods',
    categoryTitle: 'Mestruazioni',
    categoryIcon: 'Droplet',
    categoryColor: 'peach',
    title: 'Primo ciclo mestruale: guida chiara',
    subtitle: 'Cos’è, quanto sangue esce e come prepararsi',
    readTime: '2 min',
    slidesCount: 6,
    badge: 'Essenziale',
    sources: [
      { label: 'NHS — Starting your periods', url: 'https://www.nhs.uk/conditions/periods/starting-periods/' },
      { label: 'NI Direct (NHS) — Periods & blood volume', url: 'https://www.nidirect.gov.uk/conditions/periods' },
      { label: 'NHS Inform — Safe tampon use & TSS', url: 'https://www.nhsinform.scot/healthy-living/womens-health/girls-and-young-women-puberty-to-around-25/periods-and-menstrual-health/stuck-or-lost-tampon/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Primo ciclo: guida serena',
        subtitle: 'Senza paura, vergogna o termini difficili',
        illustration: 'calendar-bloom',
        text: 'Il primo ciclo arriva in media intorno ai 12 anni, ma è normale che inizi già dagli 8 anni (o fino ai 15–16). Se hai notato sangue sugli slip, fai un respiro profondo — va tutto bene.'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Quanto sangue è normale?',
        text: 'Spesso sembra tantissimo! La maggior parte delle persone perde meno di 80 ml durante l’intera mestruazione (3–7 giorni) — in media circa 6–8 cucchiaini — ma il flusso varia da persona a persona.',
        highlight: 'Di solito meno di 80 ml (media 6–8 cucchiaini)',
        illustration: 'spoon-drop',
        tip: 'Se l’assorbente si riempie ogni 1–2 ore o noti grossi coaguli, parlane con un adulto di fiducia e consulta un medico.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Cosa tenere nello zaino di scuola?',
        text: 'Prepara un piccolo "kit d’emergenza": una pochette con 2–3 assorbenti, slip di ricambio e salviette senza profumo.',
        highlight: 'Piccola pochette = serenità a scuola',
        illustration: 'pouch-kit',
        tip: 'Se inizia a scuola, chiedi pure all’infermiera, a un’insegnante o a un’amica — capita a tutte!'
      },
      {
        id: 4,
        type: 'fact',
        title: 'Igiene durante il ciclo',
        text: 'Cambia l’assorbente ogni 3–4 ore. Se usi tamponi interni, scegli la minore assorbenza necessaria, lava le mani, cambiali ogni 4–6 ore e non lasciarli mai oltre 8 ore (riduce il raro rischio di Sindrome da Shock Tossico — TSS).',
        highlight: 'Assorbente ogni 3–4h • Tampone max 8h',
        illustration: 'water-sparkle',
        tip: 'Per lavare la vulva esternamente basta acqua tiepida pulita (dal davanti all’indietro). I saponi profumati possono irritare e la vagina si pulisce da sola.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Quiz interattivo',
        question: 'Quale regola su tamponi e igiene mestruale è corretta?',
        options: [
          { text: 'I tamponi ad alta assorbenza sono migliori perché si possono tenere 12 ore', isCorrect: false },
          { text: 'Usare la minore assorbenza necessaria, cambiare ogni 4–6 ore e mai oltre 8 ore', isCorrect: true }
        ],
        explanation: 'Seguire le indicazioni NHS (minore assorbenza necessaria e massimo 8 ore) riduce al minimo il rischio raro ma serio di Sindrome da Shock Tossico (TSS).'
      },
      {
        id: 6,
        type: 'completion',
        title: 'Ottimo! 🌸',
        text: 'Ora conosci i fatti affidabili sulle mestruazioni. Conoscere toglie la paura.',
        promptContext: 'Ho domande sul primo ciclo: come prepararmi?',
        ctaText: 'Hai domande sul ciclo? Chiedi alla sorella'
      }
    ]
  },
  {
    id: 'body-changing',
    targetAges: ['10-12', '13-15', '16+'],
    categoryId: 'body',
    categoryTitle: 'Il mio corpo cambia',
    categoryIcon: 'Sparkles',
    categoryColor: 'mint',
    title: 'Seno, crescita e nuovi peli',
    subtitle: 'Quando inizia la pubertà e perché l’asimmetria è normale',
    readTime: '2 min',
    slidesCount: 6,
    badge: 'Il tuo corpo',
    sources: [
      { label: 'NHS — Puberty (normal start 8–14)', url: 'https://www.nhs.uk/conditions/puberty/' },
      { label: 'WHO — Adolescent health', url: 'https://www.who.int/health-topics/adolescent-health' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Il mio corpo cambia: ciao pubertà!',
        subtitle: 'Seno, altezza, peli e nuovi odori',
        illustration: 'flower-growth',
        text: 'La pubertà inizia normalmente tra gli 8 e i 14 anni. Gli ormoni trasformano gradualmente il corpo — ogni ragazza cresce al proprio ritmo.'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Un seno più grande dell’altro?',
        text: 'Quasi mai crescono insieme! Può comparire prima sensibilità da un lato e l’altro segue mesi dopo. È del tutto normale.',
        highlight: 'L’asimmetria è naturale',
        illustration: 'mirror-balance',
        tip: 'Anche nelle donne adulte i due lati sono leggermente diversi.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Peli corporei e sudorazione',
        text: 'I peli sotto le ascelle e nella zona pubica sono una parte naturale della crescita. Le ghiandole sudoripare diventano più attive: doccia quotidiana e deodorante delicato aiutano a sentirsi fresche.',
        highlight: 'Tappa naturale della crescita',
        illustration: 'shower-fresh',
        tip: 'La depilazione è sempre una scelta personale, mai un obbligo.'
      },
      {
        id: 4,
        type: 'fact',
        title: 'Scatti di crescita',
        text: 'A volte braccia e gambe crescono più velocemente del busto, causando un po’ di goffaggine temporanea. Il cervello si abitua in fretta alle nuove proporzioni!',
        highlight: 'Il cervello si adatta alle nuove proporzioni',
        illustration: 'growing-plant',
        tip: 'Dormire 8–10 ore, bere acqua e muoversi sostiene il corpo durante la crescita.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Quiz interattivo',
        question: 'Se una ragazza inizia la pubertà a 9 anni e un’amica a 13 anni, cosa significa?',
        options: [
          { text: 'Una delle due ha iniziato troppo presto o tardi e ha bisogno di cure', isCorrect: false },
          { text: 'Entrambe rientrano nella norma (la pubertà inizia tra gli 8 e i 14 anni)', isCorrect: true }
        ],
        explanation: 'Secondo il NHS, la pubertà nelle ragazze inizia normalmente tra gli 8 e i 14 anni. Ogni corpo ha il proprio orologio genetico.'
      },
      {
        id: 6,
        type: 'completion',
        title: 'Conosci meglio il tuo corpo 🌱',
        text: 'Il tuo corpo cresce al suo ritmo. Evita di confrontarti con coetanee o foto ritoccate online.',
        promptContext: 'È normale che un seno cresca più velocemente e sia sensibile?',
        ctaText: 'Hai domande sul corpo? Chiedi alla sorella'
      }
    ]
  },
  {
    id: 'emotions-pms',
    targetAges: ['10-12', '13-15', '16+'],
    categoryId: 'emotions',
    categoryTitle: 'Le mie emozioni',
    categoryIcon: 'Heart',
    categoryColor: 'lavender',
    title: 'Sindrome premestruale, umore e confini',
    subtitle: 'Perché l’umore cambia prima del ciclo e come tutelare i tuoi limiti',
    readTime: '2 min',
    slidesCount: 6,
    badge: 'Psicologia',
    sources: [
      { label: 'NHS — Premenstrual syndrome (PMS)', url: 'https://www.nhs.uk/conditions/pre-menstrual-syndrome/' },
      { label: 'Telefono Azzurro 19696 / 116 111', url: 'https://azzurro.it/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Montagne russe emotive',
        subtitle: 'PMS, irritabilità, lacrime e confini personali',
        illustration: 'storm-rainbow',
        text: 'Un attimo prima stavi bene e subito dopo ti viene da piangere per un piccolo motivo? Le oscillazioni di estrogeni e progesterone influenzano l’umore — è normale!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Cos’è la sindrome premestruale (PMS)?',
        text: 'Compare qualche giorno prima del ciclo. Puoi sentire stanchezza, irritabilità o più appetito. È una reazione biologica agli ormoni, non un difetto del carattere.',
        highlight: 'Di solito si attenua quando inizia il ciclo',
        illustration: 'tea-relax',
        tip: 'Sonno, riposo, movimento leggero e tisane aiutano. Se la PMS ostacola molto la vita quotidiana, parlane con un medico.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Comunica i tuoi bisogni',
        text: 'Quando ti senti sopraffatta, di’ con calma: "Ho bisogno di un po’ di tranquillità per me". Hai diritto al tuo spazio.',
        highlight: 'Comunicare tutela la tua serenità',
        illustration: 'heart-bubble',
        tip: 'Scrivere, ascoltare musica o parlare con una persona fidata aiuta a scaricare la tensione.'
      },
      {
        id: 4,
        type: 'fact',
        title: 'I tuoi confini personali',
        text: 'Nessuno ha il diritto di toccarti senza consenso, superare i tuoi limiti online o spingerti a fare qualcosa che ti mette a disagio. Il tuo "NO" merita rispetto.',
        highlight: 'I tuoi confini meritano rispetto',
        illustration: 'shield-star',
        tip: 'Se qualcuno non rispetta i tuoi confini (a casa, a scuola o online), parla con un adulto di fiducia o chiama gratuitamente 24/7 il 19696 (Telefono Azzurro) o il 116 111.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Quiz interattivo',
        question: 'Se una persona vicina insiste su qualcosa che non vuoi fare e dice "stai esagerando", qual è la verità?',
        options: [
          { text: 'È meglio cedere per non rovinare il rapporto', isCorrect: false },
          { text: 'Hai pieno diritto di mantenere il tuo "no" — le relazioni sane rispettano i confini', isCorrect: true }
        ],
        explanation: 'Nelle relazioni sane nessuno fa pressione o fa sentire in colpa per un rifiuto. Se senti pressione o paura, rivolgiti a un adulto di fiducia o chiama il 19696 / 116 111.'
      },
      {
        id: 6,
        type: 'completion',
        title: 'Tutela te stessa e i tuoi confini! 💜',
        text: 'Rispettare emozioni e limiti è fondamentale. Ricorda che il 19696 / 116 111 è sempre disponibile.',
        promptContext: 'Come gestire gli sbalzi d’umore prima del ciclo?',
        ctaText: 'Vuoi parlare di emozioni? Chiedi alla sorella'
      }
    ]
  }
];

export const DAILY_MYTHS_BY_AGE_IT = {
  '5-7': [
    {
      id: 'myth-hugs-5-it',
      dateLabel: 'Mito del giorno (5–7 anni)',
      question: 'È vero che devi abbracciare ogni adulto anche se non ne hai voglia?',
      isFact: false,
      shortAnswer: 'È un Mito!',
      fullExplanation: 'Il tuo corpo appartiene solo a te! Puoi salutare con la mano o dare il cinque quando non vuoi un abbraccio.',
      actionText: 'Scopri la verità'
    },
    {
      id: 'myth-crying-5-it',
      dateLabel: 'Mito del giorno (5–7 anni)',
      question: 'È vero che le bambine coraggiose non piangono mai e non hanno paura del buio?',
      isFact: false,
      shortAnswer: 'È un Mito!',
      fullExplanation: 'Avere paura e piangere è del tutto normale! Essere coraggiose significa anche chiedere aiuto a un adulto di fiducia.',
      actionText: 'Verifica'
    },
    {
      id: 'myth-front-back-5-it',
      dateLabel: 'Fatto del giorno (5–7 anni)',
      question: 'Lavare le mani con sapone e lavare la vulva con acqua tiepida dal davanti all’indietro protegge dai germi?',
      isFact: true,
      shortAnswer: 'È Vero!',
      fullExplanation: 'Acqua e sapone puliscono le mani, e lavare la vulva con acqua tiepida dal davanti all’indietro protegge le vie urinarie.',
      actionText: 'Verifica'
    }
  ],
  '8-9': [
    {
      id: 'myth-gum-stomach-8-it',
      dateLabel: 'Mito del giorno (8–9 anni)',
      question: 'Se ingoi una gomma da masticare resta nello stomaco per 7 anni?',
      isFact: false,
      shortAnswer: 'È un Mito!',
      fullExplanation: 'Meglio non ingoiarla, ma il sistema digerente la elimina naturalmente in 1–2 giorni.',
      actionText: 'Scopri la verità'
    },
    {
      id: 'myth-teeth-fall-8-it',
      dateLabel: 'Mito del giorno (8–9 anni)',
      question: 'I denti permanenti ricrescono se non li laviamo?',
      isFact: false,
      shortAnswer: 'È un Mito!',
      fullExplanation: 'I denti da latte cadono una volta, ma quelli permanenti servono per tutta la vita. Ecco perché vanno lavati due volte al giorno.',
      actionText: 'Sfata il mito'
    },
    {
      id: 'myth-cry-weakness-8-it',
      dateLabel: 'Mito del giorno (8–9 anni)',
      question: 'Piangere per tristezza o dolore significa essere deboli?',
      isFact: false,
      shortAnswer: 'È un Mito!',
      fullExplanation: 'Piangere è una risposta emotiva naturale che aiuta a scaricare la tensione. Piangono sia i bambini sia gli adulti.',
      actionText: 'Verifica'
    }
  ],
  default: [
    {
      id: 'myth-sweets-acne-it',
      dateLabel: 'Mito del giorno',
      question: 'Mangiare cioccolato fa venire subito i brufoli?',
      isFact: false,
      shortAnswer: 'È un Mito!',
      fullExplanation: 'La causa principale dell’acne negli adolescenti sono i cambiamenti ormonali nelle ghiandole sebacee e i batteri, non un quadratino di cioccolato.',
      actionText: 'Verifica'
    },
    {
      id: 'myth-hair-wash-it',
      dateLabel: 'Mito del giorno',
      question: 'Durante il ciclo non si può fare la doccia o lavare i capelli?',
      isFact: false,
      shortAnswer: 'È un Mito!',
      fullExplanation: 'Fare la doccia durante il ciclo è sicuro e importante per l’igiene. L’acqua tiepida aiuta anche a rilassare i muscoli e alleviare i crampi.',
      actionText: 'Scopri la verità'
    },
    {
      id: 'myth-tampons-virginity-it',
      dateLabel: 'Mito del giorno',
      question: 'Le adolescenti non possono usare i tamponi interni?',
      isFact: false,
      shortAnswer: 'È un Mito!',
      fullExplanation: 'Le adolescenti possono usarli se si trovano comode, seguendo le regole NHS: scegliere la minore assorbenza necessaria, lavare le mani, cambiare ogni 4–6h e non superare mai le 8h per ridurre il raro rischio di TSS.',
      actionText: 'Sfata il mito'
    }
  ]
};

export const ICE_BREAKER_PROMPTS_BY_AGE_IT = {
  '5-7': [
    {
      text: 'Cos’è la Regola della Biancheria Intima?',
      tag: 'Sicurezza',
      answer: 'Le parti coperte dalla biancheria (petto, vulva, glutei) appartengono solo a te! Nessuno può toccarle o chiedere di vederle. Se qualcosa ti mette a disagio, parlane con un adulto di fiducia o chiama il 19696 / 116 111 🛡️'
    },
    {
      text: 'Ho paura del buio, aiutami!',
      tag: 'Coraggio',
      answer: 'Avere paura del buio è normalissimo! Fai 3 respiri lenti "fiore e candela", abbraccia il tuo peluche e chiedi una piccola luce notturna 🌟'
    },
    {
      text: 'Perché a volte mi arrabbio?',
      tag: 'Emozioni',
      answer: 'Arrabbiarsi è normale — indica che qualcosa non ti è piaciuto. Fai un respiro profondo e dillo a parole: "Adesso sono arrabbiata!" 💜'
    }
  ],
  '8-9': [
    {
      text: 'Cos’è la Regola della Biancheria Intima?',
      tag: 'Sicurezza',
      answer: 'Le zone sotto la biancheria (petto, vulva, glutei) sono private! Nessuno può chiedere di vederle o toccarle. Se ti senti a disagio, parla con un adulto di fiducia (insegnante, psicologa scolastica, nonna) o chiama il 19696 / 116 111 🛡️'
    },
    {
      text: 'Perché dondolano e cadono i denti da latte?',
      tag: 'Corpo',
      answer: 'È un segno di crescita! I denti da latte lasciano spazio ai denti permanenti che resteranno con te tutta la vita. Lavali mattina e sera.'
    },
    {
      text: 'A volte ho paura di dormire al buio, cosa faccio?',
      tag: 'Emozioni',
      answer: 'È del tutto normale! Una piccola luce notturna, la porta socchiusa e respiri lenti aiutano a rilassarsi 🧸'
    },
    {
      text: 'Come fare pace con un’amica?',
      tag: 'Amicizia',
      answer: 'Capita a tutti di litigare. Prova a dire: "Mi è dispiaciuto litigare, tengo alla nostra amicizia. Possiamo parlarne?" 🫂'
    }
  ],
  '10-12': [
    {
      text: 'Quando inizia il primo ciclo?',
      tag: 'Ciclo',
      answer: 'La pubertà inizia normalmente tra gli 8 e i 14 anni. Il primo ciclo arriva in media intorno ai 12 anni, ma può iniziare già dagli 8 anni (o fino ai 15–16) — è tutto normale!'
    },
    {
      text: 'Perché un seno cresce più velocemente dell’altro?',
      tag: 'Corpo',
      answer: 'Quasi mai crescono allo stesso ritmo! Una leggera differenza di dimensione e sensibilità è normalissima durante la pubertà e col tempo tende a equilibrarsi.'
    },
    {
      text: 'E se il ciclo inizia a scuola?',
      tag: 'Consiglio SOS',
      answer: 'Niente panico! Tieni nello zaino una pochette con 2–3 assorbenti e slip di ricambio. Se non li hai, chiedi all’infermiera, a un’insegnante o a un’amica.'
    }
  ],
  '13-15': [
    {
      text: 'Come alleviare i crampi mestruali?',
      tag: 'Salute',
      answer: 'Aiutano una borsa dell’acqua calda sul basso ventre, una tisana alla camomilla, una camminata leggera e riposo. Se il dolore è molto forte, parla con un adulto di fiducia e un medico.'
    },
    {
      text: 'Perché prima del ciclo mi irrita tutto?',
      tag: 'PMS',
      answer: 'Può essere la sindrome premestruale (PMS), legata alle variazioni ormonali. Non colpevolizzarti: cura il sonno, il riposo e i momenti tranquilli.'
    },
    {
      text: 'Come dire "no" alle pressioni degli amici?',
      tag: 'Confini',
      answer: 'I tuoi confini sono un tuo diritto. Puoi dire con calma: "Non me la sento". Nelle amicizie sane la tua scelta viene rispettata.'
    }
  ],
  default: [
    {
      text: 'Come monitorare il ciclo mestruale?',
      tag: 'Ciclo',
      answer: 'Segna il primo giorno di ogni mestruazione su un calendario. Nelle adolescenti un ciclo normale dura tra 21 e 45 giorni (più ampio rispetto alle adulte) e l’irregolarità nei primi 1–2 anni è frequente.'
    },
    {
      text: 'I tamponi sono sicuri per le adolescenti?',
      tag: 'Igiene',
      answer: 'Sì, seguendo le regole NHS: lava le mani, scegli la minore assorbenza necessaria, cambia il tampone ogni 4–6 ore e non lasciarlo mai oltre 8 ore per ridurre il raro rischio di Sindrome da Shock Tossico (TSS).'
    }
  ]
};
