import { Minus, Plus, Trash2, MessageSquare } from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';
import { useOrderStore } from '@/stores/orderStore';
import { Button } from '@/components/common/Button';
import { useDeviceType } from '@/hooks/useDeviceType';

interface OrderCartProps {
    onCheckout?: () => void;
}

export function OrderCart({ onCheckout }: OrderCartProps) {
    const {
        cart,
        removeFromCart,
        updateCartItemQuantity,
        updateCartItemInstructions,
        clearCart,
        getCartTotal,
        guestCount,
        setGuestCount,
    } = useOrderStore();

    const { type: deviceType } = useDeviceType();
    const { subtotal, tax, total } = getCartTotal();

    if (cart.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-full p-6 text-center">
                <span className="text-6xl mb-4">🛒</span>
                <h3 className="text-lg font-semibold text-surface-900 dark:text-white mb-2">
                    Cart is empty
                </h3>
                <p className="text-surface-500 dark:text-surface-400 max-w-xs">
                    Tap on menu items to add them to your order
                </p>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full">
            {/* Header */}
            <div className="px-4 py-3 border-b border-surface-200 dark:border-surface-700">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-surface-900 dark:text-white">
                        Current Order
                    </h2>
                    <button
                        onClick={clearCart}
                        className="text-sm text-red-600 dark:text-red-400 hover:underline"
                    >
                        Clear all
                    </button>
                </div>

                {/* Guest count */}
                <div className="flex items-center gap-3 mt-3">
                    <span className="text-sm text-surface-600 dark:text-surface-400">Guests:</span>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setGuestCount(guestCount - 1)}
                            className="w-8 h-8 rounded-lg bg-surface-100 dark:bg-surface-700 flex items-center justify-center"
                            disabled={guestCount <= 1}
                        >
                            <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center font-medium">{guestCount}</span>
                        <button
                            onClick={() => setGuestCount(guestCount + 1)}
                            className="w-8 h-8 rounded-lg bg-surface-100 dark:bg-surface-700 flex items-center justify-center"
                        >
                            <Plus className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {cart.map((item, index) => (
                    <CartItem
                        key={`${item.menuItemId}-${index}`}
                        item={item}
                        index={index}
                        onUpdateQuantity={(qty) => updateCartItemQuantity(index, qty)}
                        onRemove={() => removeFromCart(index)}
                        onUpdateInstructions={(instructions) =>
                            updateCartItemInstructions(index, instructions)
                        }
                    />
                ))}
            </div>

            {/* Summary */}
            <div className="border-t border-surface-200 dark:border-surface-700 p-4 space-y-3">
                <div className="flex justify-between text-sm">
                    <span className="text-surface-600 dark:text-surface-400">Subtotal</span>
                    <span className="font-medium text-surface-900 dark:text-white tabular-nums">
                        {formatCurrency(subtotal)}
                    </span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-surface-600 dark:text-surface-400">Tax</span>
                    <span className="font-medium text-surface-900 dark:text-white tabular-nums">
                        {formatCurrency(tax)}
                    </span>
                </div>
                <div className="flex justify-between text-lg font-bold pt-2 border-t border-surface-200 dark:border-surface-700">
                    <span className="text-surface-900 dark:text-white">Total</span>
                    <span className="text-primary-600 dark:text-primary-400 tabular-nums">
                        {formatCurrency(total)}
                    </span>
                </div>

                <Button
                    size={deviceType === 'mobile' ? 'touch' : 'lg'}
                    fullWidth
                    onClick={onCheckout}
                >
                    Send to Kitchen • {formatCurrency(total)}
                </Button>
            </div>
        </div>
    );
}

// Individual cart item
interface CartItemProps {
    item: {
        menuItemId: string;
        name: string;
        price: number;
        quantity: number;
        specialInstructions?: string;
        modifiers: { id: string; name: string; price: number }[];
    };
    index: number;
    onUpdateQuantity: (quantity: number) => void;
    onRemove: () => void;
    onUpdateInstructions: (instructions: string) => void;
}

function CartItem({
    item,
    onUpdateQuantity,
    onRemove,
    onUpdateInstructions,
}: CartItemProps) {
    const itemTotal = (item.price + item.modifiers.reduce((sum, m) => sum + m.price, 0)) * item.quantity;

    return (
        <div className="card p-3">
            <div className="flex items-start gap-3">
                {/* Quantity controls */}
                <div className="flex flex-col items-center gap-1">
                    <button
                        onClick={() => onUpdateQuantity(item.quantity + 1)}
                        className="w-8 h-8 rounded-lg bg-surface-100 dark:bg-surface-700 flex items-center justify-center hover:bg-surface-200 dark:hover:bg-surface-600 transition-colors"
                    >
                        <Plus className="w-4 h-4" />
                    </button>
                    <span className="text-lg font-semibold w-8 text-center">{item.quantity}</span>
                    <button
                        onClick={() => onUpdateQuantity(item.quantity - 1)}
                        className="w-8 h-8 rounded-lg bg-surface-100 dark:bg-surface-700 flex items-center justify-center hover:bg-surface-200 dark:hover:bg-surface-600 transition-colors"
                    >
                        <Minus className="w-4 h-4" />
                    </button>
                </div>

                {/* Item info */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                        <h4 className="font-medium text-surface-900 dark:text-white">{item.name}</h4>
                        <span className="font-semibold text-primary-600 dark:text-primary-400 tabular-nums whitespace-nowrap">
                            {formatCurrency(itemTotal)}
                        </span>
                    </div>

                    {/* Modifiers */}
                    {item.modifiers.length > 0 && (
                        <div className="mt-1 space-y-0.5">
                            {item.modifiers.map((mod) => (
                                <p key={mod.id} className="text-xs text-surface-500">
                                    + {mod.name} {mod.price > 0 && `(${formatCurrency(mod.price)})`}
                                </p>
                            ))}
                        </div>
                    )}

                    {/* Special instructions */}
                    {item.specialInstructions && (
                        <p className="text-xs text-surface-500 dark:text-surface-400 mt-1 flex items-center gap-1">
                            <MessageSquare className="w-3 h-3" />
                            {item.specialInstructions}
                        </p>
                    )}

                    {/* Actions */}
                    <div className="flex items-center gap-2 mt-2">
                        <button
                            onClick={onRemove}
                            className={cn(
                                'flex items-center gap-1 px-2 py-1 rounded-lg text-xs',
                                'text-red-600 dark:text-red-400',
                                'hover:bg-red-50 dark:hover:bg-red-900/30',
                                'transition-colors'
                            )}
                        >
                            <Trash2 className="w-3 h-3" />
                            Remove
                        </button>
                        <button
                            onClick={() => {
                                const instructions = prompt('Special instructions:', item.specialInstructions || '');
                                if (instructions !== null) {
                                    onUpdateInstructions(instructions);
                                }
                            }}
                            className={cn(
                                'flex items-center gap-1 px-2 py-1 rounded-lg text-xs',
                                'text-surface-600 dark:text-surface-400',
                                'hover:bg-surface-100 dark:hover:bg-surface-700',
                                'transition-colors'
                            )}
                        >
                            <MessageSquare className="w-3 h-3" />
                            Notes
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
