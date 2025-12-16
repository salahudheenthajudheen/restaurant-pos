import { type ReactNode, useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { IconButton } from './Button';
import { useDeviceType } from '@/hooks/useDeviceType';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: ReactNode;
    size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
    showCloseButton?: boolean;
    closeOnOverlay?: boolean;
    footer?: ReactNode;
}

const sizeStyles = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    full: 'max-w-full mx-4',
};

export function Modal({
    isOpen,
    onClose,
    title,
    children,
    size = 'md',
    showCloseButton = true,
    closeOnOverlay = true,
    footer,
}: ModalProps) {
    const modalRef = useRef<HTMLDivElement>(null);
    const { type: deviceType } = useDeviceType();
    const isMobile = deviceType === 'mobile';

    // Handle escape key
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isOpen) {
                onClose();
            }
        };

        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, [isOpen, onClose]);

    // Lock body scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div
            className={cn(
                'fixed inset-0 z-50 flex',
                isMobile ? 'items-end' : 'items-center justify-center p-4'
            )}
        >
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fade-in"
                onClick={closeOnOverlay ? onClose : undefined}
            />

            {/* Modal */}
            <div
                ref={modalRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby={title ? 'modal-title' : undefined}
                className={cn(
                    'relative z-10 w-full bg-white dark:bg-surface-900',
                    'shadow-glass-lg',
                    isMobile
                        ? 'rounded-t-3xl animate-slide-up max-h-[90vh]'
                        : cn('rounded-2xl animate-scale-in', sizeStyles[size])
                )}
            >
                {/* Header */}
                {(title || showCloseButton) && (
                    <div className="flex items-center justify-between px-6 py-4 border-b border-surface-200 dark:border-surface-700">
                        {title && (
                            <h2
                                id="modal-title"
                                className="text-lg font-semibold text-surface-900 dark:text-surface-50"
                            >
                                {title}
                            </h2>
                        )}
                        {showCloseButton && (
                            <IconButton
                                icon={<X className="h-5 w-5" />}
                                label="Close modal"
                                onClick={onClose}
                                className="ml-auto -mr-2"
                            />
                        )}
                    </div>
                )}

                {/* Body */}
                <div
                    className={cn(
                        'overflow-y-auto',
                        isMobile ? 'max-h-[70vh] p-6' : 'max-h-[60vh] p-6'
                    )}
                >
                    {children}
                </div>

                {/* Footer */}
                {footer && (
                    <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-surface-200 dark:border-surface-700">
                        {footer}
                    </div>
                )}

                {/* Mobile drag handle */}
                {isMobile && (
                    <div className="absolute top-2 left-1/2 -translate-x-1/2">
                        <div className="w-12 h-1.5 rounded-full bg-surface-300 dark:bg-surface-600" />
                    </div>
                )}
            </div>
        </div>
    );
}

// Confirmation dialog
interface ConfirmDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    message: string;
    confirmLabel?: string;
    cancelLabel?: string;
    variant?: 'danger' | 'warning' | 'info';
    isLoading?: boolean;
}

export function ConfirmDialog({
    isOpen,
    onClose,
    onConfirm,
    title,
    message,
    confirmLabel = 'Confirm',
    cancelLabel = 'Cancel',
    variant = 'danger',
    isLoading = false,
}: ConfirmDialogProps) {
    const buttonVariant = variant === 'danger' ? 'danger' : variant === 'warning' ? 'primary' : 'primary';

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={title}
            size="sm"
            footer={
                <>
                    <button
                        onClick={onClose}
                        disabled={isLoading}
                        className="px-4 py-2 text-sm font-medium text-surface-700 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-800 rounded-lg transition-colors"
                    >
                        {cancelLabel}
                    </button>
                    <button
                        onClick={onConfirm}
                        disabled={isLoading}
                        className={cn(
                            'px-4 py-2 text-sm font-medium rounded-lg transition-colors',
                            buttonVariant === 'danger' && 'bg-red-600 text-white hover:bg-red-700',
                            buttonVariant === 'primary' && 'bg-primary-600 text-white hover:bg-primary-700'
                        )}
                    >
                        {isLoading ? 'Loading...' : confirmLabel}
                    </button>
                </>
            }
        >
            <p className="text-surface-600 dark:text-surface-400">{message}</p>
        </Modal>
    );
}
