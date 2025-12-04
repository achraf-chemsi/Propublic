export enum ConsultationType {
  VIDEO = 'Video Call',
  PHONE = 'Phone Call',
  IN_PERSON = 'In-Person Meeting',
  DOC_REVIEW = 'Document Review'
}

export enum BookingStatus {
  PENDING = 'Pending',
  CONFIRMED = 'Confirmed',
  COMPLETED = 'Completed',
  CANCELLED = 'Cancelled'
}

export enum Language {
  ARABIC = 'Arabic',
  FRENCH = 'French',
  ENGLISH = 'English'
}

export interface Booking {
  id: string;
  clientName: string;
  companyName?: string;
  email: string;
  phone: string;
  language: Language;
  type: ConsultationType;
  location?: string;
  topic: string;
  date: string; // ISO Date string YYYY-MM-DD
  timeSlot: string;
  status: BookingStatus;
  documents: string[]; // Mock file names
  createdAt: string;
}

export interface Settings {
  workingHoursStart: string;
  workingHoursEnd: string;
  allowCalendarSync: boolean;
  adminEmail: string;
}

export interface User {
  email: string;
  isAdmin: boolean;
}