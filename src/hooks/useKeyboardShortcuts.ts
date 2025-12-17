import { useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

interface ShortcutConfig {
    key: string;
    ctrl?: boolean;
    shift?: boolean;
    alt?: boolean;
    action: () => void;
    description: string;
}

const defaultShortcuts: ShortcutConfig[] = [];

export function useKeyboardShortcuts(additionalShortcuts: ShortcutConfig[] = []) {
    const navigate = useNavigate();

    const shortcuts: ShortcutConfig[] = [
        // Navigation shortcuts
        { key: 'd', ctrl: true, action: () => navigate('/'), description: 'Go to Dashboard' },
        { key: 'o', ctrl: true, action: () => navigate('/orders'), description: 'Go to Orders' },
        { key: 't', ctrl: true, action: () => navigate('/tables'), description: 'Go to Tables' },
        { key: 'k', ctrl: true, action: () => navigate('/kitchen'), description: 'Go to Kitchen' },

        // Quick actions
        {
            key: 'Escape', action: () => {
                // Close any open modals by dispatching a custom event
                window.dispatchEvent(new CustomEvent('close-modals'));
            }, description: 'Close modals'
        },

        ...defaultShortcuts,
        ...additionalShortcuts,
    ];

    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        // Don't trigger shortcuts when typing in inputs
        const target = e.target as HTMLElement;
        if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) {
            // Allow Escape in inputs
            if (e.key !== 'Escape') return;
        }

        for (const shortcut of shortcuts) {
            const ctrlMatch = shortcut.ctrl ? (e.ctrlKey || e.metaKey) : !(e.ctrlKey || e.metaKey);
            const shiftMatch = shortcut.shift ? e.shiftKey : !e.shiftKey;
            const altMatch = shortcut.alt ? e.altKey : !e.altKey;
            const keyMatch = e.key.toLowerCase() === shortcut.key.toLowerCase();

            if (keyMatch && ctrlMatch && shiftMatch && altMatch) {
                e.preventDefault();
                shortcut.action();
                return;
            }
        }
    }, [shortcuts]);

    useEffect(() => {
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [handleKeyDown]);

    return shortcuts;
}

// Export the shortcut descriptions for the help modal
export function getShortcutDescriptions(): { shortcut: string; description: string }[] {
    return [
        { shortcut: 'Ctrl + D', description: 'Go to Dashboard' },
        { shortcut: 'Ctrl + O', description: 'Go to Orders' },
        { shortcut: 'Ctrl + T', description: 'Go to Tables' },
        { shortcut: 'Ctrl + K', description: 'Go to Kitchen' },
        { shortcut: 'Escape', description: 'Close modals' },
        { shortcut: '?', description: 'Show keyboard shortcuts' },
    ];
}
