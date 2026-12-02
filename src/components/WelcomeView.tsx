import { FormEvent, useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import {
  Activity,
  ArrowLeft,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Cpu,
  Download,
  FileText,
  Gift,
  HeartPulse,
  Lock,
  Play,
  Plus,
  Salad,
  Send,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Trash2,
  Upload,
  Users,
  Utensils,
} from 'lucide-react';
import {
  CourseApplication,
  DemoSession,
  HealthCategory,
  HealthEntry,
  SimCaseSpecialty,
  SimMode,
} from '../types/portal';
import { BRAND_ASSETS, CALENDAR_DAYS, SIM_CASE_CATALOG } from '../data/portalData';
import { BrandLogo, BrandMark } from './BrandMark';
import { SimCaseRunner } from './SimCaseRunner';
import { PanelDissolve } from './PageTransition';
import { supabase } from '../lib/supabase';

interface WelcomeViewProps {
  session: DemoSession;
  applications: CourseApplication[];
  healthEntries: HealthEntry[];
  freeTrialCaseId: string | null;
  purchasedCaseIds: string[];
  activeMedicoCaseId: string | null;
  onClaimFreeTrialCase: (caseId: string) => void;
  onUnlockPaidCase: (caseId: string) => void;
  onSelectActiveMedicoCase: (caseId: string | null) => void;
  onToggleTherapy: (entryId: string) => void;
  onAddHealthEntry: (entry: HealthEntry) => void;
  onReturnToPortal: () => void;
  onLaunchSim: (mode: SimMode) => void;
  onJumpToSection: (sectionId: string) => void;
  onSwitchRole: () => void;
}

interface SiteDocItem {
  id: string;
  title: string;
  description: string | null;
  target_area: '2getbook' | '2getu_lifestyle' | 'public';
  file_url: string;
  created_at: string;
}

interface UserProfileRow {
  id: string;
  email: string;
  full_name: string | null;
  role: string;
  specialty: string | null;
  center: string | null;
  created_at: string;
}

const CATEGORY_LABELS: Record<HealthCategory, string> = {
  terapie: 'Terapie',
  appuntamenti: 'Appuntamenti',
  anamnesi: 'Anamnesi',
  esami: 'Esami',
};

const SPECIALTY_FILTERS: readonly ('Tutti' | SimCaseSpecialty)[] = [
  'Tutti',
  'Uro-oncologia',
  'Gineco-oncologia',
  'Toraco-polmonare',
  'Gastro-intestinale',
];

const SEASONAL_GUIDE: Record<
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
    produce: ['Arance rossa di Sicilia', 'Zucca mantovana', 'Cavolo nero', 'Finocchi', 'Noci e mandorle'],
    tip: 'Anche nei giorni di festa, mantieni un pasto leggero a base di verdure di stagione e movimento quotidiano.',
  },
};

const DAILY_RECIPES = [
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

type AgeGroup = 'under45' | '45-60' | '60-75' | 'over75';

const AGE_LIFESTYLE: Record<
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

export function WelcomeView({
  session,
  healthEntries,
  freeTrialCaseId,
  purchasedCaseIds,
  activeMedicoCaseId,
  onClaimFreeTrialCase,
  onUnlockPaidCase,
  onSelectActiveMedicoCase,
  onToggleTherapy,
  onAddHealthEntry,
  onReturnToPortal,
  onSwitchRole,
}: WelcomeViewProps) {
  const isMedico = session.role === 'medico';
  const isCeo = session.email.trim().toLowerCase() === 'dott.badano@gmail.com';

  // Scheda attiva per Medico (dentro l'hub 2gether)
  const [medicoTab, setMedicoTab] = useState<'2getsim' | '2gether-courses' | '2getbook' | 'ceo'>('2getsim');

  // Scheda attiva per Persona (Consigli di Vita vs App 2getU)
  const [personaTab, setPersonaTab] = useState<'lifestyle' | '2getu'>('lifestyle');

  // Medico online catalog state
  const [selectedSpecialty, setSelectedSpecialty] = useState<'Tutti' | SimCaseSpecialty>('Tutti');
  const [pendingUnlockCaseId, setPendingUnlockCaseId] = useState<string | null>(null);

  // Candidatura coppia 2gether
  const [courseCenter, setCourseCenter] = useState(session.center || '');
  const [doc1Name, setDoc1Name] = useState(session.name || '');
  const [doc1Spec, setDoc1Spec] = useState(session.specialty || 'Oncologia Medica');
  const [doc2Name, setDoc2Name] = useState('');
  const [doc2Spec, setDoc2Spec] = useState('Chirurgia Oncologica');
  const [courseSent, setCourseSent] = useState(false);

  // Documenti reali da Supabase (2getbook + lifestyle)
  const [docs, setDocs] = useState<SiteDocItem[]>([]);
  const [docsLoading, setDocsLoading] = useState(false);

  // Control Room CEO state
  const [usersList, setUsersList] = useState<UserProfileRow[]>([]);
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadDesc, setUploadDesc] = useState('');
  const [uploadTarget, setUploadTarget] = useState<'2getbook' | '2getu_lifestyle'>('2getbook');
  const [uploadUrl, setUploadUrl] = useState('');
  const [ceoFeedback, setCeoFeedback] = useState<string | null>(null);

  // Utente 2getU state
  const [selectedCategory, setSelectedCategory] = useState<'tutti' | HealthCategory>('tutti');
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [addingOpen, setAddingOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<HealthCategory>('terapie');
  const [newDay, setNewDay] = useState<number>(4);
  const [newTime, setNewTime] = useState('09:00');
  const [newDetail, setNewDetail] = useState('');

  // Fascia d'età calcolata o selezionata per Persona
  const inferAgeGroup = (): AgeGroup => {
    const yr = Number(session.birthYear);
    if (!yr || Number.isNaN(yr)) return '60-75';
    const age = new Date().getFullYear() - yr;
    if (age < 45) return 'under45';
    if (age <= 60) return '45-60';
    if (age <= 75) return '60-75';
    return 'over75';
  };
  const [ageGroup, setAgeGroup] = useState<AgeGroup>(inferAgeGroup);

  const now = new Date();
  const currentSeason = SEASONAL_GUIDE[now.getMonth()] || SEASONAL_GUIDE[11];
  const todayRecipe = DAILY_RECIPES[now.getDay()] || DAILY_RECIPES[0];

  useEffect(() => {
    const loadDocuments = async () => {
      setDocsLoading(true);
      try {
        const { data } = await supabase
          .from('site_documents')
          .select('*')
          .order('created_at', { ascending: false });
        if (data) setDocs(data as SiteDocItem[]);
      } catch {
        // Fallback silenzioso se la tabella non è ancora popolata
      } finally {
        setDocsLoading(false);
      }
    };
    loadDocuments();
  }, []);

  useEffect(() => {
    if (!isCeo) return;
    const loadUsers = async () => {
      try {
        const { data } = await supabase
          .from('profiles')
          .select('*')
          .order('created_at', { ascending: false });
        if (data) setUsersList(data as UserProfileRow[]);
      } catch {
        // Ignora se non ancora configurato
      }
    };
    loadUsers();
  }, [isCeo]);

  const handlePublishDoc = async (e: FormEvent) => {
    e.preventDefault();
    if (!upload
