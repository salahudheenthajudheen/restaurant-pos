import { useState } from 'react';
import { Plus, Minus, Archive, Trash2, Edit2, Package } from 'lucide-react';
import { Button, Modal } from '@/components/common';
import { cn, formatCurrency } from '@/lib/utils';
import { useInventoryStore, type InventoryItem } from '@/stores/inventoryStore';
import { useAuthStore } from '@/stores/authStore';
import { useToast } from '@/components/common/Toast';

interface InventoryItemCardProps {
    item: InventoryItem;
    onEdit?: (item: InventoryItem) => void;
}

export function InventoryItemCard({ item, onEdit }: InventoryItemCardProps) {
    const { adjustStock, getSupplierById, deleteItem } = useInventoryStore();
    const { user } = useAuthStore();
    const toast = useToast();

    const [showAdjustModal, setShowAdjustModal] = useState(false);
    const [adjustType, setAdjustType] = useState<'addition' | 'subtraction' | 'waste'>('addition');
    const [adjustAmount, setAdjustAmount] = useState(1);
    const [adjustReason, setAdjustReason] = useState('');

    const supplier = item.supplierId ? getSupplierById(item.supplierId) : null;
    const isLowStock = item.currentStock <= item.reorderPoint;
    const isCritical = item.currentStock <= item.reorderPoint * 0.5;
    const stockPercentage = Math.min((item.currentStock / item.reorderPoint) * 100, 100);

    const handleAdjust = () => {
        if (!user) return;

        adjustStock(
            item.id,
            adjustAmount,
            adjustType,
            adjustReason || `${adjustType} of ${adjustAmount} ${item.unit}`,
            user.id
        );

        toast.success(`Stock ${adjustType === 'addition' ? 'added' : 'reduced'}: ${adjustAmount} ${item.unit}`);
        setShowAdjustModal(false);
        setAdjustAmount(1);
        setAdjustReason('');
    };

    const handleQuickAdd = () => {
        if (!user) return;
        adjustStock(item.id, 1, 'addition', 'Quick add', user.id);
        toast.success(`Added 1 ${item.unit} to ${item.name}`);
    };

    const handleQuickRemove = () => {
        if (!user || item.currentStock <= 0) return;
        adjustStock(item.id, 1, 'subtraction', 'Quick remove', user.id);
        toast.success(`Removed 1 ${item.unit} from ${item.name}`);
    };

    const handleDelete = () => {
        if (confirm(`Delete ${item.name} from inventory?`)) {
            deleteItem(item.id);
            toast.success(`${item.name} deleted from inventory`);
        }
    };

    const getCategoryColor = (category: InventoryItem['category']) => {
        switch (category) {
            case 'ingredients':
                return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
            case 'beverages':
                return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
            case 'supplies':
                return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400';
            case 'equipment':
                return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400';
            default:
                return 'bg-surface-100 text-surface-700 dark:bg-surface-800 dark:text-surface-400';
        }
    };

    return (
        <>
            <div className={cn(
                'card p-4 transition-all',
                isLowStock && !isCritical && 'ring-2 ring-amber-400/50',
                isCritical && 'ring-2 ring-red-400/50'
            )}>
                <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                        <div className={cn(
                            'flex items-center justify-center w-10 h-10 rounded-xl',
                            getCategoryColor(item.category)
                        )}>
                            <Package className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="font-medium text-surface-900 dark:text-white">
                                {item.name}
                            </h3>
                            <p className="text-xs text-surface-500">SKU: {item.sku}</p>
                        </div>
                    </div>
                    <span className={cn(
                        'text-xs font-medium px-2 py-1 rounded-full capitalize',
                        getCategoryColor(item.category)
                    )}>
                        {item.category}
                    </span>
                </div>

                {/* Stock Level */}
                <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                        <span className="text-surface-500">Stock Level</span>
                        <span className={cn(
                            'font-semibold',
                            isCritical ? 'text-red-600 dark:text-red-400' :
                                isLowStock ? 'text-amber-600 dark:text-amber-400' :
                                    'text-surface-900 dark:text-white'
                        )}>
                            {item.currentStock} {item.unit}
                        </span>
                    </div>
                    <div className="h-2 bg-surface-100 dark:bg-surface-800 rounded-full overflow-hidden">
                        <div
                            className={cn(
                                'h-full rounded-full transition-all',
                                isCritical ? 'bg-red-500' :
                                    isLowStock ? 'bg-amber-500' :
                                        'bg-accent-500'
                            )}
                            style={{ width: `${stockPercentage}%` }}
                        />
                    </div>
                    <div className="flex justify-between text-xs text-surface-400 mt-1">
                        <span>0</span>
                        <span>Reorder: {item.reorderPoint}</span>
                    </div>
                </div>

                {/* Details */}
                <div className="grid grid-cols-2 gap-2 text-sm mb-4">
                    <div>
                        <span className="text-surface-500">Cost/Unit</span>
                        <p className="font-medium text-surface-900 dark:text-white">
                            {formatCurrency(item.costPerUnit)}
                        </p>
                    </div>
                    <div>
                        <span className="text-surface-500">Total Value</span>
                        <p className="font-medium text-surface-900 dark:text-white">
                            {formatCurrency(item.currentStock * item.costPerUnit)}
                        </p>
                    </div>
                    {supplier && (
                        <div className="col-span-2">
                            <span className="text-surface-500">Supplier</span>
                            <p className="font-medium text-surface-900 dark:text-white">
                                {supplier.name}
                            </p>
                        </div>
                    )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                    <button
                        onClick={handleQuickRemove}
                        disabled={item.currentStock <= 0}
                        className={cn(
                            'flex-1 flex items-center justify-center gap-1 py-2 rounded-xl',
                            'bg-surface-100 dark:bg-surface-800',
                            'hover:bg-surface-200 dark:hover:bg-surface-700',
                            'disabled:opacity-50 disabled:cursor-not-allowed',
                            'transition-colors'
                        )}
                    >
                        <Minus className="w-4 h-4" />
                    </button>
                    <button
                        onClick={handleQuickAdd}
                        className={cn(
                            'flex-1 flex items-center justify-center gap-1 py-2 rounded-xl',
                            'bg-accent-100 dark:bg-accent-900/30 text-accent-700 dark:text-accent-400',
                            'hover:bg-accent-200 dark:hover:bg-accent-900/50',
                            'transition-colors'
                        )}
                    >
                        <Plus className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => setShowAdjustModal(true)}
                        className={cn(
                            'flex-1 flex items-center justify-center gap-1 py-2 rounded-xl',
                            'bg-surface-100 dark:bg-surface-800',
                            'hover:bg-surface-200 dark:hover:bg-surface-700',
                            'transition-colors'
                        )}
                    >
                        <Archive className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => onEdit?.(item)}
                        className={cn(
                            'p-2 rounded-xl',
                            'bg-surface-100 dark:bg-surface-800',
                            'hover:bg-surface-200 dark:hover:bg-surface-700',
                            'transition-colors'
                        )}
                    >
                        <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                        onClick={handleDelete}
                        className={cn(
                            'p-2 rounded-xl',
                            'text-red-600 dark:text-red-400',
                            'hover:bg-red-50 dark:hover:bg-red-900/30',
                            'transition-colors'
                        )}
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Adjust Stock Modal */}
            <Modal
                isOpen={showAdjustModal}
                onClose={() => setShowAdjustModal(false)}
                title="Adjust Stock"
                size="sm"
            >
                <div className="space-y-4">
                    <div>
                        <p className="text-sm text-surface-500 mb-2">
                            Current Stock: <strong>{item.currentStock} {item.unit}</strong>
                        </p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
                            Adjustment Type
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                            {[
                                { value: 'addition', label: 'Add', icon: Plus },
                                { value: 'subtraction', label: 'Remove', icon: Minus },
                                { value: 'waste', label: 'Waste', icon: Trash2 },
                            ].map(({ value, label, icon: Icon }) => (
                                <button
                                    key={value}
                                    onClick={() => setAdjustType(value as typeof adjustType)}
                                    className={cn(
                                        'flex items-center justify-center gap-2 py-3 rounded-xl border-2 font-medium transition-all',
                                        adjustType === value
                                            ? 'border-primary-500 bg-primary-50 text-primary-600 dark:bg-primary-950/30 dark:text-primary-400'
                                            : 'border-surface-200 dark:border-surface-700'
                                    )}
                                >
                                    <Icon className="w-4 h-4" />
                                    {label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
                            Quantity ({item.unit})
                        </label>
                        <input
                            type="number"
                            min="1"
                            value={adjustAmount}
                            onChange={(e) => setAdjustAmount(Math.max(1, parseInt(e.target.value) || 1))}
                            className="w-full px-4 py-3 rounded-xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-800 text-surface-900 dark:text-white"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
                            Reason (optional)
                        </label>
                        <input
                            type="text"
                            value={adjustReason}
                            onChange={(e) => setAdjustReason(e.target.value)}
                            placeholder="e.g., Received shipment, Spoiled, etc."
                            className="w-full px-4 py-3 rounded-xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-800 text-surface-900 dark:text-white"
                        />
                    </div>

                    <div className="flex gap-3 pt-2">
                        <Button
                            variant="secondary"
                            className="flex-1"
                            onClick={() => setShowAdjustModal(false)}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="primary"
                            className="flex-1"
                            onClick={handleAdjust}
                        >
                            Apply
                        </Button>
                    </div>
                </div>
            </Modal>
        </>
    );
}
