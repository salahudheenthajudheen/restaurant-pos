import { useState, useEffect } from 'react';
import { Check } from 'lucide-react';
import { Button, Modal } from '@/components/common';
import type { MenuItem, MenuModifierGroup, OrderItemModifier } from '@/types';
import { cn, formatCurrency } from '@/lib/utils';

interface ModifiersModalProps {
    item: MenuItem;
    isOpen: boolean;
    onClose: () => void;
    onAdd: (modifiers: OrderItemModifier[], specialInstructions: string) => void;
}

export function ModifiersModal({ item, isOpen, onClose, onAdd }: ModifiersModalProps) {
    const [selectedModifiers, setSelectedModifiers] = useState<Map<string, OrderItemModifier[]>>(new Map());
    const [specialInstructions, setSpecialInstructions] = useState('');
    const [errors, setErrors] = useState<Map<string, string>>(new Map());

    // Initialize with default selections
    useEffect(() => {
        if (isOpen && item.modifiers) {
            const initialSelections = new Map<string, OrderItemModifier[]>();

            item.modifiers.forEach((group) => {
                const defaults = group.options
                    .filter((opt) => opt.isDefault)
                    .map((opt) => ({
                        id: opt.id,
                        name: opt.name,
                        price: opt.price,
                    }));

                if (defaults.length > 0) {
                    initialSelections.set(group.id, defaults);
                }
            });

            setSelectedModifiers(initialSelections);
            setSpecialInstructions('');
            setErrors(new Map());
        }
    }, [isOpen, item]);

    const handleOptionSelect = (group: MenuModifierGroup, optionId: string) => {
        const option = group.options.find((o) => o.id === optionId);
        if (!option) return;

        const modifier: OrderItemModifier = {
            id: option.id,
            name: option.name,
            price: option.price,
        };

        setSelectedModifiers((prev) => {
            const newMap = new Map(prev);
            const currentSelection = newMap.get(group.id) || [];

            if (group.multiSelect) {
                // Toggle selection for multi-select
                const isSelected = currentSelection.some((m) => m.id === optionId);
                if (isSelected) {
                    newMap.set(
                        group.id,
                        currentSelection.filter((m) => m.id !== optionId)
                    );
                } else {
                    // Check max selections
                    if (group.maxSelections && currentSelection.length >= group.maxSelections) {
                        return prev;
                    }
                    newMap.set(group.id, [...currentSelection, modifier]);
                }
            } else {
                // Single select - replace
                newMap.set(group.id, [modifier]);
            }

            return newMap;
        });

        // Clear error for this group
        setErrors((prev) => {
            const newErrors = new Map(prev);
            newErrors.delete(group.id);
            return newErrors;
        });
    };

    const isOptionSelected = (groupId: string, optionId: string): boolean => {
        const selection = selectedModifiers.get(groupId) || [];
        return selection.some((m) => m.id === optionId);
    };

    const calculateTotal = (): number => {
        let total = item.price;
        selectedModifiers.forEach((modifiers) => {
            modifiers.forEach((m) => {
                total += m.price;
            });
        });
        return total;
    };

    const validate = (): boolean => {
        const newErrors = new Map<string, string>();

        item.modifiers?.forEach((group) => {
            if (group.required) {
                const selection = selectedModifiers.get(group.id) || [];
                if (selection.length === 0) {
                    newErrors.set(group.id, `Please select a ${group.name.toLowerCase()}`);
                }
            }
        });

        setErrors(newErrors);
        return newErrors.size === 0;
    };

    const handleSubmit = () => {
        if (!validate()) return;

        // Flatten all modifiers
        const allModifiers: OrderItemModifier[] = [];
        selectedModifiers.forEach((modifiers) => {
            allModifiers.push(...modifiers);
        });

        onAdd(allModifiers, specialInstructions.trim());
        onClose();
    };

    if (!item.modifiers || item.modifiers.length === 0) {
        return null;
    }

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={item.name} size="md">
            <div className="space-y-6">
                {/* Item preview */}
                <div className="flex gap-4 p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50">
                    {item.image && (
                        <img
                            src={item.image}
                            alt={item.name}
                            className="w-20 h-20 rounded-lg object-cover"
                        />
                    )}
                    <div className="flex-1">
                        <h3 className="font-semibold text-surface-900 dark:text-white">
                            {item.name}
                        </h3>
                        <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
                            {item.description}
                        </p>
                        <p className="text-lg font-bold text-primary-600 dark:text-primary-400 mt-2">
                            {formatCurrency(item.price)}
                        </p>
                    </div>
                </div>

                {/* Modifier groups */}
                {item.modifiers.map((group) => (
                    <div key={group.id} className="space-y-3">
                        <div className="flex items-center justify-between">
                            <h4 className="font-medium text-surface-900 dark:text-white">
                                {group.name}
                                {group.required && (
                                    <span className="text-red-500 ml-1">*</span>
                                )}
                            </h4>
                            {group.multiSelect && group.maxSelections && (
                                <span className="text-xs text-surface-500">
                                    Select up to {group.maxSelections}
                                </span>
                            )}
                        </div>

                        {errors.get(group.id) && (
                            <p className="text-sm text-red-500">{errors.get(group.id)}</p>
                        )}

                        <div className="grid grid-cols-2 gap-2">
                            {group.options.map((option) => {
                                const isSelected = isOptionSelected(group.id, option.id);
                                return (
                                    <button
                                        key={option.id}
                                        onClick={() => handleOptionSelect(group, option.id)}
                                        className={cn(
                                            'flex items-center justify-between p-3 rounded-xl border-2 transition-all duration-200 text-left',
                                            isSelected
                                                ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/30'
                                                : 'border-surface-200 dark:border-surface-700 hover:border-surface-300 dark:hover:border-surface-600'
                                        )}
                                    >
                                        <div className="flex items-center gap-2">
                                            <div
                                                className={cn(
                                                    'w-5 h-5 rounded-full border-2 flex items-center justify-center',
                                                    isSelected
                                                        ? 'border-primary-500 bg-primary-500'
                                                        : 'border-surface-300 dark:border-surface-600'
                                                )}
                                            >
                                                {isSelected && (
                                                    <Check className="w-3 h-3 text-white" />
                                                )}
                                            </div>
                                            <span
                                                className={cn(
                                                    'text-sm font-medium',
                                                    isSelected
                                                        ? 'text-primary-700 dark:text-primary-300'
                                                        : 'text-surface-700 dark:text-surface-300'
                                                )}
                                            >
                                                {option.name}
                                            </span>
                                        </div>
                                        {option.price > 0 && (
                                            <span className="text-sm text-surface-500">
                                                +{formatCurrency(option.price)}
                                            </span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                ))}

                {/* Special instructions */}
                <div className="space-y-2">
                    <label className="text-sm font-medium text-surface-700 dark:text-surface-300">
                        Special Instructions
                    </label>
                    <textarea
                        value={specialInstructions}
                        onChange={(e) => setSpecialInstructions(e.target.value)}
                        placeholder="e.g., No onions, extra sauce on the side..."
                        className="input-base resize-none h-20"
                        maxLength={200}
                    />
                    <p className="text-xs text-surface-400 text-right">
                        {specialInstructions.length}/200
                    </p>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-surface-200 dark:border-surface-700">
                    <div>
                        <p className="text-sm text-surface-500">Total</p>
                        <p className="text-xl font-bold text-surface-900 dark:text-white">
                            {formatCurrency(calculateTotal())}
                        </p>
                    </div>
                    <div className="flex gap-3">
                        <Button variant="secondary" onClick={onClose}>
                            Cancel
                        </Button>
                        <Button variant="primary" onClick={handleSubmit}>
                            Add to Order
                        </Button>
                    </div>
                </div>
            </div>
        </Modal>
    );
}
