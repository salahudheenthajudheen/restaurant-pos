import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUIStore } from '@/stores/uiStore';
import type { Toast as ToastType } from '@/types';

const iconMap = {
    success: CheckCircle,
    error: XCircle,
    warning: AlertTriangle,
    info: Info,
};

const styleMap = {
    success: 'bg-green-50 dark:bg-green-900/30 border-green-200 dark:border-green-800 text-green-800 dark:text-green-200',
    error: 'bg-red-50 dark:bg-red-900/30 border-red-200 dark:border-red-800 text-red-800 dark:text-red-200',
    warning: 'bg-amber-50 dark:bg-amber-900/30 border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200',
    info: 'bg-blue-50 dark:bg-blue-900/30 border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200',
};

function Toast({ toast }: { toast: ToastType }) {
    const { removeToast } = useUIStore();
    const Icon = iconMap[toast.type];

    return (
        <div
            className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-xl border shadow-soft-lg',
                'animate-slide-up',
                styleMap[toast.type]
            )}
            role="alert"
        >
            <Icon className="h-5 w-5 flex-shrink-0" />
            <p className="text-sm font-medium flex-1">{toast.message}</p>
            <button
                onClick={() => removeToast(toast.id)}
                className="p-1 rounded-lg hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
                aria-label="Dismiss"
            >
                <X className="h-4 w-4" />
            </button>
        </div>
    );
}

export function ToastContainer() {
    const { toasts } = useUIStore();

    if (toasts.length === 0) return null;

    return (
        <div
            className="fixed bottom-20 md:bottom-6 left-4 right-4 md:left-auto md:right-6 z-50 flex flex-col gap-2 md:w-96"
            aria-live="polite"
        >
            {toasts.map((toast) => (
                <Toast key={toast.id} toast={toast} />
            ))}
        </div>
    );
}

// Hook for easy toast usage
export function useToast() {
    const { addToast } = useUIStore();

    return {
        success: (message: string) => addToast({ type: 'success', message }),
        error: (message: string) => addToast({ type: 'error', message }),
        warning: (message: string) => addToast({ type: 'warning', message }),
        info: (message: string) => addToast({ type: 'info', message }),
    };
}
