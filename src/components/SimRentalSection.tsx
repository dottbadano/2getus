import { FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  FileText,
  Layers,
  Mail,
  Send,
  X,
} from 'lucide-react';
import { SimRentalCaseChoice, SimRentalInquiry } from '../types/portal';
import {
  BRAND_ASSETS,
  SIM_RENTAL_EMAIL_SUBJECT,
  SIM_RENTAL_PARTICIPANT_TIERS,
  SIM_RENTAL_RULES,
  buildSimRentalReplyEmail,
} from '../data/portalData';
import { BrandLogo, BrandMark } from './BrandMark';
import { PREMIUM_EASE } from './PageTransition';

interface SimRentalSectionProps {
  onInquirySubmitted?: (inquiry: SimRentalInquiry) => void;
}

const CASE_CHOICE_LABELS: Record<SimRentalCaseChoice, string> = {
  'su-misura': 'Casi Su Misura',
  archivio: 'Casi da Archivio (-50%)',
  entrambi: 'Entrambi',
};

export function SimRentalSection({ onInquirySubmitted }: SimRentalSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);

  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [oncologyArea, setOncologyArea] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [caseChoice, setCaseChoice] = useState<SimRentalCaseChoice>('su-misura');
  const [estimatedParticipants, setEstimatedParticipants] = useState<string>(
    SIM_RENTAL_PARTICIPANT_TIERS[1]
  );
  const [notes, setNotes] = useState('');

  const [formError, setFormError] = useState<string | null>(null);
  const [submittedInquiry, setSubmittedInquiry] = useState<SimRentalInquiry | null>(null);
  const [emailPreviewOpen, setEmailPreviewOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!modalOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalOpen]);

  const openContactModal = (presetChoice?: SimRentalCaseChoice) => {
    if (presetChoice) {
      setCaseChoice(presetChoice);
    }
    setSubmittedInquiry(null);
    setEmailPreviewOpen(false);
    setCopiedEmail(false);
    setFormError(null);
    setModalOpen(true);
  };

  const resetFormFields = () => {
    setFullName('');
    setOrganization('');
    setEmail('');
    setOncologyArea('');
    setEventDate('');
    setCaseChoice('su-misura');
    setEstimatedParticipants(SIM_RENTAL_PARTICIPANT_TIERS[1]);
    setNotes('');
    setFormError(null);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (fullName.trim().length < 3) {
      setFormError('Inserisci Nome e Cognome.');
      return;
    }
    if (organization.trim().length < 2) {
      setFormError('Indica l’Ente, Azienda o Provider organizzatore.');
      return;
    }
    if (!emailPattern.test(email.trim())) {
      setFormError('Inserisci un indirizzo email valido per ricevere il listino indicativo.');
      return;
    }
    if (oncologyArea.trim().length < 2) {
      setFormError('Indica l’area oncologica di riferimento dell’evento.');
      return;
    }

    const inquiry: SimRentalInquiry = {
      id: `rent-${Date.now()}`,
      fullName: fullName.trim(),
      organization: organization.trim(),
      email: email.trim(),
      oncologyArea: oncologyArea.trim(),
      eventDate: eventDate || 'Da definire',
      caseChoice,
      estimatedParticipants,
      notes: notes.trim(),
      submittedAt: new Date().toLocaleDateString('it-IT'),
    };

    setSubmittedInquiry(inquiry);
    setFormError(null);
    onInquirySubmitted?.(inquiry);
  };

  const handleCopyEmail = async () => {
    if (!submittedInquiry) return;
    const fullText = `Oggetto: ${SIM_RENTAL_EMAIL_SUBJECT}\n\n${buildSimRentalReplyEmail(
      submittedInquiry.fullName
    )}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section
      id="usa-2getsim-live"
      className="border-t-2 border-[#09090B] bg-[#09090B] py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Top editorial header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-zinc-400">
              <BrandLogo size="sm" className="border border-zinc-700" />
              <span className="inline-flex items-baseline gap-1 font-bold text-white">
                <span>Usa</span>
                <BrandMark name="2getsim" inverted className="text-base leading-none" />
                <span>Live</span>
              </span>
              <span aria-hidden="true">·</span>
              <span>Licenza piattaforma per eventi scientifici di terzi</span>
            </div>

            <h2 className="font-display text-balance mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Vuoi <BrandMark name="2getsim" inverted className="text-3xl sm:text-5xl" /> per i
              tuoi corsi?
            </h2>

            <p className="mt-4 text-base leading-relaxed text-zinc-300">
              Porta la simulazione clinica a snodi decisionali al tuo evento scientifico. La
              piattaforma è progettata per adattarsi a qualsiasi specialità oncologica (non solo
              uro-oncologia) e permette ai partecipanti di lavorare in modalità singola o in coppia
              in tempo reale.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start border border-zinc-800 bg-zinc-950 p-3 lg:self-end">
            <img
              src={BRAND_ASSETS.simAppIcon}
              alt="Icona ufficiale piattaforma 2getsim"
              referrerPolicy="no-referrer"
              className="h-12 w-12 shrink-0 rounded-[4px] border border-zinc-700 object-cover"
            />
            <div className="text-xs">
              <div className="font-bold text-white">Motore trasversale oncologico</div>
              <div className="mt-0.5 text-zinc-400">Licenza Master live · Singolo o Coppia</div>
            </div>
          </div>
        </div>

        {/* Two activation mode cards side-by-side */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Card 1: Casi Clinici Su Misura */}
          <div className="flex flex-col justify-between border-2 border-zinc-700 bg-zinc-950 p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-3 text-xs">
                <span className="font-metrics font-bold text-zinc-400">
                  01 · Ingegnerizzazione dedicata
                </span>
                <FileText className="h-4 w-4 text-zinc-400" />
              </div>

              <h3 className="font-display mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Casi Clinici Su Misura
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                Ci invii i tuoi casi clinici (in Word o PDF) almeno{' '}
                <strong className="text-white">40 giorni prima dell’evento</strong>. Il nostro team
                li ingegnerizza in percorsi a snodi decisionali su misura per i tuoi obiettivi
                formativi.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800 pt-4">
              <span className="font-metrics text-xs text-zinc-400">
                Materiale in Word o PDF · ≥ 40 giorni
              </span>
              <button
                type="button"
                onClick={() => openContactModal('su-misura')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-white underline-offset-4 hover:underline"
              >
                <span>Richiedi configurazione su misura</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#DC2626]" />
              </button>
            </div>
          </div>

          {/* Card 2: Casi dall'Archivio 2getsim (-50%) */}
          <div className="flex flex-col justify-between border-2 border-[#DC2626] bg-white p-6 text-[#09090B] sm:p-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="font-metrics font-bold text-[#DC2626]">
                  02 · Tariffa ridotta del 50%
                </span>
                <Layers className="h-4 w-4 text-[#DC2626]" />
              </div>

              <h3 className="font-display mt-3 text-2xl font-extrabold tracking-tight text-[#09090B] sm:text-3xl">
                Casi dall’Archivio <BrandMark name="2getsim" className="text-2xl sm:text-3xl" />{' '}
                <span className="text-[#DC2626]">(-50%)</span>
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
                Scegli casi clinici già validati e pronti all’uso dal nostro catalogo oncologico
                multidisciplinare, abbattendo del{' '}
                <strong className="text-[#09090B]">50% il costo di produzione dei casi</strong> e i
                tempi di attivazione.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E4E7] pt-4">
              <span className="font-metrics text-xs font-semibold text-[#09090B]">
                Catalogo validato · Attivazione rapida
              </span>
              <button
                type="button"
                onClick={() => openContactModal('archivio')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#09090B] underline-offset-4 hover:underline"
              >
                <span>Richiedi casi da archivio</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#DC2626]" />
              </button>
            </div>
          </div>
        </div>

        {/* Concise Rules & Capacity box below the cards */}
        <div className="mt-8 border border-zinc-800 bg-zinc-950 p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-3.5">
            <span className="text-xs font-bold text-white">Regole e Capienza della Licenza Master</span>
            <span className="font-metrics text-xs font-semibold text-[#DC2626]">
              Max 6 casi · Fino a 100 partecipanti · 1–3 giorni
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SIM_RENTAL_RULES.map((rule, index) => (
              <div
                key={rule.label}
                className={`border-l-2 pl-3.5 ${
                  index === 3 ? 'border-zinc-500' : 'border-[#DC2626]'
                }`}
              >
                <div className="text-xs font-bold text-white">{rule.label}</div>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">{rule.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Prominent Call to Action Bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-5 border-t border-zinc-800 pt-8 sm:flex-row sm:items-center">
          <div>
            <div className="font-display text-2xl font-extrabold tracking-tight text-white">
              Vuoi valutare la configurazione per il tuo programma scientifico?
            </div>
            <p className="mt-1 text-xs text-zinc-400">
              Compila il modulo rapido per ricevere via email il listino indicativo e fissare un
              confronto con il nostro team organizzativo.
            </p>
          </div>

          <button
            type="button"
            onClick={() => openContactModal()}
            className="inline-flex shrink-0 items-center gap-2 rounded-[4px] bg-[#DC2626] px-6 py-3.5 text-sm font-bold text-white whitespace-nowrap transition-colors hover:bg-[#B91C1C]"
          >
            <span>Contattaci per parlarne insieme</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Contact Modal for 2getsim Live Event Rental */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            key="rental-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.18, ease: PREMIUM_EASE } }}
            exit={{ opacity: 0, transition: { duration: 0.14, ease: PREMIUM_EASE } }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-[2px]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sim-rental-modal-title"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              key="rental-modal-panel"
              initial={{ opacity: 0, y: 12, scale: 0.985 }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { duration: 0.22, ease: PREMIUM_EASE },
              }}
              exit={{
                opacity: 0,
                y: -8,
                scale: 0.985,
                transition: { duration: 0.13, ease: PREMIUM_EASE },
              }}
              className="max-h-[92vh] w-full max-w-2xl overflow-y-auto border-2 border-[#09090B] bg-white text-[#09090B] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b-2 border-[#09090B] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <BrandLogo size="sm" />
                <div>
                  <div className="flex items-center gap-1.5 text-lg leading-none">
                    <BrandMark name="2getsim" />
                    <span className="font-display font-extrabold tracking-tight text-[#09090B]">
                      Live
                    </span>
                  </div>
                  <div className="mt-0.5 text-[11px] font-medium text-[#52525B]">
                    Richiesta licenza piattaforma per eventi di terzi
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Chiudi modulo di contatto"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#E4E4E7] text-[#09090B] transition-colors hover:border-[#09090B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submittedInquiry ? (
              <div className="p-6 sm:p-8">
                <div className="border-2 border-[#09090B] bg-[#F4F4F5] p-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#DC2626]" />
                    <div>
                      <h3
                        id="sim-rental-modal-title"
                        className="font-display text-2xl font-extrabold tracking-tight text-[#09090B]"
                      >
                        Richiesta inviata correttamente
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#52525B]">
                        Grazie <strong className="text-[#09090B]">{submittedInquiry.fullName}</strong>:
                        riceverai a breve all’indirizzo{' '}
                        <strong className="text-[#09090B]">{submittedInquiry.email}</strong> l’email
                        con il <strong className="text-[#09090B]">listino indicativo</strong> e
                        verrai ricontattato dal nostro team organizzativo per definire insieme la
                        configurazione migliore per il tuo evento.
                      </p>
                    </div>
                  </div>

                  <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-[#E4E4E7] pt-4 text-xs sm:grid-cols-2">
                    <div>
                      <dt className="text-[#52525B]">Ente / Azienda / Provider</dt>
                      <dd className="mt-0.5 font-bold text-[#09090B]">
                        {submittedInquiry.organization}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#52525B]">Area oncologica</dt>
                      <dd className="mt-0.5 font-bold text-[#09090B]">
                        {submittedInquiry.oncologyArea}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#52525B]">Tipologia casi</dt>
                      <dd className="mt-0.5 font-bold text-[#09090B]">
                        {CASE_CHOICE_LABELS[submittedInquiry.caseChoice]}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#52525B]">Partecipanti · Data indicativa</dt>
                      <dd className="mt-0.5 font-bold text-[#09090B]">
                        {submittedInquiry.estimatedParticipants.split(' (')[0]} ·{' '}
                        {submittedInquiry.eventDate}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Expandable default auto-reply email with indicative price list */}
                <div className="mt-5 border border-[#E4E4E7] bg-white">
                  <button
                    type="button"
                    onClick={() => setEmailPreviewOpen((prev) => !prev)}
                    aria-expanded={emailPreviewOpen}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-xs font-bold text-[#09090B] transition-colors hover:bg-[#F4F4F5]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Mail className="h-4 w-4 text-[#DC2626]" />
                      <span>Anteprima email automatica con listino indicativo</span>
                    </span>
                    {emailPreviewOpen ? (
                      <ChevronUp className="h-4 w-4 text-[#52525B]" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-[#52525B]" />
                    )}
                  </button>

                  {emailPreviewOpen && (
                    <div className="border-t border-[#E4E4E7] bg-[#F4F4F5] p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E4E7] pb-3 text-xs">
                        <div>
                          <span className="text-[#52525B]">Oggetto: </span>
                          <strong className="text-[#09090B]">{SIM_RENTAL_EMAIL_SUBJECT}</strong>
                        </div>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#09090B] bg-white px-2.5 py-1 text-[11px] font-bold text-[#09090B] transition-colors hover:bg-[#09090B] hover:text-white"
                        >
                          {copiedEmail ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#DC2626]" />
                              <span>Copiato</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copia testo mail</span>
                            </>
                          )}
                        </button>
                      </div>

                      <pre className="mt-3 max-h-72 overflow-y-auto whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#09090B]">
                        {buildSimRentalReplyEmail(submittedInquiry.fullName)}
                      </pre>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      resetFormFields();
                      setSubmittedInquiry(null);
                    }}
                    className="rounded-[4px] border border-[#E4E4E7] px-4 py-2 text-xs font-bold text-[#09090B] transition-colors hover:border-[#09090B]"
                  >
                    Nuova richiesta
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="rounded-[4px] bg-[#09090B] px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#27272A]"
                  >
                    Torna alla pagina
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4 p-6">
                <div>
                  <h3
                    id="sim-rental-modal-title"
                    className="font-display text-2xl font-extrabold tracking-tight text-[#09090B]"
                  >
                    Contattaci per parlarne insieme
                  </h3>
                  <p className="mt-1 text-xs text-[#52525B]">
                    Lascia i dettagli essenziali del tuo evento: riceverai subito via email il
                    listino indicativo e verrai ricontattato dal nostro team organizzativo.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="rental-fullname"
                      className="block text-xs font-bold text-[#09090B]"
                    >
                      Nome e Cognome
                    </label>
                    <input
                      id="rental-fullname"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Es. Dott.ssa Chiara Conti"
                      className="mt-1 w-full rounded-[4px] border border-[#E4E4E7] px-3 py-2 text-sm text-[#09090B] outline-none focus:border-[#09090B]"
                    />
                  </div>

                  <div>
                    <label htmlFor="rental-org" className="block text-xs font-bold text-[#09090B]">
                      Ente / Azienda / Provider
                    </label>
                    <input
                      id="rental-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Es. Provider ECM / Società scientifica"
                      className="mt-1 w-full rounded-[4px] border border-[#E4E4E7] px-3 py-2 text-sm text-[#09090B] outline-none focus:border-[#09090B]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="rental-email"
                      className="block text-xs font-bold text-[#09090B]"
                    >
                      Email
                    </label>
                    <input
                      id="rental-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nome@organizzazione.it"
                      className="mt-1 w-full rounded-[4px] border border-[#E4E4E7] px-3 py-2 text-sm text-[#09090B] outline-none focus:border-[#09090B]"
                    />
                  </div>

                  <div>
                    <label htmlFor="rental-area" className="block text-xs font-bold text-[#09090B]">
                      Area Oncologica
                    </label>
                    <input
                      id="rental-area"
                      type="text"
                      value={oncologyArea}
                      onChange={(e) => setOncologyArea(e.target.value)}
                      placeholder="Es. Toracica, Mammella, GI, Uro-oncologia"
                      className="mt-1 w-full rounded-[4px] border border-[#E4E4E7] px-3 py-2 text-sm text-[#09090B] outline-none focus:border-[#09090B]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="rental-date" className="block text-xs font-bold text-[#09090B]">
                      Data indicativa evento
                    </label>
                    <input
                      id="rental-date"
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="mt-1 w-full rounded-[4px] border border-[#E4E4E7] px-3 py-2 text-sm text-[#09090B] outline-none focus:border-[#09090B]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="rental-participants"
                      className="block text-xs font-bold text-[#09090B]"
                    >
                      Numero stimato partecipanti
                    </label>
                    <select
                      id="rental-participants"
                      value={estimatedParticipants}
                      onChange={(e) => setEstimatedParticipants(e.target.value)}
                      className="mt-1 w-full rounded-[4px] border border-[#E4E4E7] bg-white px-3 py-2 text-sm text-[#09090B] outline-none focus:border-[#09090B]"
                    >
                      {SIM_RENTAL_PARTICIPANT_TIERS.map((tier) => (
                        <option key={tier} value={tier}>
                          {tier}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Case Choice selector */}
                <fieldset>
                  <legend className="block text-xs font-bold text-[#09090B]">
                    Tipologia di casi clinici
                  </legend>
                  <div className="mt-1.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {(
                      [
                        { id: 'su-misura', label: 'Casi Su Misura' },
                        { id: 'archivio', label: 'Casi da Archivio (-50%)' },
                        { id: 'entrambi', label: 'Entrambi' },
                      ] as const
                    ).map((option) => {
                      const active = caseChoice === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setCaseChoice(option.id)}
                          aria-pressed={active}
                          className={`rounded-[4px] border-2 px-3 py-2 text-xs font-bold transition-colors ${
                            active
                              ? 'border-[#09090B] bg-[#09090B] text-white'
                              : 'border-[#E4E4E7] bg-white text-[#09090B] hover:border-[#09090B]'
                          }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div>
                  <label htmlFor="rental-notes" className="block text-xs font-bold text-[#09090B]">
                    Note (facoltativo)
                  </label>
                  <textarea
                    id="rental-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Durata prevista (1–3 giorni), numero indicativo di casi (max 6) o esigenze specifiche..."
                    className="mt-1 w-full rounded-[4px] border border-[#E4E4E7] px-3 py-2 text-sm text-[#09090B] outline-none focus:border-[#09090B]"
                  />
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

                <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#E4E4E7] pt-4">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="rounded-[4px] border border-[#E4E4E7] px-4 py-2.5 text-xs font-bold text-[#52525B] transition-colors hover:border-[#09090B] hover:text-[#09090B]"
                  >
                    Annulla
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-[4px] bg-[#DC2626] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#B91C1C]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Invia richiesta e ricevi listino</span>
                  </button>
                </div>
              </form>
            )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
