import { CreditCard, Banknote, Smartphone, Gift, Divide } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { PaymentMethod } from '@/types';

interface PaymentMethodsProps {
    selected: PaymentMethod;
    onSelect: (method: PaymentMethod) => void;
    showSplit?: boolean;
    onSplitClick?: () => void;
}

interface MethodConfig {
    value: PaymentMethod;
    label: string;
    icon: React.ReactNode;
    color: string;
}

const PAYMENT_METHODS: MethodConfig[] = [
    {
        value: 'card',
        label: 'Card',
        icon: <CreditCard className="w-6 h-6" />,
        color: 'bg-blue-500',
    },
    {
        value: 'cash',
        label: 'Cash',
        icon: <Banknote className="w-6 h-6" />,
        color: 'bg-green-500',
    },
    {
        value: 'mobile',
        label: 'Mobile Pay',
        icon: <Smartphone className="w-6 h-6" />,
        color: 'bg-purple-500',
    },
    {
        value: 'gift-card',
        label: 'Gift Card',
        icon: <Gift className="w-6 h-6" />,
        color: 'bg-orange-500',
    },
];

export function PaymentMethods({
    selected,
    onSelect,
    showSplit = true,
    onSplitClick,
}: PaymentMethodsProps) {
    return (
        <div className="space-y-4">
            <h3 className="text-lg font-semibold text-surface-900 dark:text-white">
                Payment Method
            </h3>

            <div className="grid grid-cols-2 gap-3">
                {PAYMENT_METHODS.map((method) => {
                    const isSelected = selected === method.value;

                    return (
                        <button
                            key={method.value}
                            onClick={() => onSelect(method.value)}
                            className={cn(
                                'relative flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200',
                                'hover:shadow-soft active:scale-[0.98]',
                                isSelected
                                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/30'
                                    : 'border-surface-200 dark:border-surface-700 hover:border-surface-300 dark:hover:border-surface-600'
                            )}
                        >
                            <div className={cn(
                                'flex items-center justify-center w-12 h-12 rounded-xl text-white',
                                method.color
                            )}>
                                {method.icon}
                            </div>
                            <span className={cn(
                                'font-medium',
                                isSelected
                                    ? 'text-primary-600 dark:text-primary-400'
                                    : 'text-surface-900 dark:text-white'
                            )}>
                                {method.label}
                            </span>
                            {isSelected && (
                                <div className="absolute top-3 right-3 w-2 h-2 bg-primary-500 rounded-full" />
                            )}
                        </button>
                    );
                })}
            </div>

            {/* Split Bill Button */}
            {showSplit && onSplitClick && (
                <button
                    onClick={onSplitClick}
                    className={cn(
                        'w-full flex items-center justify-center gap-2 p-4 rounded-xl border-2 border-dashed',
                        'border-surface-300 dark:border-surface-600',
                        'text-surface-600 dark:text-surface-400',
                        'hover:border-primary-400 hover:text-primary-500 dark:hover:border-primary-500 dark:hover:text-primary-400',
                        'transition-all duration-200'
                    )}
                >
                    <Divide className="w-5 h-5" />
                    <span className="font-medium">Split Bill</span>
                </button>
            )}
        </div>
    );
}
