import { useState, useEffect } from 'react';

interface BeforeInstallPromptEvent extends Event {
    prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

interface UseInstallPromptReturn {
    canInstall: boolean;
    isInstalled: boolean;
    promptInstall: () => Promise<boolean>;
    dismissPrompt: () => void;
    isDismissed: boolean;
}

const DISMISS_KEY = 'pwa-install-dismissed';

export function useInstallPrompt(): UseInstallPromptReturn {
    const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
    const [isInstalled, setIsInstalled] = useState(false);
    const [isDismissed, setIsDismissed] = useState(() => {
        return localStorage.getItem(DISMISS_KEY) === 'true';
    });

    useEffect(() => {
        // Check if already installed
        if (window.matchMedia('(display-mode: standalone)').matches) {
            setIsInstalled(true);
            return;
        }

        // Listen for install prompt
        const handleBeforeInstallPrompt = (e: Event) => {
            e.preventDefault();
            setInstallPrompt(e as BeforeInstallPromptEvent);
        };

        // Listen for successful install
        const handleAppInstalled = () => {
            setIsInstalled(true);
            setInstallPrompt(null);
        };

        window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
        window.addEventListener('appinstalled', handleAppInstalled);

        return () => {
            window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
            window.removeEventListener('appinstalled', handleAppInstalled);
        };
    }, []);

    const promptInstall = async (): Promise<boolean> => {
        if (!installPrompt) return false;

        try {
            await installPrompt.prompt();
            const { outcome } = await installPrompt.userChoice;

            if (outcome === 'accepted') {
                setInstallPrompt(null);
                return true;
            }
            return false;
        } catch (error) {
            console.error('Error prompting install:', error);
            return false;
        }
    };

    const dismissPrompt = () => {
        setIsDismissed(true);
        localStorage.setItem(DISMISS_KEY, 'true');
    };

    return {
        canInstall: !!installPrompt && !isDismissed && !isInstalled,
        isInstalled,
        promptInstall,
        dismissPrompt,
        isDismissed,
    };
}
