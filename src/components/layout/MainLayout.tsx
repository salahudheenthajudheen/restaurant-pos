import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { useDeviceType } from '@/hooks/useDeviceType';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import { Sidebar } from './Sidebar';
import { TopNav } from './TopNav';
import { BottomNav } from './BottomNav';
import { ToastContainer } from '@/components/common/Toast';
import { InstallPrompt, KeyboardShortcutsHelp } from '@/components/common';

interface MainLayoutProps {
    children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
    const { type: deviceType } = useDeviceType();

    // Initialize global keyboard shortcuts
    useKeyboardShortcuts();

    return (
        <div className="flex min-h-screen bg-surface-50 dark:bg-surface-950">
            {/* Desktop sidebar */}
            <Sidebar />

            {/* Main content area */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Tablet top nav */}
                <TopNav />

                {/* Mobile header */}
                <MobileHeader />

                {/* Page content */}
                <main
                    className={cn(
                        'flex-1 overflow-auto',
                        // Add padding for fixed navigation
                        deviceType === 'mobile' && 'pb-20 pt-14',
                        deviceType === 'tablet' && 'pb-4'
                    )}
                >
                    {children}
                </main>

                {/* Mobile bottom nav */}
                <BottomNav />
            </div>

            {/* Toast notifications */}
            <ToastContainer />

            {/* PWA install prompt */}
            <InstallPrompt />

            {/* Keyboard shortcuts help (desktop only) */}
            <KeyboardShortcutsHelp />
        </div>
    );
}

function MobileHeader() {
    return (
        <header className="md:hidden fixed top-0 left-0 right-0 z-40 h-14 flex items-center justify-between px-4 glass-strong border-b border-surface-200 dark:border-surface-700">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                    <span className="text-white font-bold text-sm">P</span>
                </div>
                <span className="font-semibold text-surface-900 dark:text-white">POS</span>
            </div>

            <div className="flex items-center gap-2">
                <span className="text-sm text-surface-500">
                    {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
            </div>
        </header>
    );
}
