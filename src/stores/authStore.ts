import { create } from 'zustand';
import type { User, UserRole } from '@/types';

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;

    // Actions
    login: (email: string, password: string) => Promise<void>;
    loginWithPin: (pin: string) => Promise<void>;
    logout: () => Promise<void>;
    setUser: (user: User | null) => void;
    clearError: () => void;
}

// Demo users for development
const demoUsers: Record<string, User> = {
    'admin@pos.demo': {
        id: 'user-1',
        email: 'admin@pos.demo',
        name: 'Alex Manager',
        role: 'admin' as UserRole,
        pin: '1234',
        isActive: true,
        clockedIn: true,
        clockInTime: new Date().toISOString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    },
    'server@pos.demo': {
        id: 'user-2',
        email: 'server@pos.demo',
        name: 'Sam Server',
        role: 'server' as UserRole,
        pin: '5678',
        isActive: true,
        clockedIn: true,
        clockInTime: new Date().toISOString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    },
    'kitchen@pos.demo': {
        id: 'user-3',
        email: 'kitchen@pos.demo',
        name: 'Kim Kitchen',
        role: 'kitchen' as UserRole,
        pin: '9012',
        isActive: true,
        clockedIn: true,
        clockInTime: new Date().toISOString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    },
};

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,

    login: async (email: string, _password: string) => {
        set({ isLoading: true, error: null });

        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));

        const user = demoUsers[email];
        if (user) {
            set({ user, isAuthenticated: true, isLoading: false });
        } else {
            set({ error: 'Invalid credentials', isLoading: false });
        }
    },

    loginWithPin: async (pin: string) => {
        set({ isLoading: true, error: null });

        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 300));

        const user = Object.values(demoUsers).find(u => u.pin === pin);
        if (user) {
            set({ user, isAuthenticated: true, isLoading: false });
        } else {
            set({ error: 'Invalid PIN', isLoading: false });
        }
    },

    logout: async () => {
        set({ isLoading: true });
        await new Promise(resolve => setTimeout(resolve, 300));
        set({ user: null, isAuthenticated: false, isLoading: false });
    },

    setUser: (user) => {
        set({ user, isAuthenticated: !!user });
    },

    clearError: () => {
        set({ error: null });
    },
}));
