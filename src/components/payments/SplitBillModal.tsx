import { useState } from 'react';
import { Users, Minus, Plus, Check } from 'lucide-react';
import { Button } from '@/components/common';
import { cn, formatCurrency } from '@/lib/utils';
import type { SplitType } from '@/stores/paymentStore';

interface SplitBillModalProps {
    total: number;
    onConfirm: (count: number, type: SplitType) => void;
    onCancel: () => void;
}

export function SplitBillModal({
    total,
    onConfirm,
    onCancel,
}: SplitBillModalProps) {
    const [splitCount, setSplitCount] = useState(2);
    const [splitType, setSplitType] = useState<SplitType>('equal');

    const splitAmount = total / splitCount;

    const incrementCount = () => {
        setSplitCount(prev => Math.min(prev + 1, 10));
    };

    const decrementCount = () => {
        setSplitCount(prev => Math.max(prev - 1, 2));
    };

    return (
        <div className="p-6 space-y-6">
            <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-100 dark:bg-primary-900/50 mb-4">
                    <Users className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                </div>
                <h2 className="text-2xl font-bold text-surface-900 dark:text-white">
                    Split Bill
                </h2>
                <p className="text-surface-500 mt-1">
                    Total: {formatCurrency(total)}
                </p>
            </div>

            {/* Split Type Selection */}
            <div className="space-y-3">
                <label className="text-sm font-medium text-surface-700 dark:text-surface-300">
                    Split Type
                </label>
                <div className="grid grid-cols-3 gap-2">
                    {[
                        { value: 'equal', label: 'Equal' },
                        { value: 'by-item', label: 'By Item' },
                        { value: 'custom', label: 'Custom' },
                    ].map((option) => (
                        <button
                            key={option.value}
                            onClick={() => setSplitType(option.value as SplitType)}
                            className={cn(
                                'py-3 px-4 rounded-xl border-2 font-medium transition-all',
                                splitType === option.value
                                    ? 'border-primary-500 bg-primary-50 text-primary-600 dark:bg-primary-950/30 dark:text-primary-400'
                                    : 'border-surface-200 dark:border-surface-700 text-surface-600 dark:text-surface-400'
                            )}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Number of Ways */}
            <div className="space-y-3">
                <label className="text-sm font-medium text-surface-700 dark:text-surface-300">
                    Number of Ways
                </label>
                <div className="flex items-center justify-center gap-4">
                    <button
                        onClick={decrementCount}
                        disabled={splitCount <= 2}
                        className={cn(
                            'w-12 h-12 rounded-xl flex items-center justify-center transition-all',
                            'bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400',
                            'hover:bg-surface-200 dark:hover:bg-surface-700',
                            'disabled:opacity-50 disabled:cursor-not-allowed'
                        )}
                    >
                        <Minus className="w-5 h-5" />
                    </button>
                    <div className="w-20 text-center">
                        <span className="text-4xl font-bold text-surface-900 dark:text-white">
                            {splitCount}
                        </span>
                    </div>
                    <button
                        onClick={incrementCount}
                        disabled={splitCount >= 10}
                        className={cn(
                            'w-12 h-12 rounded-xl flex items-center justify-center transition-all',
                            'bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400',
                            'hover:bg-surface-200 dark:hover:bg-surface-700',
                            'disabled:opacity-50 disabled:cursor-not-allowed'
                        )}
                    >
                        <Plus className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Preview */}
            <div className="bg-surface-50 dark:bg-surface-800/50 rounded-xl p-4">
                <div className="text-center">
                    <p className="text-sm text-surface-500 mb-1">Each person pays</p>
                    <p className="text-3xl font-bold text-surface-900 dark:text-white">
                        {formatCurrency(splitAmount)}
                    </p>
                </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
                <Button
                    variant="secondary"
                    className="flex-1"
                    onClick={onCancel}
                >
                    Cancel
                </Button>
                <Button
                    variant="primary"
                    className="flex-1"
                    onClick={() => onConfirm(splitCount, splitType)}
                >
                    <Check className="w-4 h-4 mr-2" />
                    Confirm Split
                </Button>
            </div>
        </div>
    );
}
