import { useState } from 'react';
import { CalendarDays, ChevronDown, ChevronUp } from 'lucide-react';
import { CLINIC_INFO, DOCTORS, type Doctor } from '../data/clinicData';

interface DoctorsPageProps {
  onBookDoctor: (doctorName: string) => void;
}

const DOCTOR_THEMES: Record<
  string,
  { accentBar: string; backdrop: string; specialtyColor: string }
> = {
  doctor1: {
    accentBar: 'from-sky-500 to-blue-600',
    backdrop: 'from-sky-100 via-blue-50 to-cyan-50',
    specialtyColor: 'text-[#085d99]',
  },
  doctor2: {
    accentBar: 'from-teal-500 to-emerald-500',
    backdrop: 'from-teal-100 via-emerald-50 to-cyan-50',
    specialtyColor: 'text-[#0b7a72]',
  },
  doctor3: {
    accentBar: 'from-indigo-500 to-sky-500',
    backdrop: 'from-indigo-100 via-sky-50 to-blue-50',
    specialtyColor: 'text-indigo-700',
  },
};

export function DoctorsPage({ onBookDoctor }: DoctorsPageProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const [bannerError, setBannerError] = useState(false);

  const toggleDoctorDetails = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
      {/* Colorful Full-Width Doctors Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-[#064e85] text-white shadow-lg">
        {!bannerError && (
          <img
            src={CLINIC_INFO.doctorsBanner}
            alt="Vaddu Care doctors collaborating in a bright modern corridor"
            onError={() => setBannerError(true)}
            className="absolute inset-0 h-full w-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
        )}
        <div
          aria-hidden="true"
          className="clinic-hero-overlay absolute inset-0"
        />
        <div className="relative z-10 max-w-2xl p-6 sm:p-10 lg:p-12">
          <p className="text-sm font-semibold text-cyan-200">Our Doctors</p>
          <h1 className="font-display mt-2 text-[clamp(1.85rem,3.8vw,3rem)] leading-[1.12] font-extrabold tracking-tight text-white">
            Weekly consultation schedule
          </h1>
          <p className="mt-3 text-base leading-relaxed text-sky-50 sm:text-lg">
            View available consultation days, times, and fees for our dedicated
            medical specialists.
          </p>
        </div>
      </section>

      {/* Weekly Schedule: Desktop/Tablet Table */}
      <section className="mt-10" aria-labelledby="schedule-heading">
        <h2
          id="schedule-heading"
          className="font-display mb-4 text-xl font-bold text-slate-900 sm:text-2xl"
        >
          Consultation timetable
        </h2>

        <div className="hidden overflow-hidden rounded-2xl border border-sky-200/80 bg-white shadow-sm sm:block">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="clinic-gradient text-white">
                  <th scope="col" className="px-5 py-4 font-bold">
                    Doctor
                  </th>
                  <th scope="col" className="px-5 py-4 font-bold">
                    Specialty
                  </th>
                  <th scope="col" className="px-5 py-4 font-bold">
                    Days
                  </th>
                  <th scope="col" className="px-5 py-4 font-bold">
                    Time
                  </th>
                  <th scope="col" className="px-5 py-4 text-right font-bold">
                    Consultation Fee
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {DOCTORS.map((doctor, index) => (
                  <tr
                    key={doctor.id}
                    className={`transition-colors hover:bg-cyan-50/70 ${
                      index % 2 === 1 ? 'bg-sky-50/35' : 'bg-white'
                    }`}
                  >
                    <td className="px-5 py-4 font-bold text-slate-900">
                      {doctor.name}
                    </td>
                    <td className="px-5 py-4 font-medium text-[#0b7a72]">
                      {doctor.specialty}
                    </td>
                    <td className="px-5 py-4 text-slate-700">
                      {doctor.daysShort}
                    </td>
                    <td className="px-5 py-4 tabular-nums text-slate-700">
                      {doctor.time}
                    </td>
                    <td className="px-5 py-4 text-right font-bold tabular-nums text-[#085d99]">
                      {doctor.fee}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Weekly Schedule: Stacked Mobile Cards */}
        <div className="space-y-3 sm:hidden">
          {DOCTORS.map((doctor) => {
            const theme = DOCTOR_THEMES[doctor.id] ?? DOCTOR_THEMES.doctor1;
            return (
              <div
                key={doctor.id}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
              >
                <div
                  aria-hidden="true"
                  className={`h-1 w-full bg-gradient-to-r ${theme.accentBar}`}
                />
                <div className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-base font-bold text-slate-900">
                        {doctor.name}
                      </h3>
                      <p className={`text-sm font-medium ${theme.specialtyColor}`}>
                        {doctor.specialty}
                      </p>
                    </div>
                    <span className="shrink-0 text-sm font-bold tabular-nums text-slate-900">
                      {doctor.fee}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-slate-100 pt-3 text-sm text-slate-600">
                    <span>{doctor.daysShort}</span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span className="tabular-nums">{doctor.time}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Doctor Profile Cards */}
      <section className="mt-12" aria-labelledby="profiles-heading">
        <h2
          id="profiles-heading"
          className="font-display text-2xl font-bold tracking-tight text-slate-900"
        >
          Meet our specialists
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DOCTORS.map((doctor: Doctor) => {
            const isExpanded = Boolean(expandedIds[doctor.id]);
            const hasImageError = Boolean(imageErrors[doctor.id]);
            const theme = DOCTOR_THEMES[doctor.id] ?? DOCTOR_THEMES.doctor1;

            return (
              <article
                key={doctor.id}
                className="flex w-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-transform duration-150 hover:-translate-y-1 hover:shadow-md"
              >
                <div
                  aria-hidden="true"
                  className={`h-1.5 w-full bg-gradient-to-r ${theme.accentBar}`}
                />
                <div
                  className={`aspect-[4/3] w-full overflow-hidden bg-gradient-to-b ${theme.backdrop}`}
                >
                  {!hasImageError ? (
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      onError={() =>
                        setImageErrors((prev) => ({ ...prev, [doctor.id]: true }))
                      }
                      className="h-full w-full object-cover object-top"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center p-6 text-center">
                      <span className="font-display text-2xl font-bold text-[#085d99]">
                        {doctor.name
                          .replace('Dr. ', '')
                          .split(' ')
                          .map((part) => part[0])
                          .join('')}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    {doctor.name}
                  </h3>
                  <p className={`mt-0.5 text-sm font-semibold ${theme.specialtyColor}`}>
                    {doctor.specialty}
                  </p>

                  <div className="mt-4 flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => toggleDoctorDetails(doctor.id)}
                      aria-expanded={isExpanded}
                      aria-controls={`details-${doctor.id}`}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:border-[#085d99] hover:bg-sky-50 hover:text-[#085d99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#085d99]"
                    >
                      <span>{isExpanded ? 'Hide Details' : 'Show Details'}</span>
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>

                    {isExpanded && (
                      <dl
                        id={`details-${doctor.id}`}
                        className="space-y-2 rounded-lg bg-sky-50/75 p-4 text-sm text-slate-700"
                      >
                        <div className="flex justify-between gap-3">
                          <dt className="font-semibold text-slate-900">Available</dt>
                          <dd className="text-right">{doctor.daysFull}</dd>
                        </div>
                        <div className="flex justify-between gap-3">
                          <dt className="font-semibold text-slate-900">Time</dt>
                          <dd className="text-right tabular-nums">{doctor.time}</dd>
                        </div>
                        <div className="flex justify-between gap-3">
                          <dt className="font-semibold text-slate-900">Fee</dt>
                          <dd className="text-right font-bold tabular-nums text-[#085d99]">
                            {doctor.fee}
                          </dd>
                        </div>
                      </dl>
                    )}

                    <button
                      type="button"
                      onClick={() => onBookDoctor(doctor.name)}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#085d99] to-[#0b7a72] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#085d99]"
                    >
                      <CalendarDays className="h-4 w-4" aria-hidden="true" />
                      <span>Book Consultation</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
