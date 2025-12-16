import { useState } from 'react';
import { Users, Clock, AlertCircle, CheckCircle } from 'lucide-react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { useTableStore } from '@/stores/tableStore';
import { useDeviceType } from '@/hooks/useDeviceType';
import { cn, formatTimeAgo } from '@/lib/utils';
import type { Table, TableStatus } from '@/types';

const statusConfig: Record<TableStatus, { label: string; color: string; bgColor: string }> = {
    available: { label: 'Available', color: 'text-status-available', bgColor: 'bg-status-available' },
    occupied: { label: 'Occupied', color: 'text-status-occupied', bgColor: 'bg-status-occupied' },
    reserved: { label: 'Reserved', color: 'text-status-reserved', bgColor: 'bg-status-reserved' },
    'needs-attention': { label: 'Needs Attention', color: 'text-status-attention', bgColor: 'bg-status-attention' },
    cleaning: { label: 'Cleaning', color: 'text-surface-500', bgColor: 'bg-surface-400' },
};

export function TablesPage() {
    const { tables, selectedTableId, selectTable, updateTableStatus } = useTableStore();
    const { type: deviceType } = useDeviceType();
    const [filter, setFilter] = useState<TableStatus | 'all'>('all');

    const selectedTable = tables.find((t) => t.id === selectedTableId);

    const filteredTables =
        filter === 'all' ? tables : tables.filter((t) => t.status === filter);

    const statusCounts = {
        available: tables.filter((t) => t.status === 'available').length,
        occupied: tables.filter((t) => t.status === 'occupied').length,
        reserved: tables.filter((t) => t.status === 'reserved').length,
        'needs-attention': tables.filter((t) => t.status === 'needs-attention').length,
    };

    return (
        <div className="flex h-full">
            {/* Table grid */}
            <div className="flex-1 p-4 lg:p-6 overflow-auto">
                {/* Header with filters */}
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-surface-900 dark:text-white mb-4">
                        Tables
                    </h1>

                    {/* Status summary */}
                    <div className="flex flex-wrap gap-2 mb-4">
                        <StatusBadge
                            status="all"
                            count={tables.length}
                            isActive={filter === 'all'}
                            onClick={() => setFilter('all')}
                        />
                        <StatusBadge
                            status="available"
                            count={statusCounts.available}
                            isActive={filter === 'available'}
                            onClick={() => setFilter('available')}
                        />
                        <StatusBadge
                            status="occupied"
                            count={statusCounts.occupied}
                            isActive={filter === 'occupied'}
                            onClick={() => setFilter('occupied')}
                        />
                        <StatusBadge
                            status="reserved"
                            count={statusCounts.reserved}
                            isActive={filter === 'reserved'}
                            onClick={() => setFilter('reserved')}
                        />
                        <StatusBadge
                            status="needs-attention"
                            count={statusCounts['needs-attention']}
                            isActive={filter === 'needs-attention'}
                            onClick={() => setFilter('needs-attention')}
                        />
                    </div>
                </div>

                {/* Table grid - Visual layout on larger screens */}
                {deviceType !== 'mobile' ? (
                    <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                        {filteredTables.map((table) => (
                            <TableCard
                                key={table.id}
                                table={table}
                                isSelected={selectedTableId === table.id}
                                onClick={() => selectTable(table.id)}
                            />
                        ))}
                    </div>
                ) : (
                    // List view on mobile
                    <div className="space-y-3">
                        {filteredTables.map((table) => (
                            <TableListItem
                                key={table.id}
                                table={table}
                                isSelected={selectedTableId === table.id}
                                onClick={() => selectTable(table.id)}
                            />
                        ))}
                    </div>
                )}
            </div>

            {/* Table details sidebar - Desktop/Tablet */}
            {deviceType !== 'mobile' && selectedTable && (
                <div className="w-80 xl:w-96 border-l border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-900 p-6">
                    <TableDetails
                        table={selectedTable}
                        onUpdateStatus={(status) => updateTableStatus(selectedTable.id, status)}
                        onClose={() => selectTable(null)}
                    />
                </div>
            )}

            {/* Table details modal - Mobile */}
            {deviceType === 'mobile' && selectedTable && (
                <div className="fixed inset-0 z-50">
                    <div
                        className="absolute inset-0 bg-black/50"
                        onClick={() => selectTable(null)}
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-white dark:bg-surface-900 rounded-t-3xl p-6 max-h-[80vh] overflow-auto animate-slide-up">
                        <TableDetails
                            table={selectedTable}
                            onUpdateStatus={(status) => updateTableStatus(selectedTable.id, status)}
                            onClose={() => selectTable(null)}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}

function StatusBadge({
    status,
    count,
    isActive,
    onClick,
}: {
    status: TableStatus | 'all';
    count: number;
    isActive: boolean;
    onClick: () => void;
}) {
    const config = status === 'all'
        ? { label: 'All', color: 'text-surface-600', bgColor: 'bg-surface-400' }
        : statusConfig[status];

    return (
        <button
            onClick={onClick}
            className={cn(
                'flex items-center gap-2 px-3 py-2 rounded-xl transition-all',
                isActive
                    ? 'bg-surface-900 dark:bg-white text-white dark:text-surface-900'
                    : 'bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400 hover:bg-surface-200 dark:hover:bg-surface-700'
            )}
        >
            {status !== 'all' && (
                <span className={cn('w-2 h-2 rounded-full', config.bgColor)} />
            )}
            <span className="text-sm font-medium">{config.label}</span>
            <span className={cn(
                'px-1.5 py-0.5 rounded-full text-xs font-medium',
                isActive ? 'bg-white/20 dark:bg-surface-900/20' : 'bg-surface-200 dark:bg-surface-700'
            )}>
                {count}
            </span>
        </button>
    );
}

function TableCard({
    table,
    isSelected,
    onClick,
}: {
    table: Table;
    isSelected: boolean;
    onClick: () => void;
}) {
    const config = statusConfig[table.status];

    return (
        <button
            onClick={onClick}
            className={cn(
                'table-card',
                table.status,
                isSelected && 'ring-2 ring-primary-500'
            )}
        >
            <span className={cn('text-2xl font-bold', config.color)}>
                {table.number}
            </span>
            <span className="text-sm text-surface-600 dark:text-surface-400">
                {table.capacity} seats
            </span>
            {table.guestCount && (
                <span className="flex items-center gap-1 text-xs text-surface-500 mt-1">
                    <Users className="w-3 h-3" />
                    {table.guestCount} guests
                </span>
            )}
            {table.seatedAt && (
                <span className="flex items-center gap-1 text-xs text-surface-500">
                    <Clock className="w-3 h-3" />
                    {formatTimeAgo(table.seatedAt)}
                </span>
            )}
        </button>
    );
}

function TableListItem({
    table,
    isSelected,
    onClick,
}: {
    table: Table;
    isSelected: boolean;
    onClick: () => void;
}) {
    const config = statusConfig[table.status];

    return (
        <button
            onClick={onClick}
            className={cn(
                'w-full flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-surface-800 border transition-all text-left',
                isSelected
                    ? 'border-primary-500 ring-1 ring-primary-500'
                    : 'border-surface-200 dark:border-surface-700'
            )}
        >
            <div className={cn('w-14 h-14 rounded-xl flex items-center justify-center font-bold text-xl', `table-card ${table.status}`)}>
                {table.number}
            </div>
            <div className="flex-1">
                <div className="flex items-center gap-2">
                    <span className="font-medium text-surface-900 dark:text-white">
                        Table {table.number}
                    </span>
                    <span className={cn('px-2 py-0.5 rounded-full text-xs font-medium', config.bgColor, 'text-white')}>
                        {config.label}
                    </span>
                </div>
                <div className="flex items-center gap-3 text-sm text-surface-500 dark:text-surface-400 mt-1">
                    <span>{table.capacity} seats</span>
                    {table.guestCount && <span>• {table.guestCount} guests</span>}
                    {table.seatedAt && <span>• {formatTimeAgo(table.seatedAt)}</span>}
                </div>
            </div>
            {table.serverName && (
                <span className="text-sm text-surface-500">{table.serverName}</span>
            )}
        </button>
    );
}

function TableDetails({
    table,
    onUpdateStatus,
    onClose: _onClose,
}: {
    table: Table;
    onUpdateStatus: (status: TableStatus) => void;
    onClose: () => void;
}) {
    const config = statusConfig[table.status];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-start justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-surface-900 dark:text-white">
                        Table {table.number}
                    </h2>
                    <div className={cn('inline-flex items-center gap-2 px-3 py-1 rounded-full mt-2', config.bgColor, 'text-white')}>
                        <span className="text-sm font-medium">{config.label}</span>
                    </div>
                </div>
            </div>

            {/* Info */}
            <Card padding="md">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <p className="text-sm text-surface-500 dark:text-surface-400">Capacity</p>
                        <p className="font-medium text-surface-900 dark:text-white">{table.capacity} seats</p>
                    </div>
                    <div>
                        <p className="text-sm text-surface-500 dark:text-surface-400">Section</p>
                        <p className="font-medium text-surface-900 dark:text-white">{table.section || 'Main'}</p>
                    </div>
                    {table.guestCount && (
                        <div>
                            <p className="text-sm text-surface-500 dark:text-surface-400">Guests</p>
                            <p className="font-medium text-surface-900 dark:text-white">{table.guestCount}</p>
                        </div>
                    )}
                    {table.seatedAt && (
                        <div>
                            <p className="text-sm text-surface-500 dark:text-surface-400">Seated</p>
                            <p className="font-medium text-surface-900 dark:text-white">{formatTimeAgo(table.seatedAt)}</p>
                        </div>
                    )}
                    {table.serverName && (
                        <div className="col-span-2">
                            <p className="text-sm text-surface-500 dark:text-surface-400">Server</p>
                            <p className="font-medium text-surface-900 dark:text-white">{table.serverName}</p>
                        </div>
                    )}
                </div>
            </Card>

            {/* Actions */}
            <div className="space-y-2">
                <p className="text-sm font-medium text-surface-700 dark:text-surface-300">
                    Quick Actions
                </p>

                {table.status === 'available' && (
                    <Button
                        fullWidth
                        onClick={() => onUpdateStatus('occupied')}
                        leftIcon={<Users className="w-5 h-5" />}
                    >
                        Seat Guests
                    </Button>
                )}

                {table.status === 'occupied' && (
                    <>
                        <Button
                            fullWidth
                            variant="success"
                            onClick={() => onUpdateStatus('available')}
                            leftIcon={<CheckCircle className="w-5 h-5" />}
                        >
                            Close Table
                        </Button>
                        <Button
                            fullWidth
                            variant="secondary"
                            onClick={() => onUpdateStatus('needs-attention')}
                            leftIcon={<AlertCircle className="w-5 h-5" />}
                        >
                            Needs Attention
                        </Button>
                    </>
                )}

                {table.status === 'needs-attention' && (
                    <Button
                        fullWidth
                        variant="success"
                        onClick={() => onUpdateStatus('occupied')}
                        leftIcon={<CheckCircle className="w-5 h-5" />}
                    >
                        Issue Resolved
                    </Button>
                )}

                {table.status === 'cleaning' && (
                    <Button
                        fullWidth
                        variant="success"
                        onClick={() => onUpdateStatus('available')}
                        leftIcon={<CheckCircle className="w-5 h-5" />}
                    >
                        Mark Available
                    </Button>
                )}

                {table.status === 'reserved' && (
                    <Button
                        fullWidth
                        onClick={() => onUpdateStatus('occupied')}
                        leftIcon={<Users className="w-5 h-5" />}
                    >
                        Seat Reserved Party
                    </Button>
                )}
            </div>
        </div>
    );
}
