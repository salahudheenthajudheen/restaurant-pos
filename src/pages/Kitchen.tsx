import { useState, useEffect } from 'react';
import { Check, Clock, AlertTriangle, Flame, ChefHat, UtensilsCrossed } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { useOrderStore } from '@/stores/orderStore';
import { useDeviceType } from '@/hooks/useDeviceType';
import { cn, formatDuration, getElapsedSeconds } from '@/lib/utils';
import { ExpoView } from '@/components/kitchen';
import type { Order } from '@/types';

const OVERDUE_THRESHOLD = 900; // 15 minutes in seconds
const WARNING_THRESHOLD = 600; // 10 minutes in seconds

type KitchenView = 'kitchen' | 'expo';

export function KitchenPage() {
    const { orders, updateOrderStatus } = useOrderStore();
    const { type: deviceType } = useDeviceType();
    const [, setTick] = useState(0);
    const [view, setView] = useState<KitchenView>('kitchen');

    // Force re-render every second to update timers
    useEffect(() => {
        const interval = setInterval(() => setTick((t) => t + 1), 1000);
        return () => clearInterval(interval);
    }, []);

    // Get kitchen-relevant orders (pending or preparing)
    const kitchenOrders = orders.filter(
        (o) => o.status === 'pending' || o.status === 'preparing'
    );

    const readyOrders = orders.filter((o) => o.status === 'ready');

    const handleBumpOrder = (orderId: string) => {
        updateOrderStatus(orderId, 'ready');
    };

    const handleStartOrder = (orderId: string) => {
        updateOrderStatus(orderId, 'preparing');
    };

    // Show Expo view
    if (view === 'expo') {
        return (
            <div className="h-full flex flex-col bg-surface-950">
                {/* View toggle header */}
                <div className="flex-shrink-0 px-4 py-3 border-b border-surface-700 bg-surface-900">
                    <div className="flex gap-1 p-1 rounded-xl bg-surface-800 w-fit">
                        <button
                            onClick={() => setView('kitchen')}
                            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all text-surface-400 hover:text-white"
                        >
                            <ChefHat className="w-4 h-4" />
                            Kitchen
                            {kitchenOrders.length > 0 && (
                                <span className="px-1.5 py-0.5 rounded-full bg-amber-500 text-white text-xs">
                                    {kitchenOrders.length}
                                </span>
                            )}
                        </button>
                        <button
                            onClick={() => setView('expo')}
                            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all bg-surface-700 text-white"
                        >
                            <UtensilsCrossed className="w-4 h-4" />
                            Expo
                            {readyOrders.length > 0 && (
                                <span className="px-1.5 py-0.5 rounded-full bg-green-500 text-white text-xs">
                                    {readyOrders.length}
                                </span>
                            )}
                        </button>
                    </div>
                </div>
                <ExpoView />
            </div>
        );
    }

    return (
        <div className="h-full bg-surface-950 p-4 lg:p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-primary-600 flex items-center justify-center">
                        <ChefHat className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-white">Kitchen Display</h1>
                        <p className="text-surface-400">
                            {kitchenOrders.length} orders in queue
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    {/* View toggle */}
                    <div className="flex gap-1 p-1 rounded-xl bg-surface-800">
                        <button
                            onClick={() => setView('kitchen')}
                            className={cn(
                                'flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all',
                                view === 'kitchen'
                                    ? 'bg-surface-700 text-white'
                                    : 'text-surface-400 hover:text-white'
                            )}
                        >
                            <ChefHat className="w-4 h-4" />
                            Kitchen
                        </button>
                        <button
                            onClick={() => setView('expo')}
                            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all text-surface-400 hover:text-white"
                        >
                            <UtensilsCrossed className="w-4 h-4" />
                            Expo
                            {readyOrders.length > 0 && (
                                <span className="px-1.5 py-0.5 rounded-full bg-green-500 text-white text-xs ml-1">
                                    {readyOrders.length}
                                </span>
                            )}
                        </button>
                    </div>

                    <div className="flex items-center gap-2 text-surface-400">
                        <Clock className="w-5 h-5" />
                        <span className="text-lg font-mono">
                            {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                    </div>
                </div>
            </div>

            {/* Orders grid */}
            {kitchenOrders.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-[60vh] text-center">
                    <span className="text-6xl mb-4">👨‍🍳</span>
                    <h2 className="text-2xl font-bold text-white mb-2">All caught up!</h2>
                    <p className="text-surface-400">No orders waiting in the kitchen</p>
                </div>
            ) : (
                <div
                    className={cn(
                        'grid gap-4',
                        deviceType === 'mobile' && 'grid-cols-1',
                        deviceType === 'tablet' && 'grid-cols-2 lg:grid-cols-3',
                        deviceType === 'desktop' && 'grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6'
                    )}
                >
                    {kitchenOrders.map((order) => (
                        <KitchenOrderCard
                            key={order.id}
                            order={order}
                            onBump={() => handleBumpOrder(order.id)}
                            onStart={() => handleStartOrder(order.id)}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}


function KitchenOrderCard({
    order,
    onBump,
    onStart,
}: {
    order: Order;
    onBump: () => void;
    onStart: () => void;
}) {
    const elapsedSeconds = getElapsedSeconds(order.createdAt);
    const isOverdue = elapsedSeconds > OVERDUE_THRESHOLD;
    const isWarning = elapsedSeconds > WARNING_THRESHOLD;

    const priority = isOverdue ? 'overdue' : isWarning ? 'rush' : 'normal';

    return (
        <div
            className={cn(
                'kitchen-order-card',
                priority,
                order.status === 'pending' && 'opacity-75'
            )}
        >
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-white">
                        #{order.orderNumber.slice(-4)}
                    </span>
                    {order.tableId && (
                        <span className="px-2 py-0.5 rounded bg-surface-700 text-surface-300 text-sm">
                            Table {order.tableId.slice(-1)}
                        </span>
                    )}
                </div>

                {/* Timer */}
                <div
                    className={cn(
                        'flex items-center gap-1 px-2 py-1 rounded-lg text-sm font-mono',
                        isOverdue && 'bg-red-900/50 text-red-400',
                        isWarning && !isOverdue && 'bg-amber-900/50 text-amber-400',
                        !isWarning && 'bg-surface-700 text-surface-300'
                    )}
                >
                    {isOverdue && <Flame className="w-4 h-4" />}
                    {isWarning && !isOverdue && <AlertTriangle className="w-4 h-4" />}
                    <span>{formatDuration(elapsedSeconds)}</span>
                </div>
            </div>

            {/* Order type indicator */}
            <div className="flex items-center gap-2 mb-3 text-sm">
                <span
                    className={cn(
                        'px-2 py-0.5 rounded capitalize',
                        order.type === 'dine-in' && 'bg-blue-900/50 text-blue-400',
                        order.type === 'takeout' && 'bg-green-900/50 text-green-400',
                        order.type === 'delivery' && 'bg-purple-900/50 text-purple-400'
                    )}
                >
                    {order.type}
                </span>
                <span className="text-surface-400">
                    {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                </span>
            </div>

            {/* Items */}
            <div className="space-y-2 mb-4">
                {order.items.map((item) => (
                    <div
                        key={item.id}
                        className="flex items-start gap-2 text-surface-200"
                    >
                        <span className="font-bold text-primary-400 w-6">{item.quantity}×</span>
                        <div className="flex-1">
                            <p className="font-medium">{item.name}</p>
                            {item.modifiers.length > 0 && (
                                <p className="text-sm text-surface-400">
                                    {item.modifiers.map((m) => m.name).join(', ')}
                                </p>
                            )}
                            {item.specialInstructions && (
                                <p className="text-sm text-amber-400 mt-1">
                                    ⚠️ {item.specialInstructions}
                                </p>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Actions */}
            <div className="pt-3 border-t border-surface-700">
                {order.status === 'pending' ? (
                    <Button
                        fullWidth
                        onClick={onStart}
                        className="bg-blue-600 hover:bg-blue-700"
                    >
                        Start Preparing
                    </Button>
                ) : (
                    <Button
                        fullWidth
                        variant="success"
                        onClick={onBump}
                        leftIcon={<Check className="w-5 h-5" />}
                    >
                        Bump Order
                    </Button>
                )}
            </div>

            {/* Server info */}
            <p className="text-xs text-surface-500 mt-2 text-center">
                Server: {order.serverName}
            </p>
        </div>
    );
}
