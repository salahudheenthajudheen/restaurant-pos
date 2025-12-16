import { create } from 'zustand';
import type { Toast } from '@/types';
import { generateId } from '@/lib/utils';

interface UIState {
    // Theme
    isDarkMode: boolean;
    toggleDarkMode: () => void;

    // Toast notifications
    toasts: Toast[];
    addToast: (toast: Omit<Toast, 'id'>) => void;
    removeToast: (id: string) => void;

    // Modals and overlays
    isCartOpen: boolean;
    setCartOpen: (open: boolean) => void;
    toggleCart: () => void;

    // Sidebar
    isSidebarCollapsed: boolean;
    toggleSidebar: () => void;

    // Loading states
    isGlobalLoading: boolean;
    setGlobalLoading: (loading: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
    // Check for saved preference or system preference
    isDarkMode: typeof window !== 'undefined'
        ? localStorage.getItem('darkMode') === 'true' ||
        (!localStorage.getItem('darkMode') && window.matchMedia('(prefers-color-scheme: dark)').matches)
        : false,

    toggleDarkMode: () => {
        set(state => {
            const newMode = !state.isDarkMode;
            if (typeof window !== 'undefined') {
                localStorage.setItem('darkMode', String(newMode));
                document.documentElement.classList.toggle('dark', newMode);
            }
            return { isDarkMode: newMode };
        });
    },

    toasts: [],

    addToast: (toast) => {
        const id = generateId();
        const newToast = { ...toast, id };

        set(state => ({
            toasts: [...state.toasts, newToast],
        }));

        // Auto-remove after duration
        const duration = toast.duration || 4000;
        setTimeout(() => {
            set(state => ({
                toasts: state.toasts.filter(t => t.id !== id),
            }));
        }, duration);
    },

    removeToast: (id) => {
        set(state => ({
            toasts: state.toasts.filter(t => t.id !== id),
        }));
    },

    isCartOpen: false,

    setCartOpen: (open) => {
        set({ isCartOpen: open });
    },

    toggleCart: () => {
        set(state => ({ isCartOpen: !state.isCartOpen }));
    },

    isSidebarCollapsed: false,

    toggleSidebar: () => {
        set(state => ({ isSidebarCollapsed: !state.isSidebarCollapsed }));
    },

    isGlobalLoading: false,

    setGlobalLoading: (loading) => {
        set({ isGlobalLoading: loading });
    },
}));

// Initialize dark mode on load
if (typeof window !== 'undefined') {
    const isDark = localStorage.getItem('darkMode') === 'true' ||
        (!localStorage.getItem('darkMode') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('dark', isDark);
}
