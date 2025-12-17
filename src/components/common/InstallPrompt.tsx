import { Download, X } from 'lucide-react';
import { Button } from './Button';
import { useInstallPrompt } from '@/hooks/useInstallPrompt';
import { cn } from '@/lib/utils';

export function InstallPrompt() {
    const { canInstall, promptInstall, dismissPrompt } = useInstallPrompt();

    if (!canInstall) return null;

    return (
        <div className="fixed bottom-20 left-4 right-4 md:left-auto md:right-6 md:bottom-6 md:max-w-sm z-50 animate-slide-up">
            <div className="bg-white dark:bg-surface-800 rounded-2xl shadow-glass-lg border border-surface-200 dark:border-surface-700 p-4">
                <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center flex-shrink-0">
                        <Download className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-surface-900 dark:text-white">
                            Install App
                        </h3>
                        <p className="text-sm text-surface-500 dark:text-surface-400 mt-0.5">
                            Add to home screen for quick access and offline use
                        </p>
                    </div>
                    <button
                        onClick={dismissPrompt}
                        className="text-surface-400 hover:text-surface-500 p-1"
                        aria-label="Dismiss"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <div className="flex gap-2 mt-4">
                    <Button
                        variant="secondary"
                        size="sm"
                        onClick={dismissPrompt}
                        className="flex-1"
                    >
                        Not Now
                    </Button>
                    <Button
                        variant="primary"
                        size="sm"
                        onClick={promptInstall}
                        className="flex-1"
                        leftIcon={<Download className="w-4 h-4" />}
                    >
                        Install
                    </Button>
                </div>
            </div>
        </div>
    );
}
