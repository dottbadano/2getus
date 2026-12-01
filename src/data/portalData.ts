import { HealthEntry, SimCase, SimMetrics, SimNode } from '../types/portal';

export const BRAND_ASSETS = {
  logo: '/assets/aistudio/image_abcb4ef1.png',
  simAppIcon: '/assets/aistudio/image_971048b7.png',
  heroMascots: '/src/assets/images/hero_mascots_branded_1796140934525.jpg',
  togetherPoster: '/assets/aistudio/IMG-20261129-WA0001_2eb3f72d.jpg',
  togetherArchivePdf: '/assets/aistudio/2gether_a720b1bc.pdf',
} as const;

export const TOGETHER_REAL_WORLD_METRICS = [
  {
    value: '1.276',
    label: 'Prestazioni uro-oncologiche',
    detail: 'Attività clinica congiunta erogata da giugno 2025',
  },
  {
    value: '+87%',
    label: 'Terapie endocavitarie',
    detail: 'Incremento nel carcinoma uroteliale',
  },
  {
    value: '+170%',
    label: 'Salvataggio d’organo',
    detail: 'Aumento dei candidati a terapia conservativa',
  },
  {
    value: '10 / 15',
    label: 'Trial e accessi anticipati',
    detail: '10 in studi clinici · 15 in uso compassionevole',
  },
] as const;

export const TOGETHER_ARCHIVE_EDITION = {
  title: '2GETHER — No Direction Home? The answer is JUST next 2U',
  subtitle: 'Edizione precedente · Finale Ligure (SV)',
  pillars: [
    {
      heading: 'Dalla routine alla terapia tailored',
      body: 'Superare lo schema lineare «Urologo + Istologico = terapia istologico-dipendente» per arrivare a una presa in carico condivisa Urologo + Oncologo capace di disegnare una terapia su misura, meglio tollerata sul piano fisico ed emotivo.',
    },
    {
      heading: 'Cosa fa l’ambulatorio condiviso',
      body: 'Gestione sistematica di tutti gli esami istologici oncologici (incluse le biopsie prostatiche negative), follow-up uro-oncologico condiviso e database attivo per patologia con infermiere di ricerca e studi spontanei.',
    },
    {
      heading: 'Impatto clinico misurato',
      body: 'Omogeneizzazione di stadiazione pre-operatoria e trattamenti, riduzione del ritardo tra consegna dell’istologico e avvio della cura nei casi complessi, anticipazione e intensificazione terapeutica.',
    },
    {
      heading: 'Obiettivo della rete 2gether',
      body: 'Elevare lo standard of care tramite cooperazione quotidiana tra specialità affini, aumentare l’aderenza, ridurre le fughe verso altri poli e costruire una rete di centri che condivide dati real world.',
    },
  ],
} as const;

export const DISCIPLINE_TRACKS = [
  {
    id: 'uro-onc',
    status: 'Attivo',
    pair: 'Urologo + Oncologo',
    scope: 'Nucleo uro-oncologico',
    detail:
      '2 medici per centro (1 Urologo + 1 Oncologo): casi clinici reali di carcinoma uroteliale, prostatico e renale affrontati fianco a fianco.',
  },
  {
    id: 'gin-onc',
    status: 'In divenire',
    pair: 'Ginecologo + Oncologo',
    scope: 'Area gineco-oncologica',
    detail:
      '2 medici per centro: allineamento operativo su stadiazione, citoriduzione primaria vs neoadiuvante e strategia condivisa.',
  },
  {
    id: 'chir-onc',
    status: 'In divenire',
    pair: 'Chirurgo Generale + Oncologo',
    scope: 'Area gastro-intestinale',
    detail:
      '2 medici per centro: integrazione diretta tra terapia sistemica, tempi chirurgici e gestione delle complicanze.',
  },
  {
    id: 'tor-onc',
    status: 'In divenire',
    pair: 'Chirurgo Toracico / Pneumologo + Oncologo',
    scope: 'Area toraco-polmonare',
    detail:
      '2 medici per centro: definizione rapida di resecabilità, terapie perioperatorie e confronto diretto in aula.',
  },
] as const;

export const INITIAL_SIM_METRICS: SimMetrics = {
  alignment: 56,
  windowAdherence: 62,
  patientClarity: 52,
  riskControl: 60,
};

export const SIM_CASE_HEADER = {
  code: 'URO-2026-04',
  title: 'Carcinoma uroteliale muscolo-invasivo (cT2–T3 N0 M0)',
  patientSummary:
    'Uomo, 67 anni · ECOG 0 · eGFR 68 mL/min · TURB positiva per carcinoma uroteliale di alto grado infiltrante la tonaca muscolare · TC torace-addome negativa per metastasi.',
  teamContext: 'Coppia clinica al tavolo: Urologo + Oncologo',
};

export const SIM_NODES: SimNode[] = [
  {
    id: 'node-1',
    stepNumber: 1,
    title: 'Snodo 1 — Impostazione del percorso terapeutico iniziale',
    clinicalContext:
      'L’istologico della TURB è disponibile da 48 ore. Il paziente è eleggibile a cisplatino e chiede tempi chiari sia sull’intervento sia sulla terapia medica.',
    question: 'Quale decisione operativa attivate insieme per impostare il percorso?',
    aulaGuidance:
      'Aiuto Regia Aula: valuta l’impatto sulla finestra chirurgica e sulla qualità della decisione condivisa prima di fissare la sala operatoria.',
    options: [
      {
        id: 'n1-a',
        code: 'A',
        label:
          'Confronto immediato Urologo + Oncologo per chemioterapia neoadiuvante con cisplatino e cistectomia programmata',
        rationale:
          'Condivisione sincrona dell’indicazione neoadiuvante (ddMVAC/GC) con data chirurgica già stimata e restituzione univoca al paziente.',
        aulaHint: 'Massima coerenza con le linee guida e con il modello operativo 2getus.',
        deltas: { alignment: 26, windowAdherence: 20, patientClarity: 24, riskControl: 16 },
        outcomeTag: 'ottimale',
        reportNote:
          'Attivata decisione congiunta Urologo–Oncologo entro 72h: indicazione neoadiuvante condivisa e calendario chirurgico allineato.',
      },
      {
        id: 'n1-b',
        code: 'B',
        label:
          'Avvio diretto a cistectomia radicale senza valutazione oncologica pre-operatoria',
        rationale:
          'Riduce i passaggi immediati, ma esclude il beneficio della neoadiuvante nel paziente cisplatin-fit e separa le decisioni dei due specialisti.',
        aulaHint: 'Attenzione: nel paziente eleggibile a cisplatino rinuncia a un vantaggio di sopravvivenza consolidato.',
        deltas: { alignment: -20, windowAdherence: -10, patientClarity: -12, riskControl: -14 },
        outcomeTag: 'critico',
        reportNote:
          'Scelta unilaterale chirurgica: mancata condivisione pre-operatoria con l’oncologo in paziente eleggibile a neoadiuvante.',
      },
      {
        id: 'n1-c',
        code: 'C',
        label:
          'Inserimento in lista DMT cartacea standard con restituzione differita separata a 21 giorni',
        rationale:
          'Rispetta la traccia formale ma introduce latenza operativa e lascia il caso senza interlocuzione integrata per tre settimane.',
        aulaHint: 'Rischio slittamento della finestra terapeutica e frammentazione informativa.',
        deltas: { alignment: -4, windowAdherence: -16, patientClarity: -18, riskControl: -6 },
        outcomeTag: 'parziale',
        reportNote:
          'Discussione differita in formato burocratico: ritardo di 3 settimane nell’avvio terapeutico e bassa chiarezza percepita.',
      },
    ],
  },
  {
    id: 'node-2',
    stepNumber: 2,
    title: 'Snodo 2 — Rivalutazione intermedia e sicurezza clinica',
    clinicalContext:
      'Al termine del 2° ciclo si rileva lieve riduzione dell’eGFR (da 68 a 59 mL/min) e servono scelte chiare sulla derivazione urinaria prima della chirurgia.',
    question: 'Come gestite la rivalutazione intermedia prima di completare il ciclo?',
    aulaGuidance:
      'Aiuto Regia Aula: verifica se la variazione renale consente adattamento sicuro del protocollo mantenendo allineati i tempi di sala.',
    options: [
      {
        id: 'n2-a',
        code: 'A',
        label:
          'Verifica congiunta Oncologo–Urologo con idratazione/split-dose e colloquio strutturato sulla derivazione urinaria',
        rationale:
          'Preserva l’efficacia oncologica in sicurezza renale e chiarisce tempi, esami e opzioni chirurgiche prima dell’intervento.',
        aulaHint: 'Allinea sicurezza clinica, continuità chirurgica e comprensione del paziente.',
        deltas: { alignment: 16, windowAdherence: 15, patientClarity: 22, riskControl: 20 },
        outcomeTag: 'ottimale',
        reportNote:
          'Rivalutazione congiunta eseguita: adattamento nefrotossicità gestito in sicurezza e piano post-operatorio chiarito.',
      },
      {
        id: 'n2-b',
        code: 'B',
        label:
          'Proseguimento automatico dei cicli a dose piena rimandando il confronto chirurgico a fine terapia',
        rationale:
          'Espone a peggioramento della funzione renale e lascia irrisolte le scelte chirurgiche fino alla vigilia dell’intervento.',
        aulaHint: 'Rischio incremento tossicità e rinvio non pianificato della cistectomia.',
        deltas: { alignment: -14, windowAdherence: -8, patientClarity: -14, riskControl: -18 },
        outcomeTag: 'critico',
        reportNote:
          'Mancato riallineamento intermedio: aumento del rischio renale e deficit informativo sul percorso chirurgico.',
      },
      {
        id: 'n2-c',
        code: 'C',
        label:
          'Sospensione definitiva della terapia medica senza confronto con l’urologo sui tempi di anticipo chirurgico',
        rationale:
          'Interrompe il trattamento prematuramente senza coordinare la finestra operatoria, creando un vuoto assistenziale.',
        aulaHint: 'Valuta una modulazione concordata prima di interrompere completamente il ciclo.',
        deltas: { alignment: -10, windowAdherence: -12, patientClarity: -8, riskControl: -4 },
        outcomeTag: 'parziale',
        reportNote:
          'Interruzione non coordinata: finestra chirurgica non ricalibrata con l’équipe urologica.',
      },
    ],
  },
];

export const CALENDAR_DAYS = [
  { day: 2, weekday: 'Lun' },
  { day: 3, weekday: 'Mar' },
  { day: 4, weekday: 'Mer' },
  { day: 5, weekday: 'Gio' },
  { day: 6, weekday: 'Ven' },
  { day: 7, weekday: 'Sab' },
  { day: 8, weekday: 'Dom' },
] as const;

export const INITIAL_HEALTH_ENTRIES: HealthEntry[] = [
  {
    id: 'hu-1',
    day: 2,
    dateLabel: 'Lun 2 Dic',
    time: '08:00',
    category: 'terapie',
    title: 'Terapia domiciliare — Idratazione e antiemetico orale',
    detail: '1 compressa prima di colazione + 1,5 L di acqua nell’arco della giornata',
    locationOrNote: 'Promemoria giornaliero attivo',
    completed: true,
  },
  {
    id: 'hu-2',
    day: 3,
    dateLabel: 'Mar 3 Dic',
    time: '07:45',
    category: 'esami',
    title: 'Prelievo ematico di controllo',
    detail: 'Emocromo completo, creatinina sierica, eGFR, elettroliti ed esame urine',
    locationOrNote: 'Centro prelievi · A digiuno',
  },
  {
    id: 'hu-3',
    day: 4,
    dateLabel: 'Mer 4 Dic',
    time: '11:00',
    category: 'appuntamenti',
    title: 'Visita specialistica di controllo',
    detail: 'Portare con sé referti degli esami recenti e lista domande annotata',
    locationOrNote: 'Ambulatorio specialistico',
  },
  {
    id: 'hu-4',
    day: 4,
    dateLabel: 'Mer 4 Dic',
    time: '20:00',
    category: 'terapie',
    title: 'Terapia serale programmata',
    detail: 'Somministrazione secondo promemoria personale impostato',
    locationOrNote: 'Promemoria serale attivo',
    completed: false,
  },
  {
    id: 'hu-5',
    day: 6,
    dateLabel: 'Ven 6 Dic',
    time: '09:30',
    category: 'esami',
    title: 'TC torace-addome con mezzo di contrasto',
    detail: 'Ricordare di portare l’esito recente della creatinina',
    locationOrNote: 'Servizio di Radiologia',
  },
  {
    id: 'hu-6',
    day: 8,
    dateLabel: 'Dom 8 Dic',
    time: 'Archivio',
    category: 'anamnesi',
    title: 'Scheda anamnesi personale aggiornata',
    detail: 'Ipertensione lieve in trattamento · Nessuna allergia nota a farmaci o mezzo di contrasto',
    locationOrNote: 'Promemoria personale annotato il 28/11/2026',
  },
];

export const SIM_RENTAL_RULES = [
  {
    label: 'Numero di casi',
    value: 'Fino a un massimo di 6 casi clinici per singolo evento.',
  },
  {
    label: 'Capienza aula',
    value:
      'Configurazioni modulari fino a 100 partecipanti connessi contemporaneamente (con modalità singolo o coppia).',
  },
  {
    label: 'Durata',
    value: 'Licenza Master temporanea attivabile da 1 a 3 giorni di evento.',
  },
  {
    label: 'Oltre i 100 partecipanti o format multi-tappa?',
    value: 'Configurazioni Enterprise dedicate su richiesta.',
  },
] as const;

export const SIM_RENTAL_PARTICIPANT_TIERS = [
  'Fino a 30 partecipanti (Fascia Workshop)',
  'Da 31 a 60 partecipanti (Fascia Corso)',
  'Da 61 a 100 partecipanti (Fascia Convegno)',
  'Oltre 100 partecipanti / Format Multi-tappa (Enterprise)',
] as const;

export const SIM_RENTAL_EMAIL_SUBJECT =
  '2getsim Live per il tuo evento – Informazioni e listino indicativo';

export function buildSimRentalReplyEmail(fullName: string): string {
  const firstName = fullName.trim().split(/\s+/)[0] || fullName.trim() || 'Collega';

  return `Gentile ${firstName},
grazie per averci contattato e per l'interesse verso 2getsim, la piattaforma di simulazione clinica interattiva a snodi decisionali sviluppata per la formazione medica avanzata in ambito oncologico.

Come indicato sul sito, 2getsim è un motore trasversale adattabile a qualsiasi area oncologica e consente ai discenti di affrontare i casi clinici sia individualmente sia in coppia, favorendo il confronto decisionale e mostrando in tempo reale l'impatto delle scelte sugli outcome del paziente.

Per permetterti di valutare rapidamente il budget del tuo evento, ti riportiamo il listino indicativo (importi IVA esclusa) per l'attivazione della Licenza Master temporanea, composta da due voci modulari:

1. Licenza Tecnologica Master (Regia live + Accesso aula)
Include la stanza dedicata, il supporto tecnico alla configurazione e l'accesso in modalità Master per governare gli snodi in aula.

• Fascia Workshop (fino a 30 partecipanti): € 500 per 1 giorno (+ € 250 per ogni giorno aggiuntivo)
• Fascia Corso (da 31 a 60 partecipanti): € 800 per 1 giorno (+ € 350 per ogni giorno aggiuntivo)
• Fascia Convegno (da 61 a 100 partecipanti): € 1.200 per 1 giorno (+ € 500 per ogni giorno aggiuntivo)
• Oltre 100 partecipanti / Format Multi-tappa: quotazione Enterprise dedicata.

2. Contenuti Clinici (fino a un massimo di 6 casi per evento)
• Opzione A – Caso Clinico Su Misura: € 700 / caso
  (Ingegnerizzazione completa a snodi decisionali partendo dal tuo materiale clinico. Richiede l'invio dei testi almeno 40 giorni prima dell'evento).
• Opzione B – Caso Clinico da Archivio 2getsim: € 350 / caso (50% di riduzione)
  (Selezione di casi clinici oncologici già strutturati, validati e pronti all'uso).

Esempi pratici di configurazione "chiavi in mano"
• Esempio 1 (Workshop 1 giorno, 30 medici, 2 casi da archivio): € 500 + € 700 = € 1.200
• Esempio 2 (Corso 1 giorno, 60 medici, 3 casi su misura): € 800 + € 2.100 = € 2.900
• Esempio 3 (Convegno 2 giorni, 100 medici, 4 casi su misura): € 1.700 + € 2.800 = € 4.500

Prossimi passi
Il nostro team organizzativo (gestito tramite il nostro provider partner per la contrattualistica e la fatturazione) ha già ricevuto i dettagli che ci hai inviato e ti ricontatterà a breve per definire insieme la configurazione migliore per il tuo programma scientifico.

A presto,
Il Team 2getus
www.2getus.com`;
}

export const SIM_CASE_CATALOG: SimCase[] = [
  {
    id: 'uro-2026-04',
    code: 'URO-2026-04',
    specialty: 'Uro-oncologia',
    pairLabel: 'Urologo + Oncologo',
    title: SIM_CASE_HEADER.title,
    patientSummary: SIM_CASE_HEADER.patientSummary,
    durationMin: 12,
    priceEur: 29,
    recommendedTrial: true,
    initialMetrics: INITIAL_SIM_METRICS,
    nodes: SIM_NODES,
  },
  {
    id: 'uro-2026-07',
    code: 'URO-2026-07',
    specialty: 'Uro-oncologia',
    pairLabel: 'Urologo + Oncologo',
    title: 'Carcinoma prostatico metastatico ormono-sensibile (mHSPC high-volume)',
    patientSummary:
      'Uomo, 64 anni · PSA 78 ng/mL · Gleason 4+5 · Scintigrafia ossea con 5 lesioni vertebrali/pelviche + 1 metastasi epatica · ECOG 0 · Nessuna comorbidità cardiovascolare maggiore.',
    durationMin: 14,
    priceEur: 29,
    initialMetrics: {
      alignment: 54,
      windowAdherence: 58,
      patientClarity: 50,
      riskControl: 58,
    },
    nodes: [
      {
        id: 'node-1',
        stepNumber: 1,
        title: 'Snodo 1 — Intensificazione terapeutica alla diagnosi',
        clinicalContext:
          'Il paziente presenta malattia sincrona ad alto volume (viscerale + >4 lesioni ossee) ed è fit per chemioterapia. L’urologo ha appena consegnato l’istologico bioptico.',
        question: 'Quale strategia condivisa impostate subito dopo la diagnosi?',
        aulaGuidance:
          'Aiuto Regia Aula: nel paziente mHSPC sincrono high-volume fit valuta l’intensificazione precoce rispetto alla sola ADT.',
        options: [
          {
            id: 'u7-n1-a',
            code: 'A',
            label:
              'Presa in carico congiunta Urologo + Oncologo con avvio immediato di tripletta (ADT + ARPI + docetaxel) e valutazione profilassi ossea',
            rationale:
              'Massimizza il vantaggio di sopravvivenza nel profilo sincrono high-volume fit e definisce subito un follow-up integrato.',
            aulaHint: 'Coerente con le raccomandazioni per mHSPC sincrono ad alto volume.',
            deltas: { alignment: 28, windowAdherence: 24, patientClarity: 24, riskControl: 18 },
            outcomeTag: 'ottimale',
            reportNote:
              'Attivata intensificazione precoce con tripletta condivisa tra urologo e oncologo con piano di monitoraggio tossicità.',
          },
          {
            id: 'u7-n1-b',
            code: 'B',
            label:
              'Avvio della sola deprivazione androgenica (ADT) e rivalutazione oncologica differita a 3 mesi in base al PSA',
            rationale:
              'Sottotrattamento nella fase più sensibile della malattia high-volume con ritardo nell’accesso alla terapia intensificata.',
            aulaHint: 'La sola ADT nell’mHSPC high-volume fit è oggi superata.',
            deltas: { alignment: -18, windowAdherence: -16, patientClarity: -10, riskControl: -14 },
            outcomeTag: 'critico',
            reportNote:
              'Sola ADT iniziale senza intensificazione: mancato sfruttamento della finestra terapeutica ottimale.',
          },
          {
            id: 'u7-n1-c',
            code: 'C',
            label:
              'Prescrizione ADT + ARPI senza confronto con l’oncologo sulla possibile eleggibilità a docetaxel',
            rationale:
              'Scelta superiore alla sola ADT ma non personalizzata sull’elevato carico viscerale e sull’età/fitness del paziente.',
            aulaHint: 'Con metastasi viscerale sincrona il confronto con l’oncologo medico è decisivo.',
            deltas: { alignment: -4, windowAdherence: 6, patientClarity: 4, riskControl: 2 },
            outcomeTag: 'parziale',
            reportNote:
              'Doppietta avviata senza valutazione oncologica congiunta per tripletta in malattia viscerale sincrona.',
          },
        ],
      },
      {
        id: 'node-2',
        stepNumber: 2,
        title: 'Snodo 2 — Gestione sintomi urinari e continuità di cura',
        clinicalContext:
          'Al 2° mese di terapia sistemica il PSA cala del 75%, ma compaiono LUTS ostruttivi ingravescenti con residuo post-minzionale di 160 mL.',
        question: 'Come coordinate la gestione urologica senza interrompere il programma oncologico?',
        aulaGuidance:
          'Aiuto Regia Aula: bilancia la decompressione/controllo locale con la continuità del trattamento sistemico.',
        options: [
          {
            id: 'u7-n2-a',
            code: 'A',
            label:
              'Rivalutazione congiunta in ambulatorio condiviso: terapia alfa-litica + monitoraggio ecografico e finestra dedicata per eventuale TURP palliativa tra i cicli',
            rationale:
              'Risolve i sintomi ostruttivi in sicurezza mantenendo l’intensità di dose oncologica e un unico riferimento clinico.',
            aulaHint: 'Evita interruzioni non necessarie della terapia sistemica.',
            deltas: { alignment: 16, windowAdherence: 16, patientClarity: 22, riskControl: 18 },
            outcomeTag: 'ottimale',
            reportNote:
              'Gestione coordinata dei LUTS con mantenimento dell’intensità di dose sistemica e piano urologico definito.',
          },
          {
            id: 'u7-n2-b',
            code: 'B',
            label:
              'Sospensione della chemioterapia fino a completa risoluzione dei sintomi urinari senza data di rivalutazione congiunta',
            rationale:
              'Interrompe la terapia sistemica in fase di risposta senza un criterio urologico strutturato.',
            aulaHint: 'Sospendere senza coordinamento espone a perdita di controllo sistemico.',
            deltas: { alignment: -14, windowAdherence: -18, patientClarity: -12, riskControl: -10 },
            outcomeTag: 'critico',
            reportNote:
              'Interruzione non coordinata del trattamento oncologico per sintomo gestibile in sinergia.',
          },
          {
            id: 'u7-n2-c',
            code: 'C',
            label:
              'Invio al pronto soccorso urologico solo in caso di ritenzione acuta',
            rationale:
              'Approccio reattivo che aumenta il rischio di complicanze evitabili e frammenta il percorso.',
            aulaHint: 'La gestione proattiva previene accessi in urgenza e cateterizzazioni prolungate.',
            deltas: { alignment: -10, windowAdherence: -6, patientClarity: -14, riskControl: -16 },
            outcomeTag: 'parziale',
            reportNote:
              'Gestione attendista dei sintomi ostruttivi con elevato rischio di ritenzione acuta non pianificata.',
          },
        ],
      },
    ],
  },
  {
    id: 'uro-2026-11',
    code: 'URO-2026-11',
    specialty: 'Uro-oncologia',
    pairLabel: 'Urologo + Oncologo',
    title: 'Carcinoma renale a cellule chiare (ccRCC) localmente avanzato con trombo cavale',
    patientSummary:
      'Donna, 61 anni · Massa renale destra di 9,5 cm con trombo neoplastico in vena cava inferiore sottodiaframmatica (livello II) · 2 noduli polmonari subcentimetrici indeterminati · ECOG 0.',
    durationMin: 15,
    priceEur: 29,
    initialMetrics: {
      alignment: 52,
      windowAdherence: 56,
      patientClarity: 52,
      riskControl: 54,
    },
    nodes: [
      {
        id: 'node-1',
        stepNumber: 1,
        title: 'Snodo 1 — Stadiazione e timing chirurgico vs sistemico',
        clinicalContext:
          'I noduli polmonari sono di 6 mm e 7 mm; la paziente è asintomatica con buona riserva renale controlaterale.',
        question: 'Come impostate insieme il percorso pre-operatorio?',
        aulaGuidance:
          'Aiuto Regia Aula: integra definizione diagnostica, pianificazione vascolare e strategia adiuvante/sistemica.',
        options: [
          {
            id: 'u11-n1-a',
            code: 'A',
            label:
              'Confronto Urologo + Oncologo con RM cava ad alta risoluzione, nefrectomia radicale + trombectomia programmata e presa in carico oncologica post-istologica (adiuvante vs rivalutazione polmonare)',
            rationale:
              'Garantisce controllo locale sicuro del trombo cavale e allinea da subito la strategia sistemica sul rischio reale di recidiva.',
            aulaHint: 'Ottimizza controllo vascolare e continuità post-operatoria.',
            deltas: { alignment: 26, windowAdherence: 22, patientClarity: 22, riskControl: 22 },
            outcomeTag: 'ottimale',
            reportNote:
              'Pianificazione integrata RM cava + chirurgia radicale e presa in carico oncologica immediata all’istologico.',
          },
          {
            id: 'u11-n1-b',
            code: 'B',
            label:
              'Avvio empirico di terapia sistemica senza biopsia né definizione della fattibilità chirurgica del trombo',
            rationale:
              'Espone a tossicità senza conferma istologica né indicazione chiara rispetto alla chirurgia radicale.',
            aulaHint: 'Senza biopsia e senza piano chirurgico condiviso manca la base decisionale.',
            deltas: { alignment: -16, windowAdherence: -14, patientClarity: -12, riskControl: -18 },
            outcomeTag: 'critico',
            reportNote:
              'Terapia sistemica proposta senza diagnosi istologica né valutazione chirurgica condivisa.',
          },
          {
            id: 'u11-n1-c',
            code: 'C',
            label:
              'Intervento chirurgico diretto con invio all’oncologo solo in caso di progressione radiologica a 6 mesi',
            rationale:
              'Perde la finestra temporale per eventuale immunoterapia adiuvante nei pazienti ad alto rischio pT3b.',
            aulaHint: 'La finestra per terapia adiuvante dopo nefrectomia è tempo-dipendente.',
            deltas: { alignment: -12, windowAdherence: -16, patientClarity: -8, riskControl: -8 },
            outcomeTag: 'parziale',
            reportNote:
              'Mancata attivazione precoce dell’oncologo: rischio perdita della finestra adiuvante.',
          },
        ],
      },
      {
        id: 'node-2',
        stepNumber: 2,
        title: 'Snodo 2 — Esito istologico pT3b N0 e gestione post-operatoria',
        clinicalContext:
          'Istologico: ccRCC grado ISUP 3 con trombo cavale asportato radicalmente (R0); TC a 4 settimane con noduli polmonari stabili.',
        question: 'Quale restituzione clinica condivisa proponete alla paziente entro la finestra adiuvante?',
        aulaGuidance:
          'Aiuto Regia Aula: valuta eleggibilità a immunoterapia adiuvante, profilo di rischio e sorveglianza condivisa.',
        options: [
          {
            id: 'u11-n2-a',
            code: 'A',
            label:
              'Colloquio congiunto entro 6 settimane dall’intervento per proporre immunoterapia adiuvante (pembrolizumab) con calendario di sorveglianza condiviso',
            rationale:
              'Rispetta la finestra adiuvante, chiarisce benefici/tossicità immuno-relate e mantiene allineato il follow-up uro-oncologico.',
            aulaHint: 'Rispetta pienamente tempi e standard di cura del ccRCC ad alto rischio.',
            deltas: { alignment: 18, windowAdherence: 18, patientClarity: 22, riskControl: 16 },
            outcomeTag: 'ottimale',
            reportNote:
              'Proposta adiuvante eseguita nei tempi corretti con restituzione congiunta e piano di sorveglianza unificato.',
          },
          {
            id: 'u11-n2-b',
            code: 'B',
            label:
              'Solo follow-up ecografico annuale senza discussione della terapia adiuvante',
            rationale:
              'Inadeguato per un pT3b ad alto rischio di recidiva.',
            aulaHint: 'Un pT3b richiede sorveglianza TC dedicata e discussione esplicita dell’adiuvante.',
            deltas: { alignment: -16, windowAdherence: -14, patientClarity: -14, riskControl: -18 },
            outcomeTag: 'critico',
            reportNote:
              'Follow-up sottodimensionato e mancata valutazione adiuvante in paziente pT3b ad alto rischio.',
          },
          {
            id: 'u11-n2-c',
            code: 'C',
            label:
              'Rinvio della decisione adiuvante a 4 mesi in attesa di ulteriore TC di controllo',
            rationale:
              'Supera la finestra consolidata di avvio dell’immunoterapia adiuvante.',
            aulaHint: 'Attenzione al limite temporale post-operatorio per l’inizio della terapia adiuvante.',
            deltas: { alignment: -6, windowAdherence: -16, patientClarity: -8, riskControl: -6 },
            outcomeTag: 'parziale',
            reportNote:
              'Ritardo oltre finestra ottimale nella discussione della terapia adiuvante.',
          },
        ],
      },
    ],
  },
  {
    id: 'gin-2026-02',
    code: 'GIN-2026-02',
    specialty: 'Gineco-oncologia',
    pairLabel: 'Ginecologo + Oncologo',
    title: 'Carcinoma ovarico sieroso di alto grado (FIGO IIIC): PDS vs NACT',
    patientSummary:
      'Donna, 59 anni · Carcinosi peritoneale diffusa con coinvolgimento diaframmatico e mesenterico alla TC · CA-125 940 U/mL · ECOG 1 · Test BRCA/HRD da avviare.',
    durationMin: 14,
    priceEur: 29,
    initialMetrics: {
      alignment: 55,
      windowAdherence: 58,
      patientClarity: 52,
      riskControl: 56,
    },
    nodes: [
      {
        id: 'node-1',
        stepNumber: 1,
        title: 'Snodo 1 — Selezione tra citoriduzione primaria e neoadiuvante',
        clinicalContext:
          'Serve definire subito se è ottenibile una citoriduzione completa (R0) in prima battuta o se avviare chemioterapia neoadiuvante dopo caratterizzazione istologica e molecolare.',
        question: 'Quale percorso decidete insieme Ginecologo e Oncologo?',
        aulaGuidance:
          'Aiuto Regia Aula: integra valutazione laparoscopica di resecabilità (Fagotti) con biopsia per profilazione BRCA/HRD.',
        options: [
          {
            id: 'g2-n1-a',
            code: 'A',
            label:
              'Laparoscopia diagnostica di resecabilità condivisa con campionamento bioptico per BRCA/HRD per decidere in modo oggettivo tra PDS R0 o 3 cicli NACT + IDS',
            rationale:
              'Evita laparotomie subottimali e garantisce da subito il profilo molecolare necessario per la strategia di mantenimento.',
            aulaHint: 'Massima integrazione chirurgico-oncologica fin dalla diagnosi.',
            deltas: { alignment: 26, windowAdherence: 22, patientClarity: 22, riskControl: 20 },
            outcomeTag: 'ottimale',
            reportNote:
              'Valutazione laparoscopica di resecabilità + profilazione BRCA/HRD attivate in modo sincrono.',
          },
          {
            id: 'g2-n1-b',
            code: 'B',
            label:
              'Laparotomia esplorativa immediata senza score di resecabilità né pianificazione oncologica',
            rationale:
              'Alto rischio di citoriduzione subottimale con morbilità che ritarda l’avvio del platino.',
            aulaHint: 'Una chirurgia subottimale peggiora outcome e ritarda la chemioterapia.',
            deltas: { alignment: -18, windowAdherence: -14, patientClarity: -10, riskControl: -18 },
            outcomeTag: 'critico',
            reportNote:
              'Approccio laparotomico non selezionato con elevato rischio di residuo macroscopico.',
          },
          {
            id: 'g2-n1-c',
            code: 'C',
            label:
              'Avvio diretto di chemioterapia su sola citologia ascitica rimandando il test BRCA/HRD dopo chirurgia',
            rationale:
              'Riduce la qualità del materiale diagnostico e ritarda la definizione del mantenimento.',
            aulaHint: 'Il campione tissutale pre-trattamento è decisivo per HRD/BRCA.',
            deltas: { alignment: -6, windowAdherence: -8, patientClarity: -6, riskControl: -8 },
            outcomeTag: 'parziale',
            reportNote:
              'Diagnosi solo citologica con potenziale ritardo nella profilazione molecolare.',
          },
        ],
      },
      {
        id: 'node-2',
        stepNumber: 2,
        title: 'Snodo 2 — Rivalutazione dopo 3 cicli NACT e piano di mantenimento',
        clinicalContext:
          'Dopo 3 cicli di carboplatino-paclitaxel: risposta parziale marcata (CA-125 65 U/mL), HRD positivo. Malattia ora citoriducibile R0.',
        question: 'Come coordinate chirurgia di intervallo (IDS) e terapia di mantenimento?',
        aulaGuidance:
          'Aiuto Regia Aula: rispetta la finestra post-3° ciclo per l’IDS e integra subito il piano di mantenimento PARP-inibitore.',
        options: [
          {
            id: 'g2-n2-a',
            code: 'A',
            label:
              'Programmazione tempestiva di IDS mirata a R0 entro 4 settimane, completamento dei 3 cicli residui e mantenimento condiviso basato su stato HRD+',
            rationale:
              'Preserva l’intensità di dose, massimizza l’obiettivo R0 e prepara la paziente al mantenimento personalizzato.',
            aulaHint: 'Timing chirurgico + biomarcatore HRD guidano il percorso tailored.',
            deltas: { alignment: 18, windowAdherence: 18, patientClarity: 22, riskControl: 16 },
            outcomeTag: 'ottimale',
            reportNote:
              'IDS pianificata nella finestra corretta con percorso di mantenimento HRD-driven già condiviso.',
          },
          {
            id: 'g2-n2-b',
            code: 'B',
            label:
              'Prolungamento fino a 6 cicli prima di rivalutare la fattibilità chirurgica',
            rationale:
              'Rischia chemioresistenza secondaria e riduce il beneficio dell’IDS tempestiva.',
            aulaHint: 'Con malattia già resecabile dopo 3 cicli non va ritardata l’IDS.',
            deltas: { alignment: -12, windowAdherence: -16, patientClarity: -10, riskControl: -10 },
            outcomeTag: 'critico',
            reportNote:
              'Differimento non giustificato della chirurgia di intervallo nonostante ottima risposta.',
          },
          {
            id: 'g2-n2-c',
            code: 'C',
            label:
              'IDS eseguita senza coordinare la data di ripresa chemioterapica e il mantenimento',
            rationale:
              'Espone a ritardi nella ripresa post-operatoria e incertezza informativa per la paziente.',
            aulaHint: 'La ripresa della chemioterapia dopo IDS richiede agenda già bloccata.',
            deltas: { alignment: -8, windowAdherence: -10, patientClarity: -14, riskControl: -6 },
            outcomeTag: 'parziale',
            reportNote:
              'Mancata calendarizzazione integrata del post-operatorio e del mantenimento.',
          },
        ],
      },
    ],
  },
  {
    id: 'tor-2026-05',
    code: 'TOR-2026-05',
    specialty: 'Toraco-polmonare',
    pairLabel: 'Chirurgo Toracico + Oncologo',
    title: 'NSCLC stadio IIIA resecabile (cT2b N2 singola stazione) EGFR/ALK wild-type',
    patientSummary:
      'Uomo, 63 anni · Adenocarcinoma polmonare lobo superiore destro · Stazione 4R positiva a EBUS · PD-L1 35% · EGFR/ALK negativi · FEV1 82% · ECOG 0.',
    durationMin: 14,
    priceEur: 29,
    initialMetrics: {
      alignment: 54,
      windowAdherence: 58,
      patientClarity: 52,
      riskControl: 56,
    },
    nodes: [
      {
        id: 'node-1',
        stepNumber: 1,
        title: 'Snodo 1 — Definizione di resecabilità e terapia perioperatoria',
        clinicalContext:
          'Il tumore è tecnicamente resecabile con singola stazione N2 non bulky e profilo molecolare EGFR/ALK wild-type già noto.',
        question: 'Quale strategia condividete Chirurgo Toracico e Oncologo?',
        aulaGuidance:
          'Aiuto Regia Aula: nello stadio IIIA resecabile wild-type valuta il vantaggio della chemio-immunoterapia neoadiuvante/perioperatoria.',
        options: [
          {
            id: 't5-n1-a',
            code: 'A',
            label:
              'Condivisione immediata di chemio-immunoterapia neoadiuvante (3–4 cicli) con re-staging TC-PET e data di lobectomia già programmata nella finestra 4–6 settimane',
            rationale:
              'Massimizza tasso di risposta patologica maggiore/completa (MPR/pCR) mantenendo una chiara finestra chirurgica.',
            aulaHint: 'Standard perioperatorio consolidato per NSCLC resecabile EGFR/ALK wild-type.',
            deltas: { alignment: 26, windowAdherence: 22, patientClarity: 24, riskControl: 18 },
            outcomeTag: 'ottimale',
            reportNote:
              'Avviato percorso perioperatorio con chemio-immunoterapia e finestra chirurgica già bloccata.',
          },
          {
            id: 't5-n1-b',
            code: 'B',
            label:
              'Chirurgia upfront immediata senza discussione oncologica pre-operatoria',
            rationale:
              'Rinuncia al beneficio consolidato della chemio-immunoterapia neoadiuvante in malattia N2.',
            aulaHint: 'Nel cN2 resecabile l’approccio neoadiuvante/perioperatorio migliora EFS e risposta.',
            deltas: { alignment: -18, windowAdherence: -12, patientClarity: -10, riskControl: -14 },
            outcomeTag: 'critico',
            reportNote:
              'Chirurgia upfront in cN2 senza valutazione perioperatoria congiunta.',
          },
          {
            id: 't5-n1-c',
            code: 'C',
            label:
              'Chemio-radioterapia definitiva escludendo a priori la rivalutazione chirurgica',
            rationale:
              'Valida nei casi non resecabili, ma rinuncia all’opzione chirurgica in paziente fit con singola stazione N2 resecabile.',
            aulaHint: 'La resecabilità va definita fin dall’inizio insieme al chirurgo toracico.',
            deltas: { alignment: -8, windowAdherence: -6, patientClarity: -10, riskControl: -4 },
            outcomeTag: 'parziale',
            reportNote:
              'Esclusione precoce del percorso chirurgico in caso tecnicamente resecabile.',
          },
        ],
      },
      {
        id: 'node-2',
        stepNumber: 2,
        title: 'Snodo 2 — Rivalutazione pre-chirurgica e gestione tossicità',
        clinicalContext:
          'Dopo 3 cicli di chemio-immunoterapia: regressione volumetrica del 40%, insorgenza di ipotiroidismo subclinico immuno-relato (TSH 8,2 mUI/L, fT4 normale).',
        question: 'Come gestite l’accesso alla sala operatoria?',
        aulaGuidance:
          'Aiuto Regia Aula: distingue tra tossicità gestibile che non controindica l’intervento e vere controindicazioni chirurgiche.',
        options: [
          {
            id: 't5-n2-a',
            code: 'A',
            label:
              'Conferma della finestra chirurgica con supplementazione/monitoraggio endocrinologico coordinato e piano post-operatorio condiviso',
            rationale:
              'Evita rinvii non necessari della lobectomia e mantiene pieno controllo delle tossicità immuno-relate.',
            aulaHint: 'L’ipotiroidismo lieve gestito non richiede rinvio chirurgico.',
            deltas: { alignment: 18, windowAdherence: 18, patientClarity: 20, riskControl: 18 },
            outcomeTag: 'ottimale',
            reportNote:
              'Finestra chirurgica rispettata con gestione endocrinologica coordinata.',
          },
          {
            id: 't5-n2-b',
            code: 'B',
            label:
              'Rinvio della chirurgia di 8 settimane per normalizzazione completa del TSH',
            rationale:
              'Sfora la finestra operatoria ottimale senza beneficio clinico reale.',
            aulaHint: 'Un rinvio prolungato aumenta fibrosi e rischio di ripresa di malattia.',
            deltas: { alignment: -12, windowAdherence: -18, patientClarity: -12, riskControl: -10 },
            outcomeTag: 'critico',
            reportNote:
              'Ritardo chirurgico non giustificato per tossicità endocrina lieve gestibile.',
          },
          {
            id: 't5-n2-c',
            code: 'C',
            label:
              'Procedere a chirurgia senza segnalare l’alterazione tiroidea nel passaggio di consegne anestesiologico',
            rationale:
              'Riduce la sicurezza perioperatoria per mancata condivisione del profilo immuno-relato.',
            aulaHint: 'La trasmissione completa del profilo irAE è essenziale per chirurgo e anestesista.',
            deltas: { alignment: -10, windowAdherence: 2, patientClarity: -8, riskControl: -16 },
            outcomeTag: 'parziale',
            reportNote:
              'Carenza nella comunicazione perioperatoria degli eventi avversi immuno-relati.',
          },
        ],
      },
    ],
  },
  {
    id: 'gi-2026-09',
    code: 'GI-2026-09',
    specialty: 'Gastro-intestinale',
    pairLabel: 'Chirurgo Generale + Oncologo',
    title: 'Adenocarcinoma del retto medio-basso localmente avanzato (cT3b N1 MRF+)',
    patientSummary:
      'Uomo, 58 anni · Tumore a 6 cm dal margine anale · RM pelvica: cT3b N1 con margine di resezione circonferenziale minacciato (MRF+) · pMMR/MSS · ECOG 0.',
    durationMin: 13,
    priceEur: 29,
    initialMetrics: {
      alignment: 54,
      windowAdherence: 58,
      patientClarity: 50,
      riskControl: 56,
    },
    nodes: [
      {
        id: 'node-1',
        stepNumber: 1,
        title: 'Snodo 1 — Impostazione Total Neoadjuvant Therapy (TNT)',
        clinicalContext:
          'La RM pelvica documenta MRF minacciato e coinvolgimento linfonodale mesorettale. Il paziente è molto preoccupato per il rischio di stomia definitiva.',
        question: 'Quale strategia iniziale definite Chirurgo e Oncologo?',
        aulaGuidance:
          'Aiuto Regia Aula: valuta l’impatto della TNT sul controllo locale, sulle micrometastasi e sulle possibilità di preservazione d’organo.',
        options: [
          {
            id: 'gi9-n1-a',
            code: 'A',
            label:
              'Impostazione condivisa di strategia TNT (chemio-radioterapia + consolidamento sistemico) con rivalutazione RM ed endoscopica programmata congiuntamente',
            rationale:
              'Massimizza downstaging del margine circonferenziale, riduce recidive a distanza e apre alla valutazione di risposta clinica completa.',
            aulaHint: 'Ottimizza controllo oncologico e prospettiva funzionale.',
            deltas: { alignment: 26, windowAdherence: 22, patientClarity: 24, riskControl: 20 },
            outcomeTag: 'ottimale',
            reportNote:
              'Strategia TNT attivata con rivalutazione congiunta RM/endoscopia già calendarizzata.',
          },
          {
            id: 'gi9-n1-b',
            code: 'B',
            label:
              'Resezione chirurgica immediata senza trattamento neoadiuvante',
            rationale:
              'Elevato rischio di margine circonferenziale positivo (R1) e recidiva pelvica in caso MRF+.',
            aulaHint: 'Con MRF minacciato la chirurgia upfront espone a R1.',
            deltas: { alignment: -20, windowAdherence: -14, patientClarity: -12, riskControl: -20 },
            outcomeTag: 'critico',
            reportNote:
              'Chirurgia upfront su lesione MRF+: alto rischio di margine positivo.',
          },
          {
            id: 'gi9-n1-c',
            code: 'C',
            label:
              'Sola chemioterapia sistemica senza integrare la valutazione radioterapica e chirurgica',
            rationale:
              'Incompleta sul controllo locale in un retto basso con MRF minacciato.',
            aulaHint: 'Nel retto medio-basso MRF+ l’integrazione multimodale è fondamentale.',
            deltas: { alignment: -8, windowAdherence: -8, patientClarity: -8, riskControl: -10 },
            outcomeTag: 'parziale',
            reportNote:
              'Strategia parziale senza piena integrazione loco-regionale per MRF+.',
          },
        ],
      },
      {
        id: 'node-2',
        stepNumber: 2,
        title: 'Snodo 2 — Risposta clinica completa (cCR) al re-staging',
        clinicalContext:
          'Al re-staging post-TNT: RM pelvica mrTRG1 (fibrosi senza residuo tumorale), endoscopia con cicatrice bianca piana, esplorazione rettale negativa.',
        question: 'Come gestite la scelta tra chirurgia TME e protocollo Watch & Wait?',
        aulaGuidance:
          'Aiuto Regia Aula: valuta criteri stringenti di sorveglianza, aderenza del paziente e trasparenza condivisa.',
        options: [
          {
            id: 'gi9-n2-a',
            code: 'A',
            label:
              'Colloquio congiunto Chirurgo–Oncologo per proporre Watch & Wait strutturato (RM + endoscopia seriate) vs TME, condividendo benefici e impegno di sorveglianza',
            rationale:
              'Consente preservazione d’organo sicura in paziente motivato, con rete di salvataggio chirurgico garantita in caso di ricrescita.',
            aulaHint: 'Richiede consenso pienamente informato e protocollo di sorveglianza rigoroso.',
            deltas: { alignment: 18, windowAdherence: 18, patientClarity: 24, riskControl: 16 },
            outcomeTag: 'ottimale',
            reportNote:
              'Discussione congiunta cCR con opzione Watch & Wait strutturata e salvataggio chirurgico definito.',
          },
          {
            id: 'gi9-n2-b',
            code: 'B',
            label:
              'Sospensione di tutti i controlli strumentali dando il paziente per guarito definitivamente',
            rationale:
              'Inaccettabile: il Watch & Wait è sicuro solo con sorveglianza intensiva dedicata.',
            aulaHint: 'Senza sorveglianza serrata il rischio di ricrescita tardiva non operabile è elevato.',
            deltas: { alignment: -18, windowAdherence: -18, patientClarity: -16, riskControl: -22 },
            outcomeTag: 'critico',
            reportNote:
              'Mancata attivazione di sorveglianza intensiva dopo risposta clinica completa.',
          },
          {
            id: 'gi9-n2-c',
            code: 'C',
            label:
              'Indicazione unilaterale ad amputazione addomino-perineale senza discutere la risposta completa',
            rationale:
              'Non valorizza il risultato della TNT né le preferenze informate del paziente.',
            aulaHint: 'La cCR impone una rivalutazione congiunta prima di una chirurgia demolitiva.',
            deltas: { alignment: -12, windowAdherence: 0, patientClarity: -16, riskControl: -4 },
            outcomeTag: 'parziale',
            reportNote:
              'Indicazione demolitiva non discussa alla luce della risposta clinica completa.',
          },
        ],
      },
    ],
  },
];


