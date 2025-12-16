import { useState, useMemo } from 'react';
import {
    Package,
    Search,
    Plus,
    Warehouse,
    DollarSign,
    AlertTriangle,
} from 'lucide-react';
import { Button } from '@/components/common';
import { InventoryItemCard, LowStockAlert } from '@/components/inventory';
import { useInventoryStore, type InventoryItem } from '@/stores/inventoryStore';
import { useDeviceType } from '@/hooks/useDeviceType';
import { cn, formatCurrency } from '@/lib/utils';

type CategoryFilter = 'all' | InventoryItem['category'];

export function InventoryPage() {
    const { type: deviceType } = useDeviceType();
    const isMobile = deviceType === 'mobile';

    const { items, suppliers, getLowStockItems, getTotalInventoryValue } = useInventoryStore();

    const [searchQuery, setSearchQuery] = useState('');
    const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
    const [showLowStockOnly, setShowLowStockOnly] = useState(false);

    const lowStockItems = useMemo(() => getLowStockItems(), [items, getLowStockItems]);
    const totalValue = useMemo(() => getTotalInventoryValue(), [items, getTotalInventoryValue]);

    const filteredItems = useMemo(() => {
        let result = items;

        // Apply search
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            result = result.filter(
                item =>
                    item.name.toLowerCase().includes(query) ||
                    item.sku.toLowerCase().includes(query)
            );
        }

        // Apply category filter
        if (categoryFilter !== 'all') {
            result = result.filter(item => item.category === categoryFilter);
        }

        // Apply low stock filter
        if (showLowStockOnly) {
            result = result.filter(item => item.currentStock <= item.reorderPoint);
        }

        return result;
    }, [items, searchQuery, categoryFilter, showLowStockOnly]);

    const stats = useMemo(() => [
        {
            label: 'Total Items',
            value: items.length.toString(),
            icon: Package,
            color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
        },
        {
            label: 'Low Stock',
            value: lowStockItems.length.toString(),
            icon: AlertTriangle,
            color: lowStockItems.length > 0
                ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400'
                : 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400',
        },
        {
            label: 'Total Value',
            value: formatCurrency(totalValue),
            icon: DollarSign,
            color: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400',
        },
        {
            label: 'Suppliers',
            value: suppliers.length.toString(),
            icon: Warehouse,
            color: 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400',
        },
    ], [items.length, lowStockItems.length, totalValue, suppliers.length]);

    const categories: { value: CategoryFilter; label: string }[] = [
        { value: 'all', label: 'All' },
        { value: 'ingredients', label: 'Ingredients' },
        { value: 'beverages', label: 'Beverages' },
        { value: 'supplies', label: 'Supplies' },
        { value: 'equipment', label: 'Equipment' },
    ];

    return (
        <div className="h-full flex flex-col">
            {/* Header */}
            <div className="flex-shrink-0 px-4 py-4 md:px-6 border-b border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-900">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">
                            Inventory
                        </h1>
                        <p className="text-sm text-surface-500">
                            Track stock levels and manage supplies
                        </p>
                    </div>
                    <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
                        Add Item
                    </Button>
                </div>

                {/* Stats */}
                <div className={cn(
                    'grid gap-3',
                    isMobile ? 'grid-cols-2' : 'grid-cols-4'
                )}>
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-3 p-3 rounded-xl bg-surface-50 dark:bg-surface-800"
                        >
                            <div className={cn('p-2 rounded-lg', stat.color)}>
                                <stat.icon className="w-4 h-4" />
                            </div>
                            <div>
                                <p className="text-xs text-surface-500">{stat.label}</p>
                                <p className="font-semibold text-surface-900 dark:text-white">
                                    {stat.value}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Search and Filters */}
            <div className="flex-shrink-0 px-4 py-3 md:px-6 border-b border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-900">
                <div className="flex flex-col md:flex-row gap-3">
                    {/* Search */}
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search items by name or SKU..."
                            className={cn(
                                'w-full pl-10 pr-4 py-2.5 rounded-xl',
                                'bg-surface-50 dark:bg-surface-800',
                                'border border-surface-200 dark:border-surface-700',
                                'text-surface-900 dark:text-white',
                                'placeholder:text-surface-400',
                                'focus:outline-none focus:ring-2 focus:ring-primary-500/50'
                            )}
                        />
                    </div>

                    {/* Category Filter */}
                    <div className="flex gap-2 overflow-x-auto pb-1">
                        {categories.map((cat) => (
                            <button
                                key={cat.value}
                                onClick={() => setCategoryFilter(cat.value)}
                                className={cn(
                                    'px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all',
                                    categoryFilter === cat.value
                                        ? 'bg-primary-600 text-white'
                                        : 'bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400 hover:bg-surface-200 dark:hover:bg-surface-700'
                                )}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>

                    {/* Low Stock Toggle */}
                    <button
                        onClick={() => setShowLowStockOnly(!showLowStockOnly)}
                        className={cn(
                            'flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all',
                            showLowStockOnly
                                ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                                : 'bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400'
                        )}
                    >
                        <AlertTriangle className="w-4 h-4" />
                        Low Stock
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-surface-50 dark:bg-surface-950">
                {/* Low Stock Alert */}
                {lowStockItems.length > 0 && !showLowStockOnly && (
                    <div className="mb-6">
                        <LowStockAlert items={lowStockItems} />
                    </div>
                )}

                {/* Items Grid */}
                {filteredItems.length > 0 ? (
                    <div className={cn(
                        'grid gap-4',
                        isMobile ? 'grid-cols-1' : 'sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                    )}>
                        {filteredItems.map((item) => (
                            <InventoryItemCard
                                key={item.id}
                                item={item}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                        <Package className="w-12 h-12 text-surface-300 dark:text-surface-600 mb-4" />
                        <h3 className="text-lg font-semibold text-surface-900 dark:text-white mb-2">
                            No items found
                        </h3>
                        <p className="text-surface-500 max-w-sm">
                            {searchQuery || categoryFilter !== 'all' || showLowStockOnly
                                ? 'Try adjusting your filters or search query'
                                : 'Start by adding items to your inventory'}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
