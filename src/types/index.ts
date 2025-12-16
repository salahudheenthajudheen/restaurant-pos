// ============================================
// Core Types for Restaurant POS System
// ============================================

// User & Authentication
export type UserRole = 'admin' | 'manager' | 'server' | 'kitchen' | 'cashier';

export interface User {
    id: string;
    email: string;
    name: string;
    role: UserRole;
    pin?: string;
    avatar?: string;
    isActive: boolean;
    clockedIn: boolean;
    clockInTime?: string;
    createdAt: string;
    updatedAt: string;
}

// Menu
export interface MenuCategory {
    id: string;
    name: string;
    icon?: string;
    color?: string;
    sortOrder: number;
    isActive: boolean;
}

export interface MenuItem {
    id: string;
    name: string;
    description: string;
    price: number;
    categoryId: string;
    image?: string;
    isAvailable: boolean;
    isPopular: boolean;
    dietaryInfo: DietaryInfo[];
    modifiers?: MenuModifierGroup[];
    preparationTime: number; // in minutes
    sortOrder: number;
}

export type DietaryInfo = 'vegetarian' | 'vegan' | 'gluten-free' | 'dairy-free' | 'nut-free' | 'spicy';

export interface MenuModifierGroup {
    id: string;
    name: string;
    required: boolean;
    multiSelect: boolean;
    maxSelections?: number;
    options: MenuModifier[];
}

export interface MenuModifier {
    id: string;
    name: string;
    price: number;
    isDefault: boolean;
}

// Orders
export type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'ready' | 'served' | 'completed' | 'cancelled';
export type OrderType = 'dine-in' | 'takeout' | 'delivery';

export interface Order {
    id: string;
    orderNumber: string;
    tableId?: string;
    serverId: string;
    serverName: string;
    type: OrderType;
    status: OrderStatus;
    items: OrderItem[];
    subtotal: number;
    tax: number;
    tip: number;
    total: number;
    notes?: string;
    guestCount: number;
    createdAt: string;
    updatedAt: string;
    completedAt?: string;
}

export interface OrderItem {
    id: string;
    menuItemId: string;
    name: string;
    price: number;
    quantity: number;
    modifiers: OrderItemModifier[];
    specialInstructions?: string;
    status: OrderItemStatus;
    course: number;
    sentToKitchen: boolean;
    sentAt?: string;
}

export interface OrderItemModifier {
    id: string;
    name: string;
    price: number;
}

export type OrderItemStatus = 'pending' | 'preparing' | 'ready' | 'served';

// Tables
export type TableStatus = 'available' | 'occupied' | 'reserved' | 'needs-attention' | 'cleaning';
export type TableShape = 'square' | 'round' | 'rectangle';

export interface Table {
    id: string;
    number: string;
    capacity: number;
    shape: TableShape;
    status: TableStatus;
    currentOrderId?: string;
    serverId?: string;
    serverName?: string;
    guestCount?: number;
    seatedAt?: string;
    positionX: number;
    positionY: number;
    section?: string;
}

// Payments
export type PaymentMethod = 'cash' | 'card' | 'mobile' | 'gift-card' | 'split';
export type PaymentStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'refunded';

export interface Payment {
    id: string;
    orderId: string;
    method: PaymentMethod;
    status: PaymentStatus;
    amount: number;
    tipAmount: number;
    totalAmount: number;
    cardLast4?: string;
    transactionId?: string;
    processedBy: string;
    createdAt: string;
}

export interface SplitPayment {
    payments: Payment[];
    splitType: 'equal' | 'by-item' | 'custom';
    splitCount: number;
}

// Reservations
export interface Reservation {
    id: string;
    customerName: string;
    customerPhone: string;
    customerEmail?: string;
    partySize: number;
    date: string;
    time: string;
    tableId?: string;
    notes?: string;
    status: ReservationStatus;
    createdAt: string;
}

export type ReservationStatus = 'pending' | 'confirmed' | 'seated' | 'completed' | 'cancelled' | 'no-show';

// Kitchen Display
export interface KitchenOrder {
    id: string;
    orderNumber: string;
    tableNumber?: string;
    orderType: OrderType;
    items: KitchenOrderItem[];
    priority: 'normal' | 'rush' | 'vip';
    createdAt: string;
    elapsedTime: number; // in seconds
    isOverdue: boolean;
}

export interface KitchenOrderItem {
    id: string;
    name: string;
    quantity: number;
    modifiers: string[];
    specialInstructions?: string;
    status: OrderItemStatus;
}

// Analytics
export interface DailySummary {
    date: string;
    totalSales: number;
    orderCount: number;
    averageTicket: number;
    tipTotal: number;
    topItems: { name: string; count: number; revenue: number }[];
    salesByHour: { hour: number; amount: number }[];
    salesByCategory: { category: string; amount: number }[];
}

export interface ServerStats {
    serverId: string;
    serverName: string;
    orderCount: number;
    totalSales: number;
    averageTicket: number;
    tipTotal: number;
    tipPercentage: number;
}

// UI State
export interface Toast {
    id: string;
    type: 'success' | 'error' | 'warning' | 'info';
    message: string;
    duration?: number;
}

export type DeviceType = 'mobile' | 'tablet' | 'desktop';
export type Orientation = 'portrait' | 'landscape';

// Appwrite specific
export interface AppwriteDocument {
    $id: string;
    $createdAt: string;
    $updatedAt: string;
    $permissions: string[];
    $databaseId: string;
    $collectionId: string;
}
