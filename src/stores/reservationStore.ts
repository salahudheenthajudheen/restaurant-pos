import { create } from 'zustand';
import type { Reservation, ReservationStatus } from '@/types';
import { generateId } from '@/lib/utils';

interface WaitlistEntry {
    id: string;
    customerName: string;
    customerPhone: string;
    partySize: number;
    estimatedWait: number; // in minutes
    addedAt: string;
    notes?: string;
}

interface ReservationState {
    reservations: Reservation[];
    waitlist: WaitlistEntry[];

    // Actions - Reservations
    addReservation: (reservation: Omit<Reservation, 'id' | 'createdAt' | 'status'>) => Reservation;
    updateReservation: (id: string, updates: Partial<Reservation>) => void;
    deleteReservation: (id: string) => void;
    updateReservationStatus: (id: string, status: ReservationStatus) => void;

    // Actions - Waitlist
    addToWaitlist: (entry: Omit<WaitlistEntry, 'id' | 'addedAt'>) => WaitlistEntry;
    removeFromWaitlist: (id: string) => void;
    updateWaitlistEntry: (id: string, updates: Partial<WaitlistEntry>) => void;

    // Computed
    getReservationsByDate: (date: string) => Reservation[];
    getTodaysReservations: () => Reservation[];
    getUpcomingReservations: () => Reservation[];
    getWaitlistPosition: (id: string) => number;
}

// Demo data
const today = new Date();
const todayStr = today.toISOString().split('T')[0];
const tomorrowStr = new Date(today.getTime() + 86400000).toISOString().split('T')[0];

const demoReservations: Reservation[] = [
    {
        id: 'res-1',
        customerName: 'John Smith',
        customerPhone: '(555) 123-4567',
        customerEmail: 'john@email.com',
        partySize: 4,
        date: todayStr,
        time: '18:00',
        notes: 'Anniversary dinner',
        status: 'confirmed',
        createdAt: new Date().toISOString(),
    },
    {
        id: 'res-2',
        customerName: 'Emily Davis',
        customerPhone: '(555) 234-5678',
        partySize: 2,
        date: todayStr,
        time: '19:00',
        status: 'confirmed',
        createdAt: new Date().toISOString(),
    },
    {
        id: 'res-3',
        customerName: 'Michael Johnson',
        customerPhone: '(555) 345-6789',
        partySize: 6,
        date: todayStr,
        time: '19:30',
        tableId: 't5',
        notes: 'Birthday celebration - need extra space',
        status: 'confirmed',
        createdAt: new Date().toISOString(),
    },
    {
        id: 'res-4',
        customerName: 'Sarah Williams',
        customerPhone: '(555) 456-7890',
        partySize: 3,
        date: todayStr,
        time: '20:00',
        status: 'pending',
        createdAt: new Date().toISOString(),
    },
    {
        id: 'res-5',
        customerName: 'David Brown',
        customerPhone: '(555) 567-8901',
        partySize: 8,
        date: tomorrowStr,
        time: '19:00',
        notes: 'Business dinner - private area preferred',
        status: 'confirmed',
        createdAt: new Date().toISOString(),
    },
];

const demoWaitlist: WaitlistEntry[] = [
    {
        id: 'wait-1',
        customerName: 'Alex Johnson',
        customerPhone: '(555) 678-9012',
        partySize: 2,
        estimatedWait: 15,
        addedAt: new Date(Date.now() - 600000).toISOString(), // 10 min ago
    },
    {
        id: 'wait-2',
        customerName: 'Jessica Lee',
        customerPhone: '(555) 789-0123',
        partySize: 4,
        estimatedWait: 25,
        addedAt: new Date(Date.now() - 300000).toISOString(), // 5 min ago
        notes: 'Prefer outdoor seating',
    },
];

export const useReservationStore = create<ReservationState>((set, get) => ({
    reservations: demoReservations,
    waitlist: demoWaitlist,

    addReservation: (reservationData) => {
        const newReservation: Reservation = {
            ...reservationData,
            id: generateId(),
            status: 'pending',
            createdAt: new Date().toISOString(),
        };

        set(state => ({
            reservations: [...state.reservations, newReservation],
        }));

        return newReservation;
    },

    updateReservation: (id, updates) => {
        set(state => ({
            reservations: state.reservations.map(res =>
                res.id === id ? { ...res, ...updates } : res
            ),
        }));
    },

    deleteReservation: (id) => {
        set(state => ({
            reservations: state.reservations.filter(res => res.id !== id),
        }));
    },

    updateReservationStatus: (id, status) => {
        set(state => ({
            reservations: state.reservations.map(res =>
                res.id === id ? { ...res, status } : res
            ),
        }));
    },

    addToWaitlist: (entryData) => {
        const newEntry: WaitlistEntry = {
            ...entryData,
            id: generateId(),
            addedAt: new Date().toISOString(),
        };

        set(state => ({
            waitlist: [...state.waitlist, newEntry],
        }));

        return newEntry;
    },

    removeFromWaitlist: (id) => {
        set(state => ({
            waitlist: state.waitlist.filter(entry => entry.id !== id),
        }));
    },

    updateWaitlistEntry: (id, updates) => {
        set(state => ({
            waitlist: state.waitlist.map(entry =>
                entry.id === id ? { ...entry, ...updates } : entry
            ),
        }));
    },

    getReservationsByDate: (date) => {
        return get().reservations.filter(res => res.date === date);
    },

    getTodaysReservations: () => {
        const today = new Date().toISOString().split('T')[0];
        return get().reservations.filter(res => res.date === today);
    },

    getUpcomingReservations: () => {
        const now = new Date();
        const todayStr = now.toISOString().split('T')[0];

        return get().reservations.filter(res => {
            if (res.date > todayStr) return true;
            if (res.date === todayStr) {
                const [hours, minutes] = res.time.split(':').map(Number);
                const resTime = new Date(now);
                resTime.setHours(hours, minutes, 0, 0);
                return resTime > now;
            }
            return false;
        }).filter(res => !['completed', 'cancelled', 'no-show'].includes(res.status));
    },

    getWaitlistPosition: (id) => {
        return get().waitlist.findIndex(entry => entry.id === id) + 1;
    },
}));
