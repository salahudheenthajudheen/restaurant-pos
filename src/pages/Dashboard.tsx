import { useMemo } from 'react';
import {
    DollarSign,
    ShoppingBag,
    Users,
    Clock,
    TrendingUp,
    ArrowUpRight,
} from 'lucide-react';
import { MetricCard, Card } from '@/components/common/Card';
import { useOrderStore } from '@/stores/orderStore';
import { useTableStore } from '@/stores/tableStore';
import { useAuthStore } from '@/stores/authStore';
import { formatCurrency, formatTimeAgo } from '@/lib/utils';
import { cn } from '@/lib/utils';

export function DashboardPage() {
    const { user } = useAuthStore();
    const { orders, getActiveOrders } = useOrderStore();
    const { tables } = useTableStore();

    const activeOrders = getActiveOrders();

    const stats = useMemo(() => {
        const today = new Date().toDateString();
        const todayOrders = orders.filter(
            (o) => new Date(o.createdAt).toDateString() === today
        );

        const totalSales = todayOrders.reduce((sum, o) => sum + o.total, 0);
        const orderCount = todayOrders.length;
        const avgTicket = orderCount > 0 ? totalSales / orderCount : 0;

        const occupiedTables = tables.filter((t) => t.status === 'occupied').length;
        const totalTables = tables.length;

        return {
            totalSales,
            orderCount,
            avgTicket,
            occupiedTables,
            totalTables,
            activeOrderCount: activeOrders.length,
        };
    }, [orders, tables, activeOrders]);

    const greeting = useMemo(() => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good morning';
        if (hour < 17) return 'Good afternoon';
        return 'Good evening';
    }, []);

    return (
        <div className="p-4 lg:p-6 space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-surface-900 dark:text-white">
                    {greeting}, {user?.name.split(' ')[0]}!
                </h1>
                <p className="text-surface-500 dark:text-surface-400">
                    Here's what's happening at your restaurant today
                </p>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <MetricCard
                    label="Today's Sales"
                    value={formatCurrency(stats.totalSales)}
                    change={12.5}
                    trend="up"
                    icon={<DollarSign className="w-6 h-6" />}
                />
                <MetricCard
                    label="Orders"
                    value={stats.orderCount}
                    change={8}
                    trend="up"
                    icon={<ShoppingBag className="w-6 h-6" />}
                />
                <MetricCard
                    label="Avg Ticket"
                    value={formatCurrency(stats.avgTicket)}
                    change={-2.3}
                    trend="down"
                    icon={<TrendingUp className="w-6 h-6" />}
                />
                <MetricCard
                    label="Tables"
                    value={`${stats.occupiedTables}/${stats.totalTables}`}
                    icon={<Users className="w-6 h-6" />}
                />
            </div>

            {/* Main content grid */}
            <div className="grid lg:grid-cols-3 gap-6">
                {/* Active Orders */}
                <Card padding="none" className="lg:col-span-2">
                    <div className="p-4 border-b border-surface-200 dark:border-surface-700 flex items-center justify-between">
                        <h2 className="font-semibold text-surface-900 dark:text-white">
                            Active Orders
                        </h2>
                        <span className="px-2 py-1 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium">
                            {stats.activeOrderCount} active
                        </span>
                    </div>

                    <div className="p-4">
                        {activeOrders.length === 0 ? (
                            <div className="text-center py-8">
                                <span className="text-4xl mb-4 block">🎉</span>
                                <p className="text-surface-500 dark:text-surface-400">
                                    No active orders right now
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {activeOrders.slice(0, 5).map((order) => (
                                    <div
                                        key={order.id}
                                        className="flex items-center gap-4 p-3 rounded-xl bg-surface-50 dark:bg-surface-800/50"
                                    >
                                        <div
                                            className={cn(
                                                'w-12 h-12 rounded-xl flex items-center justify-center font-semibold',
                                                order.status === 'pending' && 'bg-order-pending/10 text-order-pending',
                                                order.status === 'preparing' && 'bg-order-preparing/10 text-order-preparing',
                                                order.status === 'ready' && 'bg-order-ready/10 text-order-ready'
                                            )}
                                        >
                                            #{order.orderNumber.slice(-4)}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2">
                                                <span className="font-medium text-surface-900 dark:text-white">
                                                    {order.tableId ? `Table ${order.tableId.slice(-1)}` : 'Takeout'}
                                                </span>
                                                <span
                                                    className={cn(
                                                        'px-2 py-0.5 rounded text-xs font-medium capitalize',
                                                        order.status === 'pending' && 'order-pending',
                                                        order.status === 'preparing' && 'order-preparing',
                                                        order.status === 'ready' && 'order-ready'
                                                    )}
                                                >
                                                    {order.status}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm text-surface-500 dark:text-surface-400">
                                                <span>{order.items.length} items</span>
                                                <span>•</span>
                                                <span className="flex items-center gap-1">
                                                    <Clock className="w-3 h-3" />
                                                    {formatTimeAgo(order.createdAt)}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-semibold text-surface-900 dark:text-white tabular-nums">
                                                {formatCurrency(order.total)}
                                            </p>
                                            <p className="text-xs text-surface-500">{order.serverName}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </Card>

                {/* Quick Actions */}
                <Card padding="none">
                    <div className="p-4 border-b border-surface-200 dark:border-surface-700">
                        <h2 className="font-semibold text-surface-900 dark:text-white">
                            Quick Actions
                        </h2>
                    </div>

                    <div className="p-4 space-y-2">
                        <QuickAction
                            icon="🍽️"
                            label="New Order"
                            description="Start a new order"
                            href="/orders"
                        />
                        <QuickAction
                            icon="📋"
                            label="View Tables"
                            description="Manage table assignments"
                            href="/tables"
                        />
                        <QuickAction
                            icon="👨‍🍳"
                            label="Kitchen Display"
                            description="View active kitchen orders"
                            href="/kitchen"
                        />
                        <QuickAction
                            icon="📊"
                            label="Reports"
                            description="View sales analytics"
                            href="/reports"
                        />
                    </div>
                </Card>
            </div>
        </div>
    );
}

function QuickAction({
    icon,
    label,
    description,
    href,
}: {
    icon: string;
    label: string;
    description: string;
    href: string;
}) {
    return (
        <a
            href={href}
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface-50 dark:hover:bg-surface-800 transition-colors group"
        >
            <div className="w-10 h-10 rounded-xl bg-surface-100 dark:bg-surface-700 flex items-center justify-center text-xl">
                {icon}
            </div>
            <div className="flex-1">
                <p className="font-medium text-surface-900 dark:text-white">{label}</p>
                <p className="text-sm text-surface-500 dark:text-surface-400">{description}</p>
            </div>
            <ArrowUpRight className="w-5 h-5 text-surface-400 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors" />
        </a>
    );
}
