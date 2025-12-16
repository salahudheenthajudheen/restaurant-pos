/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                // Primary brand colors
                primary: {
                    50: '#fef3f2',
                    100: '#fee5e2',
                    200: '#fecfca',
                    300: '#fdb3a5',
                    400: '#f98871',
                    500: '#ef6346',
                    600: '#dc4528',
                    700: '#b9371e',
                    800: '#99301c',
                    900: '#7f2e1e',
                    950: '#45140b',
                },
                // Secondary accent
                accent: {
                    50: '#f0fdf5',
                    100: '#dcfce9',
                    200: '#bbf7d3',
                    300: '#86efb0',
                    400: '#4ade83',
                    500: '#22c55e',
                    600: '#16a34a',
                    700: '#15803c',
                    800: '#166533',
                    900: '#14532b',
                    950: '#052e14',
                },
                // Neutral grays
                surface: {
                    50: '#fafafa',
                    100: '#f4f4f5',
                    200: '#e4e4e7',
                    300: '#d4d4d8',
                    400: '#a1a1aa',
                    500: '#71717a',
                    600: '#52525b',
                    700: '#3f3f46',
                    800: '#27272a',
                    900: '#18181b',
                    950: '#09090b',
                },
                // Status colors
                status: {
                    available: '#22c55e',
                    occupied: '#ef4444',
                    reserved: '#f59e0b',
                    attention: '#8b5cf6',
                },
                // Order status
                order: {
                    pending: '#f59e0b',
                    preparing: '#3b82f6',
                    ready: '#22c55e',
                    served: '#6b7280',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['Outfit', 'system-ui', 'sans-serif'],
            },
            fontSize: {
                'touch': ['1.125rem', { lineHeight: '1.75rem' }],
            },
            spacing: {
                'touch': '44px',
                'touch-lg': '56px',
            },
            borderRadius: {
                'xl': '1rem',
                '2xl': '1.5rem',
                '3xl': '2rem',
            },
            boxShadow: {
                'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
                'glass-lg': '0 8px 32px 0 rgba(31, 38, 135, 0.25)',
                'soft': '0 2px 8px 0 rgba(0, 0, 0, 0.08)',
                'soft-lg': '0 4px 16px 0 rgba(0, 0, 0, 0.12)',
                'glow': '0 0 20px rgba(239, 99, 70, 0.3)',
                'glow-accent': '0 0 20px rgba(34, 197, 94, 0.3)',
            },
            animation: {
                'fade-in': 'fadeIn 0.2s ease-out',
                'slide-up': 'slideUp 0.3s ease-out',
                'slide-down': 'slideDown 0.3s ease-out',
                'slide-left': 'slideLeft 0.3s ease-out',
                'slide-right': 'slideRight 0.3s ease-out',
                'scale-in': 'scaleIn 0.2s ease-out',
                'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
                'bounce-gentle': 'bounceGentle 0.5s ease-out',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(16px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                slideDown: {
                    '0%': { transform: 'translateY(-16px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                slideLeft: {
                    '0%': { transform: 'translateX(16px)', opacity: '0' },
                    '100%': { transform: 'translateX(0)', opacity: '1' },
                },
                slideRight: {
                    '0%': { transform: 'translateX(-16px)', opacity: '0' },
                    '100%': { transform: 'translateX(0)', opacity: '1' },
                },
                scaleIn: {
                    '0%': { transform: 'scale(0.95)', opacity: '0' },
                    '100%': { transform: 'scale(1)', opacity: '1' },
                },
                pulseSoft: {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0.7' },
                },
                bounceGentle: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-4px)' },
                },
            },
            backdropBlur: {
                'xs': '2px',
            },
            screens: {
                'xs': '320px',
                'sm': '640px',
                'md': '768px',
                'lg': '1024px',
                'xl': '1280px',
                '2xl': '1536px',
                // POS-specific breakpoints
                'tablet': '768px',
                'desktop': '1024px',
                'kds': '1280px',
            },
        },
    },
    plugins: [],
}
