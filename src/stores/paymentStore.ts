import { create } from 'zustand';
import type { Payment, PaymentMethod, PaymentStatus, Order } from '@/types';
import { generateId } from '@/lib/utils';

export type TipOption = 15 | 18 | 20 | 'custom';
export type SplitType = 'equal' | 'by-item' | 'custom';

interface PaymentState {
    // Current payment session
    currentOrderId: string | null;
    currentOrder: Order | null;
    tipPercentage: number;
    tipAmount: number;
    customTipAmount: number;
    selectedTipOption: TipOption;
    paymentMethod: PaymentMethod;
    isProcessing: boolean;

    // Split payment
    isSplitting: boolean;
    splitCount: number;
    splitType: SplitType;
    splitPayments: Payment[];
    currentSplitIndex: number;

    // Payment history
    payments: Payment[];

    // Actions
    initPayment: (order: Order) => void;
    setTipOption: (option: TipOption) => void;
    setCustomTip: (amount: number) => void;
    setPaymentMethod: (method: PaymentMethod) => void;
    startSplit: (count: number, type: SplitType) => void;
    cancelSplit: () => void;
    processPayment: () => Promise<Payment>;
    processSplitPayment: () => Promise<Payment>;
    completePayment: () => void;
    resetPayment: () => void;

    // Computed
    getSubtotal: () => number;
    getTax: () => number;
    getTip: () => number;
    getTotal: () => number;
    getSplitAmount: () => number;
    getRemainingAmount: () => number;
}

export const usePaymentStore = create<PaymentState>((set, get) => ({
    currentOrderId: null,
    currentOrder: null,
    tipPercentage: 18,
    tipAmount: 0,
    customTipAmount: 0,
    selectedTipOption: 18,
    paymentMethod: 'card',
    isProcessing: false,

    isSplitting: false,
    splitCount: 2,
    splitType: 'equal',
    splitPayments: [],
    currentSplitIndex: 0,

    payments: [],

    initPayment: (order) => {
        const subtotal = order.subtotal;
        const defaultTip = subtotal * 0.18; // 18% default

        set({
            currentOrderId: order.id,
            currentOrder: order,
            tipPercentage: 18,
            tipAmount: defaultTip,
            customTipAmount: 0,
            selectedTipOption: 18,
            paymentMethod: 'card',
            isProcessing: false,
            isSplitting: false,
            splitCount: 2,
            splitType: 'equal',
            splitPayments: [],
            currentSplitIndex: 0,
        });
    },

    setTipOption: (option) => {
        const state = get();
        if (!state.currentOrder) return;

        const subtotal = state.currentOrder.subtotal;

        if (option === 'custom') {
            set({
                selectedTipOption: 'custom',
                tipPercentage: 0,
                tipAmount: state.customTipAmount,
            });
        } else {
            const tipAmount = subtotal * (option / 100);
            set({
                selectedTipOption: option,
                tipPercentage: option,
                tipAmount,
            });
        }
    },

    setCustomTip: (amount) => {
        const state = get();
        if (!state.currentOrder) return;

        const subtotal = state.currentOrder.subtotal;
        const percentage = subtotal > 0 ? (amount / subtotal) * 100 : 0;

        set({
            customTipAmount: amount,
            tipAmount: amount,
            tipPercentage: percentage,
            selectedTipOption: 'custom',
        });
    },

    setPaymentMethod: (method) => {
        set({ paymentMethod: method });
    },

    startSplit: (count, type) => {
        set({
            isSplitting: true,
            splitCount: Math.max(2, count),
            splitType: type,
            splitPayments: [],
            currentSplitIndex: 0,
        });
    },

    cancelSplit: () => {
        set({
            isSplitting: false,
            splitCount: 2,
            splitType: 'equal',
            splitPayments: [],
            currentSplitIndex: 0,
        });
    },

    processPayment: async () => {
        const state = get();
        if (!state.currentOrder) throw new Error('No order to process');

        set({ isProcessing: true });

        // Simulate payment processing delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        const payment: Payment = {
            id: generateId(),
            orderId: state.currentOrder.id,
            method: state.paymentMethod,
            status: 'completed' as PaymentStatus,
            amount: state.getSubtotal() + state.getTax(),
            tipAmount: state.getTip(),
            totalAmount: state.getTotal(),
            cardLast4: state.paymentMethod === 'card' ? '4242' : undefined,
            transactionId: `TXN-${Date.now()}`,
            processedBy: 'current-user',
            createdAt: new Date().toISOString(),
        };

        set(s => ({
            payments: [...s.payments, payment],
            isProcessing: false,
        }));

        return payment;
    },

    processSplitPayment: async () => {
        const state = get();
        if (!state.currentOrder) throw new Error('No order to process');

        set({ isProcessing: true });

        // Simulate payment processing delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        const splitAmount = state.getSplitAmount();
        const splitTip = state.getTip() / state.splitCount;

        const payment: Payment = {
            id: generateId(),
            orderId: state.currentOrder.id,
            method: state.paymentMethod,
            status: 'completed' as PaymentStatus,
            amount: splitAmount - splitTip,
            tipAmount: splitTip,
            totalAmount: splitAmount,
            cardLast4: state.paymentMethod === 'card' ? '4242' : undefined,
            transactionId: `TXN-${Date.now()}-${state.currentSplitIndex + 1}`,
            processedBy: 'current-user',
            createdAt: new Date().toISOString(),
        };

        set(s => ({
            payments: [...s.payments, payment],
            splitPayments: [...s.splitPayments, payment],
            currentSplitIndex: s.currentSplitIndex + 1,
            isProcessing: false,
        }));

        return payment;
    },

    completePayment: () => {
        set({
            currentOrderId: null,
            currentOrder: null,
            isSplitting: false,
            splitPayments: [],
            currentSplitIndex: 0,
        });
    },

    resetPayment: () => {
        set({
            currentOrderId: null,
            currentOrder: null,
            tipPercentage: 18,
            tipAmount: 0,
            customTipAmount: 0,
            selectedTipOption: 18,
            paymentMethod: 'card',
            isProcessing: false,
            isSplitting: false,
            splitCount: 2,
            splitType: 'equal',
            splitPayments: [],
            currentSplitIndex: 0,
        });
    },

    getSubtotal: () => {
        const state = get();
        return state.currentOrder?.subtotal ?? 0;
    },

    getTax: () => {
        const state = get();
        return state.currentOrder?.tax ?? 0;
    },

    getTip: () => {
        return get().tipAmount;
    },

    getTotal: () => {
        const state = get();
        return state.getSubtotal() + state.getTax() + state.getTip();
    },

    getSplitAmount: () => {
        const state = get();
        if (!state.isSplitting) return state.getTotal();
        return state.getTotal() / state.splitCount;
    },

    getRemainingAmount: () => {
        const state = get();
        const paidAmount = state.splitPayments.reduce((sum, p) => sum + p.totalAmount, 0);
        return state.getTotal() - paidAmount;
    },
}));
