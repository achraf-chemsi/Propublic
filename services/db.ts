import { Booking, BookingStatus, ConsultationType, Language, Settings } from '../types';

// Mock Data
const MOCK_BOOKINGS: Booking[] = [
  {
    id: '1',
    clientName: 'Ahmed Benali',
    companyName: 'Atlas Construction SARL',
    email: 'ahmed.b@atlas.ma',
    phone: '+212 600 000 000',
    language: Language.FRENCH,
    type: ConsultationType.VIDEO,
    topic: 'Assistance with ongoing tender for Ministry of Transport',
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    timeSlot: '10:00',
    status: BookingStatus.PENDING,
    documents: ['cahier_des_charges.pdf'],
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    clientName: 'Sara Idrissi',
    companyName: 'TechSolutions Morocco',
    email: 's.idrissi@techsol.ma',
    phone: '+212 611 222 333',
    language: Language.ARABIC,
    type: ConsultationType.IN_PERSON,
    location: 'Rabat, TechSolutions HQ',
    topic: 'Strategy for public sector digital transformation bids',
    date: new Date(Date.now() + 172800000).toISOString().split('T')[0],
    timeSlot: '14:00',
    status: BookingStatus.CONFIRMED,
    documents: [],
    createdAt: new Date().toISOString()
  }
];

const DEFAULT_SETTINGS: Settings = {
  workingHoursStart: '09:00',
  workingHoursEnd: '17:00',
  allowCalendarSync: false,
  adminEmail: 'admin@propublic.ma'
};

const DB_KEYS = {
  BOOKINGS: 'propublic_bookings',
  SETTINGS: 'propublic_settings'
};

// Helpers
const getStorage = <T>(key: string, defaultValue: T): T => {
  const stored = localStorage.getItem(key);
  return stored ? JSON.parse(stored) : defaultValue;
};

const setStorage = <T>(key: string, value: T): void => {
  localStorage.setItem(key, JSON.stringify(value));
};

// API
export const db = {
  bookings: {
    getAll: async (): Promise<Booking[]> => {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 300));
      return getStorage<Booking[]>(DB_KEYS.BOOKINGS, MOCK_BOOKINGS);
    },
    create: async (booking: Omit<Booking, 'id' | 'createdAt' | 'status'>): Promise<Booking> => {
      const bookings = getStorage<Booking[]>(DB_KEYS.BOOKINGS, MOCK_BOOKINGS);
      const newBooking: Booking = {
        ...booking,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: new Date().toISOString(),
        status: BookingStatus.PENDING
      };
      setStorage(DB_KEYS.BOOKINGS, [newBooking, ...bookings]);
      return newBooking;
    },
    updateStatus: async (id: string, status: BookingStatus): Promise<void> => {
      const bookings = getStorage<Booking[]>(DB_KEYS.BOOKINGS, MOCK_BOOKINGS);
      const updated = bookings.map(b => b.id === id ? { ...b, status } : b);
      setStorage(DB_KEYS.BOOKINGS, updated);
    }
  },
  settings: {
    get: async (): Promise<Settings> => {
      return getStorage<Settings>(DB_KEYS.SETTINGS, DEFAULT_SETTINGS);
    },
    update: async (settings: Settings): Promise<void> => {
      setStorage(DB_KEYS.SETTINGS, settings);
    }
  },
  auth: {
    login: async (password: string): Promise<boolean> => {
      // Mock simple auth
      return password === 'admin123';
    }
  }
};