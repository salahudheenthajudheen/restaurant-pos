import { useState } from 'react';
import { Percent, DollarSign } from 'lucide-react';
import { Button } from '@/components/common';
import { cn, formatCurrency } from '@/lib/utils';
import type { TipOption } from '@/stores/paymentStore';

interface TipCalculatorProps {
    subtotal: number;
    selectedOption: TipOption;
    customAmount: number;
    onSelectOption: (option: TipOption) => void;
    onCustomAmountChange: (amount: number) => void;
}

const TIP_PRESETS: { value: 15 | 18 | 20; label: string }[] = [
    { value: 15, label: '15%' },
    { value: 18, label: '18%' },
    { value: 20, label: '20%' },
];

export function TipCalculator({
    subtotal,
    selectedOption,
    customAmount,
    onSelectOption,
    onCustomAmountChange,
}: TipCalculatorProps) {
    const [isCustomFocused, setIsCustomFocused] = useState(false);

    const calculateTipAmount = (percentage: number) => {
        return subtotal * (percentage / 100);
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-surface-900 dark:text-white">
                    Add Tip
                </h3>
                <span className="text-sm text-surface-500">
                    Based on {formatCurrency(subtotal)}
                </span>
            </div>

            {/* Preset Tip Buttons */}
            <div className="grid grid-cols-3 gap-3">
                {TIP_PRESETS.map(({ value, label }) => {
                    const tipAmount = calculateTipAmount(value);
                    const isSelected = selectedOption === value;

                    return (
                        <button
                            key={value}
                            onClick={() => onSelectOption(value)}
                            className={cn(
                                'relative flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-200',
                                'hover:shadow-soft active:scale-[0.98]',
                                isSelected
                                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/30'
                                    : 'border-surface-200 dark:border-surface-700 hover:border-surface-300 dark:hover:border-surface-600'
                            )}
                        >
                            <div className="flex items-center gap-1 mb-1">
                                <Percent className="w-4 h-4 text-surface-500" />
                                <span className={cn(
                                    'text-xl font-bold',
                                    isSelected
                                        ? 'text-primary-600 dark:text-primary-400'
                                        : 'text-surface-900 dark:text-white'
                                )}>
                                    {label}
                                </span>
                            </div>
                            <span className={cn(
                                'text-sm',
                                isSelected
                                    ? 'text-primary-600 dark:text-primary-400'
                                    : 'text-surface-500'
                            )}>
                                {formatCurrency(tipAmount)}
                            </span>
                            {isSelected && (
                                <div className="absolute top-2 right-2 w-2 h-2 bg-primary-500 rounded-full" />
                            )}
                        </button>
                    );
                })}
            </div>

            {/* Custom Tip Input */}
            <div
                className={cn(
                    'relative rounded-xl border-2 transition-all duration-200',
                    selectedOption === 'custom'
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/30'
                        : 'border-surface-200 dark:border-surface-700',
                    isCustomFocused && 'ring-2 ring-primary-500/20'
                )}
            >
                <div className="flex items-center p-4">
                    <button
                        onClick={() => onSelectOption('custom')}
                        className={cn(
                            'flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-lg mr-3',
                            selectedOption === 'custom'
                                ? 'bg-primary-500 text-white'
                                : 'bg-surface-100 dark:bg-surface-800 text-surface-500'
                        )}
                    >
                        <DollarSign className="w-5 h-5" />
                    </button>
                    <div className="flex-1">
                        <label className="block text-sm font-medium text-surface-600 dark:text-surface-400 mb-1">
                            Custom Amount
                        </label>
                        <div className="relative">
                            <span className="absolute left-0 top-1/2 -translate-y-1/2 text-surface-400">
                                $
                            </span>
                            <input
                                type="number"
                                min="0"
                                step="0.01"
                                value={customAmount || ''}
                                onChange={(e) => {
                                    const value = parseFloat(e.target.value) || 0;
                                    onCustomAmountChange(value);
                                }}
                                onFocus={() => {
                                    setIsCustomFocused(true);
                                    if (selectedOption !== 'custom') {
                                        onSelectOption('custom');
                                    }
                                }}
                                onBlur={() => setIsCustomFocused(false)}
                                placeholder="0.00"
                                className={cn(
                                    'w-full pl-4 pr-2 py-1 bg-transparent border-0 outline-none',
                                    'text-xl font-semibold',
                                    'text-surface-900 dark:text-white',
                                    'placeholder:text-surface-300 dark:placeholder:text-surface-600'
                                )}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* No Tip Option */}
            <Button
                variant="ghost"
                size="sm"
                className="w-full text-surface-500 hover:text-surface-700 dark:hover:text-surface-300"
                onClick={() => onCustomAmountChange(0)}
            >
                No tip
            </Button>
        </div>
    );
}
