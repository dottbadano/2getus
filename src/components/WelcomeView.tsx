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
    if (!uploadTitle.trim() || !uploadUrl.trim()) return;
    setCeoFeedback(null);
    const { data, error } = await supabase
      .from('site_documents')
      .insert({
        title: uploadTitle.trim(),
        description: uploadDesc.trim() || null,
        target_area: uploadTarget,
        file_url: uploadUrl.trim(),
      })
      .select()
      .single();

    if (error) {
      setCeoFeedback(`Errore pubblicazione: ${error.message}`);
      return;
    }
    if (data) {
      setDocs((prev) => [data as SiteDocItem, ...prev]);
      setUploadTitle('');
      setUploadDesc('');
      setUploadUrl('');
      setCeoFeedback('Contenuto pubblicato e subito visibile agli utenti abilitati.');
    }
  };

  const handleDeleteUser = async (userId: string, userEmail: string) => {
    if (userEmail.toLowerCase() === 'dott.badano@gmail.com') return;
    const { error } = await supabase.rpc('admin_delete_user', { target_user_id: userId });
    if (error) {
      setCeoFeedback(`Errore eliminazione: ${error.message}`);
      return;
    }
    setUsersList((prev) => prev.filter((u) => u.id !== userId));
    setCeoFeedback(`Utente ${userEmail} rimosso.`);
  };

  const filteredCases =
    selectedSpecialty === 'Tutti'
      ? SIM_CASE_CATALOG
      : SIM_CASE_CATALOG.filter((item) => item.specialty === selectedSpecialty);

  const activeSimCase = activeMedicoCaseId
    ? SIM_CASE_CATALOG.find((c) => c.id === activeMedicoCaseId) ?? null
    : null;

  const freeTrialCaseObj = freeTrialCaseId
    ? SIM_CASE_CATALOG.find((c) => c.id === freeTrialCaseId) ?? null
    : null;

  const pendingUnlockCase = pendingUnlockCaseId
    ? SIM_CASE_CATALOG.find((c) => c.id === pendingUnlockCaseId) ?? null
    : null;

  const visibleEntries = healthEntries.filter((item) => {
    const matchCategory = selectedCategory === 'tutti' || item.category === selectedCategory;
    const matchDay = selectedDay === null || item.day === selectedDay;
    return matchCategory && matchDay;
  });

  const nextAppointment = healthEntries.find((e) => e.category === 'appuntamenti');
  const pendingTherapiesCount = healthEntries.filter(
    (e) => e.category === 'terapie' && !e.completed
  ).length;

  const handleQuickAdd = (event: FormEvent) => {
    event.preventDefault();
    if (newTitle.trim().length < 3) return;
    const dayObj = CALENDAR_DAYS.find((d) => d.day === newDay) ?? CALENDAR_DAYS[2];
    onAddHealthEntry({
      id: `hu-${Date.now()}`,
      day: newDay,
      dateLabel: `${dayObj.weekday} ${dayObj.day} Dic`,
      time: newCategory === 'anamnesi' ? 'Archivio' : newTime || '09:00',
      category: newCategory,
      title: newTitle.trim(),
      detail: newDetail.trim() || 'Promemoria inserito personalmente su 2getU',
      locationOrNote: 'Annotato personalmente',
      completed: newCategory === 'terapie' ? false : undefined,
    });
    setNewTitle('');
    setNewDetail('');
    setAddingOpen(false);
    setSelectedDay(newDay);
  };

  const bookDocs = docs.filter((d) => d.target_area === '2getbook');
  const lifestyleDocs = docs.filter((d) => d.target_area === '2getu_lifestyle');

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#F4F4F5] py-10 sm:py-14">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        {/* Barra superiore di navigazione */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E4E7] pb-4">
          <button
            type="button"
            onClick={onReturnToPortal}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#09090B] underline-offset-4 hover:underline"
          >
            <ArrowLeft className="h-4 w-4 text-[#DC2626]" />
            <span>Torna alla vetrina 2getus</span>
          </button>

          <button
            type="button"
            onClick={onSwitchRole}
            className="text-xs font-semibold text-[#52525B] underline-offset-4 hover:text-[#09090B] hover:underline"
          >
            Cambia vista ({isMedico ? 'Passa a Spazio Persona · 2getU' : 'Passa ad Area Medico · 2gether'})
          </button>
        </div>

        {/* Contenitore principale */}
        <div className="mt-7 border-2 border-[#09090B] bg-white p-6 sm:p-9">
          <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#52525B]">
            <BrandLogo size="sm" />
            <span className="font-bold text-[#DC2626]">
              {isCeo
                ? 'Direzione Scientifica & CEO'
                : isMedico
                  ? 'Area Clinica · 2gether'
                  : 'Spazio Persona · 2getU'}
            </span>
            <span aria-hidden="true">·</span>
            <span>{session.email}</span>
            {session.center && (
              <>
                <span aria-hidden="true">·</span>
                <span>{session.center}</span>
              </>
            )}
          </div>

          <h1 className="font-display text-balance mt-3 text-3xl font-extrabold tracking-tight text-[#09090B] sm:text-5xl">
            Benvenuto, {session.name}.
          </h1>

          {isMedico ? (
            /* =========================================================
               AREA MEDICO UNIFICATA: 2gether Hub (2getSIM · Corsi · 2getbook · CEO)
               ========================================================= */
            <div className="mt-6">
              <p className="max-w-3xl text-sm leading-relaxed text-[#52525B] sm:text-base">
                Sei nell’area clinica multidisciplinare <BrandMark name="2gether" className="text-base" />:
                qui trovi riuniti il simulatore decisionale <BrandMark name="2getSIM" className="text-base" />,
                la candidatura a coppie per i corsi residenziali e la biblioteca scientifica{' '}
                <strong className="text-[#09090B]">2getbook</strong>.
              </p>

              {/* Navigazione a schede dell'Area Medico */}
              <div className="mt-6 flex flex-wrap gap-2 border-b-2 border-[#09090B] pb-4">
                <button
                  type="button"
                  onClick={() => setMedicoTab('2getsim')}
                  className={`inline-flex items-center gap-2 rounded-[4px] px-4 py-2.5 text-xs font-bold transition-colors ${
                    medicoTab === '2getsim'
                      ? 'bg-[#09090B] text-white'
                      : 'border border-[#E4E4E7] bg-[#F4F4F5] text-[#09090B] hover:border-[#09090B]'
                  }`}
                >
                  <Cpu className="h-4 w-4 text-[#DC2626]" />
                  <span>2getSIM · Simulazioni</span>
                </button>

                <button
                  type="button"
                  onClick={() => setMedicoTab('2gether-courses')}
                  className={`inline-flex items-center gap-2 rounded-[4px] px-4 py-2.5 text-xs font-bold transition-colors ${
                    medicoTab === '2gether-courses'
                      ? 'bg-[#09090B] text-white'
                      : 'border border-[#E4E4E7] bg-[#F4F4F5] text-[#09090B] hover:border-[#09090B]'
                  }`}
                >
                  <Users className="h-4 w-4 text-[#DC2626]" />
                  <span>2gether · Corsi &amp; Candidatura</span>
                </button>

                <button
                  type="button"
                  onClick={() => setMedicoTab('2getbook')}
                  className={`inline-flex items-center gap-2 rounded-[4px] px-4 py-2.5 text-xs font-bold transition-colors ${
                    medicoTab === '2getbook'
                      ? 'bg-[#09090B] text-white'
                      : 'border border-[#E4E4E7] bg-[#F4F4F5] text-[#09090B] hover:border-[#09090B]'
                  }`}
                >
                  <BookOpen className="h-4 w-4 text-[#DC2626]" />
                  <span>2getbook · Biblioteca Clinica</span>
                </button>

                {isCeo && (
                  <button
                    type="button"
                    onClick={() => setMedicoTab('ceo')}
                    className={`inline-flex items-center gap-2 rounded-[4px] px-4 py-2.5 text-xs font-bold transition-colors ${
                      medicoTab === 'ceo'
                        ? 'bg-[#DC2626] text-white'
                        : 'border-2 border-[#DC2626] bg-[#FEF2F2] text-[#DC2626] hover:bg-[#DC2626] hover:text-white'
                    }`}
                  >
                    <ShieldCheck className="h-4 w-4" />
                    <span>Control Room CEO</span>
                  </button>
                )}
              </div>

              {/* CONTENUTO SCHEDA 1: 2getSIM */}
              {medicoTab === '2getsim' && (
                <div className="mt-7 space-y-6">
                  <div className="flex flex-col justify-between gap-4 border-2 border-[#09090B] bg-[#09090B] p-5 text-white sm:flex-row sm:items-center">
                    <div className="flex items-start gap-4">
                      <img
                        src={BRAND_ASSETS.simAppIcon}
                        alt="Icona 2getSIM"
                        referrerPolicy="no-referrer"
                        className="h-14 w-14 shrink-0 rounded-xl border border-zinc-700 object-cover"
                      />
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <BrandMark name="2getSIM" inverted className="text-lg leading-none" />
                          <span className="font-bold text-white">Online · Percorso Individuale</span>
                          <span aria-hidden="true" className="text-zinc-500">
                            ·
                          </span>
                          <span className="font-metrics font-semibold text-[#DC2626]">
                            {freeTrialCaseObj
                              ? `Prova gratuita attiva su ${freeTrialCaseObj.code}`
                              : '1 caso gratuito di prova disponibile'}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                          {freeTrialCaseObj
                            ? `Hai riscattato il tuo caso omaggio su "${freeTrialCaseObj.title}": puoi riaprirlo gratuitamente quando vuoi.`
                            : 'Scegli qualsiasi caso clinico dal catalogo qui sotto per provare gratuitamente 2getSIM Online e scaricare il Report finale.'}
                        </p>
                      </div>
                    </div>

                    {activeSimCase ? (
                      <button
                        type="button"
                        onClick={() => onSelectActiveMedicoCase(null)}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-[4px] border border-zinc-500 px-3.5 py-2 text-xs font-bold text-white whitespace-nowrap hover:bg-zinc-800"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span>Torna al catalogo</span>
                      </button>
                    ) : freeTrialCaseObj ? (
                      <button
                        type="button"
                        onClick={() => onSelectActiveMedicoCase(freeTrialCaseObj.id)}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-[4px] bg-[#DC2626] px-4 py-2 text-xs font-bold text-white whitespace-nowrap hover:bg-[#B91C1C]"
                      >
                        <Play className="h-3.5 w-3.5" />
                        <span>Riprendi {freeTrialCaseObj.code}</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onClaimFreeTrialCase(SIM_CASE_CATALOG[0].id)}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-[4px] bg-[#DC2626] px-4 py-2 text-xs font-bold text-white whitespace-nowrap hover:bg-[#B91C1C]"
                      >
                        <Gift className="h-3.5 w-3.5" />
                        <span>Prova gratis {SIM_CASE_CATALOG[0].code}</span>
                      </button>
                    )}
                  </div>

                  <AnimatePresence mode="wait" initial={false}>
                    {activeSimCase ? (
                      <PanelDissolve key={`runner-${activeSimCase.id}`}>
                        <SimCaseRunner
                          simCase={activeSimCase}
                          mode="solo"
                          accessLabel={
                            freeTrialCaseId === activeSimCase.id
                              ? 'Caso clinico di prova gratuito'
                              : 'Caso sbloccato'
                          }
                          onBackToCatalog={() => onSelectActiveMedicoCase(null)}
                        />
                      </PanelDissolve>
                    ) : (
                      <PanelDissolve key="medico-catalog">
                        <div className="border-2 border-[#09090B] bg-[#F4F4F5] p-5 sm:p-6">
                          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E4E7] pb-4">
                            <div>
                              <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#09090B]">
                                Catalogo casi clinici multidisciplinari
                              </h2>
                              <p className="mt-1 text-xs text-[#52525B]">
                                Snodi decisionali condivisi tra chirurgia oncologica, oncologia medica e specialisti d’organo.
                              </p>
                            </div>
                            <span className="font-metrics border border-[#09090B] bg-white px-2.5 py-1 text-xs font-bold text-[#09090B]">
                              {freeTrialCaseId ? '0 / 1 prova residua' : '1 / 1 prova gratis pronta'}
                            </span>
                          </div>

                          <div className="mt-4 flex flex-wrap items-center gap-1 rounded-[4px] border border-[#E4E4E7] bg-white p-1">
                            {SPECIALTY_FILTERS.map((spec) => (
                              <button
                                key={spec}
                                type="button"
                                onClick={() => setSelectedSpecialty(spec)}
                                className={`rounded-[3px] px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                                  selectedSpecialty === spec
                                    ? 'bg-[#09090B] text-white'
                                    : 'text-[#52525B] hover:text-[#09090B]'
                                }`}
                              >
                                {spec}
                              </button>
                            ))}
                          </div>

                          {pendingUnlockCase && (
                            <div className="mt-4 flex flex-col justify-between gap-4 border-2 border-[#DC2626] bg-white p-4 sm:flex-row sm:items-center">
                              <div>
                                <div className="text-xs font-bold text-[#DC2626]">
                                  Sblocco singolo caso online
                                </div>
                                <div className="mt-1 text-sm font-bold text-[#09090B]">
                                  {pendingUnlockCase.code} · {pendingUnlockCase.title}
                                </div>
                                <p className="mt-0.5 text-xs text-[#52525B]">
                                  Hai già usato il caso gratuito ({freeTrialCaseObj?.code}). Puoi sbloccare questo caso a € {pendingUnlockCase.priceEur},00.
                                </p>
                              </div>
                              <div className="flex shrink-0 items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => setPendingUnlockCaseId(null)}
                                  className="rounded-[4px] border border-[#E4E4E7] px-3 py-2 text-xs font-bold text-[#52525B]"
                                >
                                  Annulla
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    onUnlockPaidCase(pendingUnlockCase.id);
                                    setPendingUnlockCaseId(null);
                                  }}
                                  className="rounded-[4px] bg-[#DC2626] px-4 py-2 text-xs font-bold text-white whitespace-nowrap"
                                >
                                  Sblocca € {pendingUnlockCase.priceEur},00
                                </button>
                              </div>
                            </div>
                          )}

                          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                            {filteredCases.map((simCase) => {
                              const isTrialCase = freeTrialCaseId === simCase.id;
                              const isPurchased = purchasedCaseIds.includes(simCase.id);
                              const canClaimFree = freeTrialCaseId === null;

                              return (
                                <div
                                  key={simCase.id}
                                  className={`flex flex-col justify-between border-2 bg-white p-5 ${
                                    isTrialCase
                                      ? 'border-[#DC2626]'
                                      : isPurchased
                                        ? 'border-[#09090B]'
                                        : 'border-[#E4E4E7]'
                                  }`}
                                >
                                  <div>
                                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                                      <div className="flex items-center gap-1.5 text-[#52525B]">
                                        <span className="font-metrics font-bold text-[#DC2626]">
                                          {simCase.code}
                                        </span>
                                        <span aria-hidden="true">·</span>
                                        <span className="font-semibold text-[#09090B]">
                                          {simCase.specialty}
                                        </span>
                                      </div>

                                      {isTrialCase ? (
                                        <span className="inline-flex items-center gap-1 font-metrics font-bold text-[#DC2626]">
                                          <CheckCircle2 className="h-3.5 w-3.5" />
                                          Prova attiva
                                        </span>
                                      ) : isPurchased ? (
                                        <span className="inline-flex items-center gap-1 font-metrics font-bold text-[#09090B]">
                                          <Check className="h-3.5 w-3.5 text-[#DC2626]" />
                                          Sbloccato
                                        </span>
                                      ) : canClaimFree ? (
                                        <span className="font-metrics font-bold text-[#DC2626]">
                                          Gratis (1/1)
                                        </span>
                                      ) : (
                                        <span className="font-metrics font-semibold text-[#52525B]">
                                          € {simCase.priceEur},00
                                        </span>
                                      )}
                                    </div>

                                    <h3 className="font-display mt-2 text-xl font-bold leading-snug text-[#09090B]">
                                      {simCase.title}
                                    </h3>

                                    <p className="mt-2 text-xs leading-relaxed text-[#52525B]">
                                      {simCase.patientSummary}
                                    </p>
                                  </div>

                                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E4E7] pt-4">
                                    <div className="flex items-center gap-2 text-[11px] text-[#52525B]">
                                      <span className="font-semibold text-[#09090B]">
                                        {simCase.pairLabel}
                                      </span>
                                      <span aria-hidden="true">·</span>
                                      <span className="inline-flex items-center gap-1 font-metrics">
                                        <Clock className="h-3 w-3" />
                                        {simCase.durationMin} min
                                      </span>
                                    </div>

                                    {isTrialCase || isPurchased ? (
                                      <button
                                        type="button"
                                        onClick={() => onSelectActiveMedicoCase(simCase.id)}
                                        className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#09090B] px-3.5 py-2 text-xs font-bold text-white whitespace-nowrap hover:bg-[#27272A]"
                                      >
                                        <Play className="h-3.5 w-3.5 text-[#DC2626]" />
                                        <span>Avvia caso</span>
                                      </button>
                                    ) : canClaimFree ? (
                                      <button
                                        type="button"
                                        onClick={() => onClaimFreeTrialCase(simCase.id)}
                                        className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#DC2626] px-3.5 py-2 text-xs font-bold text-white whitespace-nowrap hover:bg-[#B91C1C]"
                                      >
                                        <Gift className="h-3.5 w-3.5" />
                                        <span>Prova gratis</span>
                                      </button>
                                    ) : (
                                      <button
                                        type="button"
                                        onClick={() => setPendingUnlockCaseId(simCase.id)}
                                        className="inline-flex items-center gap-1.5 rounded-[4px] border-2 border-[#09090B] bg-white px-3.5 py-2 text-xs font-bold text-[#09090B] whitespace-nowrap hover:bg-[#09090B] hover:text-white"
                                      >
                                        <Lock className="h-3.5 w-3.5 text-[#DC2626]" />
                                        <span>Sblocca · € {simCase.priceEur}</span>
                                      </button>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </PanelDissolve>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* CONTENUTO SCHEDA 2: CORSI 2gether & CANDIDATURA A COPPIE */}
              {medicoTab === '2gether-courses' && (
                <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="space-y-4 lg:col-span-5">
                    <span className="font-metrics text-xs font-bold tracking-wider text-[#DC2626] uppercase">
                      Format Multidisciplinare
                    </span>
                    <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#09090B] sm:text-3xl">
                      Due specialisti dello stesso centro. Un unico tavolo decisionale.
                    </h2>
                    <p className="text-sm leading-relaxed text-[#52525B]">
                      I corsi <BrandMark name="2gether" className="text-base" /> superano le
                      relazioni frontali tradizionali: ogni centro partecipa con una coppia
                      operativa (es. Chirurgo Oncologo + Oncologo Medico) affrontando snodi reali
                      con regia interattiva <BrandMark name="2getSIM" className="text-base" />.
                    </p>
                    <div className="border-l-2 border-[#DC2626] bg-[#FAFAFA] p-4 text-xs leading-relaxed text-[#09090B]">
                      <strong>Percorsi attivi e in apertura:</strong> Uro-Oncologia (filone pilota
                      già operativo), Gineco-Oncologia, Oncologia Toraco-Polmonare e
                      Gastro-Intestinale.
                    </div>
                  </div>

                  <div className="border-2 border-[#09090B] bg-[#F4F4F5] p-6 lg:col-span-7">
                    <h3 className="font-display text-xl font-bold text-[#09090B]">
                      Candida la coppia del tuo centro
                    </h3>
                    <p className="mt-1 text-xs text-[#52525B]">
                      Segnala te stesso e il collega dell’altra disciplina con cui condividi i
                      percorsi oncologici.
                    </p>

                    {courseSent ? (
                      <div className="mt-5 rounded-[4px] border-2 border-[#16A34A] bg-white p-5">
                        <div className="flex items-center gap-2 text-sm font-bold text-[#166534]">
                          <CheckCircle2 className="h-5 w-5 text-[#16A34A]" />
                          <span>Candidatura registrata con successo</span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-[#52525B]">
                          La segreteria scientifica <BrandMark name="2gether" className="text-xs" /> ha
                          ricevuto la segnalazione per <strong>{courseCenter}</strong> ({doc1Name} +{' '}
                          {doc2Name}).
                        </p>
                        <button
                          type="button"
                          onClick={() => setCourseSent(false)}
                          className="mt-4 rounded-[4px] border border-[#09090B] px-3.5 py-1.5 text-xs font-bold text-[#09090B]"
                        >
                          Invia un’altra candidatura
                        </button>
                      </div>
                    ) : (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (!courseCenter.trim() || !doc1Name.trim() || !doc2Name.trim()) return;
                          setCourseSent(true);
                        }}
                        className="mt-4 space-y-4"
                      >
                        <div>
                          <label className="block text-xs font-bold text-[#09090B]">
                            Ospedale / Centro Clinico
                          </label>
                          <input
                            type="text"
                            required
                            value={courseCenter}
                            onChange={(e) => setCourseCenter(e.target.value)}
                            placeholder="Es. Ospedale / Istituto Clinico"
                            className="mt-1 w-full rounded-[4px] border border-[#E4E4E7] bg-white px-3 py-2 text-xs text-[#09090B]"
                          />
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <div>
                            <label className="block text-xs font-bold text-[#09090B]">
                              1° Specialista (Referente)
                            </label>
                            <input
                              type="text"
                              required
                              value={doc1Name}
                              onChange={(e) => setDoc1Name(e.target.value)}
                              className="mt-1 w-full rounded-[4px] border border-[#E4E4E7] bg-white px-3 py-2 text-xs text-[#09090B]"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-[#09090B]">
                              Disciplina 1° Specialista
                            </label>
                            <input
                              type="text"
                              required
                              value={doc1Spec}
                              onChange={(e) => setDoc1Spec(e.target.value)}
                              className="mt-1 w-full rounded-[4px] border border-[#E4E4E7] bg-white px-3 py-2 text-xs text-[#09090B]"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <div>
                            <label className="block text-xs font-bold text-[#09090B]">
                              2° Specialista (Partner di coppia)
                            </label>
                            <input
                              type="text"
                              required
                              value={doc2Name}
                              onChange={(e) => setDoc2Name(e.target.value)}
                              placeholder="Nome e cognome collega"
                              className="mt-1 w-full rounded-[4px] border border-[#E4E4E7] bg-white px-3 py-2 text-xs text-[#09090B]"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-[#09090B]">
                              Disciplina 2° Specialista
                            </label>
                            <input
                              type="text"
                              required
                              value={doc2Spec}
                              onChange={(e) => setDoc2Spec(e.target.value)}
                              className="mt-1 w-full rounded-[4px] border border-[#E4E4E7] bg-white px-3 py-2 text-xs text-[#09090B]"
                            />
                          </div>
                        </div>

                        <button
                          type="submit"
                          className="inline-flex items-center gap-2 rounded-[4px] bg-[#DC2626] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#B91C1C]"
                        >
                          <Send className="h-3.5 w-3.5" />
                          <span>Invia candidatura coppia 2gether</span>
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              )}

              {/* CONTENUTO SCHEDA 3: 2getbook (BIBLIOTECA RISERVATA AI MEDICI) */}
              {medicoTab === '2getbook' && (
                <div className="mt-7 space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E4E7] pb-4">
                    <div>
                      <div className="font-display text-2xl font-extrabold text-[#09090B]">
                        <span className="text-[#DC2626]">2</span>getbook · Biblioteca Clinica Riservata
                      </div>
                      <p className="mt-1 text-xs text-[#52525B]">
                        PDTA aziendali, flow-chart decisionali commentate e materiali dei workshop 2gether.
                      </p>
                    </div>
                    <span className="font-metrics rounded-[4px] bg-[#09090B] px-3 py-1 text-xs font-bold text-white">
                      Accesso Medico Verificato
                    </span>
                  </div>

                  {docsLoading ? (
                    <div className="py-8 text-center text-xs text-[#52525B]">
                      Caricamento archivio 2getbook...
                    </div>
                  ) : bookDocs.length > 0 ? (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {bookDocs.map((doc) => (
                        <div
                          key={doc.id}
                          className="flex flex-col justify-between border-2 border-[#09090B] bg-white p-5"
                        >
                          <div>
                            <div className="flex items-center gap-2 text-xs font-bold text-[#DC2626]">
                              <FileText className="h-4 w-4" />
                              <span>Documento 2getbook</span>
                            </div>
                            <h3 className="font-display mt-2 text-lg font-bold text-[#09090B]">
                              {doc.title}
                            </h3>
                            {doc.description && (
                              <p className="mt-1.5 text-xs leading-relaxed text-[#52525B]">
                                {doc.description}
                              </p>
                            )}
                          </div>
                          <a
                            href={doc.file_url}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-4 inline-flex items-center gap-1.5 self-start rounded-[4px] bg-[#09090B] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#27272A]"
                          >
                            <Download className="h-3.5 w-3.5 text-[#DC2626]" />
                            <span>Apri / Scarica</span>
                          </a>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                      {[
                        {
                          tag: 'In preparazione',
                          title: 'Flow-chart decisionali 2gether',
                          desc: 'Snodi terapeutici condivisi tra chirurgia oncologica e oncologia medica.',
                        },
                        {
                          tag: 'In preparazione',
                          title: 'Modelli PDTA & DMT Multidisciplinari',
                          desc: 'Strutture operative per integrare i percorsi ospedalieri tra reparti.',
                        },
                        {
                          tag: 'In preparazione',
                          title: 'Slide Deck & Consensus Workshop',
                          desc: 'Sintesi operative delle sessioni live 2getSIM.',
                        },
                      ].map((item) => (
                        <div
                          key={item.title}
                          className="border border-[#E4E4E7] bg-[#FAFAFA] p-5"
                        >
                          <span className="font-metrics text-[11px] font-bold text-[#DC2626]">
                            {item.tag}
                          </span>
                          <h3 className="font-display mt-2 text-base font-bold text-[#09090B]">
                            {item.title}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#52525B]">
                            {item.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* CONTENUTO SCHEDA 4: CONTROL ROOM CEO (SOLO dott.badano@gmail.com) */}
              {isCeo && medicoTab === 'ceo' && (
                <div className="mt-7 space-y-8">
                  {ceoFeedback && (
                    <div className="rounded-[4px] border border-[#09090B] bg-[#FAFAFA] px-4 py-3 text-xs font-semibold text-[#09090B]">
                      {ceoFeedback}
                    </div>
                  )}

                  {/* Pubblica documento in 2getbook o Area Persona */}
                  <div className="border-2 border-[#09090B] bg-[#F4F4F5] p-6">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#DC2626] uppercase">
                      <Upload className="h-4 w-4" />
                      <span>Pubblicazione contenuti nella piattaforma</span>
                    </div>
                    <h2 className="font-display mt-1 text-xl font-extrabold text-[#09090B]">
                      Aggiungi materiale a 2getbook o Spazio Persona
                    </h2>

                    <form onSubmit={handlePublishDoc} className="mt-4 space-y-3">
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <input
                          type="text"
                          required
                          value={uploadTitle}
                          onChange={(e) => setUploadTitle(e.target.value)}
                          placeholder="Titolo documento / guida"
                          className="rounded-[4px] border border-[#E4E4E7] bg-white px-3 py-2 text-xs text-[#09090B]"
                        />
                        <select
                          value={uploadTarget}
                          onChange={(e) =>
                            setUploadTarget(e.target.value as '2getbook' | '2getu_lifestyle')
                          }
                          className="rounded-[4px] border border-[#E4E4E7] bg-white px-3 py-2 text-xs font-bold text-[#09090B]"
                        >
                          <option value="2getbook">Destinazione: 2getbook (Solo Medici)</option>
                          <option value="2getu_lifestyle">Destinazione: Spazio Persona (Utenti)</option>
                        </select>
                        <input
                          type="url"
                          required
                          value={uploadUrl}
                          onChange={(e) => setUploadUrl(e.target.value)}
                          placeholder="Link PDF / Google Drive / Storage"
                          className="rounded-[4px] border border-[#E4E4E7] bg-white px-3 py-2 text-xs text-[#09090B]"
                        />
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        <input
                          type="text"
                          value={uploadDesc}
                          onChange={(e) => setUploadDesc(e.target.value)}
                          placeholder="Breve descrizione..."
                          className="min-w-[220px] flex-1 rounded-[4px] border border-[#E4E4E7] bg-white px-3 py-2 text-xs text-[#09090B]"
                        />
                        <button
                          type="submit"
                          className="rounded-[4px] bg-[#DC2626] px-5 py-2 text-xs font-bold text-white hover:bg-[#B91C1C]"
                        >
                          Pubblica ora
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* Elenco utenti registrati */}
                  <div className="border-2 border-[#09090B] bg-white p-6">
                    <h3 className="font-display text-lg font-extrabold text-[#09090B]">
                      Utenti registrati ({usersList.length})
                    </h3>
                    <div className="mt-4 divide-y divide-[#E4E4E7] border border-[#E4E4E7]">
                      {usersList.length === 0 ? (
                        <div className="p-4 text-xs text-[#52525B]">
                          Nessun profilo letto dal database (verifica connessione Supabase).
                        </div>
                      ) : (
                        usersList.map((u) => (
                          <div
                            key={u.id}
                            className="flex flex-wrap items-center justify-between gap-3 p-3.5 text-xs"
                          >
                            <div>
                              <span className="font-bold text-[#09090B]">
                                {u.full_name || 'Senza nome'}
                              </span>{' '}
                              <span className="text-[#52525B]">({u.email})</span>
                              <div className="mt-0.5 text-[11px] text-[#52525B]">
                                Ruolo: <strong className="uppercase">{u.role}</strong>
                                {u.specialty ? ` · ${u.specialty}` : ''}
                                {u.center ? ` · ${u.center}` : ''}
                              </div>
                            </div>
                            {u.email.toLowerCase() !== 'dott.badano@gmail.com' && (
                              <button
                                type="button"
                                onClick={() => handleDeleteUser(u.id, u.email)}
                                className="inline-flex items-center gap-1 rounded-[4px] border border-[#DC2626] px-2.5 py-1 text-[11px] font-bold text-[#DC2626] hover:bg-[#DC2626] hover:text-white"
                              >
                                <Trash2 className="h-3 w-3" />
                                <span>Elimina</span>
                              </button>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* =========================================================
               SPAZIO PERSONA UNIFICATO: Consigli di Vita + Accesso 2getU
               ========================================================= */
            <div className="mt-6">
              <p className="max-w-3xl text-sm leading-relaxed text-[#52525B] sm:text-base">
                Il tuo spazio personale riunisce i <strong>consigli pratici di benessere</strong>{' '}
                (stagionalità a tavola, movimento per fascia d’età e ricetta del giorno) e{' '}
                <BrandMark name="2getU" className="text-base" />, il tuo caregiver virtuale per
                ricordare terapie e appuntamenti.
              </p>

              {/* Navigazione a schede Spazio Persona */}
              <div className="mt-6 flex flex-wrap gap-2 border-b-2 border-[#09090B] pb-4">
                <button
                  type="button"
                  onClick={() => setPersonaTab('lifestyle')}
                  className={`inline-flex items-center gap-2 rounded-[4px] px-4 py-2.5 text-xs font-bold transition-colors ${
                    personaTab === 'lifestyle'
                      ? 'bg-[#09090B] text-white'
                      : 'border border-[#E4E4E7] bg-[#F4F4F5] text-[#09090B] hover:border-[#09090B]'
                  }`}
                >
                  <Salad className="h-4 w-4 text-[#DC2626]" />
                  <span>Consigli di Vita &amp; Ricetta del Giorno</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPersonaTab('2getu')}
                  className={`inline-flex items-center gap-2 rounded-[4px] px-4 py-2.5 text-xs font-bold transition-colors ${
                    personaTab === '2getu'
                      ? 'bg-[#DC2626] text-white'
                      : 'border border-[#E4E4E7] bg-[#F4F4F5] text-[#09090B] hover:border-[#09090B]'
                  }`}
                >
                  <HeartPulse className="h-4 w-4" />
                  <span>Apri 2getU · Caregiver Virtuale</span>
                </button>
              </div>

              {personaTab === 'lifestyle' ? (
                /* SCHEDA 1 PERSONA: STAGIONALITÀ + ETÀ + RICETTA DEL GIORNO */
                <div className="mt-7 space-y-6">
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    {/* Ricetta del giorno */}
                    <div className="flex flex-col justify-between border-2 border-[#09090B] bg-white p-6 lg:col-span-7">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="inline-flex items-center gap-1.5 font-bold text-[#DC2626] uppercase">
                            <Utensils className="h-3.5 w-3.5" />
                            <span>La ricetta del giorno · {todayRecipe.day}</span>
                          </span>
                          <span className="font-metrics rounded-[3px] bg-[#F4F4F5] px-2 py-0.5 font-bold text-[#09090B]">
                            Pronta in {todayRecipe.time}
                          </span>
                        </div>

                        <h2 className="font-display mt-3 text-2xl font-extrabold tracking-tight text-[#09090B]">
                          {todayRecipe.title}
                        </h2>

                        <div className="mt-4 rounded-[4px] bg-[#FAFAFA] p-3.5 text-xs text-[#09090B]">
                          <strong>Ingredienti essenziali:</strong> {todayRecipe.ingredients}
                        </div>

                        <p className="mt-3 text-xs leading-relaxed text-[#52525B] sm:text-sm">
                          {todayRecipe.steps}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-[#E4E4E7] pt-4">
                        <span className="text-[11px] text-[#52525B]">
                          Aggiornamento automatico quotidiano
                        </span>
                        <button
                          type="button"
                          onClick={() => setPersonaTab('2getu')}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#DC2626] hover:underline"
                        >
                          <span>Vai ai tuoi promemoria 2getU</span>
                          <Sparkles className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Stagionalità automatica del mese */}
                    <div className="flex flex-col justify-between border-2 border-[#E4E4E7] bg-[#F4F4F5] p-6 lg:col-span-5">
                      <div>
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#09090B] uppercase">
                          <Salad className="h-4 w-4 text-[#DC2626]" />
                          <span>Stagionalità a tavola · {currentSeason.monthName}</span>
                        </div>
                        <h3 className="font-display mt-2 text-xl font-extrabold text-[#09090B]">
                          Cosa mettere nel carrello questo mese
                        </h3>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {currentSeason.produce.map((item) => (
                            <span
                              key={item}
                              className="rounded-[4px] border border-[#09090B] bg-white px-2.5 py-1 text-xs font-bold text-[#09090B]"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                        <p className="mt-4 text-xs leading-relaxed text-[#52525B]">
                          {currentSeason.tip}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Stile di vita su misura per fascia d'età */}
                  <div className="border-2 border-[#09090B] bg-white p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <Activity className="h-4 w-4 text-[#DC2626]" />
                        <h3 className="font-display text-lg font-extrabold text-[#09090B]">
                          Stile di vita &amp; Movimento per fascia d’età
                        </h3>
                      </div>

                      <div className="flex flex-wrap gap-1 rounded-[4px] border border-[#E4E4E7] bg-[#F4F4F5] p-1">
                        {(Object.keys(AGE_LIFESTYLE) as AgeGroup[]).map((key) => (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setAgeGroup(key)}
                            className={`rounded-[3px] px-2.5 py-1 text-xs font-bold transition-colors ${
                              ageGroup === key
                                ? 'bg-[#09090B] text-white'
                                : 'text-[#52525B] hover:text-[#09090B]'
                            }`}
                          >
                            {AGE_LIFESTYLE[key].label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
                      <div className="rounded-[4px] bg-[#FAFAFA] p-4">
                        <div className="text-[11px] font-bold text-[#DC2626] uppercase">
                          Obiettivo chiave
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#09090B]">
                          {AGE_LIFESTYLE[ageGroup].focus}
                        </p>
                      </div>
                      <div className="rounded-[4px] bg-[#FAFAFA] p-4">
                        <div className="text-[11px] font-bold text-[#09090B] uppercase">
                          Movimento consigliato
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
                          {AGE_LIFESTYLE[ageGroup].movement}
                        </p>
                      </div>
                      <div className="rounded-[4px] bg-[#FAFAFA] p-4">
                        <div className="text-[11px] font-bold text-[#09090B] uppercase">
                          Equilibrio a tavola
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
                          {AGE_LIFESTYLE[ageGroup].nutrition}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Eventuali guide pubblicate dal CEO per gli utenti */}
                  {lifestyleDocs.length > 0 && (
                    <div className="border border-[#E4E4E7] bg-[#FAFAFA] p-5">
                      <div className="text-xs font-bold text-[#09090B] uppercase">
                        Guide &amp; Approfondimenti pubblicati
                      </div>
                      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {lifestyleDocs.map((doc) => (
                          <a
                            key={doc.id}
                            href={doc.file_url}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center justify-between rounded-[4px] border border-[#E4E4E7] bg-white p-3.5 text-xs font-bold text-[#09090B] hover:border-[#09090B]"
                          >
                            <span>{doc.title}</span>
                            <Download className="h-4 w-4 text-[#DC2626]" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                /* SCHEDA 2 PERSONA: APP 2getU (CAREGIVER VIRTUALE E PROMEMORIA) */
                <div className="mt-7 space-y-6">
                  <div className="grid grid-cols-1 gap-4 border-y border-[#E4E4E7] py-5 sm:grid-cols-3">
                    <div>
                      <div className="text-xs text-[#52525B]">Caregiver virtuale</div>
                      <div className="mt-1 flex items-center gap-2 text-sm font-bold text-[#09090B]">
                        <BrandMark name="2getU" className="text-base" />
                        <span>· Segretaria personale attiva</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-[#52525B]">Promemoria terapie da spuntare</div>
                      <div className="font-metrics mt-1 text-lg font-semibold text-[#DC2626]">
                        {pendingTherapiesCount}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-[#52525B]">Prossimo appuntamento</div>
                      <div className="mt-1 text-sm font-semibold text-[#09090B]">
                        {nextAppointment
                          ? `${nextAppointment.dateLabel} · ${nextAppointment.time}`
                          : 'Nessuno in agenda'}
                      </div>
                    </div>
                  </div>

                  <div className="border-2 border-[#09090B] bg-[#F4F4F5] p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E4E7] pb-4">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#52525B]">
                          <CalendarDays className="h-4 w-4 text-[#DC2626]" />
                          <span>Agenda personale · Terapie, visite ed esami</span>
                        </div>
                        <h2 className="font-display mt-1 text-2xl font-bold text-[#09090B]">
                          I tuoi promemoria
                        </h2>
                      </div>

                      <button
                        type="button"
                        onClick={() => setAddingOpen((prev) => !prev)}
                        className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#DC2626] px-3.5 py-2 text-xs font-bold text-white whitespace-nowrap hover:bg-[#B91C1C]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>{addingOpen ? 'Chiudi' : 'Aggiungi promemoria'}</span>
                      </button>
                    </div>

                    {addingOpen && (
                      <form
                        onSubmit={handleQuickAdd}
                        className="mt-4 space-y-3 border border-[#09090B] bg-white p-4"
                      >
                        <div className="text-xs font-bold text-[#09090B]">
                          Nuovo promemoria personale
                        </div>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                          <select
                            value={newCategory}
                            onChange={(e) => setNewCategory(e.target.value as HealthCategory)}
                            className="rounded-[4px] border border-[#E4E4E7] bg-white px-2.5 py-2 text-xs font-medium text-[#09090B]"
                          >
                            <option value="terapie">Terapie</option>
                            <option value="appuntamenti">Appuntamenti</option>
                            <option value="esami">Esami</option>
                            <option value="anamnesi">Archivio / Anamnesi</option>
                          </select>
                          <select
                            value={newDay}
                            onChange={(e) => setNewDay(Number(e.target.value))}
                            className="rounded-[4px] border border-[#E4E4E7] bg-white px-2.5 py-2 text-xs font-medium text-[#09090B]"
                          >
                            {CALENDAR_DAYS.map((d) => (
                              <option key={d.day} value={d.day}>
                                {d.weekday} {d.day} Dicembre
                              </option>
                            ))}
                          </select>
                          <input
                            type="text"
                            value={newTime}
                            onChange={(e) => setNewTime(e.target.value)}
                            placeholder="Orario (es. 09:00)"
                            className="font-metrics rounded-[4px] border border-[#E4E4E7] bg-white px-2.5 py-2 text-xs text-[#09090B]"
                          />
                        </div>
                        <input
                          type="text"
                          required
                          value={newTitle}
                          onChange={(e) => setNewTitle(e.target.value)}
                          placeholder="Titolo (es. Compressa mattino o ritiro esami)"
                          className="w-full rounded-[4px] border border-[#E4E4E7] bg-white px-3 py-2 text-xs text-[#09090B]"
                        />
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <input
                            type="text"
                            value={newDetail}
                            onChange={(e) => setNewDetail(e.target.value)}
                            placeholder="Nota breve facoltativa..."
                            className="min-w-[200px] flex-1 rounded-[4px] border border-[#E4E4E7] bg-white px-3 py-2 text-xs text-[#09090B]"
                          />
                          <button
                            type="submit"
                            className="rounded-[4px] bg-[#09090B] px-4 py-2 text-xs font-bold text-white whitespace-nowrap"
                          >
                            Salva
                          </button>
                        </div>
                      </form>
                    )}

                    {/* Giorni */}
                    <div className="mt-5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-[#09090B]">Seleziona un giorno</span>
                        {selectedDay !== null && (
                          <button
                            type="button"
                            onClick={() => setSelectedDay(null)}
                            className="font-bold text-[#DC2626] underline-offset-4 hover:underline"
                          >
                            Mostra tutta la settimana
                          </button>
                        )}
                      </div>

                      <div className="mt-2.5 grid grid-cols-7 gap-1.5">
                        {CALENDAR_DAYS.map((dayObj) => {
                          const count = healthEntries.filter((e) => e.day === dayObj.day).length;
                          const active = selectedDay === dayObj.day;
                          return (
                            <button
                              key={dayObj.day}
                              type="button"
                              onClick={() => setSelectedDay(active ? null : dayObj.day)}
                              className={`flex flex-col items-center rounded-[4px] border py-2.5 transition-colors ${
                                active
                                  ? 'border-[#DC2626] bg-[#DC2626] text-white'
                                  : 'border-[#E4E4E7] bg-white text-[#09090B] hover:border-[#09090B]'
                              }`}
                            >
                              <span
                                className={`text-[11px] ${
                                  active ? 'text-white/85' : 'text-[#52525B]'
                                }`}
                              >
                                {dayObj.weekday}
                              </span>
                              <span className="font-metrics mt-0.5 text-sm font-semibold">
                                {dayObj.day}
                              </span>
                              <span
                                className={`font-metrics mt-1 text-[10px] ${
                                  active
                                    ? 'text-white'
                                    : count > 0
                                      ? 'font-semibold text-[#DC2626]'
                                      : 'text-[#52525B]/50'
                                }`}
                              >
                                {count > 0 ? `${count} ${count === 1 ? 'voce' : 'voci'}` : '—'}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Filtri categoria */}
                    <div className="mt-5 flex flex-wrap items-center gap-1 rounded-[4px] border border-[#E4E4E7] bg-white p-1">
                      {(
                        [
                          { id: 'tutti', label: 'Tutto' },
                          { id: 'terapie', label: 'Terapie' },
                          { id: 'appuntamenti', label: 'Appuntamenti' },
                          { id: 'anamnesi', label: 'Archivio' },
                          { id: 'esami', label: 'Esami' },
                        ] as const
                      ).map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setSelectedCategory(tab.id)}
                          className={`rounded-[3px] px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                            selectedCategory === tab.id
                              ? 'bg-[#09090B] text-white'
                              : 'text-[#52525B] hover:text-[#09090B]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>

                    {/* Elenco promemoria */}
                    <div className="mt-4 divide-y divide-[#E4E4E7] border border-[#E4E4E7] bg-white">
                      {visibleEntries.length === 0 ? (
                        <div className="p-6 text-center text-xs text-[#52525B]">
                          Nessun promemoria registrato per questo filtro.
                        </div>
                      ) : (
                        visibleEntries.map((entry) => (
                          <div
                            key={entry.id}
                            className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-start"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2 text-xs text-[#52525B]">
                                <span className="font-bold text-[#DC2626]">
                                  {CATEGORY_LABELS[entry.category]}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span className="font-metrics">{entry.dateLabel}</span>
                                <span aria-hidden="true">·</span>
                                <span className="font-metrics">{entry.time}</span>
                              </div>
                              <h3 className="mt-1.5 text-sm font-semibold text-[#09090B]">
                                {entry.title}
                              </h3>
                              <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
                                {entry.detail}
                              </p>
                            </div>

                            {entry.category === 'terapie' && (
                              <button
                                type="button"
                                onClick={() => onToggleTherapy(entry.id)}
                                className={`inline-flex items-center gap-1.5 self-start rounded-[4px] border px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                                  entry.completed
                                    ? 'border-[#09090B] bg-[#09090B] text-white'
                                    : 'border-[#E4E4E7] bg-white text-[#09090B] hover:border-[#09090B]'
                                }`}
                              >
                                <Check className="h-3.5 w-3.5" />
                                <span>{entry.completed ? 'Assunta' : 'Segna assunta'}</span>
                              </button>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
