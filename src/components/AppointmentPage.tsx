import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Clock, MapPin, Phone } from 'lucide-react';
import { CLINIC_INFO, DOCTORS } from '../data/clinicData';

interface AppointmentPageProps {
  preselectedDoctor?: string;
}

interface SubmittedAppointment {
  patientName: string;
  phone: string;
  doctor: string;
  date: string;
  time: string;
  reason: string;
}

function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function AppointmentPage({ preselectedDoctor = '' }: AppointmentPageProps) {
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [doctor, setDoctor] = useState(preselectedDoctor);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [reason, setReason] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submitted, setSubmitted] = useState<SubmittedAppointment | null>(null);
  const [bannerError, setBannerError] = useState(false);
  const [sideImgError, setSideImgError] = useState(false);

  useEffect(() => {
    if (preselectedDoctor) {
      setDoctor(preselectedDoctor);
      setSubmitted(null);
      setErrorMessage('');
    }
  }, [preselectedDoctor]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = patientName.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName || !trimmedPhone || !doctor || !date || !time) {
      setErrorMessage('Please fill in all required fields.');
      setSubmitted(null);
      return;
    }

    if (!/^[0-9]{10}$/.test(trimmedPhone)) {
      setErrorMessage('Phone number must contain exactly 10 digits.');
      setSubmitted(null);
      return;
    }

    setErrorMessage('');
    setSubmitted({
      patientName: trimmedName,
      phone: trimmedPhone,
      doctor,
      date,
      time,
      reason: reason.trim(),
    });
  };

  const handleBookAnother = () => {
    setSubmitted(null);
    setPatientName('');
    setPhone('');
    setDate('');
    setTime('');
    setReason('');
    setErrorMessage('');
  };

  const today = getTodayDateString();

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
      {/* Colorful Full-Width Appointment Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-[#086e66] text-white shadow-lg">
        {!bannerError && (
          <img
            src={CLINIC_INFO.appointmentBanner}
            alt="Friendly nurse welcoming a family at clinic reception"
            onError={() => setBannerError(true)}
            className="absolute inset-0 h-full w-full object-cover object-[70%_30%]"
            referrerPolicy="no-referrer"
          />
        )}
        <div
          aria-hidden="true"
          className="clinic-hero-overlay absolute inset-0"
        />
        <div className="relative z-10 max-w-2xl p-6 sm:p-10 lg:p-12">
          <p className="text-sm font-semibold text-cyan-200">Appointment</p>
          <h1 className="font-display mt-2 text-[clamp(1.85rem,3.8vw,3rem)] leading-[1.12] font-extrabold tracking-tight text-white">
            Book a consultation
          </h1>
          <p className="mt-3 text-base leading-relaxed text-sky-50 sm:text-lg">
            Schedule your visit in under a minute. Open daily from{' '}
            <span className="font-semibold tabular-nums">
              {CLINIC_INFO.openingHoursSummary}
            </span>
            .
          </p>
        </div>
      </section>

      {/* Responsive 2-Column Booking Section */}
      <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Form Card */}
        <div className="overflow-hidden rounded-2xl border border-sky-200/80 bg-white shadow-md lg:col-span-7">
          <div
            aria-hidden="true"
            className="clinic-gradient h-2 w-full"
          />
          <div className="p-5 sm:p-8">
            {submitted ? (
              <div role="status" aria-live="polite" className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                </div>
                <h2 className="font-display mt-4 text-xl font-bold text-slate-900">
                  Appointment submitted successfully!
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Please keep your details handy when visiting the clinic.
                </p>

                <dl className="mt-6 divide-y divide-slate-100 rounded-xl border border-emerald-200/70 bg-emerald-50/40 px-4 text-left text-sm">
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="font-medium text-slate-600">Patient</dt>
                    <dd className="text-right font-semibold text-slate-900">
                      {submitted.patientName}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="font-medium text-slate-600">Phone</dt>
                    <dd className="text-right font-semibold tabular-nums text-slate-900">
                      {submitted.phone}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="font-medium text-slate-600">Doctor</dt>
                    <dd className="text-right font-semibold text-slate-900">
                      {submitted.doctor}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="font-medium text-slate-600">Date &amp; Time</dt>
                    <dd className="text-right font-semibold tabular-nums text-slate-900">
                      {submitted.date} · {submitted.time}
                    </dd>
                  </div>
                  {submitted.reason && (
                    <div className="py-3">
                      <dt className="font-medium text-slate-600">Reason for visit</dt>
                      <dd className="mt-1 text-slate-900">{submitted.reason}</dd>
                    </div>
                  )}
                </dl>

                <button
                  type="button"
                  onClick={handleBookAnother}
                  className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center rounded-lg bg-gradient-to-r from-[#085d99] to-[#0b7a72] px-6 py-3 text-base font-semibold text-white transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#085d99] sm:w-auto"
                >
                  Book Another Appointment
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <h2 className="font-display border-b border-slate-100 pb-3 text-lg font-bold text-[#085d99]">
                  Patient Details
                </h2>

                <div>
                  <label
                    htmlFor="patientName"
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Patient Name
                  </label>
                  <input
                    type="text"
                    id="patientName"
                    name="patientName"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    autoComplete="name"
                    placeholder="Enter full name"
                    required
                    className="min-h-[46px] w-full rounded-lg border border-slate-300 bg-sky-50/25 px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#085d99] focus:bg-white focus:ring-2 focus:ring-[#085d99]/20 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    inputMode="numeric"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ''))}
                    autoComplete="tel"
                    placeholder="Enter 10 digit number"
                    required
                    className="min-h-[46px] w-full rounded-lg border border-slate-300 bg-sky-50/25 px-3.5 py-2.5 text-base tabular-nums text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#085d99] focus:bg-white focus:ring-2 focus:ring-[#085d99]/20 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="doctor"
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Select Doctor
                  </label>
                  <select
                    id="doctor"
                    name="doctor"
                    value={doctor}
                    onChange={(e) => setDoctor(e.target.value)}
                    required
                    className="min-h-[46px] w-full rounded-lg border border-slate-300 bg-sky-50/25 px-3.5 py-2.5 text-base text-slate-900 transition-colors focus:border-[#085d99] focus:bg-white focus:ring-2 focus:ring-[#085d99]/20 focus:outline-none"
                  >
                    <option value="">Select Doctor</option>
                    {DOCTORS.map((doc) => (
                      <option key={doc.id} value={doc.name}>
                        {doc.name} — {doc.specialty}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="date"
                      className="mb-1.5 block text-sm font-semibold text-slate-800"
                    >
                      Appointment Date
                    </label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      min={today}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                      className="min-h-[46px] w-full rounded-lg border border-slate-300 bg-sky-50/25 px-3.5 py-2.5 text-base tabular-nums text-slate-900 transition-colors focus:border-[#085d99] focus:bg-white focus:ring-2 focus:ring-[#085d99]/20 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="time"
                      className="mb-1.5 block text-sm font-semibold text-slate-800"
                    >
                      Preferred Time
                    </label>
                    <input
                      type="time"
                      id="time"
                      name="time"
                      min="08:00"
                      max="20:00"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      required
                      className="min-h-[46px] w-full rounded-lg border border-slate-300 bg-sky-50/25 px-3.5 py-2.5 text-base tabular-nums text-slate-900 transition-colors focus:border-[#085d99] focus:bg-white focus:ring-2 focus:ring-[#085d99]/20 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="reason"
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Reason for visit{' '}
                    <span className="font-normal text-slate-500">(optional)</span>
                  </label>
                  <textarea
                    id="reason"
                    name="reason"
                    rows={3}
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="Briefly describe your symptoms or reason for visit..."
                    className="w-full rounded-lg border border-slate-300 bg-sky-50/25 px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#085d99] focus:bg-white focus:ring-2 focus:ring-[#085d99]/20 focus:outline-none"
                  />
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    aria-live="polite"
                    className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-3 text-sm font-medium text-red-800"
                  >
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="flex min-h-[48px] w-full items-center justify-center rounded-lg bg-gradient-to-r from-[#085d99] to-[#0b7a72] px-6 py-3 text-base font-bold text-white shadow-sm transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#085d99]"
                >
                  Book Appointment
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Colorful Side Care & Info Card with Clinic Image */}
        <aside className="overflow-hidden rounded-2xl bg-gradient-to-br from-[#064e85] via-[#096b94] to-[#086e66] text-white shadow-md lg:col-span-5">
          <div className="aspect-[16/10] w-full overflow-hidden bg-white">
            {!sideImgError ? (
              <img
                src={CLINIC_INFO.heroImage}
                alt="Vaddu Care Private Clinic consultation banner"
                onError={() => setSideImgError(true)}
                className="h-full w-full object-cover object-right-top"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-sky-50 p-6 text-center">
                <span className="font-display text-lg font-bold text-[#085d99]">
                  {CLINIC_INFO.fullName}
                </span>
              </div>
            )}
          </div>

          <div className="space-y-4 p-6">
            <h2 className="font-display text-xl font-bold text-white">
              Visit {CLINIC_INFO.shortName}
            </h2>
            <p className="text-sm leading-relaxed text-sky-50">
              Need help choosing a doctor or confirming today&apos;s consultation
              time? Reach out directly.
            </p>

            <ul className="space-y-3 border-t border-white/20 pt-4 text-sm text-sky-50">
              <li className="flex items-start gap-3">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-cyan-200"
                  aria-hidden="true"
                />
                <span className="tabular-nums">
                  Open daily: {CLINIC_INFO.openingHoursSummary}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-cyan-200"
                  aria-hidden="true"
                />
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="font-semibold tabular-nums text-white underline decoration-white/50 underline-offset-2 hover:decoration-white"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-cyan-200"
                  aria-hidden="true"
                />
                <span>{CLINIC_INFO.address}</span>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
