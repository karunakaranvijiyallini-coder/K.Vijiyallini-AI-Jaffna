import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { CLINIC_INFO, type PageRoute } from '../data/clinicData';

interface ClinicHeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onContactClick: () => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'doctors', label: 'Doctors' },
  { id: 'appointment', label: 'Appointment' },
];

export function ClinicHeader({
  currentPage,
  onNavigate,
  onContactClick,
}: ClinicHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [menuOpen]);

  const handleNavSelection = (page: PageRoute) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  const handleContactSelection = () => {
    setMenuOpen(false);
    onContactClick();
  };

  return (
    <header className="clinic-gradient sticky top-0 z-50 text-white shadow-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand mark & wordmark (single line, never overflows mobile) */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavSelection('home');
          }}
          className="flex min-w-0 shrink-0 items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-0.5 sm:h-10 sm:w-10">
            <img
              src={CLINIC_INFO.logo}
              alt="Vaddu Care Clinic Logo"
              className="h-full w-full object-contain"
              referrerPolicy="no-referrer"
            />
          </span>
          <span className="font-display truncate text-base font-bold tracking-tight whitespace-nowrap sm:text-lg">
            {CLINIC_INFO.shortName}
          </span>
        </a>

        {/* Zone 2: Desktop navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex lg:gap-8"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavSelection(item.id);
                }}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                  isActive
                    ? 'text-white'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 -bottom-0.5 left-0 h-0.5 rounded-full bg-white transition-transform duration-150 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleContactSelection();
            }}
            className="py-1 text-sm font-medium whitespace-nowrap shrink-0 text-white/85 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Contact Us
          </a>
        </nav>

        {/* Zone 3: Primary desktop action & mobile menu toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => handleNavSelection('appointment')}
            className="hidden min-h-[40px] items-center justify-center rounded-lg bg-white px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 text-[#085d99] transition-colors hover:bg-sky-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:inline-flex"
          >
            Book Appointment
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:hidden"
          >
            {menuOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile backdrop */}
      {menuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-x-0 top-16 bottom-0 z-40 bg-slate-950/40 backdrop-blur-[2px] md:hidden"
        />
      )}

      {/* Mobile slide-down menu panel */}
      <nav
        id="mobile-menu"
        aria-label="Mobile navigation"
        className={`absolute inset-x-0 top-16 z-50 origin-top border-t border-white/15 bg-[#074d80] text-white shadow-xl transition-all duration-200 ease-out md:hidden ${
          menuOpen
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none invisible -translate-y-2 opacity-0'
        }`}
      >
        <div className="mx-auto flex max-w-6xl flex-col px-4 py-3">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavSelection(item.id);
                }}
                className={`flex min-h-[48px] items-center justify-between border-b border-white/10 px-2 text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-white ${
                  isActive
                    ? 'font-semibold text-white'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span className="text-xs font-medium text-sky-200">
                    Current
                  </span>
                )}
              </a>
            );
          })}

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleContactSelection();
            }}
            className="flex min-h-[48px] items-center border-b border-white/10 px-2 text-base font-medium text-white/85 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-white"
          >
            Contact Us
          </a>

          <div className="flex flex-col gap-3 pt-4 pb-2">
            <button
              type="button"
              onClick={() => handleNavSelection('appointment')}
              className="flex min-h-[48px] w-full items-center justify-center rounded-lg bg-white px-4 py-3 text-base font-semibold text-[#085d99] transition-colors hover:bg-sky-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Book Appointment
            </button>

            <a
              href={CLINIC_INFO.phoneHref}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-white/25 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span className="tabular-nums">{CLINIC_INFO.phoneDisplay}</span>
            </a>

            <p className="pt-1 text-center text-xs text-white/80">
              Open daily · {CLINIC_INFO.openingHoursSummary}
            </p>
          </div>
        </div>
      </nav>
    </header>
  );
}
