import { Check, User, UtensilsCrossed, Clock } from 'lucide-react';
import { Button } from '@/components/common';
import { OrderTimer } from './OrderTimer';
import { useOrderStore } from '@/stores/orderStore';
import { useDeviceType } from '@/hooks/useDeviceType';
import { cn } from '@/lib/utils';
import type { Order } from '@/types';

export function ExpoView() {
    const { orders, updateOrderStatus } = useOrderStore();
    const { type: deviceType } = useDeviceType();

    // Get orders that are ready to be served
    const readyOrders = orders.filter((o) => o.status === 'ready');

    const handleServed = (orderId: string) => {
        updateOrderStatus(orderId, 'served');
    };

    return (
        <div className="h-full flex flex-col">
            {/* Header */}
            <div className="flex-shrink-0 p-4 border-b border-surface-700 bg-surface-900">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-white">Expo Station</h2>
                        <p className="text-surface-400 text-sm">
                            {readyOrders.length} order{readyOrders.length !== 1 ? 's' : ''} ready
                        </p>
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
            <div className="flex-1 overflow-y-auto p-4 bg-surface-950">
                {readyOrders.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-center">
                        <UtensilsCrossed className="w-16 h-16 text-surface-600 mb-4" />
                        <h3 className="text-xl font-semibold text-white mb-2">
                            No orders ready
                        </h3>
                        <p className="text-surface-400">
                            Orders will appear here when marked as ready
                        </p>
                    </div>
                ) : (
                    <div
                        className={cn(
                            'grid gap-4',
                            deviceType === 'mobile' && 'grid-cols-1',
                            deviceType === 'tablet' && 'grid-cols-2',
                            deviceType === 'desktop' && 'grid-cols-3 xl:grid-cols-4'
                        )}
                    >
                        {readyOrders.map((order) => (
                            <ExpoOrderCard
                                key={order.id}
                                order={order}
                                onServed={() => handleServed(order.id)}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

interface ExpoOrderCardProps {
    order: Order;
    onServed: () => void;
}

function ExpoOrderCard({ order, onServed }: ExpoOrderCardProps) {
    return (
        <div className="bg-surface-800 rounded-2xl border-2 border-green-500 p-4 shadow-lg">
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                    <span className="text-2xl font-bold text-white">
                        #{order.orderNumber.slice(-4)}
                    </span>
                    <span
                        className={cn(
                            'px-2 py-0.5 rounded text-xs font-medium uppercase',
                            order.type === 'dine-in' && 'bg-blue-900/50 text-blue-400',
                            order.type === 'takeout' && 'bg-green-900/50 text-green-400',
                            order.type === 'delivery' && 'bg-purple-900/50 text-purple-400'
                        )}
                    >
                        {order.type}
                    </span>
                </div>
                <OrderTimer createdAt={order.createdAt} targetMinutes={15} size="sm" />
            </div>

            {/* Table/Server info */}
            <div className="flex items-center gap-4 text-sm text-surface-400 mb-4">
                {order.tableId && (
                    <span className="flex items-center gap-1">
                        <UtensilsCrossed className="w-4 h-4" />
                        Table {order.tableId.slice(-1)}
                    </span>
                )}
                <span className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    {order.serverName}
                </span>
            </div>

            {/* Items list */}
            <div className="space-y-2 mb-4 max-h-40 overflow-y-auto">
                {order.items.map((item) => (
                    <div key={item.id} className="flex items-start gap-2 text-surface-200">
                        <span className="font-bold text-primary-400 w-6">{item.quantity}×</span>
                        <div className="flex-1">
                            <p className="font-medium">{item.name}</p>
                            {item.modifiers.length > 0 && (
                                <p className="text-sm text-surface-400">
                                    {item.modifiers.map((m) => m.name).join(', ')}
                                </p>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Guest count */}
            <div className="flex items-center justify-between text-sm text-surface-400 mb-4 pb-4 border-b border-surface-700">
                <span>{order.guestCount} guest{order.guestCount !== 1 ? 's' : ''}</span>
                <span>{order.items.length} item{order.items.length !== 1 ? 's' : ''}</span>
            </div>

            {/* Serve button */}
            <Button
                fullWidth
                variant="success"
                size="lg"
                onClick={onServed}
                leftIcon={<Check className="w-5 h-5" />}
            >
                Mark Served
            </Button>
        </div>
    );
}
