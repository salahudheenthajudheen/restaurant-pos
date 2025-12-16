import { useState, type ComponentType } from 'react';
import { Plus, Star, Leaf, Flame, X } from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';
import type { MenuItem as MenuItemType, DietaryInfo } from '@/types';

interface MenuItemProps {
    item: MenuItemType;
    onAdd: (item: MenuItemType) => void;
}

type IconComponent = ComponentType<{ className?: string }>;

const dietaryIcons: Record<DietaryInfo, { icon: IconComponent; color: string; label: string }> = {
    vegetarian: { icon: Leaf, color: 'text-green-600', label: 'Vegetarian' },
    vegan: { icon: Leaf, color: 'text-green-700', label: 'Vegan' },
    'gluten-free': { icon: () => <span className="text-xs font-bold">GF</span>, color: 'text-amber-600', label: 'Gluten Free' },
    'dairy-free': { icon: () => <span className="text-xs font-bold">DF</span>, color: 'text-blue-600', label: 'Dairy Free' },
    'nut-free': { icon: () => <span className="text-xs font-bold">NF</span>, color: 'text-purple-600', label: 'Nut Free' },
    spicy: { icon: Flame, color: 'text-red-600', label: 'Spicy' },
};

export function MenuItem({ item, onAdd }: MenuItemProps) {
    const [isPressed, setIsPressed] = useState(false);
    const [showQuantity, setShowQuantity] = useState(false);
    const [quantity, setQuantity] = useState(1);

    const handlePress = () => {
        if (!item.isAvailable) return;

        // Simple add - just add with quantity 1
        if (!showQuantity) {
            onAdd(item);

            // Show brief feedback
            setIsPressed(true);
            setTimeout(() => setIsPressed(false), 150);
        }
    };

    const handleLongPress = () => {
        if (!item.isAvailable) return;
        setShowQuantity(true);
        setQuantity(1);
    };

    const handleAddWithQuantity = () => {
        for (let i = 0; i < quantity; i++) {
            onAdd(item);
        }
        setShowQuantity(false);
        setQuantity(1);
    };

    return (
        <div className="relative">
            <button
                onClick={handlePress}
                onContextMenu={(e) => {
                    e.preventDefault();
                    handleLongPress();
                }}
                disabled={!item.isAvailable}
                className={cn(
                    'menu-item-card w-full text-left',
                    !item.isAvailable && 'opacity-50 cursor-not-allowed',
                    isPressed && 'scale-[0.97] bg-primary-50 dark:bg-primary-900/30'
                )}
            >
                {/* Image */}
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-surface-100 dark:bg-surface-700">
                    {item.image ? (
                        <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                            loading="lazy"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-4xl">
                            🍽️
                        </div>
                    )}

                    {/* Popular badge */}
                    {item.isPopular && (
                        <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-1 rounded-full bg-amber-500 text-white text-xs font-medium">
                            <Star className="w-3 h-3 fill-current" />
                            Popular
                        </div>
                    )}

                    {/* Unavailable overlay */}
                    {!item.isAvailable && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                            <span className="px-3 py-1 bg-red-600 text-white text-sm font-medium rounded-full">
                                Sold Out
                            </span>
                        </div>
                    )}

                    {/* Quick add button */}
                    {item.isAvailable && (
                        <div className="absolute bottom-2 right-2">
                            <div className="w-10 h-10 rounded-full bg-primary-600 text-white shadow-lg flex items-center justify-center">
                                <Plus className="w-5 h-5" />
                            </div>
                        </div>
                    )}
                </div>

                {/* Info */}
                <div className="mt-3">
                    <div className="flex items-start justify-between gap-2">
                        <h3 className="font-medium text-surface-900 dark:text-white truncate">
                            {item.name}
                        </h3>
                        <span className="font-bold text-primary-600 dark:text-primary-400 tabular-nums whitespace-nowrap">
                            {formatCurrency(item.price)}
                        </span>
                    </div>

                    <p className="text-sm text-surface-500 dark:text-surface-400 mt-1 truncate-2">
                        {item.description}
                    </p>

                    {/* Dietary info */}
                    {item.dietaryInfo.length > 0 && (
                        <div className="flex gap-1 mt-2">
                            {item.dietaryInfo.slice(0, 3).map((info) => {
                                const dietary = dietaryIcons[info];
                                const Icon = dietary.icon;
                                return (
                                    <span
                                        key={info}
                                        className={cn(
                                            'w-6 h-6 rounded-full bg-surface-100 dark:bg-surface-700',
                                            'flex items-center justify-center',
                                            dietary.color
                                        )}
                                        title={dietary.label}
                                    >
                                        <Icon className="w-3.5 h-3.5" />
                                    </span>
                                );
                            })}
                        </div>
                    )}
                </div>
            </button>

            {/* Quantity selector overlay */}
            {showQuantity && (
                <div className="absolute inset-0 z-10 bg-white dark:bg-surface-800 rounded-2xl shadow-lg border border-surface-200 dark:border-surface-700 p-4 flex flex-col items-center justify-center gap-4">
                    <button
                        onClick={() => setShowQuantity(false)}
                        className="absolute top-2 right-2 p-1 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-700"
                    >
                        <X className="w-5 h-5 text-surface-500" />
                    </button>

                    <p className="font-medium text-center">{item.name}</p>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                            className="w-12 h-12 rounded-xl bg-surface-100 dark:bg-surface-700 flex items-center justify-center text-xl font-medium"
                        >
                            -
                        </button>
                        <span className="text-2xl font-bold w-12 text-center">{quantity}</span>
                        <button
                            onClick={() => setQuantity(quantity + 1)}
                            className="w-12 h-12 rounded-xl bg-surface-100 dark:bg-surface-700 flex items-center justify-center text-xl font-medium"
                        >
                            +
                        </button>
                    </div>

                    <button
                        onClick={handleAddWithQuantity}
                        className="w-full py-3 rounded-xl bg-primary-600 text-white font-medium"
                    >
                        Add {quantity} × {formatCurrency(item.price * quantity)}
                    </button>
                </div>
            )}
        </div>
    );
}
