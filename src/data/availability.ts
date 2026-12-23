export const PORTAL_CONFIG = {
  productName: 'THE 24/7 AVAILABILITY PORTAL',
  subtitle: 'An official request for uninterrupted communication.',
  systemStatus: 'SYSTEM STATUS: OPERATIONAL',
  applicantName: 'Your Favorite Friend',
  notificationEmail: 'dasammayo@gmail.com',
  recipientTitle: 'MADAM',
  recipientAddress: 'Madam',
  footerTagline: 'Designed with urgency. Developed with good intentions.',
  copyright: '© 2026 Communication Management Systems.',
} as const;

export interface AvailabilityDay {
  day: string;
  short: string;
  status: 'AVAILABLE';
  window: string;
  coverage: string;
  slots: number;
}

export const AVAILABILITY_DAYS: AvailabilityDay[] = [
  { day: 'MONDAY', short: 'MON', status: 'AVAILABLE', window: '12:00 AM – 11:59 PM', coverage: '24h Continuous', slots: 24 },
  { day: 'TUESDAY', short: 'TUE', status: 'AVAILABLE', window: '12:00 AM – 11:59 PM', coverage: '24h Continuous', slots: 24 },
  { day: 'WEDNESDAY', short: 'WED', status: 'AVAILABLE', window: '12:00 AM – 11:59 PM', coverage: '24h Continuous', slots: 24 },
  { day: 'THURSDAY', short: 'THU', status: 'AVAILABLE', window: '12:00 AM – 11:59 PM', coverage: '24h Continuous', slots: 24 },
  { day: 'FRIDAY', short: 'FRI', status: 'AVAILABLE', window: '12:00 AM – 11:59 PM', coverage: '24h Continuous', slots: 24 },
  { day: 'SATURDAY', short: 'SAT', status: 'AVAILABLE', window: '12:00 AM – 11:59 PM', coverage: '24h Continuous', slots: 24 },
  { day: 'SUNDAY', short: 'SUN', status: 'AVAILABLE', window: '12:00 AM – 11:59 PM', coverage: '24h Continuous', slots: 24 },
];

export interface ScheduleMetric {
  label: string;
  value: string;
  detail: string;
}

export const SCHEDULE_METRICS: ScheduleMetric[] = [
  { label: '7 DAYS ACTIVE', value: '7 / 7', detail: 'Zero blackout dates' },
  { label: '24 HOURS DAILY', value: '24 HRS', detail: '12:00 AM – 11:59 PM' },
  { label: '168 HOURS WEEKLY', value: '168 HRS', detail: '100% continuous uptime' },
];

export interface AgreementClause {
  number: string;
  title: string;
  body: string;
}

export const AGREEMENT_CLAUSES: AgreementClause[] = [
  {
    number: '01',
    title: 'Continuous Daily Window',
    body: 'Availability shall remain active 24 hours a day.',
  },
  {
    number: '02',
    title: 'Full Weekly Coverage',
    body: 'Availability shall cover all seven days of the week.',
  },
  {
    number: '03',
    title: 'Reasonable Response Priority',
    body: 'Messages should receive attention whenever reasonably possible.',
  },
  {
    number: '04',
    title: 'Spontaneous Conversation Clause',
    body: 'The applicant reserves the right to initiate random conversations.',
  },
  {
    number: '05',
    title: 'Human Life Exemption',
    body: 'The recipient is permitted to sleep, work, have a life and attend to other responsibilities.',
  },
  {
    number: '06',
    title: 'Comedic Non-Binding Disclaimer',
    body: 'This agreement is strictly for comedic purposes. No actual obligation is being created.',
  },
];
