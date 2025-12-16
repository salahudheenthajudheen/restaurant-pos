import { create } from 'zustand';
import type { Order, OrderItem, OrderStatus, MenuItem, OrderType } from '@/types';
import { generateId, generateOrderNumber, calculateTax } from '@/lib/utils';

interface CartItem extends Omit<OrderItem, 'id' | 'status' | 'sentToKitchen' | 'sentAt'> {
    menuItem: MenuItem;
}

interface OrderState {
    // Current cart
    cart: CartItem[];
    currentTableId: string | null;
    currentOrderType: OrderType;
    guestCount: number;
    orderNotes: string;

    // Active orders
    orders: Order[];
    selectedOrderId: string | null;

    // Actions - Cart
    addToCart: (item: MenuItem, quantity?: number, modifiers?: OrderItem['modifiers'], instructions?: string) => void;
    removeFromCart: (index: number) => void;
    updateCartItemQuantity: (index: number, quantity: number) => void;
    updateCartItemInstructions: (index: number, instructions: string) => void;
    clearCart: () => void;

    // Actions - Order
    setTableId: (tableId: string | null) => void;
    setOrderType: (type: OrderType) => void;
    setGuestCount: (count: number) => void;
    setOrderNotes: (notes: string) => void;
    createOrder: (serverId: string, serverName: string) => Order;
    updateOrderStatus: (orderId: string, status: OrderStatus) => void;
    selectOrder: (orderId: string | null) => void;

    // Computed
    getCartTotal: () => { subtotal: number; tax: number; total: number };
    getActiveOrders: () => Order[];
    getOrdersByTable: (tableId: string) => Order[];
}

export const useOrderStore = create<OrderState>((set, get) => ({
    cart: [],
    currentTableId: null,
    currentOrderType: 'dine-in',
    guestCount: 1,
    orderNotes: '',
    orders: [],
    selectedOrderId: null,

    addToCart: (item, quantity = 1, modifiers = [], instructions = '') => {
        const cartItem: CartItem = {
            menuItemId: item.id,
            name: item.name,
            price: item.price,
            quantity,
            modifiers,
            specialInstructions: instructions,
            course: 1,
            menuItem: item,
        };

        set(state => ({
            cart: [...state.cart, cartItem],
        }));
    },

    removeFromCart: (index) => {
        set(state => ({
            cart: state.cart.filter((_, i) => i !== index),
        }));
    },

    updateCartItemQuantity: (index, quantity) => {
        if (quantity < 1) {
            get().removeFromCart(index);
            return;
        }

        set(state => ({
            cart: state.cart.map((item, i) =>
                i === index ? { ...item, quantity } : item
            ),
        }));
    },

    updateCartItemInstructions: (index, instructions) => {
        set(state => ({
            cart: state.cart.map((item, i) =>
                i === index ? { ...item, specialInstructions: instructions } : item
            ),
        }));
    },

    clearCart: () => {
        set({
            cart: [],
            currentTableId: null,
            guestCount: 1,
            orderNotes: '',
        });
    },

    setTableId: (tableId) => {
        set({ currentTableId: tableId });
    },

    setOrderType: (type) => {
        set({ currentOrderType: type });
    },

    setGuestCount: (count) => {
        set({ guestCount: Math.max(1, count) });
    },

    setOrderNotes: (notes) => {
        set({ orderNotes: notes });
    },

    createOrder: (serverId, serverName) => {
        const state = get();
        const { subtotal, tax, total } = state.getCartTotal();

        const order: Order = {
            id: generateId(),
            orderNumber: generateOrderNumber(),
            tableId: state.currentTableId || undefined,
            serverId,
            serverName,
            type: state.currentOrderType,
            status: 'pending',
            items: state.cart.map(item => ({
                id: generateId(),
                menuItemId: item.menuItemId,
                name: item.name,
                price: item.price,
                quantity: item.quantity,
                modifiers: item.modifiers,
                specialInstructions: item.specialInstructions,
                status: 'pending',
                course: item.course,
                sentToKitchen: false,
            })),
            subtotal,
            tax,
            tip: 0,
            total,
            notes: state.orderNotes || undefined,
            guestCount: state.guestCount,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        set(storeState => ({
            orders: [...storeState.orders, order],
            cart: [],
            currentTableId: null,
            guestCount: 1,
            orderNotes: '',
        }));

        return order;
    },

    updateOrderStatus: (orderId, status) => {
        set(state => ({
            orders: state.orders.map(order =>
                order.id === orderId
                    ? {
                        ...order,
                        status,
                        updatedAt: new Date().toISOString(),
                        completedAt: status === 'completed' ? new Date().toISOString() : order.completedAt,
                    }
                    : order
            ),
        }));
    },

    selectOrder: (orderId) => {
        set({ selectedOrderId: orderId });
    },

    getCartTotal: () => {
        const state = get();
        const subtotal = state.cart.reduce((sum, item) => {
            const modifierTotal = item.modifiers.reduce((m, mod) => m + mod.price, 0);
            return sum + (item.price + modifierTotal) * item.quantity;
        }, 0);
        const tax = calculateTax(subtotal);
        return { subtotal, tax, total: subtotal + tax };
    },

    getActiveOrders: () => {
        return get().orders.filter(o =>
            !['completed', 'cancelled'].includes(o.status)
        );
    },

    getOrdersByTable: (tableId) => {
        return get().orders.filter(o => o.tableId === tableId);
    },
}));
