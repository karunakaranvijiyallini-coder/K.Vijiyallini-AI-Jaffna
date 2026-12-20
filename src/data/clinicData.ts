export type PageRoute = 'home' | 'doctors' | 'appointment';

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  daysShort: string;
  daysFull: string;
  time: string;
  fee: string;
  image: string;
}

export interface ClinicService {
  id: string;
  index: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  accentBar: string;
  surfaceClass: string;
  indexColor: string;
}

export const CLINIC_INFO = {
  shortName: 'Vaddu Care',
  fullName: 'Vaddu Care Private Clinic',
  locationLabel: 'Private Clinic · Vaddukkoddai',
  tagline: 'Quality healthcare with care & trust',
  heroDescription:
    'Convenient consultation and appointment services for patients and families in Vaddukkoddai.',
  address: 'New Road, Vaddu-West, Vaddukkoddai, Jaffna',
  phoneDisplay: '+94 77 123 4567',
  phoneHref: 'tel:+94771234567',
  email: 'vaddu@clinic.com',
  emailHref: 'mailto:vaddu@clinic.com',
  openingHoursSummary: '8:00 AM – 8:00 PM',
  openHour24: 8,
  closeHour24: 20,
  logo: '/assets/aistudio/logo_88d861a7.png',
  heroImage: '/assets/aistudio/backimage_59206430.jpeg',
  pharmacyBanner: '/src/assets/images/clinic_pharmacy_care_1797753927714.jpg',
  doctorsBanner: '/src/assets/images/doctors_team_banner_1797753927132.jpg',
  appointmentBanner: '/src/assets/images/appointment_care_banner_1797753928455.jpg',
} as const;

export const OPENING_HOURS = [
  { label: 'Monday – Friday', hours: '8:00 AM – 8:00 PM' },
  { label: 'Saturday', hours: '8:00 AM – 8:00 PM' },
  { label: 'Sunday', hours: '8:00 AM – 8:00 PM' },
] as const;

export const WHY_CHOOSE_US = [
  'Convenient appointment booking',
  'Experienced medical professionals',
  'Patient-friendly service',
  'Clear consultation schedules',
] as const;

export const CLINIC_SERVICES: ClinicService[] = [
  {
    id: 'general-consultation',
    index: '01',
    title: 'General Consultation',
    description:
      'Professional consultation for common health concerns and routine medical needs.',
    image: '/assets/aistudio/image1_1cc77eb6.png',
    alt: 'General Consultation icon',
    accentBar: 'from-teal-500 to-cyan-500',
    surfaceClass: 'bg-gradient-to-b from-cyan-50/90 to-white border-cyan-200/80',
    indexColor: 'text-teal-700',
  },
  {
    id: 'pharmacy-support',
    index: '02',
    title: 'Pharmacy Support',
    description:
      "Prescription and medicine guidance according to your doctor's instructions.",
    image: '/assets/aistudio/image2_b3d47826.png',
    alt: 'Pharmacy Support icon',
    accentBar: 'from-sky-500 to-blue-600',
    surfaceClass: 'bg-gradient-to-b from-sky-50/90 to-white border-sky-200/80',
    indexColor: 'text-sky-700',
  },
  {
    id: 'health-checkup',
    index: '03',
    title: 'Health Check-up',
    description:
      'Basic health assessments and follow-up appointments for patients and families.',
    image: '/assets/aistudio/image3_69d62df6.png',
    alt: 'Health Check-up icon',
    accentBar: 'from-rose-500 to-orange-400',
    surfaceClass: 'bg-gradient-to-b from-rose-50/85 to-white border-rose-200/80',
    indexColor: 'text-rose-700',
  },
];

export const DOCTORS: Doctor[] = [
  {
    id: 'doctor1',
    name: 'Dr. Arun Kumar',
    specialty: 'General Medicine',
    daysShort: 'Mon, Wed, Fri',
    daysFull: 'Monday, Wednesday, Friday',
    time: '8:00 AM – 12:00 PM',
    fee: 'Rs. 2,500',
    image: '/assets/aistudio/doctor1_7d2f9c35.jpg',
  },
  {
    id: 'doctor2',
    name: 'Dr. Meena Sivalingam',
    specialty: 'Paediatrics',
    daysShort: 'Tue, Thu, Sat',
    daysFull: 'Tuesday, Thursday, Saturday',
    time: '2:00 PM – 6:00 PM',
    fee: 'Rs. 3,000',
    image: '/assets/aistudio/doctor2_9719d20f.jpg',
  },
  {
    id: 'doctor3',
    name: 'Dr. Rajeepan Gopinath',
    specialty: 'Obstetrics & Gynaecology',
    daysShort: 'Wed, Thu, Sun',
    daysFull: 'Wednesday, Thursday, Sunday',
    time: '10:00 AM – 1:00 PM',
    fee: 'Rs. 5,000',
    image: '/assets/aistudio/doctor3_23c73833.jpg',
  },
];

export function isClinicOpenNow(date: Date = new Date()): boolean {
  const hour = date.getHours();
  return hour >= CLINIC_INFO.openHour24 && hour < CLINIC_INFO.closeHour24;
}
