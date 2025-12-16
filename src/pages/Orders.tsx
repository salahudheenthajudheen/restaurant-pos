import { useState } from 'react';
import { ShoppingCart, X } from 'lucide-react';
import { MenuGrid, OrderCart } from '@/components/orders';
import { PaymentModal } from '@/components/payments';
import { menuItems, menuCategories } from '@/data/menuData';
import { useOrderStore } from '@/stores/orderStore';
import { useAuthStore } from '@/stores/authStore';
import { useUIStore } from '@/stores/uiStore';
import { useDeviceType } from '@/hooks/useDeviceType';
import { useToast } from '@/components/common/Toast';
import { cn, formatCurrency } from '@/lib/utils';
import type { MenuItem, Order, Payment } from '@/types';

export function OrdersPage() {
    const { addToCart, cart, createOrder, getCartTotal, setTableId, currentTableId } = useOrderStore();
    const { user } = useAuthStore();
    const { isCartOpen, setCartOpen, toggleCart } = useUIStore();
    const { type: deviceType } = useDeviceType();
    const toast = useToast();

    const [showTableSelect, setShowTableSelect] = useState(false);
    const [showPayment, setShowPayment] = useState(false);
    const [pendingOrder, setPendingOrder] = useState<Order | null>(null);

    const { total } = getCartTotal();
    const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    const handleAddItem = (item: MenuItem) => {
        addToCart(item);
        toast.success(`Added ${item.name} to order`);
    };

    const handleCheckout = () => {
        if (!user) {
            toast.error('Please log in to create orders');
            return;
        }

        if (cart.length === 0) {
            toast.error('Cart is empty');
            return;
        }

        // Create order and show payment modal
        const order = createOrder(user.id, user.name);
        setPendingOrder(order);
        setShowPayment(true);
        setCartOpen(false);
        toast.success(`Order #${order.orderNumber.slice(-4)} created!`);
    };

    const handlePaymentComplete = (_payment: Payment) => {
        toast.success('Payment completed successfully!');
        setPendingOrder(null);
        setShowPayment(false);
    };

    const handleTableSelect = (tableId: string) => {
        setTableId(tableId);
        setShowTableSelect(false);
    };

    return (
        <div className="flex h-full">
            {/* Menu section */}
            <div
                className={cn(
                    'flex-1 flex flex-col h-full overflow-hidden',
                    'bg-surface-50 dark:bg-surface-950'
                )}
            >
                {/* Table selector header */}
                <div className="px-4 pt-4 pb-2 flex items-center gap-3">
                    <button
                        onClick={() => setShowTableSelect(!showTableSelect)}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-surface-800 border border-surface-200 dark:border-surface-700"
                    >
                        <span className="text-sm text-surface-500 dark:text-surface-400">Table:</span>
                        <span className="font-medium text-surface-900 dark:text-white">
                            {currentTableId ? `#${currentTableId.slice(-1)}` : 'No table'}
                        </span>
                    </button>
                </div>

                <MenuGrid
                    items={menuItems}
                    categories={menuCategories}
                    onAddItem={handleAddItem}
                />
            </div>

            {/* Cart sidebar - Desktop/Tablet */}
            {deviceType !== 'mobile' && (
                <div className="w-80 xl:w-96 border-l border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-900 flex flex-col">
                    <OrderCart onCheckout={handleCheckout} />
                </div>
            )}

            {/* Cart FAB - Mobile */}
            {deviceType === 'mobile' && cartItemCount > 0 && (
                <button
                    onClick={toggleCart}
                    className="fab"
                    aria-label="View cart"
                >
                    <ShoppingCart className="w-6 h-6" />
                    <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-white text-primary-600 text-sm font-bold flex items-center justify-center">
                        {cartItemCount}
                    </span>
                </button>
            )}

            {/* Cart overlay - Mobile */}
            {deviceType === 'mobile' && isCartOpen && (
                <div className="fixed inset-0 z-50">
                    <div
                        className="absolute inset-0 bg-black/50"
                        onClick={() => setCartOpen(false)}
                    />
                    <div className="absolute bottom-0 left-0 right-0 h-[85vh] bg-white dark:bg-surface-900 rounded-t-3xl flex flex-col animate-slide-up">
                        {/* Header */}
                        <div className="flex items-center justify-between p-4 border-b border-surface-200 dark:border-surface-700">
                            <div className="flex items-center gap-2">
                                <h2 className="text-lg font-semibold text-surface-900 dark:text-white">
                                    Your Order
                                </h2>
                                <span className="px-2 py-0.5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium">
                                    {cartItemCount} items
                                </span>
                            </div>
                            <button
                                onClick={() => setCartOpen(false)}
                                className="p-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Cart content */}
                        <div className="flex-1 overflow-hidden">
                            <OrderCart onCheckout={handleCheckout} />
                        </div>
                    </div>
                </div>
            )}

            {/* Cart bar - Mobile (when cart has items but overlay is closed) */}
            {deviceType === 'mobile' && cartItemCount > 0 && !isCartOpen && (
                <button
                    onClick={toggleCart}
                    className="fixed bottom-20 left-4 right-4 z-40 flex items-center justify-between px-5 py-4 rounded-2xl bg-primary-600 text-white shadow-glow"
                >
                    <div className="flex items-center gap-3">
                        <ShoppingCart className="w-5 h-5" />
                        <span className="font-medium">{cartItemCount} items</span>
                    </div>
                    <span className="font-bold tabular-nums">{formatCurrency(total)}</span>
                </button>
            )}

            {/* Table select modal */}
            {showTableSelect && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div
                        className="absolute inset-0 bg-black/50"
                        onClick={() => setShowTableSelect(false)}
                    />
                    <div className="relative z-10 w-full max-w-md bg-white dark:bg-surface-900 rounded-2xl p-6">
                        <h2 className="text-lg font-semibold mb-4">Select Table</h2>
                        <div className="grid grid-cols-4 gap-2">
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => (
                                <button
                                    key={num}
                                    onClick={() => handleTableSelect(`t${num}`)}
                                    className={cn(
                                        'p-4 rounded-xl text-center font-medium transition-colors',
                                        currentTableId === `t${num}`
                                            ? 'bg-primary-600 text-white'
                                            : 'bg-surface-100 dark:bg-surface-800 hover:bg-surface-200 dark:hover:bg-surface-700'
                                    )}
                                >
                                    {num}
                                </button>
                            ))}
                        </div>
                        <button
                            onClick={() => {
                                setTableId(null);
                                setShowTableSelect(false);
                            }}
                            className="w-full mt-4 py-3 rounded-xl bg-surface-100 dark:bg-surface-800 font-medium"
                        >
                            No Table (Takeout)
                        </button>
                    </div>
                </div>
            )}

            {/* Payment Modal */}
            {pendingOrder && (
                <PaymentModal
                    order={pendingOrder}
                    isOpen={showPayment}
                    onClose={() => {
                        setShowPayment(false);
                        setPendingOrder(null);
                    }}
                    onComplete={handlePaymentComplete}
                />
            )}
        </div>
    );
}
