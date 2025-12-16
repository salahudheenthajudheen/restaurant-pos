import { useState } from 'react';
import { Download, FileSpreadsheet, Calendar, ChevronDown } from 'lucide-react';
import { Button, Modal } from '@/components/common';
import { cn } from '@/lib/utils';

interface ExportButtonProps {
    onExport: (options: ExportOptions) => void;
}

export interface ExportOptions {
    format: 'csv' | 'excel';
    dateRange: 'today' | 'week' | 'month' | 'custom';
    startDate?: string;
    endDate?: string;
    dataType: 'sales' | 'orders' | 'inventory' | 'all';
}

export function ExportButton({ onExport }: ExportButtonProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [options, setOptions] = useState<ExportOptions>({
        format: 'csv',
        dateRange: 'today',
        dataType: 'sales',
    });

    const handleExport = () => {
        // Add dates based on range
        const exportOptions = { ...options };
        const today = new Date();

        if (options.dateRange === 'today') {
            exportOptions.startDate = today.toISOString().split('T')[0];
            exportOptions.endDate = today.toISOString().split('T')[0];
        } else if (options.dateRange === 'week') {
            const weekAgo = new Date(today);
            weekAgo.setDate(weekAgo.getDate() - 7);
            exportOptions.startDate = weekAgo.toISOString().split('T')[0];
            exportOptions.endDate = today.toISOString().split('T')[0];
        } else if (options.dateRange === 'month') {
            const monthAgo = new Date(today);
            monthAgo.setMonth(monthAgo.getMonth() - 1);
            exportOptions.startDate = monthAgo.toISOString().split('T')[0];
            exportOptions.endDate = today.toISOString().split('T')[0];
        }

        onExport(exportOptions);
        setIsOpen(false);
    };

    return (
        <>
            <Button
                variant="secondary"
                leftIcon={<Download className="w-4 h-4" />}
                onClick={() => setIsOpen(true)}
            >
                Export
            </Button>

            <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Export Data" size="md">
                <div className="space-y-6">
                    {/* Format selection */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-surface-700 dark:text-surface-300">
                            File Format
                        </label>
                        <div className="flex gap-3">
                            <FormatOption
                                label="CSV"
                                description="Comma-separated values"
                                icon={<FileSpreadsheet className="w-5 h-5" />}
                                selected={options.format === 'csv'}
                                onClick={() => setOptions({ ...options, format: 'csv' })}
                            />
                            <FormatOption
                                label="Excel"
                                description="Microsoft Excel format"
                                icon={<FileSpreadsheet className="w-5 h-5" />}
                                selected={options.format === 'excel'}
                                onClick={() => setOptions({ ...options, format: 'excel' })}
                            />
                        </div>
                    </div>

                    {/* Date range */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-surface-700 dark:text-surface-300">
                            Date Range
                        </label>
                        <div className="grid grid-cols-4 gap-2">
                            {(['today', 'week', 'month', 'custom'] as const).map((range) => (
                                <button
                                    key={range}
                                    onClick={() => setOptions({ ...options, dateRange: range })}
                                    className={cn(
                                        'px-3 py-2 rounded-lg text-sm font-medium transition-all',
                                        options.dateRange === range
                                            ? 'bg-primary-500 text-white'
                                            : 'bg-surface-100 dark:bg-surface-700 text-surface-600 dark:text-surface-300 hover:bg-surface-200 dark:hover:bg-surface-600'
                                    )}
                                >
                                    {range.charAt(0).toUpperCase() + range.slice(1)}
                                </button>
                            ))}
                        </div>

                        {options.dateRange === 'custom' && (
                            <div className="grid grid-cols-2 gap-3 mt-3">
                                <div>
                                    <label className="text-xs text-surface-500 mb-1 block">Start Date</label>
                                    <input
                                        type="date"
                                        value={options.startDate || ''}
                                        onChange={(e) => setOptions({ ...options, startDate: e.target.value })}
                                        className="input-base"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs text-surface-500 mb-1 block">End Date</label>
                                    <input
                                        type="date"
                                        value={options.endDate || ''}
                                        onChange={(e) => setOptions({ ...options, endDate: e.target.value })}
                                        className="input-base"
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Data type */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-surface-700 dark:text-surface-300">
                            Data to Export
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                            {([
                                { value: 'sales', label: 'Sales Summary' },
                                { value: 'orders', label: 'Order Details' },
                                { value: 'inventory', label: 'Inventory' },
                                { value: 'all', label: 'All Data' },
                            ] as const).map(({ value, label }) => (
                                <button
                                    key={value}
                                    onClick={() => setOptions({ ...options, dataType: value })}
                                    className={cn(
                                        'px-3 py-2 rounded-lg text-sm font-medium transition-all text-left',
                                        options.dataType === value
                                            ? 'bg-primary-500 text-white'
                                            : 'bg-surface-100 dark:bg-surface-700 text-surface-600 dark:text-surface-300 hover:bg-surface-200 dark:hover:bg-surface-600'
                                    )}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="flex justify-end gap-3 pt-4 border-t border-surface-200 dark:border-surface-700">
                        <Button variant="secondary" onClick={() => setIsOpen(false)}>
                            Cancel
                        </Button>
                        <Button
                            variant="primary"
                            leftIcon={<Download className="w-4 h-4" />}
                            onClick={handleExport}
                        >
                            Export {options.format.toUpperCase()}
                        </Button>
                    </div>
                </div>
            </Modal>
        </>
    );
}

function FormatOption({
    label,
    description,
    icon,
    selected,
    onClick,
}: {
    label: string;
    description: string;
    icon: React.ReactNode;
    selected: boolean;
    onClick: () => void;
}) {
    return (
        <button
            onClick={onClick}
            className={cn(
                'flex-1 p-4 rounded-xl border-2 transition-all text-left',
                selected
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/30'
                    : 'border-surface-200 dark:border-surface-700 hover:border-surface-300'
            )}
        >
            <div className={cn('mb-2', selected ? 'text-primary-600 dark:text-primary-400' : 'text-surface-400')}>
                {icon}
            </div>
            <p className={cn('font-medium', selected ? 'text-primary-700 dark:text-primary-300' : 'text-surface-900 dark:text-white')}>
                {label}
            </p>
            <p className="text-xs text-surface-500 mt-0.5">{description}</p>
        </button>
    );
}
