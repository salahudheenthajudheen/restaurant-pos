import { AlertTriangle, Package, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { InventoryItem } from '@/stores/inventoryStore';

interface LowStockAlertProps {
    items: InventoryItem[];
    onItemClick?: (item: InventoryItem) => void;
}

export function LowStockAlert({ items, onItemClick }: LowStockAlertProps) {
    if (items.length === 0) {
        return null;
    }

    const criticalItems = items.filter(item => item.currentStock <= item.reorderPoint * 0.5);
    const warningItems = items.filter(item => item.currentStock > item.reorderPoint * 0.5);

    return (
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30 border border-amber-200 dark:border-amber-800 rounded-2xl p-4">
            <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/50">
                    <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                </div>
                <div>
                    <h3 className="font-semibold text-surface-900 dark:text-white">
                        Low Stock Alert
                    </h3>
                    <p className="text-sm text-surface-500">
                        {items.length} item{items.length > 1 ? 's' : ''} need attention
                    </p>
                </div>
            </div>

            <div className="space-y-2">
                {criticalItems.map(item => (
                    <LowStockItem
                        key={item.id}
                        item={item}
                        severity="critical"
                        onClick={() => onItemClick?.(item)}
                    />
                ))}
                {warningItems.map(item => (
                    <LowStockItem
                        key={item.id}
                        item={item}
                        severity="warning"
                        onClick={() => onItemClick?.(item)}
                    />
                ))}
            </div>
        </div>
    );
}

interface LowStockItemProps {
    item: InventoryItem;
    severity: 'critical' | 'warning';
    onClick?: () => void;
}

function LowStockItem({ item, severity, onClick }: LowStockItemProps) {
    const stockPercentage = (item.currentStock / item.reorderPoint) * 100;

    return (
        <button
            onClick={onClick}
            className={cn(
                'w-full flex items-center gap-3 p-3 rounded-xl transition-all',
                'hover:bg-white/50 dark:hover:bg-surface-800/50',
                'active:scale-[0.99]'
            )}
        >
            <div className={cn(
                'flex items-center justify-center w-8 h-8 rounded-lg',
                severity === 'critical'
                    ? 'bg-red-100 dark:bg-red-900/50'
                    : 'bg-amber-100 dark:bg-amber-900/50'
            )}>
                {severity === 'critical' ? (
                    <TrendingDown className="w-4 h-4 text-red-600 dark:text-red-400" />
                ) : (
                    <Package className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                )}
            </div>

            <div className="flex-1 text-left">
                <p className="font-medium text-surface-900 dark:text-white text-sm">
                    {item.name}
                </p>
                <p className="text-xs text-surface-500">
                    {item.currentStock} {item.unit} remaining
                </p>
            </div>

            <div className="text-right">
                <div className={cn(
                    'text-xs font-medium px-2 py-1 rounded-full',
                    severity === 'critical'
                        ? 'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-400'
                        : 'bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-400'
                )}>
                    {stockPercentage.toFixed(0)}% of min
                </div>
            </div>
        </button>
    );
}

// Compact version for sidebar or dashboard
interface LowStockBadgeProps {
    count: number;
    onClick?: () => void;
}

export function LowStockBadge({ count, onClick }: LowStockBadgeProps) {
    if (count === 0) return null;

    return (
        <button
            onClick={onClick}
            className={cn(
                'flex items-center gap-2 px-3 py-2 rounded-xl',
                'bg-amber-100 dark:bg-amber-900/30',
                'text-amber-700 dark:text-amber-400',
                'hover:bg-amber-200 dark:hover:bg-amber-900/50',
                'transition-colors'
            )}
        >
            <AlertTriangle className="w-4 h-4" />
            <span className="text-sm font-medium">{count} low stock</span>
        </button>
    );
}
