import { ArrowRight, CalendarDays, Lock, ShieldCheck } from 'lucide-react';
import { BrandLogo, BrandMark } from './BrandMark';

interface PersonalHealthSectionProps {
  isUserAuthenticated: boolean;
  onOpenUserRegister: () => void;
  onOpenUserLogin: () => void;
  onOpenUserApp: () => void;
}

const STATIC_PREVIEW_ITEMS = [
  {
    category: 'Terapie',
    time: '08:00',
    title: 'Promemoria terapia domiciliare',
    note: 'Avviso giornaliero e spunta di avvenuta assunzione',
  },
  {
    category: 'Appuntamenti',
    time: '11:00',
    title: 'Visita specialistica programmata',
    note: 'Data, orario e luogo annotati nel calendario personale',
  },
  {
    category: 'Esami',
    time: '07:45',
    title: 'Prelievo ematico e controlli diagnostici',
    note: 'Promemoria preparazione e documenti da portare',
  },
  {
    category: 'Anamnesi',
    time: 'Archivio',
    title: 'Note personali, allergie e terapie in corso',
    note: 'Riepilogo ordinato sempre consultabile dal paziente',
  },
] as const;

export function PersonalHealthSection({
  isUserAuthenticated,
  onOpenUserRegister,
  onOpenUserLogin,
  onOpenUserApp,
}: PersonalHealthSectionProps) {
  return (
    <section id="2getu" className="border-t-2 border-[#09090B] bg-[#F4F4F5] py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Clear perimeter framing */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E4E7] pb-6">
          <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#52525B]">
            <BrandLogo size="sm" />
            <BrandMark name="2getU" className="text-lg leading-none" />
            <span aria-hidden="true">·</span>
            <span>Reminder personale e caregiver virtuale</span>
            <span aria-hidden="true">·</span>
            <span>Non gestisce il percorso di cura</span>
          </div>

          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#09090B]">
            <ShieldCheck className="h-4 w-4 text-[#DC2626]" />
            <span>Accessibile solo tramite account Utente</span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left column: Clear patient narrative + Cosa fa / Cosa non fa */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <h2 className="font-display text-balance text-3xl font-extrabold tracking-tight text-[#09090B] sm:text-5xl">
                Un caregiver virtuale per ricordare terapie, visite ed esami.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#52525B]">
                <BrandMark name="2getU" className="font-bold" /> non gestisce il percorso di cura e
                non sostituisce i medici: è un reminder personale e un caregiver virtuale pensato
                per aiutare il paziente a tenere in ordine promemoria di terapie, appuntamenti,
                anamnesi ed esami, in un perimetro separato dagli ambienti clinici.
              </p>
            </div>

            <div className="border-2 border-[#09090B] bg-white p-5">
              <div className="border-b border-[#E4E4E7] pb-3 text-xs font-bold text-[#09090B]">
                Perimetro chiaro di <BrandMark name="2getU" className="text-sm" />
              </div>
              <div className="mt-4 space-y-4 text-xs leading-relaxed">
                <div>
                  <div className="font-bold text-[#09090B]">Cosa fa</div>
                  <p className="mt-1 text-[#52525B]">
                    Offre un caregiver virtuale e un calendario reminder per annotare terapie,
                    appuntamenti, anamnesi ed esami in completa autonomia.
                  </p>
                </div>
                <div className="border-t border-[#E4E4E7] pt-3">
                  <div className="font-bold text-[#DC2626]">Cosa non fa</div>
                  <p className="mt-1 text-[#52525B]">
                    Non gestisce il percorso di cura, non fornisce indicazioni cliniche e non
                    sostituisce il confronto diretto con oncologo o chirurgo.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Read-only presentation & access gate */}
          <div className="border-2 border-[#09090B] bg-white p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E4E4E7] pb-5">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#52525B]">
                  <CalendarDays className="h-4 w-4 text-[#DC2626]" />
                  <span>Panoramica dell’app · Uso riservato agli iscritti</span>
                </div>
                <h3 className="font-display mt-1 text-2xl font-bold text-[#09090B]">
                  Cosa trovi dentro <BrandMark name="2getU" /> dopo l’iscrizione
                </h3>
              </div>

              <span className="inline-flex items-center gap-1.5 border border-[#09090B] bg-[#F4F4F5] px-3 py-1.5 text-xs font-bold text-[#09090B] whitespace-nowrap">
                <Lock className="h-3.5 w-3.5 text-[#DC2626]" />
                <span>{isUserAuthenticated ? 'Account Utente attivo' : 'Accesso riservato'}</span>
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#52525B]">
              L’applicazione <BrandMark name="2getU" className="font-bold" /> non è utilizzabile
              dalla pagina pubblica del portale: per tutelare la riservatezza dei promemoria
              personali è consultabile e operativa esclusivamente all’interno della propria area
              riservata dopo la registrazione come Utente.
            </p>

            {/* Static illustrative overview */}
            <div
              aria-label="Panoramica illustrativa delle sezioni di 2getU"
              className="mt-6 divide-y divide-[#E4E4E7] border border-[#E4E4E7] bg-[#F4F4F5]/70"
            >
              {STATIC_PREVIEW_ITEMS.map((item) => (
                <div
                  key={item.category}
                  className="flex flex-col justify-between gap-2 px-4 py-3.5 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-bold text-[#DC2626]">{item.category}</span>
                      <span aria-hidden="true" className="text-[#52525B]">
                        ·
                      </span>
                      <span className="font-metrics text-[#52525B]">{item.time}</span>
                    </div>
                    <div className="mt-1 text-sm font-semibold text-[#09090B]">{item.title}</div>
                    <div className="mt-0.5 text-xs text-[#52525B]">{item.note}</div>
                  </div>
                  <span className="font-metrics text-[11px] text-[#52525B] whitespace-nowrap">
                    Solo in area personale
                  </span>
                </div>
              ))}
            </div>

            {/* Access Gate CTA */}
            <div className="mt-6 border-2 border-[#09090B] bg-[#09090B] p-5 text-white">
              {isUserAuthenticated ? (
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <div className="text-sm font-bold">
                      Sei connesso come Utente: <BrandMark name="2getU" inverted /> è attiva.
                    </div>
                    <p className="mt-1 text-xs text-zinc-300">
                      Apri la tua area dedicata per consultare il calendario, spuntare le terapie e
                      inserire nuovi promemoria.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenUserApp}
                    className="inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#DC2626] px-4 py-2.5 text-xs font-bold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#B91C1C]"
                  >
                    <span>Apri la tua app 2getU</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <div className="text-sm font-bold">
                      Iscriviti come Utente per consultare e usare{' '}
                      <BrandMark name="2getU" inverted />
                    </div>
                    <p className="mt-1 text-xs text-zinc-300">
                      Registrati o accedi con un profilo demo Utente per sbloccare calendario,
                      filtri e promemoria operativi.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={onOpenUserRegister}
                      className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#DC2626] px-4 py-2.5 text-xs font-bold text-white whitespace-nowrap transition-colors hover:bg-[#B91C1C]"
                    >
                      <span>Registrati</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={onOpenUserLogin}
                      className="rounded-[4px] border border-zinc-500 px-4 py-2.5 text-xs font-bold text-white whitespace-nowrap transition-colors hover:bg-zinc-800"
                    >
                      Accedi
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
