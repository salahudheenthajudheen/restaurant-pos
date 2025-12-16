import { useMemo } from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line,
    PieChart,
    Pie,
    Cell,
} from 'recharts';
import { DollarSign, ShoppingBag, TrendingUp, Users, Download } from 'lucide-react';
import { Card, MetricCard } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { useOrderStore } from '@/stores/orderStore';
import { formatCurrency } from '@/lib/utils';
import { menuCategories } from '@/data/menuData';

const COLORS = ['#ef6346', '#22c55e', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899', '#f97316'];

export function ReportsPage() {
    const { orders: _orders } = useOrderStore();

    // Generate mock historical data for charts
    const salesByHour = useMemo(() => {
        const hours = [];
        for (let i = 10; i <= 22; i++) {
            hours.push({
                hour: `${i}:00`,
                sales: Math.floor(Math.random() * 800) + 200,
                orders: Math.floor(Math.random() * 15) + 5,
            });
        }
        return hours;
    }, []);

    const salesByDay = useMemo(() => {
        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        return days.map((day) => ({
            day,
            sales: Math.floor(Math.random() * 5000) + 2000,
        }));
    }, []);

    const categoryBreakdown = useMemo(() => {
        return menuCategories.map((cat, index) => ({
            name: cat.name,
            value: Math.floor(Math.random() * 30) + 10,
            color: COLORS[index % COLORS.length],
        }));
    }, []);

    const topItems = useMemo(() => {
        return [
            { name: 'Classic Burger', count: 45, revenue: 764.55 },
            { name: 'Margherita Pizza', count: 38, revenue: 683.62 },
            { name: 'Grilled Salmon', count: 32, revenue: 927.68 },
            { name: 'Buffalo Wings', count: 28, revenue: 391.72 },
            { name: 'Ribeye Steak', count: 24, revenue: 1031.76 },
        ];
    }, []);

    const stats = useMemo(() => {
        const totalSales = 8547.32;
        const orderCount = 127;
        const avgTicket = totalSales / orderCount;
        const tipTotal = totalSales * 0.18;

        return {
            totalSales,
            orderCount,
            avgTicket,
            tipTotal,
        };
    }, []);

    return (
        <div className="p-4 lg:p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-surface-900 dark:text-white">
                        Reports & Analytics
                    </h1>
                    <p className="text-surface-500 dark:text-surface-400">
                        Business insights and performance metrics
                    </p>
                </div>
                <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
                    Export
                </Button>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <MetricCard
                    label="Today's Revenue"
                    value={formatCurrency(stats.totalSales)}
                    change={15.2}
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
                    change={3.5}
                    trend="up"
                    icon={<TrendingUp className="w-6 h-6" />}
                />
                <MetricCard
                    label="Tips Collected"
                    value={formatCurrency(stats.tipTotal)}
                    change={12}
                    trend="up"
                    icon={<Users className="w-6 h-6" />}
                />
            </div>

            {/* Charts Row */}
            <div className="grid lg:grid-cols-2 gap-6">
                {/* Sales by Hour */}
                <Card padding="lg">
                    <h3 className="font-semibold text-surface-900 dark:text-white mb-4">
                        Sales by Hour
                    </h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={salesByHour}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                                <XAxis dataKey="hour" stroke="#9ca3af" fontSize={12} />
                                <YAxis stroke="#9ca3af" fontSize={12} tickFormatter={(v) => `$${v}`} />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: '#1f2937',
                                        border: 'none',
                                        borderRadius: '8px',
                                        color: '#fff',
                                    }}
                                    formatter={(value: number) => [`$${value}`, 'Sales']}
                                />
                                <Bar dataKey="sales" fill="#ef6346" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* Weekly Trend */}
                <Card padding="lg">
                    <h3 className="font-semibold text-surface-900 dark:text-white mb-4">
                        Weekly Revenue Trend
                    </h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={salesByDay}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                                <XAxis dataKey="day" stroke="#9ca3af" fontSize={12} />
                                <YAxis stroke="#9ca3af" fontSize={12} tickFormatter={(v) => `$${v}`} />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: '#1f2937',
                                        border: 'none',
                                        borderRadius: '8px',
                                        color: '#fff',
                                    }}
                                    formatter={(value: number) => [`$${value}`, 'Sales']}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="sales"
                                    stroke="#22c55e"
                                    strokeWidth={3}
                                    dot={{ fill: '#22c55e', strokeWidth: 2, r: 4 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
            </div>

            {/* Bottom Row */}
            <div className="grid lg:grid-cols-3 gap-6">
                {/* Category Breakdown */}
                <Card padding="lg">
                    <h3 className="font-semibold text-surface-900 dark:text-white mb-4">
                        Sales by Category
                    </h3>
                    <div className="h-48">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={categoryBreakdown}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={40}
                                    outerRadius={70}
                                    paddingAngle={2}
                                    dataKey="value"
                                >
                                    {categoryBreakdown.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: '#1f2937',
                                        border: 'none',
                                        borderRadius: '8px',
                                        color: '#fff',
                                    }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-4">
                        {categoryBreakdown.slice(0, 6).map((cat) => (
                            <div key={cat.name} className="flex items-center gap-2">
                                <span
                                    className="w-3 h-3 rounded-full"
                                    style={{ backgroundColor: cat.color }}
                                />
                                <span className="text-xs text-surface-600 dark:text-surface-400">
                                    {cat.name}
                                </span>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Top Items */}
                <Card padding="lg" className="lg:col-span-2">
                    <h3 className="font-semibold text-surface-900 dark:text-white mb-4">
                        Top Selling Items
                    </h3>
                    <div className="space-y-3">
                        {topItems.map((item, index) => (
                            <div
                                key={item.name}
                                className="flex items-center gap-4 p-3 rounded-xl bg-surface-50 dark:bg-surface-800/50"
                            >
                                <span className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 flex items-center justify-center font-bold text-sm">
                                    {index + 1}
                                </span>
                                <div className="flex-1">
                                    <p className="font-medium text-surface-900 dark:text-white">
                                        {item.name}
                                    </p>
                                    <p className="text-sm text-surface-500">{item.count} orders</p>
                                </div>
                                <span className="font-semibold text-surface-900 dark:text-white tabular-nums">
                                    {formatCurrency(item.revenue)}
                                </span>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
}
