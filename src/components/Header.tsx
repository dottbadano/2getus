import { useEffect, useRef, useState } from 'react';
import { ChevronDown, LogOut, Menu, UserRound, X } from 'lucide-react';
import { AuthMode, DemoSession, UserRole } from '../types/portal';
import { BrandLogo, BrandMark } from './BrandMark';

interface HeaderProps {
  session: DemoSession | null;
  activeView: 'portal' | 'welcome';
  onNavigateSection: (sectionId: string) => void;
  onOpenAuth: (mode: AuthMode, role?: UserRole) => void;
  onOpenWelcome: () => void;
  onReturnToPortal: () => void;
  onLogout: () => void;
}

export function Header({
  session,
  activeView,
  onNavigateSection,
  onOpenAuth,
  onOpenWelcome,
  onReturnToPortal,
  onLogout,
}: HeaderProps) {
  const [registerMenuOpen, setRegisterMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setRegisterMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setRegisterMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleLinkClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header className="sticky top-0 z-30 border-b-2 border-[#09090B] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Official 2getus Logo + Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onReturnToPortal();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626]"
          aria-label="2getus home"
        >
          <BrandLogo size="sm" />
          <BrandMark name="2getus" className="text-2xl leading-none" />
        </a>

        {/* Zone 2: Quick section links */}
        <nav aria-label="Sezioni ecosistema 2getus" className="hidden items-center gap-6 lg:gap-8 md:flex">
          {(
            [
              { id: '2getsim', brand: '2getSIM' },
              { id: '2gether', brand: '2gether' },
              { id: '2getu', brand: '2getU' },
            ] as const
          ).map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.id);
              }}
              className="text-lg whitespace-nowrap shrink-0 underline-offset-8 transition-opacity hover:underline"
            >
              <BrandMark name={item.brand} className="font-bold" />
            </a>
          ))}
          <a
            href="#usa-2getsim-live"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('usa-2getsim-live');
            }}
            className="inline-flex items-baseline gap-1 border-l border-[#E4E4E7] pl-6 text-sm font-bold text-[#09090B] whitespace-nowrap shrink-0 underline-offset-8 transition-colors hover:text-[#DC2626] hover:underline"
          >
            <span>Usa</span>
            <BrandMark name="2getsim" className="text-base font-bold" />
            <span>Live</span>
          </a>
        </nav>

        {/* Zone 3: Accedi & Registrati (with Medico / Utente quick choice) or active session */}
        <div className="flex items-center gap-3 shrink-0">
          {session ? (
            <div className="hidden items-center gap-2.5 sm:flex">
              {activeView === 'portal' ? (
                <button
                  type="button"
                  onClick={onOpenWelcome}
                  className="inline-flex items-center gap-2 rounded-[4px] border-2 border-[#09090B] bg-[#09090B] px-3.5 py-2 text-xs font-bold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#27272A]"
                >
                  <UserRound className="h-3.5 w-3.5 shrink-0" />
                  <span>Area {session.role === 'medico' ? 'Medico' : 'Utente'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onReturnToPortal}
                  className="inline-flex items-center rounded-[4px] border-2 border-[#09090B] bg-white px-3.5 py-2 text-xs font-bold text-[#09090B] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F4F4F5]"
                >
                  Torna al portale
                </button>
              )}
              <button
                type="button"
                onClick={onLogout}
                aria-label="Esci dalla sessione demo"
                className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#E4E4E7] px-3 py-2 text-xs font-semibold text-[#52525B] whitespace-nowrap shrink-0 transition-colors hover:border-[#09090B] hover:text-[#09090B]"
              >
                <LogOut className="h-3.5 w-3.5 shrink-0" />
                <span>Esci</span>
              </button>
            </div>
          ) : (
            <div className="hidden items-center gap-2.5 sm:flex" ref={menuRef}>
              <button
                type="button"
                onClick={() => {
                  setRegisterMenuOpen(false);
                  onOpenAuth('login');
                }}
                className="rounded-[4px] border-2 border-[#09090B] bg-white px-4 py-1.5 text-xs font-bold text-[#09090B] whitespace-nowrap shrink-0 transition-colors hover:bg-[#09090B] hover:text-white"
              >
                Accedi
              </button>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setRegisterMenuOpen((prev) => !prev)}
                  aria-expanded={registerMenuOpen}
                  aria-haspopup="menu"
                  className="inline-flex items-center gap-1.5 rounded-[4px] border-2 border-[#DC2626] bg-[#DC2626] px-4 py-1.5 text-xs font-bold text-white whitespace-nowrap shrink-0 transition-colors hover:border-[#B91C1C] hover:bg-[#B91C1C]"
                >
                  <span>Registrati</span>
                  <ChevronDown className="h-3.5 w-3.5 shrink-0" />
                </button>

                {registerMenuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-64 border-2 border-[#09090B] bg-white p-1.5 shadow-xl"
                  >
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setRegisterMenuOpen(false);
                        onOpenAuth('register', 'medico');
                      }}
                      className="flex w-full flex-col px-3 py-2.5 text-left transition-colors hover:bg-[#F4F4F5]"
                    >
                      <span className="text-sm font-bold text-[#09090B]">
                        Registrati come Medico
                      </span>
                      <span className="mt-0.5 text-xs text-[#52525B]">
                        Accesso a 2getSIM e corsi 2gether
                      </span>
                    </button>
                    <div className="my-1 border-t border-[#E4E4E7]" />
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setRegisterMenuOpen(false);
                        onOpenAuth('register', 'utente');
                      }}
                      className="flex w-full flex-col px-3 py-2.5 text-left transition-colors hover:bg-[#F4F4F5]"
                    >
                      <span className="text-sm font-bold text-[#09090B]">
                        Registrati come Utente
                      </span>
                      <span className="mt-0.5 text-xs text-[#52525B]">
                        Reminder personale e caregiver virtuale 2getU
                      </span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Chiudi menu' : 'Apri menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border-2 border-[#09090B] text-[#09090B] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E4E4E7] bg-white px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Menu mobile">
            {(
              [
                { id: '2getsim', brand: '2getSIM' },
                { id: '2gether', brand: '2gether' },
                { id: '2getu', brand: '2getU' },
              ] as const
            ).map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className="py-1.5 text-xl"
              >
                <BrandMark name={item.brand} />
              </a>
            ))}
            <a
              href="#usa-2getsim-live"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('usa-2getsim-live');
              }}
              className="inline-flex items-baseline gap-1.5 border-t border-[#E4E4E7] pt-3 text-lg font-bold text-[#09090B]"
            >
              <span>Usa</span>
              <BrandMark name="2getsim" className="text-xl" />
              <span>Live</span>
            </a>
          </nav>

          <div className="mt-4 flex flex-col gap-2 border-t border-[#E4E4E7] pt-4">
            {session ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (activeView === 'portal') onOpenWelcome();
                    else onReturnToPortal();
                  }}
                  className="w-full rounded-[4px] bg-[#09090B] px-4 py-2.5 text-sm font-bold text-white"
                >
                  {activeView === 'portal'
                    ? `Vai all'Area ${session.role === 'medico' ? 'Medico' : 'Utente'}`
                    : 'Torna al portale'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onLogout();
                  }}
                  className="w-full rounded-[4px] border border-[#E4E4E7] px-4 py-2.5 text-sm font-semibold text-[#09090B]"
                >
                  Esci dalla sessione
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAuth('login');
                  }}
                  className="w-full rounded-[4px] border-2 border-[#09090B] px-4 py-2.5 text-sm font-bold text-[#09090B]"
                >
                  Accedi
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAuth('register', 'medico');
                  }}
                  className="w-full rounded-[4px] bg-[#DC2626] px-4 py-2.5 text-sm font-bold text-white"
                >
                  Registrati come Medico
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAuth('register', 'utente');
                  }}
                  className="w-full rounded-[4px] bg-[#09090B] px-4 py-2.5 text-sm font-bold text-white"
                >
                  Registrati come Utente (2getU)
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
