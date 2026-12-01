import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Clock,
  Gift,
  Headphones,
  Lock,
  Play,
  Users,
} from 'lucide-react';
import { AulaFormat, SimCaseSpecialty, SimMode } from '../types/portal';
import { BRAND_ASSETS, SIM_CASE_CATALOG } from '../data/portalData';
import { BrandMark } from './BrandMark';
import { SimCaseRunner } from './SimCaseRunner';
import { PanelDissolve } from './PageTransition';

interface SimSectionProps {
  externalMode?: SimMode;
  onModeChange?: (mode: SimMode) => void;
  isMedicoAuthenticated: boolean;
  freeTrialCaseId: string | null;
  purchasedCaseIds: string[];
  onRequestMedicoRegister: (preferredCaseId?: string) => void;
  onRequestMedicoLogin: () => void;
  onOpenMedicoOnlineCase: (caseId?: string) => void;
}

const SPECIALTY_FILTERS: readonly ('Tutti' | SimCaseSpecialty)[] = [
  'Tutti',
  'Uro-oncologia',
  'Gineco-oncologia',
  'Toraco-polmonare',
  'Gastro-intestinale',
];

export function SimSection({
  externalMode,
  onModeChange,
  isMedicoAuthenticated,
  freeTrialCaseId,
  purchasedCaseIds,
  onRequestMedicoRegister,
  onRequestMedicoLogin,
  onOpenMedicoOnlineCase,
}: SimSectionProps) {
  const [internalMode, setInternalMode] = useState<SimMode>('aula');
  const [aulaFormat, setAulaFormat] = useState<AulaFormat>('coppie');
  const [audioEnabled, setAudioEnabled] = useState<boolean>(true);
  const [selectedSpecialty, setSelectedSpecialty] = useState<'Tutti' | SimCaseSpecialty>('Tutti');

  const mode = externalMode ?? internalMode;
  const setMode = (next: SimMode) => {
    setInternalMode(next);
    onModeChange?.(next);
  };

  const filteredCases =
    selectedSpecialty === 'Tutti'
      ? SIM_CASE_CATALOG
      : SIM_CASE_CATALOG.filter((item) => item.specialty === selectedSpecialty);

  const defaultAulaCase = SIM_CASE_CATALOG[0];

  return (
    <section id="2getsim" className="border-t-2 border-[#09090B] bg-[#F4F4F5] py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Section Heading with official 2getSIM app icon + Mode Switcher */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex max-w-2xl items-start gap-5">
            <img
              src={BRAND_ASSETS.simAppIcon}
              alt="Icona ufficiale app 2getSIM"
              referrerPolicy="no-referrer"
              className="h-20 w-20 shrink-0 rounded-2xl border-2 border-[#09090B] object-cover shadow-md sm:h-24 sm:w-24"
            />
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#52525B]">
                <BrandMark name="2getSIM" className="text-lg leading-none" />
                <span aria-hidden="true">·</span>
                <span>Simulatore clinico decisionale</span>
              </div>
              <h2 className="font-display text-balance mt-2 text-3xl font-extrabold tracking-tight text-[#09090B] sm:text-5xl">
                Decisioni cliniche live, senza rete di sicurezza.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#52525B] sm:text-base">
                Due modalità reali: in aula con regia e cuffie durante i corsi oppure online
                scegliendo tra tutti i casi clinici, con{' '}
                <strong className="text-[#09090B]">1 caso di prova gratuito dopo l’iscrizione</strong>
                .
              </p>
            </div>
          </div>

          {/* Mode Segmented Control */}
          <div
            role="tablist"
            aria-label="Modalità 2getSIM"
            className="inline-grid grid-cols-2 gap-1 self-start rounded-[4px] border-2 border-[#09090B] bg-white p-1 lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'aula'}
              onClick={() => setMode('aula')}
              className={`rounded-[3px] px-4 py-2 text-xs font-bold whitespace-nowrap transition-colors ${
                mode === 'aula'
                  ? 'bg-[#09090B] text-white'
                  : 'text-[#52525B] hover:text-[#09090B]'
              }`}
            >
              Aula / Evento live
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'solo'}
              onClick={() => setMode('solo')}
              className={`rounded-[3px] px-4 py-2 text-xs font-bold whitespace-nowrap transition-colors ${
                mode === 'solo'
                  ? 'bg-[#DC2626] text-white'
                  : 'text-[#52525B] hover:text-[#09090B]'
              }`}
            >
              Online · Catalogo Casi
            </button>
          </div>
        </div>

        {/* Two Souls Architectural Split */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Mode Specification */}
          <div className="flex flex-col justify-between border-2 border-[#09090B] bg-[#09090B] p-6 text-white sm:p-8 lg:col-span-5">
            <AnimatePresence mode="wait" initial={false}>
              {mode === 'aula' ? (
                <PanelDissolve key="sim-spec-aula" className="flex h-full flex-col justify-between space-y-6">
                <div className="space-y-5">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                        Modalità Aula / Evento live
                      </h3>
                      <span className="font-metrics text-xs font-semibold text-[#DC2626]">
                        Regia attiva
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                      Progettata per i corsi dal vivo. La regia scandisce gli snodi decisionali,
                      gestisce l’audio in cuffia ed esporta i report di sessione.
                    </p>
                  </div>

                  {/* Live Regia Controls */}
                  <div className="space-y-4 border-t border-zinc-800 pt-5">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold text-white">
                        <Users className="h-3.5 w-3.5 text-[#DC2626]" />
                        <span>Assetto partecipanti in aula</span>
                      </div>
                      <div className="mt-2.5 grid grid-cols-3 gap-2">
                        {(
                          [
                            { id: 'singolo', label: 'Singolo', sub: 'Con aiuti' },
                            { id: 'coppie', label: 'A Coppie', sub: 'Uro + Onc' },
                            { id: 'squadra', label: 'A Squadra', sub: 'Lavoro in team' },
                          ] as const
                        ).map((item) => {
                          const active = aulaFormat === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setAulaFormat(item.id)}
                              className={`rounded-[4px] border px-2.5 py-2 text-left transition-colors ${
                                active
                                  ? 'border-[#DC2626] bg-[#DC2626] text-white'
                                  : 'border-zinc-700 bg-zinc-900 text-zinc-200 hover:border-zinc-500'
                              }`}
                            >
                              <div className="text-xs font-bold whitespace-nowrap">
                                {item.label}
                              </div>
                              <div
                                className={`mt-0.5 text-[11px] whitespace-nowrap ${
                                  active ? 'text-white/90' : 'text-zinc-400'
                                }`}
                              >
                                {item.sub}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Audio in cuffia */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800 pt-4">
                      <div className="flex items-center gap-2 text-xs text-zinc-100">
                        <Headphones className="h-4 w-4 text-[#DC2626]" />
                        <span className="font-medium">Audio in cuffia sincronizzato</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setAudioEnabled((prev) => !prev)}
                        className={`rounded-[4px] border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                          audioEnabled
                            ? 'border-white bg-white text-[#09090B]'
                            : 'border-zinc-700 bg-zinc-900 text-zinc-400'
                        }`}
                      >
                        {audioEnabled ? 'Canale attivo' : 'Canale silenziato'}
                      </button>
                    </div>

                    <ul className="space-y-1.5 border-t border-zinc-800 pt-4 text-xs text-zinc-300">
                      <li>· Regia centrale con sblocco sincrono degli snodi clinici</li>
                      <li>· Confronto immediato tra le scelte delle coppie in aula</li>
                      <li>· Report aggregati di sessione ed esportazioni dati</li>
                    </ul>
                  </div>
                </div>

                {/* Sequenza operativa in aula */}
                <div className="border border-zinc-800 bg-zinc-950 p-4">
                  <div className="text-xs font-semibold text-white">
                    Sequenza operativa in aula
                  </div>
                  <ol className="mt-3 grid grid-cols-3 gap-2.5 text-xs">
                    <li className="border border-zinc-800 bg-zinc-900 p-2.5">
                      <span className="font-metrics font-semibold text-[#DC2626]">01</span>
                      <div className="mt-1 font-semibold text-white">Regia</div>
                      <div className="mt-0.5 text-[11px] text-zinc-400">Sblocco snodi</div>
                    </li>
                    <li className="border border-zinc-800 bg-zinc-900 p-2.5">
                      <span className="font-metrics font-semibold text-[#DC2626]">02</span>
                      <div className="mt-1 font-semibold text-white">Cuffie</div>
                      <div className="mt-0.5 text-[11px] text-zinc-400">Scelta live</div>
                    </li>
                    <li className="border border-zinc-800 bg-zinc-900 p-2.5">
                      <span className="font-metrics font-semibold text-[#DC2626]">03</span>
                      <div className="mt-1 font-semibold text-white">Report</div>
                      <div className="mt-0.5 text-[11px] text-zinc-400">Export aula</div>
                    </li>
                  </ol>
                </div>
                </PanelDissolve>
              ) : (
                <PanelDissolve key="sim-spec-solo" className="flex h-full flex-col justify-between space-y-6">
                <div className="space-y-5">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                        Modalità Online “Solo Utente”
                      </h3>
                      <span className="font-metrics text-xs font-semibold text-[#DC2626]">
                        1 caso gratis
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                      Scegli tra tutti i casi clinici oncologici del catalogo e affronta gli snodi
                      in completa autonomia, senza aiuti di regia, fino al Report finale scaricabile.
                    </p>
                  </div>

                  {/* Highlighted 1 Free Trial Callout */}
                  <div className="border-2 border-[#DC2626] bg-zinc-950 p-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#DC2626]">
                      <Gift className="h-4 w-4 shrink-0" />
                      <span>1 caso clinico di prova gratuito dopo l’iscrizione</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                      Appena ti iscrivi come Medico ricevi subito{' '}
                      <strong className="text-white">1 credito omaggio</strong> per provare l’app su
                      un caso a tua scelta dall’intero catalogo. I casi successivi si sbloccano
                      singolarmente.
                    </p>
                  </div>

                  <dl className="divide-y divide-zinc-800 border-y border-zinc-800 text-sm">
                    <div className="flex items-center justify-between py-3">
                      <dt className="text-zinc-400">Catalogo online</dt>
                      <dd className="font-metrics font-semibold text-white">
                        {SIM_CASE_CATALOG.length} casi multidisciplinari
                      </dd>
                    </div>
                    <div className="flex items-center justify-between py-3">
                      <dt className="text-zinc-400">1° caso dopo iscrizione</dt>
                      <dd className="font-bold text-[#DC2626]">Gratuito (prova app)</dd>
                    </div>
                    <div className="flex items-center justify-between py-3">
                      <dt className="text-zinc-400">Aiuti di regia</dt>
                      <dd className="font-semibold text-white">Disattivati · Autonomo 24/7</dd>
                    </div>
                    <div className="flex items-center justify-between py-3">
                      <dt className="text-zinc-400">Casi successivi (demo)</dt>
                      <dd className="font-metrics font-semibold text-white">€ 29,00 / caso</dd>
                    </div>
                  </dl>
                </div>

                <div className="space-y-3">
                  {isMedicoAuthenticated ? (
                    <button
                      type="button"
                      onClick={() => onOpenMedicoOnlineCase()}
                      className="flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#DC2626] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#B91C1C]"
                    >
                      <Play className="h-4 w-4" />
                      <span>
                        {freeTrialCaseId
                          ? 'Apri libreria 2getSIM Online in Area Medico'
                          : 'Usa subito il tuo caso gratuito in Area Medico'}
                      </span>
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => onRequestMedicoRegister()}
                        className="flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#DC2626] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#B91C1C]"
                      >
                        <span>Registrati gratis e prova 1 caso</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={onRequestMedicoLogin}
                        className="w-full rounded-[4px] border border-zinc-600 px-4 py-2.5 text-xs font-bold text-zinc-200 transition-colors hover:border-white hover:text-white"
                      >
                        Sei già iscritto? Accedi come Medico
                      </button>
                    </>
                  )}
                </div>
                </PanelDissolve>
              )}
            </AnimatePresence>
          </div>

          {/* Right: Either Live Aula Simulation Runner OR Interactive Full Online Case Catalog */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait" initial={false}>
              {mode === 'aula' ? (
                <PanelDissolve key="sim-stage-aula">
                  <SimCaseRunner simCase={defaultAulaCase} mode="aula" aulaFormat={aulaFormat} />
                </PanelDissolve>
              ) : (
                <PanelDissolve key="sim-stage-solo">
                  <div className="border-2 border-[#09090B] bg-white p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E4E4E7] pb-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#52525B]">
                      <span className="font-metrics font-bold text-[#DC2626]">
                        CATALOGO ONLINE
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Scegli tra tutti i casi clinici</span>
                    </div>
                    <h3 className="font-display mt-1.5 text-2xl font-extrabold tracking-tight text-[#09090B]">
                      Libreria casi <BrandMark name="2getSIM" className="text-2xl" /> Solo Utente
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
                      {isMedicoAuthenticated
                        ? freeTrialCaseId
                          ? 'Il tuo caso di prova gratuito è attivo: puoi riaprirlo sempre oppure sbloccare altri casi in Area Medico.'
                          : 'Hai 1 caso clinico gratuito pronto: seleziona qualsiasi caso qui sotto per avviare subito la simulazione.'
                        : 'Esplora l’intero catalogo multidisciplinare. Iscriviti come Medico per sbloccare gratuitamente 1 caso a scelta e testare l’app.'}
                    </p>
                  </div>

                  <span className="font-metrics shrink-0 border border-[#09090B] bg-[#F4F4F5] px-2.5 py-1 text-xs font-bold text-[#09090B]">
                    {filteredCases.length} / {SIM_CASE_CATALOG.length} casi
                  </span>
                </div>

                {/* Specialty Filter Tabs */}
                <div className="mt-4 flex flex-wrap items-center gap-1 rounded-[4px] border border-[#E4E4E7] bg-[#F4F4F5] p-1">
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

                {/* Catalog Cases List */}
                <div className="mt-4 divide-y divide-[#E4E4E7] border border-[#E4E4E7]">
                  {filteredCases.map((simCase) => {
                    const isActiveTrial = freeTrialCaseId === simCase.id;
                    const isPurchased = purchasedCaseIds.includes(simCase.id);
                    const hasUnusedTrial = isMedicoAuthenticated && freeTrialCaseId === null;

                    return (
                      <div
                        key={simCase.id}
                        className={`flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center ${
                          simCase.recommendedTrial ? 'bg-[#F4F4F5]/60' : 'bg-white'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#52525B]">
                            <span className="font-metrics font-bold text-[#DC2626]">
                              {simCase.code}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold text-[#09090B]">{simCase.specialty}</span>
                            <span aria-hidden="true">·</span>
                            <span>{simCase.pairLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 font-metrics">
                              <Clock className="h-3 w-3" />
                              {simCase.durationMin} min
                            </span>
                          </div>

                          <h4 className="mt-1 text-sm font-bold leading-snug text-[#09090B]">
                            {simCase.title}
                          </h4>

                          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#52525B]">
                            {simCase.patientSummary}
                          </p>
                        </div>

                        <div className="flex shrink-0 flex-col items-start gap-1.5 sm:items-end">
                          {isMedicoAuthenticated ? (
                            isActiveTrial ? (
                              <button
                                type="button"
                                onClick={() => onOpenMedicoOnlineCase(simCase.id)}
                                className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#09090B] px-3.5 py-2 text-xs font-bold text-white whitespace-nowrap transition-colors hover:bg-[#27272A]"
                              >
                                <Play className="h-3.5 w-3.5 text-[#DC2626]" />
                                <span>Apri prova gratis</span>
                              </button>
                            ) : isPurchased ? (
                              <button
                                type="button"
                                onClick={() => onOpenMedicoOnlineCase(simCase.id)}
                                className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#09090B] px-3.5 py-2 text-xs font-bold text-white whitespace-nowrap transition-colors hover:bg-[#27272A]"
                              >
                                <Play className="h-3.5 w-3.5" />
                                <span>Avvia caso</span>
                              </button>
                            ) : hasUnusedTrial ? (
                              <button
                                type="button"
                                onClick={() => onOpenMedicoOnlineCase(simCase.id)}
                                className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#DC2626] px-3.5 py-2 text-xs font-bold text-white whitespace-nowrap transition-colors hover:bg-[#B91C1C]"
                              >
                                <Gift className="h-3.5 w-3.5" />
                                <span>Prova gratis (1/1)</span>
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => onOpenMedicoOnlineCase(simCase.id)}
                                className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#09090B] bg-white px-3.5 py-2 text-xs font-bold text-[#09090B] whitespace-nowrap transition-colors hover:bg-[#09090B] hover:text-white"
                              >
                                <Lock className="h-3.5 w-3.5 text-[#DC2626]" />
                                <span>Sblocca · € {simCase.priceEur}</span>
                              </button>
                            )
                          ) : (
                            <button
                              type="button"
                              onClick={() => onRequestMedicoRegister(simCase.id)}
                              className="group inline-flex items-center gap-1.5 rounded-[4px] border-2 border-[#09090B] bg-white px-3.5 py-2 text-xs font-bold text-[#09090B] whitespace-nowrap transition-colors hover:border-[#DC2626] hover:bg-[#DC2626] hover:text-white"
                            >
                              <Gift className="h-3.5 w-3.5 text-[#DC2626] transition-colors group-hover:text-white" />
                              <span>Prova gratis · Iscriviti</span>
                            </button>
                          )}

                          {simCase.recommendedTrial && !isActiveTrial && (
                            <span className="font-metrics text-[10px] font-bold text-[#DC2626]">
                              Consigliato per la 1ª prova
                            </span>
                          )}
                          {isActiveTrial && (
                            <span className="font-metrics text-[10px] font-bold text-[#DC2626]">
                              Tuo caso gratuito attivo
                            </span>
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
        </div>
      </div>
    </section>
  );
}
