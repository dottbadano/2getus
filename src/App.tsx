import { useRef, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { ArrowRight, CalendarDays, Stethoscope, UserRound, Users } from 'lucide-react';
import {
  AuthMode,
  CourseApplication,
  DemoSession,
  HealthEntry,
  SimMode,
  UserRole,
} from './types/portal';
import { BRAND_ASSETS, INITIAL_HEALTH_ENTRIES } from './data/portalData';
import { BrandLogo, BrandMark } from './components/BrandMark';
import { Header } from './components/Header';
import { SimSection } from './components/SimSection';
import { SimRentalSection } from './components/SimRentalSection';
import { TogetherSection } from './components/TogetherSection';
import { PersonalHealthSection } from './components/PersonalHealthSection';
import { AuthModal } from './components/AuthModal';
import { WelcomeView } from './components/WelcomeView';
import { TransitionSweepBar, ViewDissolve } from './components/PageTransition';
import { ThresholdGate } from './components/ThresholdGate';

export default function App() {
  const [hasPassedThreshold, setHasPassedThreshold] = useState(false);
  const [activeView, setActiveView] = useState<'portal' | 'welcome'>('portal');
  const [transitionPulse, setTransitionPulse] = useState(0);
  const pendingScrollSectionRef = useRef<string | null>(null);
  const [session, setSession] = useState<DemoSession | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authInitialMode, setAuthInitialMode] = useState<AuthMode>('register');
  const [authInitialRole, setAuthInitialRole] = useState<UserRole>('medico');

  const [simMode, setSimMode] = useState<SimMode>('aula');
  const [applications, setApplications] = useState<CourseApplication[]>([]);
  const [healthEntries, setHealthEntries] = useState<HealthEntry[]>(INITIAL_HEALTH_ENTRIES);

  // 2getSIM Online state: 1 free trial case after Medico registration
  const [freeTrialCaseId, setFreeTrialCaseId] = useState<string | null>(null);
  const [purchasedCaseIds, setPurchasedCaseIds] = useState<string[]>([]);
  const [activeMedicoCaseId, setActiveMedicoCaseId] = useState<string | null>(null);
  const [pendingTrialCaseId, setPendingTrialCaseId] = useState<string | null>(null);

  const openAuth = (mode: AuthMode, role: UserRole = 'medico', preferredCaseId?: string) => {
    setAuthInitialMode(mode);
    setAuthInitialRole(role);
    setPendingTrialCaseId(preferredCaseId ?? null);
    setAuthModalOpen(true);
  };

  const triggerSweep = () => {
    setTransitionPulse((prev) => prev + 1);
  };

  const navigateToSection = (sectionId: string) => {
    triggerSweep();
    const scrollNow = () => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (activeView !== 'portal') {
      pendingScrollSectionRef.current = sectionId;
      setActiveView('portal');
    } else {
      scrollNow();
    }
  };

  const handleViewExitComplete = () => {
    const targetSection = pendingScrollSectionRef.current;
    if (targetSection) {
      pendingScrollSectionRef.current = null;
      window.requestAnimationFrame(() => {
        const el = document.getElementById(targetSection);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleAuthComplete = (newSession: DemoSession) => {
    triggerSweep();
    setSession(newSession);
    setHasPassedThreshold(true);
    setAuthModalOpen(false);
    if (newSession.role === 'medico' && pendingTrialCaseId) {
      setFreeTrialCaseId((prev) => prev ?? pendingTrialCaseId);
      setActiveMedicoCaseId(pendingTrialCaseId);
      setPendingTrialCaseId(null);
    } else {
      setActiveMedicoCaseId(null);
    }
    setActiveView('welcome');
  };

  const handleClaimFreeTrialCase = (caseId: string) => {
    triggerSweep();
    if (freeTrialCaseId === null) {
      setFreeTrialCaseId(caseId);
    }
    setActiveMedicoCaseId(caseId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUnlockPaidCase = (caseId: string) => {
    triggerSweep();
    setPurchasedCaseIds((prev) => (prev.includes(caseId) ? prev : [...prev, caseId]));
    setActiveMedicoCaseId(caseId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenMedicoOnlineCase = (caseId?: string) => {
    triggerSweep();
    if (caseId) {
      if (freeTrialCaseId === null) {
        setFreeTrialCaseId(caseId);
        setActiveMedicoCaseId(caseId);
      } else if (freeTrialCaseId === caseId || purchasedCaseIds.includes(caseId)) {
        setActiveMedicoCaseId(caseId);
      } else {
        setActiveMedicoCaseId(null);
      }
    } else {
      setActiveMedicoCaseId(null);
    }
    setActiveView('welcome');
  };

  const handleAddApplication = (application: CourseApplication) => {
    setApplications((prev) => [application, ...prev]);
  };

  const handleToggleTherapy = (entryId: string) => {
    setHealthEntries((prev) =>
      prev.map((entry) =>
        entry.id === entryId ? { ...entry, completed: !entry.completed } : entry
      )
    );
  };

  const handleAddHealthEntry = (entry: HealthEntry) => {
    setHealthEntries((prev) => [entry, ...prev]);
  };

  const handleLaunchSimFromWelcome = (mode: SimMode) => {
    setSimMode(mode);
    navigateToSection('2getsim');
  };

  const handleSwitchRole = () => {
    const nextRole: UserRole = session?.role === 'medico' ? 'utente' : 'medico';
    openAuth('register', nextRole);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-white text-[#09090B]">
        {/* Prima schermata cinematografica ("La Soglia") con serratura a punto interrogativo e login diretto */}
        {!hasPassedThreshold && !session && (
          <ThresholdGate
            onEnterPortal={() => {
              setHasPassedThreshold(true);
              window.scrollTo({ top: 0, behavior: 'auto' });
            }}
            onOpenDirectLogin={() => openAuth('login', 'medico')}
          />
        )}

        <Header
          session={session}
          activeView={activeView}
          onNavigateSection={navigateToSection}
          onOpenAuth={openAuth}
          onOpenWelcome={() => {
            triggerSweep();
            setActiveView('welcome');
          }}
          onReturnToPortal={() => {
            if (activeView !== 'portal') triggerSweep();
            setActiveView('portal');
          }}
          onLogout={() => {
            triggerSweep();
            setSession(null);
            setFreeTrialCaseId(null);
            setPurchasedCaseIds([]);
            setActiveMedicoCaseId(null);
            setPendingTrialCaseId(null);
            setActiveView('portal');
            setHasPassedThreshold(false);
          }}
        />

        <TransitionSweepBar pulseKey={transitionPulse} />

        <AnimatePresence mode="wait" initial={false} onExitComplete={handleViewExitComplete}>
          {activeView === 'welcome' && session ? (
            <ViewDissolve key={`welcome-${session.role}`}>
              <WelcomeView
                session={session}
                applications={applications}
                healthEntries={healthEntries}
                freeTrialCaseId={freeTrialCaseId}
                purchasedCaseIds={purchasedCaseIds}
                activeMedicoCaseId={activeMedicoCaseId}
                onClaimFreeTrialCase={handleClaimFreeTrialCase}
                onUnlockPaidCase={handleUnlockPaidCase}
                onSelectActiveMedicoCase={(caseId) => {
                  triggerSweep();
                  setActiveMedicoCaseId(caseId);
                }}
                onToggleTherapy={handleToggleTherapy}
                onAddHealthEntry={handleAddHealthEntry}
                onReturnToPortal={() => {
                  triggerSweep();
                  setActiveView('portal');
                }}
                onLaunchSim={handleLaunchSimFromWelcome}
                onJumpToSection={navigateToSection}
                onSwitchRole={handleSwitchRole}
              />
            </ViewDissolve>
          ) : (
            <ViewDissolve key="portal">
              <main>
                {/* SCIENTIFIC-ROCK HERO STAGE */}
                <section className="bg-[#09090B] text-white">
                  <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-5 py-14 sm:px-8 sm:py-18 lg:grid-cols-12">
                    {/* Left: Bold scientific-rock manifesto */}
                    <div className="lg:col-span-6">
                      <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-zinc-300">
                        <BrandLogo size="sm" className="border border-zinc-700" />
                        <span className="font-metrics text-[#DC2626]">2getus.com</span>
                        <span aria-hidden="true">·</span>
                        <span>Ecosistema oncologico multidisciplinare</span>
                      </div>

                      <h1
                        className="font-display text-balance mt-5 font-extrabold tracking-tight text-white"
                        style={{
                          fontSize: 'clamp(2.5rem, 4.8vw, 4.25rem)',
                          lineHeight: 1.02,
                        }}
                      >
                        Scienza clinica condivisa. Oltre il solo DMT.
                      </h1>

                      <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
                        <BrandMark name="2getus" inverted className="text-xl" /> è l’hub che mette
                        fianco a fianco{' '}
                        <strong className="text-white">Chirurgo Oncologo e Oncologo Medico</strong>{' '}
                        nelle diverse aree cliniche (dall’uro-oncologia alla gineco-oncologia, fino
                        all’ambito toraco-polmonare e gastro-intestinale): simulazioni decisionali{' '}
                        <BrandMark name="2getSIM" inverted className="text-xl" />, corsi{' '}
                        <BrandMark name="2gether" inverted className="text-xl" /> da 2 medici per
                        centro e il caregiver virtuale{' '}
                        <BrandMark name="2getU" inverted className="text-xl" />.
                      </p>

                      {/* Primary Hero Actions */}
                      <div className="mt-8 flex flex-wrap items-center gap-3.5">
                        <button
                          type="button"
                          onClick={() => navigateToSection('2getsim')}
                          className="inline-flex items-center gap-2 rounded-[4px] bg-[#DC2626] px-5 py-3 text-sm font-bold text-white whitespace-nowrap transition-colors hover:bg-[#B91C1C]"
                        >
                          <span>Prova lo snodo 2getSIM</span>
                          <ArrowRight className="h-4 w-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() => navigateToSection('2gether')}
                          className="inline-flex items-center gap-2 rounded-[4px] border border-zinc-600 px-5 py-3 text-sm font-bold text-white whitespace-nowrap transition-colors hover:border-white hover:bg-zinc-900"
                        >
                          <span>Candida 2 medici ai corsi</span>
                        </button>
                      </div>

                      {/* Ecosystem concise summary strip */}
                      <div className="mt-10 grid grid-cols-3 gap-4 border-t border-zinc-800 pt-6">
                        <div>
                          <div className="text-base">
                            <BrandMark name="2getSIM" inverted />
                          </div>
                          <div className="mt-1 text-xs leading-snug text-zinc-400">
                            Simulatore aula live e Solo Utente
                          </div>
                        </div>
                        <div>
                          <div className="text-base">
                            <BrandMark name="2gether" inverted />
                          </div>
                          <div className="mt-1 text-xs leading-snug text-zinc-400">
                            Corsi · 2 medici per centro
                          </div>
                        </div>
                        <div>
                          <div className="text-base">
                            <BrandMark name="2getU" inverted />
                          </div>
                          <div className="mt-1 text-xs leading-snug text-zinc-400">
                            Caregiver virtuale e reminder
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right: Official 2getus.com mascot rock artwork */}
                    <div className="lg:col-span-6">
                      <div className="overflow-hidden border border-zinc-800 bg-black shadow-2xl">
                        <img
                          src={BRAND_ASSETS.heroMascots}
                          alt="Mascotte ufficiali 2getus.com con il simbolo rosso e bianco"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
                        <span>Due barre, due specialisti sullo stesso piano operativo.</span>
                        <span className="font-metrics text-[#DC2626]">Chirurgo + Oncologo</span>
                      </div>
                    </div>
                  </div>
                </section>

                {/* IMMEDIATE DUAL PATHWAY BAND */}
                <section className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 sm:py-16">
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {/* Pathway 1: Medico / Centri Clinici */}
                    <div className="flex flex-col justify-between border-2 border-[#09090B] bg-white p-6 sm:p-8">
                      <div>
                        <div className="flex items-center justify-between gap-3 text-xs">
                          <span className="font-metrics font-bold text-[#DC2626]">
                            01. Percorso Medico
                          </span>
                          <Stethoscope className="h-4 w-4 text-[#09090B]" />
                        </div>
                        <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#09090B]">
                          Medici e Centri Clinici
                        </h2>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                          Accedi al simulatore{' '}
                          <BrandMark name="2getSIM" className="text-base" />, candida la coppia di{' '}
                          <strong className="text-[#09090B]">2 medici</strong> del tuo centro
                          (Chirurgo Oncologo e Oncologo Medico nelle diverse branche:
                          uro-oncologia, gineco-oncologia, toraco-polmonare, gastro-intestinale) ai
                          corsi <BrandMark name="2gether" className="text-base" /> e consulta i
                          materiali clinici.
                        </p>

                        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#E4E4E7] pt-4 text-xs text-[#52525B]">
                          <button
                            type="button"
                            onClick={() => navigateToSection('2getsim')}
                            className="inline-flex items-center gap-1 font-bold text-[#09090B] underline-offset-4 hover:underline"
                          >
                            <span>Esplora 2getSIM</span>
                            <ArrowRight className="h-3.5 w-3.5 text-[#DC2626]" />
                          </button>
                          <span aria-hidden="true">·</span>
                          <button
                            type="button"
                            onClick={() => navigateToSection('2gether')}
                            className="inline-flex items-center gap-1 font-bold text-[#09090B] underline-offset-4 hover:underline"
                          >
                            <Users className="h-3.5 w-3.5 text-[#DC2626]" />
                            <span>Candida 2 medici ai corsi 2gether</span>
                          </button>
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => openAuth('register', 'medico')}
                          className="inline-flex items-center gap-2 rounded-[4px] bg-[#DC2626] px-4 py-2.5 text-xs font-bold text-white whitespace-nowrap transition-colors hover:bg-[#B91C1C]"
                        >
                          <span>Registrati come Medico</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openAuth('login', 'medico')}
                          className="rounded-[4px] border-2 border-[#09090B] px-4 py-2.5 text-xs font-bold text-[#09090B] whitespace-nowrap transition-colors hover:bg-[#09090B] hover:text-white"
                        >
                          Accedi Medico
                        </button>
                      </div>
                    </div>

                    {/* Pathway 2: Utente (2getU) */}
                    <div className="flex flex-col justify-between border-2 border-[#E4E4E7] bg-[#F4F4F5] p-6 sm:p-8">
                      <div>
                        <div className="flex items-center justify-between gap-3 text-xs">
                          <span className="font-metrics font-bold text-[#09090B]">
                            02. Percorso Utente
                          </span>
                          <UserRound className="h-4 w-4 text-[#DC2626]" />
                        </div>
                        <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#09090B]">
                          Caregiver virtuale — <BrandMark name="2getU" className="text-3xl" />
                        </h2>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                          Uno spazio dedicato alla persona che non gestisce il percorso di cura, ma
                          funge da reminder e caregiver virtuale: consultabile e utilizzabile solo
                          dopo iscrizione come Utente.
                        </p>

                        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#E4E4E7] pt-4 text-xs text-[#52525B]">
                          <button
                            type="button"
                            onClick={() => navigateToSection('2getu')}
                            className="inline-flex items-center gap-1 font-bold text-[#09090B] underline-offset-4 hover:underline"
                          >
                            <CalendarDays className="h-3.5 w-3.5 text-[#DC2626]" />
                            <span>Scopri come funziona 2getU</span>
                          </button>
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => openAuth('register', 'utente')}
                          className="inline-flex items-center gap-2 rounded-[4px] bg-[#09090B] px-4 py-2.5 text-xs font-bold text-white whitespace-nowrap transition-colors hover:bg-[#27272A]"
                        >
                          <span>Registrati come Utente</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openAuth('login', 'utente')}
                          className="rounded-[4px] border-2 border-[#09090B] bg-white px-4 py-2.5 text-xs font-bold text-[#09090B] whitespace-nowrap transition-colors hover:bg-[#09090B] hover:text-white"
                        >
                          Accedi Utente
                        </button>
                      </div>
                    </div>
                  </div>
                </section>

                {/* 3. 2getSIM SHOWCASE & ONLINE CATALOG WITH 1 FREE CASE */}
                <SimSection
                  externalMode={simMode}
                  onModeChange={setSimMode}
                  isMedicoAuthenticated={session?.role === 'medico'}
                  freeTrialCaseId={freeTrialCaseId}
                  purchasedCaseIds={purchasedCaseIds}
                  onRequestMedicoRegister={(preferredCaseId) =>
                    openAuth('register', 'medico', preferredCaseId)
                  }
                  onRequestMedicoLogin={() => openAuth('login', 'medico')}
                  onOpenMedicoOnlineCase={handleOpenMedicoOnlineCase}
                />

                {/* 3B. USA 2GETSIM LIVE — THIRD-PARTY EVENT RENTAL & LICENSING */}
                <SimRentalSection />

                {/* 4. 2gether MULTIDISCIPLINARY COURSES (2 PHYSICIANS PER CENTER) */}
                <TogetherSection
                  applications={applications}
                  onAddApplication={handleAddApplication}
                />

                {/* 5. 2getU READ-ONLY OVERVIEW (APP USABLE ONLY AFTER UTENTE SIGN-UP) */}
                <PersonalHealthSection
                  isUserAuthenticated={session?.role === 'utente'}
                  onOpenUserRegister={() => openAuth('register', 'utente')}
                  onOpenUserLogin={() => openAuth('login', 'utente')}
                  onOpenUserApp={() => {
                    triggerSweep();
                    setActiveView('welcome');
                  }}
                />
              </main>
            </ViewDissolve>
          )}
        </AnimatePresence>

        {/* Essential Rock-Clean Footer */}
        <footer className="border-t-2 border-[#09090B] bg-[#09090B] py-10 text-white">
          <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center">
            <div className="flex items-center gap-3">
              <BrandLogo size="md" className="border border-zinc-800" />
              <div>
                <BrandMark name="2getus" inverted className="text-xl leading-none" />
                <p className="mt-1 text-xs text-zinc-400">
                  2getus.com · Ecosistema oncologico multidisciplinare e percorsi condivisi
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs text-zinc-400">
              <button
                type="button"
                onClick={() => navigateToSection('2getsim')}
                className="text-sm whitespace-nowrap hover:underline"
              >
                <BrandMark name="2getSIM" inverted />
              </button>
              <button
                type="button"
                onClick={() => navigateToSection('usa-2getsim-live')}
                className="inline-flex items-baseline gap-1 text-sm font-bold text-white whitespace-nowrap hover:underline"
              >
                <span>Usa</span>
                <BrandMark name="2getsim" inverted />
                <span>Live</span>
              </button>
              <button
                type="button"
                onClick={() => navigateToSection('2gether')}
                className="text-sm whitespace-nowrap hover:underline"
              >
                <BrandMark name="2gether" inverted />
              </button>
              <button
                type="button"
                onClick={() => navigateToSection('2getu')}
                className="text-sm whitespace-nowrap hover:underline"
              >
                <BrandMark name="2getU" inverted />
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => openAuth('register', 'medico')}
                className="font-bold text-white whitespace-nowrap hover:underline"
              >
                Accesso Medico
              </button>
              <button
                type="button"
                onClick={() => openAuth('register', 'utente')}
                className="font-bold text-white whitespace-nowrap hover:underline"
              >
                Accesso Utente
              </button>
            </div>
          </div>
        </footer>

        <AuthModal
          open={authModalOpen}
          initialMode={authInitialMode}
          initialRole={authInitialRole}
          onClose={() => setAuthModalOpen(false)}
          onComplete={handleAuthComplete}
        />
      </div>
    </MotionConfig>
  );
}
