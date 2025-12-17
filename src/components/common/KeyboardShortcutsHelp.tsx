import { useState, useEffect } from 'react';
import { Keyboard, X } from 'lucide-react';
import { Modal } from './Modal';
import { getShortcutDescriptions } from '@/hooks/useKeyboardShortcuts';
import { cn } from '@/lib/utils';

export function KeyboardShortcutsHelp() {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            // Open on "?" key without modifiers
            if (e.key === '?' && !e.ctrlKey && !e.metaKey && !e.altKey) {
                const target = e.target as HTMLElement;
                if (target.tagName !== 'INPUT' && target.tagName !== 'TEXTAREA') {
                    e.preventDefault();
                    setIsOpen(true);
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const shortcuts = getShortcutDescriptions();

    return (
        <>
            {/* Floating help button (only show on desktop) */}
            <button
                onClick={() => setIsOpen(true)}
                className="hidden lg:flex fixed bottom-6 right-6 z-40 w-10 h-10 rounded-full bg-surface-200 dark:bg-surface-700 text-surface-600 dark:text-surface-300 items-center justify-center hover:bg-surface-300 dark:hover:bg-surface-600 transition-colors shadow-soft"
                title="Keyboard shortcuts (?)"
            >
                <Keyboard className="w-5 h-5" />
            </button>

            <Modal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Keyboard Shortcuts"
                size="sm"
            >
                <div className="space-y-3">
                    {shortcuts.map(({ shortcut, description }) => (
                        <div
                            key={shortcut}
                            className="flex items-center justify-between py-2 border-b border-surface-100 dark:border-surface-700 last:border-0"
                        >
                            <span className="text-surface-700 dark:text-surface-300">
                                {description}
                            </span>
                            <kbd className="px-2 py-1 rounded bg-surface-100 dark:bg-surface-700 text-surface-900 dark:text-white font-mono text-sm">
                                {shortcut}
                            </kbd>
                        </div>
                    ))}
                </div>
                <p className="mt-4 text-sm text-surface-500 text-center">
                    Press <kbd className="px-1 py-0.5 rounded bg-surface-100 dark:bg-surface-700 font-mono text-xs">?</kbd> anytime to show this help
                </p>
            </Modal>
        </>
    );
}
