import { useEffect, useState } from 'react';
import { CalendarDays, CheckCircle2, Clock, Users } from 'lucide-react';
import {
  CLINIC_INFO,
  CLINIC_SERVICES,
  OPENING_HOURS,
  WHY_CHOOSE_US,
  isClinicOpenNow,
  type PageRoute,
} from '../data/clinicData';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [isOpen, setIsOpen] = useState<boolean>(() => isClinicOpenNow());
  const [heroImgError, setHeroImgError] = useState(false);
  const [pharmacyImgError, setPharmacyImgError] = useState(false);

  useEffect(() => {
    const updateStatus = () => setIsOpen(isClinicOpenNow());
    const intervalId = window.setInterval(updateStatus, 60_000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
      {/* Colorful Full-Width Hero Banner with Clinic Photo */}
      <section className="relative overflow-hidden rounded-2xl bg-[#064e85] text-white shadow-lg">
        {!heroImgError && (
          <img
            src={CLINIC_INFO.appointmentBanner}
            alt="Smiling family welcomed at Vaddu Care Private Clinic reception"
            onError={() => setHeroImgError(true)}
            className="absolute inset-0 h-full w-full object-cover object-[72%_25%]"
            referrerPolicy="no-referrer"
          />
        )}
        <div
          aria-hidden="true"
          className="clinic-hero-overlay absolute inset-0"
        />

        <div className="relative z-10 max-w-2xl p-6 sm:p-10 lg:p-14">
          <p className="text-sm font-semibold text-cyan-200">
            {CLINIC_INFO.locationLabel}
          </p>
          <h1 className="font-display mt-2.5 text-[clamp(2rem,4.4vw,3.35rem)] leading-[1.1] font-extrabold tracking-tight text-white">
            {CLINIC_INFO.tagline}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-sky-50 sm:text-lg">
            {CLINIC_INFO.heroDescription}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => onNavigate('appointment')}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-base font-bold whitespace-nowrap text-[#064e85] shadow-sm transition-colors hover:bg-cyan-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <CalendarDays className="h-5 w-5" aria-hidden="true" />
              <span>Book Appointment</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('doctors')}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border-2 border-white/80 bg-[#064e85]/35 px-6 py-3 text-base font-semibold whitespace-nowrap text-white backdrop-blur-[2px] transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Users className="h-5 w-5" aria-hidden="true" />
              <span>View Doctors</span>
            </button>
          </div>

          {/* Live Clinic Status */}
          <div
            className="mt-8 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-white/25 pt-5 text-sm text-white"
            aria-live="polite"
          >
            <Clock
              className={`h-4 w-4 shrink-0 ${
                isOpen ? 'text-emerald-300' : 'text-rose-200'
              }`}
              aria-hidden="true"
            />
            <span className="font-semibold">Clinic Status:</span>
            <span
              className={`font-bold ${
                isOpen ? 'text-emerald-200' : 'text-rose-200'
              }`}
            >
              {isOpen ? 'Open Now' : 'Closed'}
            </span>
            <span aria-hidden="true" className="text-white/45">
              ·
            </span>
            <span className="tabular-nums text-sky-50">
              Opening hours: {CLINIC_INFO.openingHoursSummary}
            </span>
          </div>
        </div>
      </section>

      {/* Services Section with Colorful Accent Cards */}
      <section className="mt-12 sm:mt-14" aria-labelledby="services-heading">
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-[#0b7a72]">Our Services</p>
          <h2
            id="services-heading"
            className="font-display mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl"
          >
            Healthcare services for every stage of life
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          {CLINIC_SERVICES.map((service) => (
            <article
              key={service.id}
              className={`flex flex-col overflow-hidden rounded-2xl border shadow-sm transition-transform duration-150 hover:-translate-y-1 hover:shadow-md ${service.surfaceClass}`}
            >
              <div
                aria-hidden="true"
                className={`h-1.5 w-full bg-gradient-to-r ${service.accentBar}`}
              />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white p-2 shadow-sm">
                    <img
                      src={service.image}
                      alt={service.alt}
                      className="h-full w-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <span
                    className={`font-mono text-sm font-bold tabular-nums ${service.indexColor}`}
                  >
                    {service.index}
                  </span>
                </div>
                <h3 className="font-display mt-5 text-lg font-bold text-slate-900">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Visual Care & Pharmacy Spotlight (with uploaded backimage + generated pharmacy photo) */}
      <section className="mt-12 overflow-hidden rounded-2xl border border-sky-200/80 bg-white shadow-sm sm:mt-14">
        <div className="grid items-stretch lg:grid-cols-12">
          <div className="relative min-h-[220px] bg-gradient-to-br from-sky-100 to-teal-100 sm:min-h-[280px] lg:col-span-6 lg:min-h-full">
            {!pharmacyImgError ? (
              <img
                src={CLINIC_INFO.pharmacyBanner}
                alt="Friendly pharmacist at Vaddu Care clinic pharmacy counter"
                onError={() => setPharmacyImgError(true)}
                className="h-full w-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
            ) : (
              <img
                src={CLINIC_INFO.heroImage}
                alt="Vaddu Care medical professional"
                className="h-full w-full object-cover object-right-top"
                referrerPolicy="no-referrer"
              />
            )}
          </div>

          <div className="relative flex flex-col justify-center overflow-hidden p-6 sm:p-8 lg:col-span-6 lg:p-10">
            <img
              src={CLINIC_INFO.heroImage}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute right-0 bottom-0 hidden h-full w-1/2 object-cover object-right opacity-15 sm:block"
              referrerPolicy="no-referrer"
            />
            <div className="relative z-10">
              <p className="text-sm font-bold text-[#085d99]">
                Patient-First Care
              </p>
              <h2 className="font-display mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Trusted consultation &amp; pharmacy guidance under one roof
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                From routine check-ups and paediatric care to clear prescription
                advice, our clinic makes visiting the doctor calm and
                straightforward for the whole family.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('doctors')}
                className="mt-6 inline-flex min-h-[46px] items-center justify-center rounded-lg bg-gradient-to-r from-[#085d99] to-[#0b7a72] px-6 py-2.5 text-sm font-semibold whitespace-nowrap text-white shadow-sm transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#085d99]"
              >
                Meet Our Specialists
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Colorful Opening Hours & Why Choose Us Cards */}
      <section className="mt-12 grid grid-cols-1 gap-6 sm:mt-14 md:grid-cols-2">
        <div className="clinic-card-blue rounded-2xl p-6 text-white shadow-md sm:p-8">
          <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
            Opening Hours
          </h2>
          <p className="mt-1.5 text-sm text-sky-100">
            Consistent daily consultation hours for walk-in and booked visits.
          </p>
          <dl className="mt-6 divide-y divide-white/20">
            {OPENING_HOURS.map((row) => (
              <div
                key={row.label}
                className="flex flex-wrap items-center justify-between gap-2 py-3.5 text-sm sm:text-[15px]"
              >
                <dt className="font-medium text-sky-100">{row.label}</dt>
                <dd className="font-bold tabular-nums text-white">
                  {row.hours}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="clinic-card-teal rounded-2xl p-6 text-white shadow-md sm:p-8">
          <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
            Why Choose Us?
          </h2>
          <p className="mt-1.5 text-sm text-teal-100">
            Focused on reliable, respectful care for Vaddukkoddai families.
          </p>
          <ul className="mt-6 space-y-3.5">
            {WHY_CHOOSE_US.map((reason) => (
              <li
                key={reason}
                className="flex items-start gap-3 text-sm text-white sm:text-[15px]"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-cyan-200"
                  aria-hidden="true"
                />
                <span className="font-semibold text-white">{reason}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
