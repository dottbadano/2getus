import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  FileText,
  Send,
  Users,
} from 'lucide-react';
import { CourseApplication } from '../types/portal';
import {
  BRAND_ASSETS,
  DISCIPLINE_TRACKS,
  TOGETHER_ARCHIVE_EDITION,
  TOGETHER_REAL_WORLD_METRICS,
} from '../data/portalData';
import { BrandLogo, BrandMark } from './BrandMark';

interface TogetherSectionProps {
  applications: CourseApplication[];
  onAddApplication: (application: CourseApplication) => void;
}

export function TogetherSection({
  applications,
  onAddApplication,
}: TogetherSectionProps) {
  const [archiveOpen, setArchiveOpen] = useState(false);

  const [centerName, setCenterName] = useState('');
  const [city, setCity] = useState('');
  const [disciplinePair, setDisciplinePair] = useState<string>(DISCIPLINE_TRACKS[0].pair);
  const [requestedEdition, setRequestedEdition] = useState('Edizione 2026 — a different spot');
  const [oncologistName, setOncologistName] = useState('');
  const [oncologistEmail, setOncologistEmail] = useState('');
  const [surgeonName, setSurgeonName] = useState('');
  const [surgeonEmail, setSurgeonEmail] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [lastSubmitted, setLastSubmitted] = useState<CourseApplication | null>(null);

  const secondSpecialistLabel =
    disciplinePair === 'Urologo + Oncologo'
      ? 'Urologo'
      : disciplinePair === 'Ginecologo + Oncologo'
        ? 'Ginecologo'
        : disciplinePair === 'Chirurgo Generale + Oncologo'
          ? 'Chirurgo Generale'
          : 'Chirurgo Toracico / Pneumologo';

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (centerName.trim().length < 3 || city.trim().length < 2) {
      setFormError('Indica la denominazione del centro clinico e la città.');
      return;
    }
    if (oncologistName.trim().length < 3 || !emailPattern.test(oncologistEmail.trim())) {
      setFormError('Inserisci nome, cognome ed email valida per il Medico 1 (Oncologo).');
      return;
    }
    if (surgeonName.trim().length < 3 || !emailPattern.test(surgeonEmail.trim())) {
      setFormError(
        `Inserisci nome, cognome ed email valida per il Medico 2 (${secondSpecialistLabel}).`
      );
      return;
    }

    const created: CourseApplication = {
      id: `app-${Date.now()}`,
      centerName: centerName.trim(),
      city: city.trim(),
      disciplinePair,
      oncologistName: oncologistName.trim(),
      oncologistEmail: oncologistEmail.trim(),
      surgeonName: surgeonName.trim(),
      surgeonEmail: surgeonEmail.trim(),
      requestedEdition: requestedEdition.trim() || 'Edizione 2026 — a different spot',
      submittedAt: new Date().toLocaleDateString('it-IT'),
    };

    onAddApplication(created);
    setLastSubmitted(created);
    setFormError(null);
    setCenterName('');
    setCity('');
    setOncologistName('');
    setOncologistEmail('');
    setSurgeonName('');
    setSurgeonEmail('');
  };

  return (
    <section id="2gether" className="border-t-2 border-[#09090B] bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* TOP BAND: Official 2gether Course Poster + Clinical Philosophy */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left: Official 2gether this-year visual poster */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden border-2 border-[#09090B] bg-[#09090B]">
              <img
                src={BRAND_ASSETS.togetherPoster}
                alt="Locandina ufficiale dei corsi 2gether — a different spot"
                referrerPolicy="no-referrer"
                className="h-auto w-full object-cover"
              />
              <div className="flex items-center justify-between gap-2 border-t border-zinc-800 bg-[#09090B] px-4 py-3 text-xs">
                <span className="font-bold text-white">Corsi 2gether · Edizione in corso</span>
                <span className="font-metrics font-semibold text-[#DC2626]">a different spot</span>
              </div>
            </div>
          </div>

          {/* Right: Manifesto, DMT vs Ambulatorio synergy & Real-world results */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-[#52525B]">
              <BrandLogo size="sm" />
              <BrandMark name="2gether" className="text-lg leading-none" />
              <span aria-hidden="true">·</span>
              <span>Corsi clinici multidisciplinari · 2 medici per centro</span>
            </div>

            <h2 className="font-display text-balance mt-4 text-3xl font-extrabold tracking-tight text-[#09090B] sm:text-5xl">
              Dalla terapia istologico-dipendente alla terapia tailored.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#52525B]">
              Ogni centro partecipa ai corsi <BrandMark name="2gether" className="font-bold" /> con{' '}
              <strong className="text-[#09090B]">2 medici</strong> —{' '}
              <strong className="text-[#09090B]">Urologo + Oncologo</strong> e, in divenire, le
              altre coppie onco-chirurgiche — per trasformare la collaborazione quotidiana in un
              modello replicabile di ambulatorio condiviso e costruire una rete di centri capace di
              condividere dati real world.
            </p>

            {/* DMT vs Ambulatorio Uro-oncologico (from PDF slide 6: synergistic, not opposed) */}
            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="border border-[#E4E4E7] bg-[#F4F4F5] p-4">
                <div className="flex items-center justify-between text-xs font-bold text-[#09090B]">
                  <span>DMT tradizionale</span>
                  <span className="font-metrics text-[#52525B]">Sinergico</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#52525B]">
                  Garantisce rapidità di risposta su quesiti complessi, ma resta distante dalla
                  presenza diretta dell’attore protagonista e dalla quotidianità clinica.
                </p>
              </div>
              <div className="border-2 border-[#09090B] bg-[#09090B] p-4 text-white">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-[#DC2626]">Modello 2gether</span>
                  <span className="font-metrics text-zinc-300">2 medici · stesso tavolo</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-200">
                  DMT e ambulatorio uro-oncologico lavorano in sinergia: consegna condivisa del
                  referto multidisciplinare, zero rimpallo tra specialisti e maggiore aderenza.
                </p>
              </div>
            </div>

            {/* Real-World Results Bar (from PDF slide 9: Da Giugno 2025) */}
            <div className="mt-6 border-2 border-[#09090B] bg-[#09090B] p-5 text-white">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-3 text-xs">
                <span className="font-bold text-white">
                  Risultati real world del modello condiviso
                </span>
                <span className="font-metrics text-[#DC2626]">Dati da Giugno 2025</span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {TOGETHER_REAL_WORLD_METRICS.map((metric) => (
                  <div key={metric.label} className="border-l-2 border-[#DC2626] pl-3">
                    <div className="font-metrics text-2xl font-bold tracking-tight text-white">
                      {metric.value}
                    </div>
                    <div className="mt-1 text-xs font-semibold text-zinc-200">{metric.label}</div>
                    <div className="mt-0.5 text-[11px] leading-snug text-zinc-400">
                      {metric.detail}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Archive Edition Strip (Last Year's PDF) */}
            <div className="mt-5 border border-[#E4E4E7] bg-[#F4F4F5] p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <FileText className="mt-0.5 h-5 w-5 shrink-0 text-[#DC2626]" />
                  <div>
                    <div className="text-xs font-bold text-[#09090B]">
                      Archivio edizione precedente · {TOGETHER_ARCHIVE_EDITION.title}
                    </div>
                    <div className="mt-0.5 text-xs text-[#52525B]">
                      {TOGETHER_ARCHIVE_EDITION.subtitle} · Presentazione del modello, metodo e
                      risultati clinici
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setArchiveOpen((prev) => !prev)}
                    aria-expanded={archiveOpen}
                    className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#09090B] bg-white px-3 py-1.5 text-xs font-bold text-[#09090B] transition-colors hover:bg-[#09090B] hover:text-white"
                  >
                    <span>{archiveOpen ? 'Chiudi sintesi' : 'Leggi sintesi'}</span>
                    {archiveOpen ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                  </button>

                  <a
                    href={BRAND_ASSETS.togetherArchivePdf}
                    download="2gether-corso-edizione-precedente.pdf"
                    className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#DC2626] px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#B91C1C]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Scarica PDF</span>
                  </a>
                </div>
              </div>

              {archiveOpen && (
                <div className="mt-4 border-t border-[#E4E4E7] pt-4">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {TOGETHER_ARCHIVE_EDITION.pillars.map((pillar) => (
                      <div
                        key={pillar.heading}
                        className="border border-[#E4E4E7] bg-white p-3.5"
                      >
                        <div className="text-xs font-bold text-[#09090B]">{pillar.heading}</div>
                        <p className="mt-1 text-xs leading-relaxed text-[#52525B]">{pillar.body}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* BOTTOM BAND: Discipline Pairs (Left) + 2-Doctor Course Application Form (Right) */}
        <div className="mt-14 grid grid-cols-1 items-start gap-10 border-t border-[#E4E4E7] pt-12 lg:grid-cols-12">
          {/* Left: Multidisciplinary pairs & operational outcomes */}
          <div className="lg:col-span-6">
            <div className="flex items-center justify-between text-xs font-bold text-[#09090B]">
              <span>Coppie disciplinari dei corsi 2gether</span>
              <span className="font-metrics text-[#DC2626]">2 medici per centro</span>
            </div>

            <div className="mt-3 divide-y divide-[#E4E4E7] border-2 border-[#09090B]">
              {DISCIPLINE_TRACKS.map((track) => {
                const isActive = track.status === 'Attivo';
                return (
                  <div
                    key={track.id}
                    className={`p-4 ${isActive ? 'bg-white' : 'bg-[#F4F4F5]/70'}`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-display text-lg font-bold tracking-tight text-[#09090B]">
                        {track.pair}
                      </span>
                      <span
                        className={`font-metrics font-semibold whitespace-nowrap ${
                          isActive ? 'text-[#DC2626]' : 'text-[#52525B]'
                        }`}
                      >
                        {track.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#52525B]">{track.detail}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 border border-[#E4E4E7] bg-[#F4F4F5] p-5">
              <div className="text-xs font-bold text-[#09090B]">
                Cosa costruiscono in aula i 2 specialisti
              </div>
              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#52525B]">
                <li className="flex items-start gap-2">
                  <span className="font-metrics font-bold text-[#DC2626]">01.</span>
                  <span>
                    Omogeneizzazione della stadiazione pre-operatoria, del pre-trattamento e del
                    follow-up condiviso.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-metrics font-bold text-[#DC2626]">02.</span>
                  <span>
                    Riduzione del ritardo tra consegna dell’istologico e inizio della cura nei casi
                    complessi.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-metrics font-bold text-[#DC2626]">03.</span>
                  <span>
                    Condivisione del quotidiano e ingresso nella rete di centri per studi spontanei
                    e dati real world.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right: Lean 2-Physician Center Course Application Form */}
          <div className="border-2 border-[#09090B] bg-[#F4F4F5] p-6 sm:p-8 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E4E7] pb-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#09090B]">
                <Users className="h-4 w-4 text-[#DC2626]" />
                <span>Candidatura centro ai nostri corsi</span>
              </div>
              <span className="font-metrics text-xs font-semibold text-[#DC2626]">
                Quota fissa: 2 medici / centro
              </span>
            </div>

            <h3 className="font-display mt-4 text-2xl font-extrabold tracking-tight text-[#09090B]">
              Candida la tua coppia clinica a <BrandMark name="2gether" />
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#52525B]">
              Per partecipare a ogni edizione del corso ciascun centro iscrive esattamente 2 medici:
              1 Oncologo e 1 Specialista chirurgico di riferimento.
            </p>

            {lastSubmitted ? (
              <div
                role="status"
                className="mt-6 space-y-4 border-2 border-[#09090B] bg-white p-6"
              >
                <div className="flex items-center gap-2 text-sm font-bold text-[#09090B]">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#DC2626]" />
                  <span>Candidatura registrata correttamente</span>
                </div>

                <dl className="divide-y divide-[#E4E4E7] border-y border-[#E4E4E7] text-xs">
                  <div className="flex justify-between gap-3 py-2.5">
                    <dt className="text-[#52525B]">Centro clinico</dt>
                    <dd className="font-semibold text-[#09090B]">
                      {lastSubmitted.centerName} ({lastSubmitted.city})
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 py-2.5">
                    <dt className="text-[#52525B]">Corso e edizione</dt>
                    <dd className="font-semibold text-[#09090B]">
                      {lastSubmitted.disciplinePair} · {lastSubmitted.requestedEdition}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 py-2.5">
                    <dt className="text-[#52525B]">Medico 1 (Oncologo)</dt>
                    <dd className="font-semibold text-[#09090B]">{lastSubmitted.oncologistName}</dd>
                  </div>
                  <div className="flex justify-between gap-3 py-2.5">
                    <dt className="text-[#52525B]">Medico 2 (Chirurgo)</dt>
                    <dd className="font-semibold text-[#09090B]">{lastSubmitted.surgeonName}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => setLastSubmitted(null)}
                  className="rounded-[4px] border-2 border-[#09090B] px-4 py-2 text-xs font-bold text-[#09090B] transition-colors hover:bg-[#09090B] hover:text-white"
                >
                  Invia una nuova candidatura
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="cand-center"
                      className="block text-xs font-bold text-[#09090B]"
                    >
                      Denominazione centro clinico
                    </label>
                    <input
                      id="cand-center"
                      type="text"
                      value={centerName}
                      onChange={(e) => setCenterName(e.target.value)}
                      placeholder="Es. Centro Clinico Area Nord"
                      className="mt-1 w-full rounded-[4px] border border-[#E4E4E7] bg-white px-3 py-2 text-sm text-[#09090B] outline-none focus:border-[#09090B]"
                    />
                  </div>

                  <div>
                    <label htmlFor="cand-city" className="block text-xs font-bold text-[#09090B]">
                      Città
                    </label>
                    <input
                      id="cand-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Genova"
                      className="mt-1 w-full rounded-[4px] border border-[#E4E4E7] bg-white px-3 py-2 text-sm text-[#09090B] outline-none focus:border-[#09090B]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cand-pair" className="block text-xs font-bold text-[#09090B]">
                      Coppia clinica del corso
                    </label>
                    <select
                      id="cand-pair"
                      value={disciplinePair}
                      onChange={(e) => setDisciplinePair(e.target.value)}
                      className="mt-1 w-full rounded-[4px] border border-[#E4E4E7] bg-white px-3 py-2 text-sm text-[#09090B] outline-none focus:border-[#09090B]"
                    >
                      {DISCIPLINE_TRACKS.map((track) => (
                        <option key={track.id} value={track.pair}>
                          {track.pair}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="cand-edition"
                      className="block text-xs font-bold text-[#09090B]"
                    >
                      Sessione corso richiesta
                    </label>
                    <input
                      id="cand-edition"
                      type="text"
                      value={requestedEdition}
                      onChange={(e) => setRequestedEdition(e.target.value)}
                      className="mt-1 w-full rounded-[4px] border border-[#E4E4E7] bg-white px-3 py-2 text-sm text-[#09090B] outline-none focus:border-[#09090B]"
                    />
                  </div>
                </div>

                {/* Medico 1: Oncologo */}
                <div className="border border-[#E4E4E7] bg-white p-4">
                  <div className="flex items-center justify-between text-xs font-bold text-[#09090B]">
                    <span>Medico 1 · Oncologo</span>
                    <span className="font-metrics text-[#DC2626]">1 / 2</span>
                  </div>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      aria-label="Nome e cognome Oncologo"
                      value={oncologistName}
                      onChange={(e) => setOncologistName(e.target.value)}
                      placeholder="Nome e cognome"
                      className="w-full rounded-[4px] border border-[#E4E4E7] px-3 py-2 text-sm text-[#09090B] outline-none focus:border-[#09090B]"
                    />
                    <input
                      type="email"
                      aria-label="Email Oncologo"
                      value={oncologistEmail}
                      onChange={(e) => setOncologistEmail(e.target.value)}
                      placeholder="email@centro.it"
                      className="w-full rounded-[4px] border border-[#E4E4E7] px-3 py-2 text-sm text-[#09090B] outline-none focus:border-[#09090B]"
                    />
                  </div>
                </div>

                {/* Medico 2: Specialista chirurgico */}
                <div className="border border-[#E4E4E7] bg-white p-4">
                  <div className="flex items-center justify-between text-xs font-bold text-[#09090B]">
                    <span>Medico 2 · {secondSpecialistLabel}</span>
                    <span className="font-metrics text-[#DC2626]">2 / 2</span>
                  </div>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      aria-label={`Nome e cognome ${secondSpecialistLabel}`}
                      value={surgeonName}
                      onChange={(e) => setSurgeonName(e.target.value)}
                      placeholder="Nome e cognome"
                      className="w-full rounded-[4px] border border-[#E4E4E7] px-3 py-2 text-sm text-[#09090B] outline-none focus:border-[#09090B]"
                    />
                    <input
                      type="email"
                      aria-label={`Email ${secondSpecialistLabel}`}
                      value={surgeonEmail}
                      onChange={(e) => setSurgeonEmail(e.target.value)}
                      placeholder="email@centro.it"
                      className="w-full rounded-[4px] border border-[#E4E4E7] px-3 py-2 text-sm text-[#09090B] outline-none focus:border-[#09090B]"
                    />
                  </div>
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-[4px] border border-[#DC2626] bg-[#FEF2F2] px-3 py-2 text-xs text-[#991B1B]"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" />
                    <span>{formError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#DC2626] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#B91C1C]"
                >
                  <Send className="h-4 w-4" />
                  <span>Candida la coppia (2 medici) al corso</span>
                </button>
              </form>
            )}

            {applications.length > 0 && (
              <div className="mt-5 border-t border-[#E4E4E7] pt-4 text-xs text-[#52525B]">
                Candidature inviate in questa sessione:{' '}
                <strong className="font-metrics text-[#09090B]">{applications.length}</strong>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
