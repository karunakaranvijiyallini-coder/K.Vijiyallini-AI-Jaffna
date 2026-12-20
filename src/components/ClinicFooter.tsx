import { CLINIC_INFO, type PageRoute } from '../data/clinicData';

interface ClinicFooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function ClinicFooter({ onNavigate }: ClinicFooterProps) {
  return (
    <footer id="contact" className="clinic-gradient mt-auto text-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="font-display text-lg font-bold tracking-tight">
              {CLINIC_INFO.fullName}
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/90">
              {CLINIC_INFO.tagline}
            </p>
          </div>

          <div>
            <h2 className="font-display text-base font-bold text-white">
              Contact Details
            </h2>
            <address className="mt-3 space-y-1.5 text-sm not-italic text-white/90">
              <p>{CLINIC_INFO.address}</p>
              <p>
                Phone:{' '}
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="font-medium underline decoration-white/50 underline-offset-2 transition-colors hover:text-white hover:decoration-white focus-visible:outline-2 focus-visible:outline-white"
                >
                  <span className="tabular-nums">{CLINIC_INFO.phoneDisplay}</span>
                </a>
              </p>
              <p>
                Email:{' '}
                <a
                  href={CLINIC_INFO.emailHref}
                  className="font-medium underline decoration-white/50 underline-offset-2 transition-colors hover:text-white hover:decoration-white focus-visible:outline-2 focus-visible:outline-white"
                >
                  {CLINIC_INFO.email}
                </a>
              </p>
            </address>
          </div>

          <div>
            <h2 className="font-display text-base font-bold text-white">
              Quick Links
            </h2>
            <ul className="mt-3 space-y-1.5 text-sm text-white/90">
              <li>
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home');
                  }}
                  className="inline-block py-0.5 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-white"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#doctors"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('doctors');
                  }}
                  className="inline-block py-0.5 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-white"
                >
                  Doctors &amp; Schedule
                </a>
              </li>
              <li>
                <a
                  href="#appointment"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('appointment');
                  }}
                  className="inline-block py-0.5 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-white"
                >
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-white/20 pt-5 text-center text-xs text-white/85 sm:text-sm">
          <p>
            &copy; {new Date().getFullYear()} {CLINIC_INFO.fullName} · Quality
            health with care and trust
          </p>
        </div>
      </div>
    </footer>
  );
}
