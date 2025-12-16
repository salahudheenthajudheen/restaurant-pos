import { create } from 'zustand';
import { generateId } from '@/lib/utils';

// Types
export interface InventoryItem {
    id: string;
    name: string;
    sku: string;
    category: 'ingredients' | 'beverages' | 'supplies' | 'equipment';
    currentStock: number;
    unit: string; // 'lbs', 'oz', 'units', 'cases', etc.
    reorderPoint: number;
    reorderQuantity: number;
    costPerUnit: number;
    supplierId?: string;
    lastRestocked?: string;
    expirationDate?: string;
}

export interface Supplier {
    id: string;
    name: string;
    contactName: string;
    email: string;
    phone: string;
    address: string;
    leadTimeDays: number;
}

export interface StockAdjustment {
    id: string;
    itemId: string;
    type: 'addition' | 'subtraction' | 'adjustment' | 'waste';
    quantity: number;
    reason: string;
    performedBy: string;
    timestamp: string;
}

interface InventoryState {
    items: InventoryItem[];
    suppliers: Supplier[];
    adjustments: StockAdjustment[];

    // Actions
    addItem: (item: Omit<InventoryItem, 'id'>) => InventoryItem;
    updateItem: (id: string, updates: Partial<InventoryItem>) => void;
    deleteItem: (id: string) => void;
    adjustStock: (itemId: string, quantity: number, type: StockAdjustment['type'], reason: string, performedBy: string) => void;

    addSupplier: (supplier: Omit<Supplier, 'id'>) => Supplier;
    updateSupplier: (id: string, updates: Partial<Supplier>) => void;
    deleteSupplier: (id: string) => void;

    // Computed
    getLowStockItems: () => InventoryItem[];
    getItemsByCategory: (category: InventoryItem['category']) => InventoryItem[];
    getItemById: (id: string) => InventoryItem | undefined;
    getSupplierById: (id: string) => Supplier | undefined;
    getTotalInventoryValue: () => number;
}

// Demo data
const demoSuppliers: Supplier[] = [
    {
        id: 'sup-1',
        name: 'Fresh Farms Produce',
        contactName: 'John Smith',
        email: 'john@freshfarms.com',
        phone: '(555) 123-4567',
        address: '123 Farm Road, Countryside, CA 90210',
        leadTimeDays: 2,
    },
    {
        id: 'sup-2',
        name: 'Premium Meats Co.',
        contactName: 'Sarah Johnson',
        email: 'sarah@premiummeats.com',
        phone: '(555) 234-5678',
        address: '456 Butcher Lane, Meatville, CA 90211',
        leadTimeDays: 1,
    },
    {
        id: 'sup-3',
        name: 'Beverage Distributors Inc.',
        contactName: 'Mike Wilson',
        email: 'mike@bevdist.com',
        phone: '(555) 345-6789',
        address: '789 Drink Ave, Siptown, CA 90212',
        leadTimeDays: 3,
    },
];

const demoInventoryItems: InventoryItem[] = [
    {
        id: 'inv-1',
        name: 'Beef Ribeye',
        sku: 'MEAT-001',
        category: 'ingredients',
        currentStock: 25,
        unit: 'lbs',
        reorderPoint: 20,
        reorderQuantity: 50,
        costPerUnit: 18.99,
        supplierId: 'sup-2',
    },
    {
        id: 'inv-2',
        name: 'Salmon Filet',
        sku: 'FISH-001',
        category: 'ingredients',
        currentStock: 15,
        unit: 'lbs',
        reorderPoint: 10,
        reorderQuantity: 30,
        costPerUnit: 24.99,
        supplierId: 'sup-2',
    },
    {
        id: 'inv-3',
        name: 'Fresh Tomatoes',
        sku: 'PROD-001',
        category: 'ingredients',
        currentStock: 8, // Low stock!
        unit: 'lbs',
        reorderPoint: 15,
        reorderQuantity: 40,
        costPerUnit: 2.49,
        supplierId: 'sup-1',
    },
    {
        id: 'inv-4',
        name: 'Mixed Greens',
        sku: 'PROD-002',
        category: 'ingredients',
        currentStock: 5, // Low stock!
        unit: 'lbs',
        reorderPoint: 10,
        reorderQuantity: 25,
        costPerUnit: 4.99,
        supplierId: 'sup-1',
    },
    {
        id: 'inv-5',
        name: 'Olive Oil',
        sku: 'PANTRY-001',
        category: 'ingredients',
        currentStock: 12,
        unit: 'bottles',
        reorderPoint: 5,
        reorderQuantity: 24,
        costPerUnit: 12.99,
        supplierId: 'sup-1',
    },
    {
        id: 'inv-6',
        name: 'House Red Wine',
        sku: 'BEV-001',
        category: 'beverages',
        currentStock: 18,
        unit: 'bottles',
        reorderPoint: 10,
        reorderQuantity: 36,
        costPerUnit: 8.99,
        supplierId: 'sup-3',
    },
    {
        id: 'inv-7',
        name: 'Craft IPA Beer',
        sku: 'BEV-002',
        category: 'beverages',
        currentStock: 3, // Low stock!
        unit: 'cases',
        reorderPoint: 5,
        reorderQuantity: 10,
        costPerUnit: 32.99,
        supplierId: 'sup-3',
    },
    {
        id: 'inv-8',
        name: 'Napkins',
        sku: 'SUP-001',
        category: 'supplies',
        currentStock: 50,
        unit: 'packs',
        reorderPoint: 20,
        reorderQuantity: 100,
        costPerUnit: 3.99,
    },
    {
        id: 'inv-9',
        name: 'To-Go Containers',
        sku: 'SUP-002',
        category: 'supplies',
        currentStock: 75,
        unit: 'cases',
        reorderPoint: 25,
        reorderQuantity: 50,
        costPerUnit: 45.99,
    },
];

export const useInventoryStore = create<InventoryState>((set, get) => ({
    items: demoInventoryItems,
    suppliers: demoSuppliers,
    adjustments: [],

    addItem: (itemData) => {
        const newItem: InventoryItem = {
            ...itemData,
            id: generateId(),
        };

        set(state => ({
            items: [...state.items, newItem],
        }));

        return newItem;
    },

    updateItem: (id, updates) => {
        set(state => ({
            items: state.items.map(item =>
                item.id === id ? { ...item, ...updates } : item
            ),
        }));
    },

    deleteItem: (id) => {
        set(state => ({
            items: state.items.filter(item => item.id !== id),
        }));
    },

    adjustStock: (itemId, quantity, type, reason, performedBy) => {
        const adjustment: StockAdjustment = {
            id: generateId(),
            itemId,
            type,
            quantity,
            reason,
            performedBy,
            timestamp: new Date().toISOString(),
        };

        set(state => {
            const updatedItems = state.items.map(item => {
                if (item.id === itemId) {
                    let newStock = item.currentStock;
                    switch (type) {
                        case 'addition':
                            newStock += quantity;
                            break;
                        case 'subtraction':
                        case 'waste':
                            newStock -= quantity;
                            break;
                        case 'adjustment':
                            newStock = quantity;
                            break;
                    }
                    return {
                        ...item,
                        currentStock: Math.max(0, newStock),
                        lastRestocked: type === 'addition' ? new Date().toISOString() : item.lastRestocked,
                    };
                }
                return item;
            });

            return {
                items: updatedItems,
                adjustments: [...state.adjustments, adjustment],
            };
        });
    },

    addSupplier: (supplierData) => {
        const newSupplier: Supplier = {
            ...supplierData,
            id: generateId(),
        };

        set(state => ({
            suppliers: [...state.suppliers, newSupplier],
        }));

        return newSupplier;
    },

    updateSupplier: (id, updates) => {
        set(state => ({
            suppliers: state.suppliers.map(supplier =>
                supplier.id === id ? { ...supplier, ...updates } : supplier
            ),
        }));
    },

    deleteSupplier: (id) => {
        set(state => ({
            suppliers: state.suppliers.filter(supplier => supplier.id !== id),
        }));
    },

    getLowStockItems: () => {
        return get().items.filter(item => item.currentStock <= item.reorderPoint);
    },

    getItemsByCategory: (category) => {
        return get().items.filter(item => item.category === category);
    },

    getItemById: (id) => {
        return get().items.find(item => item.id === id);
    },

    getSupplierById: (id) => {
        return get().suppliers.find(supplier => supplier.id === id);
    },

    getTotalInventoryValue: () => {
        return get().items.reduce(
            (total, item) => total + item.currentStock * item.costPerUnit,
            0
        );
    },
}));
