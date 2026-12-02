import { FormEvent, useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import {
  Activity,
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Cpu,
  Download,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  Gift,
  HeartPulse,
  Lock,
  Play,
  Salad,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  Users,
  Utensils,
} from 'lucide-react';
import {
  CourseApplication,
  DemoSession,
  HealthEntry,
  SimCaseSpecialty,
  SimMode,
} from '../types/portal';
import { BRAND_ASSETS, SIM_CASE_CATALOG } from '../data/portalData';
import { BrandLogo, BrandMark } from './BrandMark';
import { SimCaseRunner } from './SimCaseRunner';
import { PanelDissolve } from './PageTransition';
import { supabaseMedici, supabaseUtenti } from '../lib/supabase';

const REAL_2GETSIM_URL = 'https://2getsim-enterprise-jnds19mjz-dottbadano.vercel.app/';
const REAL_2GETU_URL = 'https://2getu-app.vercel.app/';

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
  specialty?: string | null;
  center?: string | null;
  birth_year?: string | null;
  anon_stats_consent?: boolean;
  created_at: string;
}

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
    produce: ['Arance rosse di Sicilia', 'Zucca mantovana', 'Cavolo nero', 'Finocchi', 'Noci e mandorle'],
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
  freeTrialCaseId,
  purchasedCaseIds,
  activeMedicoCaseId,
  onClaimFreeTrialCase,
  onUnlockPaidCase,
  onSelectActiveMedicoCase,
  onReturnToPortal,
  onSwitchRole,
}: WelcomeViewProps) {
  const isCeo = session.email.trim().toLowerCase() === 'dott.badano@gmail.com';
  const [ceoSimulatedPersona, setCeoSimulatedPersona] = useState(false);
  const isMedicoView = isCeo ? !ceoSimulatedPersona : session.role === 'medico';

  const [medicoTab, setMedicoTab] = useState<'2getsim' | '2gether-courses' | '2getbook' | 'ceo'>('2getsim');
  const [personaTab, setPersonaTab] = useState<'lifestyle' | '2getu'>('lifestyle');

  const [selectedSpecialty, setSelectedSpecialty] = useState<'Tutti' | SimCaseSpecialty>('Tutti');
  const [pendingUnlockCaseId, setPendingUnlockCaseId] = useState<string | null>(null);

  const [courseCenter, setCourseCenter] = useState(session.center || '');
  const [doc1Name, setDoc1Name] = useState(session.name || '');
  const [doc1Spec, setDoc1Spec] = useState(session.specialty || 'Oncologia Medica');
  const [doc2Name, setDoc2Name] = useState('');
  const [doc2Spec, setDoc2Spec] = useState('Chirurgia Oncologica');
  const [courseSent, setCourseSent] = useState(false);

  const [docs, setDocs] = useState<SiteDocItem[]>([]);
  const [docsLoading, setDocsLoading] = useState(false);

  const [mediciList, setMediciList] = useState<UserProfileRow[]>([]);
  const [personeList, setPersoneList] = useState<UserProfileRow[]>([]);
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadDesc, setUploadDesc] = useState('');
  const [uploadTarget, setUploadTarget] = useState<'2getbook' | '2getu_lifestyle'>('2getbook');
  const [uploadUrl, setUploadUrl] = useState('');
  const [ceoFeedback, setCeoFeedback] = useState<string | null>(null);
  const [exportingCsv, setExportingCsv] = useState(false);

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
        const { data } = await supabaseMedici
          .from('site_documents')
          .select('*')
          .order('created_at', { ascending: false });
        if (data) setDocs(data as SiteDocItem[]);
      } catch {
        // Fallback silenzioso
      } finally {
        setDocsLoading(false);
      }
    };
    loadDocuments();
  }, []);

  useEffect(() => {
    if (!isCeo) return;
    const loadBothDatabases = async () => {
      try {
        const [{ data: medData }, { data: utData }] = await Promise.all([
          supabaseMedici.from('profiles').select('*').order('created_at', { ascending: false }),
          supabaseUtenti.from('profiles').select('*').order('created_at', { ascending: false }),
        ]);
        if (medData) setMediciList(medData as UserProfileRow[]);
        if (utData) setPersoneList(utData as UserProfileRow[]);
      } catch {
        // Fallback silenzioso
      }
    };
    loadBothDatabases();
  }, [isCeo]);

  const handlePublishDoc = async (e: FormEvent) => {
    e.preventDefault();
    if (!uploadTitle.trim() || !uploadUrl.trim()) return;
    setCeoFeedback(null);
    const { data, error } = await supabaseMedici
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

  const handleDeleteUser = async (userId: string, userEmail: string, source: 'medici' | 'utenti') => {
    if (userEmail.toLowerCase() === 'dott.badano@gmail.com') return;
    const client = source === 'medici' ? supabaseMedici : supabaseUtenti;
    const { error } = await client.rpc('admin_delete_user', { target_user_id: userId });
    if (error) {
      setCeoFeedback(`Errore eliminazione: ${error.message}`);
      return;
    }
    if (source === 'medici') {
      setMediciList((prev) => prev.filter((u) => u.id !== userId));
    } else {
      setPersoneList((prev) => prev.filter((u) => u.id !== userId));
    }
    setCeoFeedback(`Utente ${userEmail} rimosso.`);
  };

  const handleExport2getUData = async () => {
    if (!isCeo) return;
    setExportingCsv(true);
    setCeoFeedback(null);
    try {
      const { data: rows, error } = await supabaseUtenti
        .from('profiles')
        .select('id, birth_year, anon_stats_consent, created_at')
        .order('created_at', { ascending: false });

      if (error) throw error;

      const safeRows = (rows || []).filter((r) => r.anon_stats_consent !== false);
      const header = ['Codice_Anonimo', 'Anno_Nascita', 'Consenso_Statistico', 'Data_Registrazione'];
      const csvLines = [
        header.join(';'),
        ...safeRows.map((r, idx) =>
          [
            `2GETU-${String(idx + 1).padStart(4, '0')}`,
            r.birth_year || 'ND',
            r.anon_stats_consent ? 'SI' : 'NO',
            new Date(r.created_at).toLocaleDateString('it-IT'),
          ].join(';')
        ),
      ];

      const blob = new Blob(['\uFEFF' + csvLines.join('\n')], {
        type: 'text/csv;charset=utf-8;',
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `2getU_estrazione_dati_${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setCeoFeedback(
        `Estrazione completata: ${safeRows.length} profili con consenso statistico esportati in CSV.`
      );
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Errore durante l’estrapolazione dati.';
      setCeoFeedback(`Errore estrapolazione: ${msg}`);
    } finally {
      setExportingCsv(false);
    }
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

  const bookDocs = docs.filter((d) => d.target_area === '2getbook');
  const lifestyleDocs = docs.filter((d) => d.target_area === '2getu_lifestyle');

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#F4F4F5] py-10 sm:py-14">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E4E7] pb-4">
          <button
            type="button"
            onClick={onReturnToPortal}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#09090B] underline-offset-4 hover:underline"
          >
            <ArrowLeft className="h-4 w-4 text-[#DC2626]" />
            <span>Torna alla vetrina 2getus</span>
          </button>

          {isCeo ? (
            <button
              type="button"
              onClick={() => setCeoSimulatedPersona((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-[4px] border border-[#09090B] bg-white px-3 py-1.5 text-xs font-bold text-[#09090B] hover:bg-[#09090B] hover:text-white"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-[#DC2626]" />
              <span>
                {ceoSimulatedPersona
                  ? 'Torna ad Area Clinica & Control Room CEO'
                  : 'Entra come CEO nello Spazio 2getU (Estrazione Dati)'}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onSwitchRole}
              className="text-xs font-semibold text-[#52525B] underline-offset-4 hover:text-[#09090B] hover:underline"
            >
              Cambia profilo ({isMedicoView ? 'Passa a Spazio Persona · 2getU' : 'Passa ad Area Medico · 2gether'})
            </button>
          )}
        </div>

        <div className="mt-7 border-2 border-[#09090B] bg-white p-6 sm:p-9">
          <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#52525B]">
            <BrandLogo size="sm" />
            <span className="font-bold text-[#DC2626]">
              {isCeo
                ? 'Direzione Scientifica & CEO'
                : isMedicoView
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

          {isMedicoView ? (
            <div className="mt-6">
              <p className="max-w-3xl text-sm leading-relaxed text-[#52525B] sm:text-base">
                Sei nell’area clinica multidisciplinare <BrandMark name="2gether" className="text-base" />:
                qui trovi riuniti il simulatore decisionale <BrandMark name="2getSIM" className="text-base" />,
                la candidatura a coppie per i corsi residenziali e la biblioteca scientifica{' '}
                <strong className="text-[#09090B]">2getbook</strong>.
              </p>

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
                    <span>Control Room CEO &amp; Dati</span>
                  </button>
                )}
              </div>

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
                          <span className="font-bold text-white">Piattaforma Ufficiale Live &amp; Online</span>
                          <span aria-hidden="true" className="text-zinc-500">
                            ·
                          </span>
                          <span className="font-metrics font-semibold text-[#DC2626]">
                            Database condiviso attivo
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                          Entra direttamente nell’ambiente completo di simulazione multi-bivio{' '}
                          <strong className="text-white">2getSIM</strong> (aula live e casi
                          interattivi) oppure testa subito un caso di prova qui sotto.
                        </p
