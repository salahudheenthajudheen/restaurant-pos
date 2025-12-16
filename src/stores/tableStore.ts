import { create } from 'zustand';
import type { Table, TableStatus } from '@/types';

interface TableState {
    tables: Table[];
    selectedTableId: string | null;

    // Actions
    setTables: (tables: Table[]) => void;
    updateTableStatus: (tableId: string, status: TableStatus) => void;
    assignOrderToTable: (tableId: string, orderId: string, serverId: string, serverName: string, guestCount: number) => void;
    clearTable: (tableId: string) => void;
    selectTable: (tableId: string | null) => void;

    // Getters
    getTableById: (tableId: string) => Table | undefined;
    getTablesByStatus: (status: TableStatus) => Table[];
    getAvailableTables: () => Table[];
}

// Demo tables for development
const demoTables: Table[] = [
    { id: 't1', number: '1', capacity: 2, shape: 'square', status: 'available', positionX: 0, positionY: 0, section: 'Main' },
    { id: 't2', number: '2', capacity: 2, shape: 'square', status: 'available', positionX: 1, positionY: 0, section: 'Main' },
    { id: 't3', number: '3', capacity: 4, shape: 'rectangle', status: 'occupied', currentOrderId: 'demo-order-1', serverId: 'user-2', serverName: 'Sam Server', guestCount: 3, seatedAt: new Date(Date.now() - 45 * 60000).toISOString(), positionX: 2, positionY: 0, section: 'Main' },
    { id: 't4', number: '4', capacity: 4, shape: 'rectangle', status: 'available', positionX: 0, positionY: 1, section: 'Main' },
    { id: 't5', number: '5', capacity: 6, shape: 'round', status: 'reserved', positionX: 1, positionY: 1, section: 'Main' },
    { id: 't6', number: '6', capacity: 6, shape: 'round', status: 'occupied', currentOrderId: 'demo-order-2', serverId: 'user-2', serverName: 'Sam Server', guestCount: 5, seatedAt: new Date(Date.now() - 20 * 60000).toISOString(), positionX: 2, positionY: 1, section: 'Main' },
    { id: 't7', number: '7', capacity: 4, shape: 'square', status: 'needs-attention', currentOrderId: 'demo-order-3', serverId: 'user-2', serverName: 'Sam Server', guestCount: 4, seatedAt: new Date(Date.now() - 60 * 60000).toISOString(), positionX: 0, positionY: 2, section: 'Patio' },
    { id: 't8', number: '8', capacity: 8, shape: 'rectangle', status: 'available', positionX: 1, positionY: 2, section: 'Patio' },
    { id: 't9', number: '9', capacity: 2, shape: 'round', status: 'cleaning', positionX: 2, positionY: 2, section: 'Patio' },
    { id: 't10', number: 'B1', capacity: 4, shape: 'round', status: 'available', positionX: 0, positionY: 3, section: 'Bar' },
    { id: 't11', number: 'B2', capacity: 4, shape: 'round', status: 'occupied', currentOrderId: 'demo-order-4', serverId: 'user-2', serverName: 'Sam Server', guestCount: 2, seatedAt: new Date(Date.now() - 15 * 60000).toISOString(), positionX: 1, positionY: 3, section: 'Bar' },
    { id: 't12', number: 'B3', capacity: 6, shape: 'rectangle', status: 'available', positionX: 2, positionY: 3, section: 'Bar' },
];

export const useTableStore = create<TableState>((set, get) => ({
    tables: demoTables,
    selectedTableId: null,

    setTables: (tables) => {
        set({ tables });
    },

    updateTableStatus: (tableId, status) => {
        set(state => ({
            tables: state.tables.map(table =>
                table.id === tableId ? { ...table, status } : table
            ),
        }));
    },

    assignOrderToTable: (tableId, orderId, serverId, serverName, guestCount) => {
        set(state => ({
            tables: state.tables.map(table =>
                table.id === tableId
                    ? {
                        ...table,
                        status: 'occupied' as TableStatus,
                        currentOrderId: orderId,
                        serverId,
                        serverName,
                        guestCount,
                        seatedAt: new Date().toISOString(),
                    }
                    : table
            ),
        }));
    },

    clearTable: (tableId) => {
        set(state => ({
            tables: state.tables.map(table =>
                table.id === tableId
                    ? {
                        ...table,
                        status: 'cleaning' as TableStatus,
                        currentOrderId: undefined,
                        serverId: undefined,
                        serverName: undefined,
                        guestCount: undefined,
                        seatedAt: undefined,
                    }
                    : table
            ),
        }));
    },

    selectTable: (tableId) => {
        set({ selectedTableId: tableId });
    },

    getTableById: (tableId) => {
        return get().tables.find(t => t.id === tableId);
    },

    getTablesByStatus: (status) => {
        return get().tables.filter(t => t.status === status);
    },

    getAvailableTables: () => {
        return get().tables.filter(t => t.status === 'available');
    },
}));
