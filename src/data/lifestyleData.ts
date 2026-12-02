export const SEASONAL_GUIDE: Record<
  number,
  { monthName: string; produce: string[]; tip: string }
> = {
  0: {
    monthName: 'Gennaio',
    produce: ['Arance tarocco', 'Finocchi', 'Cavolo nero', 'Broccoli', 'Noci'],
    tip: 'Idratazione tiepida al mattino e zuppe leguminose per sostenere energia e difese.',
  },
  1: {
    monthName: 'Febbraio',
    produce: ['Mandarini', 'Carciofi', 'Radicchio rosso', 'Porri', 'Kiwi'],
    tip: 'Carciofi e radicchio aiutano la depurazione epatica; abbina sempre una passeggiata di 25 minuti.',
  },
  2: {
    monthName: 'Marzo',
    produce: ['Asparagi', 'Agretti', 'Fragole', 'Spinaci freschi', 'Limoni'],
    tip: 'Alleggerisci i condimenti e sfrutta le prime verdure depurative di primavera.',
  },
  3: {
    monthName: 'Aprile',
    produce: ['Fave fresche', 'Piselli', 'Carote novelle', 'Lattuga', 'Nespoli'],
    tip: 'Aumenta la quota proteica vegetale con fave e piselli freschi abbinati a cereali integrali.',
  },
  4: {
    monthName: 'Maggio',
    produce: ['Ciliegie', 'Zucchine', 'Fagiolini', 'Albicocche', 'Ravanelli'],
    tip: 'Sfrutta le giornate più lunghe per camminare all’aria aperta nelle ore del tardo pomeriggio.',
  },
  5: {
    monthName: 'Giugno',
    produce: ['Pesche', 'Pomodori', 'Melanzane', 'Cetrioli', 'Basilico fresco'],
    tip: 'Reintegra sali minerali con ortaggi crudi e acqua naturale durante tutta la giornata.',
  },
  6: {
    monthName: 'Luglio',
    produce: ['Anguria', 'Melone', 'Peperoni', 'Prugne', 'Fiori di zucca'],
    tip: 'Pasti leggeri e frazionati; evita l’attività fisica intensa nelle ore centrali.',
  },
  7: {
    monthName: 'Agosto',
    produce: ['Fichi', 'Uva', 'Pomodori cuore di bue', 'Zucchine trombetta', 'More'],
    tip: 'Mantieni regolare l’orario del sonno e privilegia pesce azzurro e verdure di stagione.',
  },
  8: {
    monthName: 'Settembre',
    produce: ['Uva nera', 'Funghi porcini', 'Pere', 'Bietole', 'Fichi d’India'],
    tip: 'Riprendi una routine regolare di movimento aerobico 3 volte a settimana.',
  },
  9: {
    monthName: 'Ottobre',
    produce: ['Zucca', 'Castagne', 'Melograno', 'Cavolfiore', 'Cachi'],
    tip: 'Il melograno e la zucca apportano polifenoli e beta-carotene preziosi per l’autunno.',
  },
  10: {
    monthName: 'Novembre',
    produce: ['Broccoli', 'Verza', 'Clementine', 'Topinambur', 'Melograno'],
    tip: 'Le crucifere di stagione (broccoli e verza) sono alleate chiave della tavola preventiva.',
  },
  11: {
    monthName: 'Dicembre',
    produce: ['Arance rosse di Sicilia', 'Zucca mantovana', 'Cavolo nero', 'Finocchi', 'Noci e mandorle'],
    tip: 'Anche nei giorni di festa, mantieni un pasto leggero a base di verdure di stagione e movimento quotidiano.',
  },
};

export const DAILY_RECIPES = [
  {
    day: 'Domenica',
    title: 'Vellutata di zucca, ceci croccanti al rosmarino e semi di zucca',
    time: '15 min',
    ingredients: 'Zucca già pulita, ceci precotti, rosmarino fresco, olio EVO, semi di zucca tostati.',
    steps: 'Cuoci la zucca a cubetti per 10 minuti in poca acqua o brodo vegetale; intanto rosola i ceci in padella con rosmarino. Frulla la zucca con un filo d’olio EVO a crudo e completa con i ceci croccanti.',
  },
  {
    day: 'Lunedì',
    title: 'Filetto di sgombro al limone con finocchi all’arancia',
    time: '12 min',
    ingredients: 'Filetti di sgombro al naturale, 1 finocchio fresco, 1 arancia, olive taggiasche, olio EVO.',
    steps: 'Affetta sottilmente il finocchio e gli spicchi d’arancia. Condisci con olio EVO, succo di limone e olive; adagia sopra i filetti di sgombro tiepidi.',
  },
  {
    day: 'Martedì',
    title: 'Pasta integrale con cavolo nero, acciughe e pangrattato tostato',
    time: '15 min',
    ingredients: '160g pasta integrale, foglie di cavolo nero, 2 filetti di acciuga, aglio, olio EVO.',
    steps: 'Sbollenta il cavolo nero nell’acqua della pasta. Sciogli le acciughe in padella con olio e aglio, salta pasta e cavolo nero e servi con briciole croccanti.',
  },
  {
    day: 'Mercoledì',
    title: 'Insalata tiepida di farro, broccoli, noci e scaglie di parmigiano',
    time: '15 min',
    ingredients: 'Farro precotto, cimette di broccolo, 5 gherigli di noce, parmigiano 24 mesi, olio EVO.',
    steps: 'Cuoci al vapore le cimette di broccolo per 6 minuti, uniscile al farro intiepidito e completa con noci spezzettate e olio EVO.',
  },
  {
    day: 'Giovedì',
    title: 'Frittata morbida al forno con porri stufati ed erbe aromatiche',
    time: '15 min',
    ingredients: '4 uova biologiche, 1 porro, timo, maggiorana, 1 cucchiaio di ricotta vaccina.',
    steps: 'Stufa il porro a rondelle con un filo d’acqua e olio, sbatti le uova con la ricotta e le erbe e cuoci in padella coperta o in forno per 10 minuti.',
  },
  {
    day: 'Venerdì',
    title: 'Salmone selvaggio scottato con spinaci freschi e zenzero',
    time: '12 min',
    ingredients: '2 tranci di salmone, spinaci novelli, zenzero fresco grattugiato, olio EVO, limone.',
    steps: 'Scotta il salmone 3 minuti per lato in padella antiaderente; spegni il fuoco e fai appassire gli spinaci nello stesso tegame con zenzero e limone.',
  },
  {
    day: 'Sabato',
    title: 'Zuppa espressa di lenticchie rosse decorticate e curcuma',
    time: '15 min',
    ingredients: 'Lenticchie rosse decorticate, carota, sedano, curcuma, pepe nero, olio EVO.',
    steps: 'Tosta leggermente le lenticchie con carota e sedano tritati, copri con acqua calda e cuoci 12 minuti. Completa a fuoco spento con curcuma, pepe e olio EVO.',
  },
];

export type AgeGroup = 'under45' | '45-60' | '60-75' | 'over75';

export const AGE_LIFESTYLE: Record<
  AgeGroup,
  { label: string; focus: string; movement: string; nutrition: string }
> = {
  under45: {
    label: 'Fino a 45 anni',
    focus: 'Prevenzione attiva, gestione dello stress e sonno regolare.',
    movement: '150 minuti/settimana di attività aerobica + 2 sessioni di rinforzo muscolare.',
    nutrition: 'Riduci zuccheri semplici e ultraprocessati; privilegia fibra quotidiana e idratazione.',
  },
  '45-60': {
    label: '45 – 60 anni',
    focus: 'Protezione metabolica, controllo del peso e screening periodici.',
    movement: 'Camminata veloce 30–40 min al giorno + esercizi di mobilità e forza funzionale.',
    nutrition: 'Aumenta proteine magre e pesce azzurro; limita sale e alcolici.',
  },
  '60-75': {
    label: '60 – 75 anni',
    focus: 'Mantenimento della massa muscolare, equilibrio e regolarità delle terapie.',
    movement: 'Camminata quotidiana + esercizi dolci di resistenza per gambe e postura.',
    nutrition: 'Quota proteica distribuita nei 3 pasti principali, vitamina D e calcio da fonti naturali.',
  },
  over75: {
    label: 'Oltre 75 anni',
    focus: 'Autonomia quotidiana, idratazione costante e prevenzione delle cadute.',
    movement: 'Movimento leggero ogni giorno (passeggiate brevi, ginnastica dolce) senza affaticamento.',
    nutrition: 'Pasti piccoli, digeribili e nutrienti; ricorda di bere anche senza sentire lo stimolo della sete.',
  },
};
