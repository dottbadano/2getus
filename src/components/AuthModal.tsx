import { FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, Stethoscope, UserRound, X } from 'lucide-react';
import { AuthMode, DemoSession, UserRole } from '../types/portal';
import { BrandLogo, BrandMark } from './BrandMark';
import { PREMIUM_EASE } from './PageTransition';
import { supabase } from '../lib/supabase';

interface AuthModalProps {
  open: boolean;
  initialMode: AuthMode;
  initialRole: UserRole;
  onClose: () => void;
  onComplete: (session: DemoSession) => void;
}

export function AuthModal({
  open,
  initialMode,
  initialRole,
  onClose,
  onComplete,
}: AuthModalProps) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [role, setRole] = useState<UserRole>(initialRole);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [specialty, setSpecialty] = useState('Urologia');
  const [center, setCenter] = useState('');
  const [orderNumber, setOrderNumber] = useState('');
  const [birthYear, setBirthYear] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;
    setMode(initialMode);
    setRole(initialRole);
    setError(null);
    setInfoMessage(null);
  }, [open, initialMode, initialRole]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const fillDemoProfile = (targetRole: UserRole) => {
    setRole(targetRole);
    setError(null);
    setInfoMessage(null);
    if (targetRole === 'medico') {
      setName('Dott. Marco Rossi');
      setEmail('m.rossi@centroclinico-demo.it');
      setPassword('demo2getus');
      setSpecialty('Urologia · Rete Uro-Oncologica');
      setCenter('Centro Clinico Area Nord-Ovest (Demo)');
      setOrderNumber('OMCeO 14829');
    } else {
      setName('Paolo Cattaneo');
      setEmail('paolo.cattaneo@esempio.it');
      setPassword('demo2getu');
      setBirthYear('1959');
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedName = name.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Inserisci un indirizzo email valido.');
      return;
    }

    if (mode === 'register' && trimmedName.length < 3) {
      setError('Inserisci nome e cognome per completare la registrazione.');
      return;
    }

    if (password.trim().length < 6) {
      setError('Inserisci una password di almeno 6 caratteri.');
      return;
    }

    if (mode === 'register' && role === 'medico' && center.trim().length < 3) {
      setError('Indica il centro clinico o la struttura di appartenenza.');
      return;
    }

    setError(null);
    setInfoMessage(null);

    // Flusso rapido dimostrativo se si usano gli account demo precompilati
    if (trimmedEmail.endsWith('-demo.it') || trimmedEmail === 'paolo.cattaneo@esempio.it') {
      onComplete({
        name: trimmedName || (role === 'medico' ? 'Dott. Marco Rossi' : 'Paolo Cattaneo'),
        email: trimmedEmail,
        role,
        specialty: role === 'medico' ? specialty : undefined,
        center: role === 'medico' ? center.trim() || 'Centro Clinico Area Nord-Ovest (Demo)' : undefined,
        orderNumber: role === 'medico' ? orderNumber.trim() || 'OMCeO 14829' : undefined,
        birthYear: role === 'utente' ? birthYear.trim() || '1959' : undefined,
      });
      return;
    }

    setLoading(true);

    try {
      if (mode === 'register') {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: trimmedEmail,
          password: password.trim(),
          options: {
            data: {
              full_name: trimmedName,
              role,
              specialty: role === 'medico' ? specialty : null,
              center: role === 'medico' ? center.trim() : null,
              order_number: role === 'medico' ? orderNumber.trim() || null : null,
              birth_year: role === 'utente' ? birthYear.trim() || null : null,
            },
          },
        });

        if (signUpError) throw signUpError;

        if (data.user) {
          await supabase.from('profiles').upsert({
            id: data.user.id,
            email: trimmedEmail,
            full_name: trimmedName,
            role,
            specialty: role === 'medico' ? specialty : null,
            center: role === 'medico' ? center.trim() : null,
            order_number: role === 'medico' ? orderNumber.trim() || null : null,
            birth_year: role === 'utente' ? birthYear.trim() || null : null,
          });
        }

        if (!data.session) {
          setInfoMessage(
            'Registrazione avviata! Controlla la tua casella email e clicca sul link di conferma per attivare l’account.'
          );
          setLoading(false);
          return;
        }

        onComplete({
          name: trimmedName,
          email: trimmedEmail,
          role,
          specialty: role === 'medico' ? specialty : undefined,
          center: role === 'medico' ? center.trim() : undefined,
          orderNumber: role === 'medico' ? orderNumber.trim() || undefined : undefined,
          birthYear: role === 'utente' ? birthYear.trim() || undefined : undefined,
        });
      } else {
        const { data, error: signInError } = await supabase.auth.signInWithPassword({
          email: trimmedEmail,
          password: password.trim(),
        });

        if (signInError) throw signInError;
        if (!data.user) throw new Error('Utente non trovato.');

        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', data.user.id)
          .maybeSingle();

        const isCeo = trimmedEmail === 'dott.badano@gmail.com';
        const effectiveRole: UserRole = isCeo
          ? 'medico'
          : profile?.role === 'utente'
            ? 'utente'
            : 'medico';

        onComplete({
          name:
            profile?.full_name ||
            data.user.user_metadata?.full_name ||
            (isCeo ? 'Dott. Gian Maria Badano · CEO' : trimmedEmail.split('@')[0]),
          email: trimmedEmail,
          role: effectiveRole,
          specialty: effectiveRole === 'medico' ? profile?.specialty || specialty : undefined,
          center:
            effectiveRole === 'medico'
              ? profile?.center || (isCeo ? '2getus · Direzione Scientifica' : undefined)
              : undefined,
          orderNumber: effectiveRole === 'medico' ? profile?.order_number || undefined : undefined,
          birthYear: effectiveRole === 'utente' ? profile?.birth_year || undefined : undefined,
        });
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Errore durante l’autenticazione.';
      if (msg.includes('Invalid login credentials')) {
        setError('Email o password non corretti.');
      } else if (msg.includes('User already registered')) {
        setError('Questa email risulta già registrata. Passa alla scheda "Accedi".');
      } else if (msg.includes('Email not confirmed')) {
        setError('Email non ancora confermata: controlla la tua posta e clicca sul link di attivazione.');
      } else {
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="auth-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.18, ease: PREMIUM_EASE } }}
          exit={{ opacity: 0, transition: { duration: 0.14, ease: PREMIUM_EASE } }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0C]/70 p-4 backdrop-blur-[2px] sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="auth-modal-title"
          onClick={onClose}
        >
          <motion.div
            key="auth-panel"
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
            className="max-h-[92vh] w-full max-w-lg overflow-y-auto border-2 border-[#09090B] bg-white text-[#09090B] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top bar */}
            <div className="flex items-center justify-between border-b border-[#E4E4E7] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <BrandLogo size="sm" />
                <BrandMark name="2getus" className="text-xl leading-none" />
                <span className="text-xs text-[#52525B]">·</span>
                <span id="auth-modal-title" className="text-xs font-semibold text-[#52525B]">
                  {mode === 'login' ? 'Accesso account' : 'Nuova registrazione'}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Chiudi finestra accesso"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E4E4E7] text-[#0B0B0C] transition-colors hover:bg-[#F6F6F7]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-7">
              {/* Auth mode tabs */}
              <div
                role="tablist"
                aria-label="Modalità accesso"
                className="grid grid-cols-2 gap-1 rounded-md bg-[#F6F6F7] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'register'}
                  onClick={() => {
                    setMode('register');
                    setError(null);
                    setInfoMessage(null);
                  }}
                  className={`rounded py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                    mode === 'register'
                      ? 'bg-white text-[#0B0B0C] shadow-xs'
                      : 'text-[#4A4A52] hover:text-[#0B0B0C]'
                  }`}
                >
                  Registrati
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'login'}
                  onClick={() => {
                    setMode('login');
                    setError(null);
                    setInfoMessage(null);
                  }}
                  className={`rounded py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                    mode === 'login'
                      ? 'bg-white text-[#0B0B0C] shadow-xs'
                      : 'text-[#4A4A52] hover:text-[#0B0B0C]'
                  }`}
                >
                  Accedi
                </button>
              </div>

              {/* Role selector: Medico vs Utente */}
              <div className="mt-5">
                <div className="text-xs font-semibold text-[#0B0B0C]">Seleziona il profilo</div>
                <div className="mt-2 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setRole('medico');
                      setError(null);
                      setInfoMessage(null);
                    }}
                    className={`flex flex-col items-start rounded-md border p-3.5 text-left transition-colors ${
                      role === 'medico'
                        ? 'border-[#DC2626] bg-[#FEF2F2]/60'
                        : 'border-[#E4E4E7] bg-white hover:border-[#0B0B0C]'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#0B0B0C]">
                      <Stethoscope className="h-4 w-4 text-[#DC2626]" />
                      <span>Medico</span>
                    </div>
                    <span className="mt-1 text-xs leading-snug text-[#4A4A52]">
                      Ingresso diretto a 2getSIM, 2gether e 2getbook
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setRole('utente');
                      setError(null);
                      setInfoMessage(null);
                    }}
                    className={`flex flex-col items-start rounded-md border p-3.5 text-left transition-colors ${
                      role === 'utente'
                        ? 'border-[#DC2626] bg-[#FEF2F2]/60'
                        : 'border-[#E4E4E7] bg-white hover:border-[#0B0B0C]'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#0B0B0C]">
                      <UserRound className="h-4 w-4 text-[#DC2626]" />
                      <span>Utente</span>
                    </div>
                    <span className="mt-1 text-xs leading-snug text-[#4A4A52]">
                      Caregiver virtuale 2getU e stile di vita
                    </span>
                  </button>
                </div>
              </div>

              {/* Quick fill demo strip */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-y border-[#E4E4E7] py-2.5 text-xs">
                <span className="text-[#4A4A52]">Compilazione rapida demo:</span>
                <button
                  type="button"
                  onClick={() => fillDemoProfile(role)}
                  className="font-semibold text-[#DC2626] underline-offset-4 hover:underline"
                >
                  Inserisci dati demo {role === 'medico' ? 'Medico' : 'Utente'}
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                {mode === 'register' && (
                  <div>
                    <label htmlFor="auth-name" className="block text-xs font-semibold text-[#0B0B0C]">
                      Nome e cognome
                    </label>
                    <input
                      id="auth-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={role === 'medico' ? 'Dott. Marco Rossi' : 'Paolo Cattaneo'}
                      className="mt-1 w-full rounded-md border border-[#E4E4E7] px-3 py-2 text-sm text-[#0B0B0C] outline-none focus:border-[#0B0B0C]"
                    />
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="auth-email" className="block text-xs font-semibold text-[#0B0B0C]">
                      Email
                    </label>
                    <input
                      id="auth-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={role === 'medico' ? 'nome@ospedale.it' : 'nome@email.it'}
                      className="mt-1 w-full rounded-md border border-[#E4E4E7] px-3 py-2 text-sm text-[#0B0B0C] outline-none focus:border-[#0B0B0C]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="auth-password"
                      className="block text-xs font-semibold text-[#0B0B0C]"
                    >
                      Password
                    </label>
                    <input
                      id="auth-password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Minimo 6 caratteri"
                      className="mt-1 w-full rounded-md border border-[#E4E4E7] px-3 py-2 text-sm text-[#0B0B0C] outline-none focus:border-[#0B0B0C]"
                    />
                  </div>
                </div>

                {mode === 'register' && role === 'medico' && (
                  <>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="auth-specialty"
                          className="block text-xs font-semibold text-[#0B0B0C]"
                        >
                          Specialità clinica
                        </label>
                        <select
                          id="auth-specialty"
                          value={specialty}
                          onChange={(e) => setSpecialty(e.target.value)}
                          className="mt-1 w-full rounded-md border border-[#E4E4E7] bg-white px-3 py-2 text-sm text-[#0B0B0C] outline-none focus:border-[#0B0B0C]"
                        >
                          <option value="Urologia">Urologia</option>
                          <option value="Oncologia Medica">Oncologia Medica</option>
                          <option value="Ginecologia Oncologica">Ginecologia Oncologica</option>
                          <option value="Chirurgia Generale">Chirurgia Generale</option>
                          <option value="Chirurgia Toracica / Pneumologia">
                            Chirurgia Toracica / Pneumologia
                          </option>
                          <option value="Radioterapia / Altra disciplina">
                            Radioterapia / Altra disciplina
                          </option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="auth-order"
                          className="block text-xs font-semibold text-[#0B0B0C]"
                        >
                          Iscrizione OMCeO (facoltativa)
                        </label>
                        <input
                          id="auth-order"
                          type="text"
                          value={orderNumber}
                          onChange={(e) => setOrderNumber(e.target.value)}
                          placeholder="Es. GE-14829"
                          className="font-metrics mt-1 w-full rounded-md border border-[#E4E4E7] px-3 py-2 text-sm text-[#0B0B0C] outline-none focus:border-[#0B0B0C]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="auth-center"
                        className="block text-xs font-semibold text-[#0B0B0C]"
                      >
                        Centro clinico di appartenenza
                      </label>
                      <input
                        id="auth-center"
                        type="text"
                        value={center}
                        onChange={(e) => setCenter(e.target.value)}
                        placeholder="Es. Centro Clinico Area Nord-Ovest"
                        className="mt-1 w-full rounded-md border border-[#E4E4E7] px-3 py-2 text-sm text-[#0B0B0C] outline-none focus:border-[#0B0B0C]"
                      />
                    </div>
                  </>
                )}

                {mode === 'register' && role === 'utente' && (
                  <div>
                    <label htmlFor="auth-year" className="block text-xs font-semibold text-[#0B0B0C]">
                      Anno di nascita (facoltativo)
                    </label>
                    <input
                      id="auth-year"
                      type="text"
                      value={birthYear}
                      onChange={(e) => setBirthYear(e.target.value)}
                      placeholder="1959"
                      className="font-metrics mt-1 w-full rounded-md border border-[#E4E4E7] px-3 py-2 text-sm text-[#0B0B0C] outline-none focus:border-[#0B0B0C]"
                    />
                  </div>
                )}

                {error && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-md border border-[#DC2626] bg-[#FEF2F2] px-3.5 py-2.5 text-xs text-[#991B1B]"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" />
                    <span>{error}</span>
                  </div>
                )}

                {infoMessage && (
                  <div
                    role="status"
                    className="flex items-start gap-2 rounded-md border border-[#16A34A] bg-[#F0FDF4] px-3.5 py-2.5 text-xs text-[#166534]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                    <span>{infoMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-md bg-[#DC2626] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B91C1C] disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Connessione in corso...</span>
                    </>
                  ) : (
                    <>
                      <span>
                        {mode === 'login'
                          ? `Accedi come ${role === 'medico' ? 'Medico' : 'Utente'}`
                          : `Completa registrazione ${role === 'medico' ? 'Medico' : 'Utente'}`}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
