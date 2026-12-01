import { FormEvent, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Gift,
  Lock,
  Play,
  Plus,
  Stethoscope,
  Users,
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

export function WelcomeView({
  session,
  applications,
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
  onLaunchSim,
  onJumpToSection,
  onSwitchRole,
}: WelcomeViewProps) {
  const isMedico = session.role === 'medico';

  // Medico online catalog state
  const [selectedSpecialty, setSelectedSpecialty] = useState<'Tutti' | SimCaseSpecialty>('Tutti');
  const [pendingUnlockCaseId, setPendingUnlockCaseId] = useState<string | null>(null);

  // Utente 2getU state
  const [selectedCategory, setSelectedCategory] = useState<'tutti' | HealthCategory>('tutti');
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [addingOpen, setAddingOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<HealthCategory>('terapie');
  const [newDay, setNewDay] = useState<number>(4);
  const [newTime, setNewTime] = useState('09:00');
  const [newDetail, setNewDetail] = useState('');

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
      locationOrNote: 'Annotato dal paziente',
      completed: newCategory === 'terapie' ? false : undefined,
    });
    setNewTitle('');
    setNewDetail('');
    setAddingOpen(false);
    setSelectedDay(newDay);
  };

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#F4F4F5] py-12 sm:py-16">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        {/* Top bar back to portal */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E4E7] pb-5">
          <button
            type="button"
            onClick={onReturnToPortal}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#09090B] underline-offset-4 hover:underline"
          >
            <ArrowLeft className="h-4 w-4 text-[#DC2626]" />
            <span>Torna al portale 2getus</span>
          </button>

          <button
            type="button"
            onClick={onSwitchRole}
            className="text-xs font-semibold text-[#52525B] underline-offset-4 hover:text-[#09090B] hover:underline"
          >
            Testa l’altro profilo ({isMedico ? 'Utente / 2getU' : 'Medico / 2getSIM'})
          </button>
        </div>

        {/* Dedicated Welcome Workspace */}
        <div className="mt-8 border-2 border-[#09090B] bg-white p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#52525B]">
            <BrandLogo size="sm" />
            <span className="font-bold text-[#DC2626]">
              {isMedico ? 'Profilo Medico attivo' : 'Profilo Utente attivo'}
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

          <h1 className="font-display text-balance mt-4 text-4xl font-extrabold tracking-tight text-[#09090B] sm:text-5xl">
            Benvenuto, {session.name}.
          </h1>

          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#52525B]">
            {isMedico
              ? 'Il tuo accesso clinico è attivo: scegli tra tutti i casi clinici online di 2getSIM (con 1 caso di prova gratuito incluso alla registrazione) oppure accedi ai corsi 2gether.'
              : 'La tua app 2getU è attiva in area riservata. Non gestisce il percorso di cura, ma funge da caregiver virtuale e reminder personale per terapie, appuntamenti, anamnesi ed esami.'}
          </p>

          {isMedico ? (
            /* MEDICO DEDICATED WORKSPACE — ONLINE 2getSIM CATALOG + 1 FREE TRIAL CASE */
            <div className="mt-8 space-y-8">
              {/* Free Trial Credit Status Bar */}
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
                      <span className="font-bold text-white">Online · Solo Utente</span>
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
                        ? `Hai riscattato il tuo caso omaggio su "${freeTrialCaseObj.title}": puoi riaprirlo gratuitamente quando vuoi. Gli altri casi sono sbloccabili singolarmente (€ 29,00).`
                        : 'Scegli qualsiasi caso clinico dal catalogo qui sotto per provare gratuitamente 2getSIM Online in autonomia e scaricare il Report finale.'}
                    </p>
                  </div>
                </div>

                {activeSimCase ? (
                  <button
                    type="button"
                    onClick={() => onSelectActiveMedicoCase(null)}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-[4px] border border-zinc-500 px-3.5 py-2 text-xs font-bold text-white whitespace-nowrap transition-colors hover:bg-zinc-800"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Torna al catalogo</span>
                  </button>
                ) : freeTrialCaseObj ? (
                  <button
                    type="button"
                    onClick={() => onSelectActiveMedicoCase(freeTrialCaseObj.id)}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-[4px] bg-[#DC2626] px-4 py-2 text-xs font-bold text-white whitespace-nowrap transition-colors hover:bg-[#B91C1C]"
                  >
                    <Play className="h-3.5 w-3.5" />
                    <span>Riprendi {freeTrialCaseObj.code}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onClaimFreeTrialCase(SIM_CASE_CATALOG[0].id)}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-[4px] bg-[#DC2626] px-4 py-2 text-xs font-bold text-white whitespace-nowrap transition-colors hover:bg-[#B91C1C]"
                  >
                    <Gift className="h-3.5 w-3.5" />
                    <span>Prova gratis {SIM_CASE_CATALOG[0].code}</span>
                  </button>
                )}
              </div>

              {/* Active Online Simulator OR Full Filterable Catalog */}
              <AnimatePresence mode="wait" initial={false}>
                {activeSimCase ? (
                  <PanelDissolve key={`runner-${activeSimCase.id}`}>
                    <SimCaseRunner
                      simCase={activeSimCase}
                      mode="solo"
                      accessLabel={
                        freeTrialCaseId === activeSimCase.id
                          ? 'Caso clinico di prova gratuito · Accesso Solo Utente'
                          : 'Caso sbloccato · Accesso Solo Utente'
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
                        Scegli un caso clinico dal catalogo online
                      </h2>
                      <p className="mt-1 text-xs text-[#52525B]">
                        Tutti i casi includono snodi decisionali reali, parametri clinici live e
                        Report esportabile senza aiuti di regia.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-metrics border border-[#09090B] bg-white px-2.5 py-1 font-bold text-[#09090B]">
                        {freeTrialCaseId ? '0 / 1 prova residua' : '1 / 1 prova gratis pronta'}
                      </span>
                      {purchasedCaseIds.length > 0 && (
                        <span className="font-metrics border border-[#E4E4E7] bg-white px-2.5 py-1 font-semibold text-[#52525B]">
                          +{purchasedCaseIds.length} sbloccati
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Specialty Filter Bar */}
                  <div className="mt-4 flex flex-wrap items-center gap-1 rounded-[4px] border border-[#E4E4E7] bg-white p-1">
                    {SPECIALTY_FILTERS.map((spec) => {
                      const active = selectedSpecialty === spec;
                      return (
                        <button
                          key={spec}
                          type="button"
                          onClick={() => setSelectedSpecialty(spec)}
                          className={`rounded-[3px] px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                            active
                              ? 'bg-[#09090B] text-white'
                              : 'text-[#52525B] hover:text-[#09090B]'
                          }`}
                        >
                          {spec}
                        </button>
                      );
                    })}
                  </div>

                  {/* Inline Demo Unlock Confirmation (after 1st free trial is used) */}
                  {pendingUnlockCase && (
                    <div
                      role="region"
                      aria-label="Conferma sblocco caso"
                      className="mt-4 flex flex-col justify-between gap-4 border-2 border-[#DC2626] bg-white p-4 sm:flex-row sm:items-center"
                    >
                      <div>
                        <div className="text-xs font-bold text-[#DC2626]">
                          Sblocco singolo caso online (Simulazione acquisto demo)
                        </div>
                        <div className="mt-1 text-sm font-bold text-[#09090B]">
                          {pendingUnlockCase.code} · {pendingUnlockCase.title}
                        </div>
                        <p className="mt-0.5 text-xs text-[#52525B]">
                          Hai già utilizzato il tuo caso di prova gratuito ({freeTrialCaseObj?.code}
                          ). Puoi sbloccare questo caso a € {pendingUnlockCase.priceEur},00
                          (nessun addebito reale in questa bozza).
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setPendingUnlockCaseId(null)}
                          className="rounded-[4px] border border-[#E4E4E7] px-3 py-2 text-xs font-bold text-[#52525B] hover:border-[#09090B] hover:text-[#09090B]"
                        >
                          Annulla
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onUnlockPaidCase(pendingUnlockCase.id);
                            setPendingUnlockCaseId(null);
                          }}
                          className="rounded-[4px] bg-[#DC2626] px-4 py-2 text-xs font-bold text-white whitespace-nowrap hover:bg-[#B91C1C]"
                        >
                          Conferma sblocco € {pendingUnlockCase.priceEur},00
                        </button>
                      </div>
                    </div>
                  )}

                  {/* 2-Column Interactive Case Grid */}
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
                                  Prova gratuita attiva
                                </span>
                              ) : isPurchased ? (
                                <span className="inline-flex items-center gap-1 font-metrics font-bold text-[#09090B]">
                                  <Check className="h-3.5 w-3.5 text-[#DC2626]" />
                                  Sbloccato
                                </span>
                              ) : canClaimFree ? (
                                <span className="font-metrics font-bold text-[#DC2626]">
                                  {simCase.recommendedTrial ? 'Consigliato · Gratis' : 'Gratis (1/1)'}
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
                                className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#09090B] px-3.5 py-2 text-xs font-bold text-white whitespace-nowrap transition-colors hover:bg-[#27272A]"
                              >
                                <Play className="h-3.5 w-3.5 text-[#DC2626]" />
                                <span>Avvia simulatore</span>
                              </button>
                            ) : canClaimFree ? (
                              <button
                                type="button"
                                onClick={() => onClaimFreeTrialCase(simCase.id)}
                                className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#DC2626] px-3.5 py-2 text-xs font-bold text-white whitespace-nowrap transition-colors hover:bg-[#B91C1C]"
                              >
                                <Gift className="h-3.5 w-3.5" />
                                <span>Prova gratis questo caso</span>
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setPendingUnlockCaseId(simCase.id)}
                                className="inline-flex items-center gap-1.5 rounded-[4px] border-2 border-[#09090B] bg-white px-3.5 py-2 text-xs font-bold text-[#09090B] whitespace-nowrap transition-colors hover:bg-[#09090B] hover:text-white"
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

              {/* Secondary Shortcuts: Aula Live & 2gether Courses */}
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="flex flex-col justify-between border border-[#E4E4E7] bg-[#F4F4F5] p-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold text-[#09090B]">
                      <Stethoscope className="h-4 w-4 text-[#DC2626]" />
                      <BrandMark name="2getSIM" className="text-base leading-none" />
                      <span className="text-[#52525B]">· Modalità Aula live</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#52525B]">
                      Vuoi testare l’anteprima della modalità Aula con regia live, cuffie e
                      confronto tra coppie?
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onLaunchSim('aula')}
                    className="mt-4 inline-flex items-center gap-1.5 self-start text-xs font-bold text-[#09090B] underline-offset-4 hover:underline"
                  >
                    <span>Apri anteprima Aula live</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#DC2626]" />
                  </button>
                </div>

                <div className="flex flex-col justify-between border border-[#E4E4E7] bg-[#F4F4F5] p-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold text-[#09090B]">
                      <Users className="h-4 w-4 text-[#DC2626]" />
                      <BrandMark name="2gether" className="text-base leading-none" />
                      <span className="text-[#52525B]">· 2 medici per centro</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#52525B]">
                      Candida la coppia del tuo centro (Urologo + Oncologo o altra coppia
                      onco-chirurgica) ai prossimi corsi.
                    </p>
                    {applications.length > 0 && (
                      <div className="mt-2 text-[11px] font-semibold text-[#09090B]">
                        Candidature inviate in questa sessione:{' '}
                        <span className="font-metrics text-[#DC2626]">{applications.length}</span>
                      </div>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => onJumpToSection('2gether')}
                    className="mt-4 inline-flex items-center gap-1.5 self-start text-xs font-bold text-[#09090B] underline-offset-4 hover:underline"
                  >
                    <span>Vai ai corsi 2gether e candidatura</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#DC2626]" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* UTENTE DEDICATED 2getU OPERATIONAL APP (unlocked after sign-up) */
            <div className="mt-8 space-y-6">
              {/* Summary Strip */}
              <div className="grid grid-cols-1 gap-4 border-y border-[#E4E4E7] py-5 sm:grid-cols-3">
                <div>
                  <div className="text-xs text-[#52525B]">Stato caregiver virtuale</div>
                  <div className="mt-1 flex items-center gap-2 text-sm font-bold text-[#09090B]">
                    <BrandMark name="2getU" className="text-base" />
                    <span>· Attivo</span>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#52525B]">Promemoria terapie da spuntare</div>
                  <div className="font-metrics mt-1 text-lg font-semibold text-[#DC2626]">
                    {pendingTherapiesCount}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#52525B]">Prossimo appuntamento in agenda</div>
                  <div className="mt-1 text-sm font-semibold text-[#09090B]">
                    {nextAppointment
                      ? `${nextAppointment.dateLabel} · ${nextAppointment.time}`
                      : 'Nessuno in agenda'}
                  </div>
                </div>
              </div>

              {/* Full Interactive 2getU Calendar & Reminder App */}
              <div className="border-2 border-[#09090B] bg-[#F4F4F5] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E4E7] pb-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#52525B]">
                      <CalendarDays className="h-4 w-4 text-[#DC2626]" />
                      <span>Settimana 2 – 8 Dicembre · Promemoria personali</span>
                    </div>
                    <h2 className="font-display mt-1 text-2xl font-bold text-[#09090B]">
                      Calendario reminder e cartella personale
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => setAddingOpen((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#DC2626] px-3.5 py-2 text-xs font-bold text-white whitespace-nowrap transition-colors hover:bg-[#B91C1C]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>{addingOpen ? 'Chiudi inserimento' : 'Aggiungi promemoria'}</span>
                  </button>
                </div>

                {/* Quick Add Reminder Form */}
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
                        aria-label="Categoria promemoria"
                        className="rounded-[4px] border border-[#E4E4E7] bg-white px-2.5 py-2 text-xs font-medium text-[#09090B]"
                      >
                        <option value="terapie">Terapie</option>
                        <option value="appuntamenti">Appuntamenti</option>
                        <option value="esami">Esami</option>
                        <option value="anamnesi">Anamnesi</option>
                      </select>
                      <select
                        value={newDay}
                        onChange={(e) => setNewDay(Number(e.target.value))}
                        aria-label="Giorno calendario"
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
                        aria-label="Orario"
                        className="font-metrics rounded-[4px] border border-[#E4E4E7] bg-white px-2.5 py-2 text-xs text-[#09090B]"
                      />
                    </div>
                    <input
                      type="text"
                      required
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="Titolo (es. Terapia serale o ritiro esami)"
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
                        className="rounded-[4px] bg-[#09090B] px-4 py-2 text-xs font-bold text-white whitespace-nowrap hover:bg-[#27272A]"
                      >
                        Salva promemoria
                      </button>
                    </div>
                  </form>
                )}

                {/* Calendar Day Strip */}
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

                {/* Category Filter */}
                <div className="mt-5 flex flex-wrap items-center gap-1 rounded-[4px] border border-[#E4E4E7] bg-white p-1">
                  {(
                    [
                      { id: 'tutti', label: 'Tutto' },
                      { id: 'terapie', label: 'Terapie' },
                      { id: 'appuntamenti', label: 'Appuntamenti' },
                      { id: 'anamnesi', label: 'Anamnesi' },
                      { id: 'esami', label: 'Esami' },
                    ] as const
                  ).map((tab) => {
                    const active = selectedCategory === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setSelectedCategory(tab.id)}
                        className={`rounded-[3px] px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                          active
                            ? 'bg-[#09090B] text-white'
                            : 'text-[#52525B] hover:text-[#09090B]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* Entries List */}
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
                          <div className="mt-1.5 text-[11px] font-medium text-[#09090B]/75">
                            {entry.locationOrNote}
                          </div>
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
      </div>
    </main>
  );
}
