import { useState, useEffect } from 'react';
import { X, Loader2, ChevronLeft, ArrowRight } from 'lucide-react';
import { Button, Modal } from '@/components/common';
import { TipCalculator } from './TipCalculator';
import { PaymentMethods } from './PaymentMethods';
import { SplitBillModal } from './SplitBillModal';
import { Receipt } from './Receipt';
import { usePaymentStore } from '@/stores/paymentStore';
import { useDeviceType } from '@/hooks/useDeviceType';
import { cn, formatCurrency } from '@/lib/utils';
import type { Order, Payment } from '@/types';

interface PaymentModalProps {
    order: Order;
    isOpen: boolean;
    onClose: () => void;
    onComplete: (payment: Payment) => void;
}

type PaymentStep = 'tip' | 'method' | 'processing' | 'split' | 'split-payment' | 'receipt';

export function PaymentModal({
    order,
    isOpen,
    onClose,
    onComplete,
}: PaymentModalProps) {
    const { type: deviceType } = useDeviceType();
    const isMobile = deviceType === 'mobile';

    const [step, setStep] = useState<PaymentStep>('tip');
    const [completedPayment, setCompletedPayment] = useState<Payment | null>(null);

    const {
        initPayment,
        selectedTipOption,
        customTipAmount,
        setTipOption,
        setCustomTip,
        paymentMethod,
        setPaymentMethod,
        splitCount,
        currentSplitIndex,
        startSplit,
        cancelSplit,
        processPayment,
        processSplitPayment,
        completePayment,
        resetPayment,
        getSubtotal,
        getTax,
        getTip,
        getTotal,
        getSplitAmount,
        getRemainingAmount,
    } = usePaymentStore();

    useEffect(() => {
        if (isOpen && order) {
            initPayment(order);
            setStep('tip');
            setCompletedPayment(null);
        }
    }, [isOpen, order, initPayment]);

    const handleClose = () => {
        resetPayment();
        onClose();
    };

    const handleBack = () => {
        if (step === 'method') {
            setStep('tip');
        } else if (step === 'split') {
            cancelSplit();
            setStep('method');
        } else if (step === 'split-payment') {
            if (currentSplitIndex === 0) {
                cancelSplit();
                setStep('method');
            }
        }
    };

    const handleConfirmTip = () => {
        setStep('method');
    };

    const handleConfirmMethod = async () => {
        setStep('processing');
        try {
            const payment = await processPayment();
            setCompletedPayment(payment);
            setStep('receipt');
        } catch (error) {
            console.error('Payment failed:', error);
            setStep('method');
        }
    };

    const handleSplitClick = () => {
        setStep('split');
    };

    const handleConfirmSplit = (count: number, type: 'equal' | 'by-item' | 'custom') => {
        startSplit(count, type);
        setStep('split-payment');
    };

    const handleSplitPayment = async () => {
        setStep('processing');
        try {
            const payment = await processSplitPayment();

            if (currentSplitIndex >= splitCount) {
                // All splits paid
                setCompletedPayment(payment);
                setStep('receipt');
            } else {
                // More splits to go
                setStep('split-payment');
            }
        } catch (error) {
            console.error('Split payment failed:', error);
            setStep('split-payment');
        }
    };

    const handleReceiptClose = () => {
        completePayment();
        if (completedPayment) {
            onComplete(completedPayment);
        }
        handleClose();
    };

    const renderContent = () => {
        switch (step) {
            case 'tip':
                return (
                    <div className="flex flex-col h-full">
                        {/* Header */}
                        <div className="flex-shrink-0 flex items-center justify-between p-4 border-b border-surface-200 dark:border-surface-700">
                            <button
                                onClick={handleClose}
                                className="p-2 -ml-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800"
                            >
                                <X className="w-5 h-5 text-surface-500" />
                            </button>
                            <h2 className="text-lg font-semibold text-surface-900 dark:text-white">
                                Payment
                            </h2>
                            <div className="w-9" /> {/* Spacer for alignment */}
                        </div>

                        {/* Order Summary */}
                        <div className="flex-shrink-0 p-4 bg-surface-50 dark:bg-surface-800/50">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-surface-600 dark:text-surface-400">
                                    Order #{order.orderNumber}
                                </span>
                                <span className="text-sm text-surface-500">
                                    {order.items.length} items
                                </span>
                            </div>
                            <div className="flex justify-between items-baseline">
                                <span className="text-surface-500">Subtotal</span>
                                <span className="text-xl font-bold text-surface-900 dark:text-white">
                                    {formatCurrency(getSubtotal())}
                                </span>
                            </div>
                        </div>

                        {/* Tip Calculator */}
                        <div className="flex-1 overflow-y-auto p-4">
                            <TipCalculator
                                subtotal={getSubtotal()}
                                selectedOption={selectedTipOption}
                                customAmount={customTipAmount}
                                onSelectOption={setTipOption}
                                onCustomAmountChange={setCustomTip}
                            />
                        </div>

                        {/* Footer */}
                        <div className="flex-shrink-0 p-4 border-t border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-900">
                            <div className="space-y-2 mb-4">
                                <div className="flex justify-between text-sm">
                                    <span className="text-surface-500">Tip</span>
                                    <span className="text-surface-900 dark:text-white">
                                        {formatCurrency(getTip())}
                                    </span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-surface-500">Tax</span>
                                    <span className="text-surface-900 dark:text-white">
                                        {formatCurrency(getTax())}
                                    </span>
                                </div>
                                <div className="flex justify-between text-lg font-bold">
                                    <span className="text-surface-900 dark:text-white">Total</span>
                                    <span className="text-primary-600 dark:text-primary-400">
                                        {formatCurrency(getTotal())}
                                    </span>
                                </div>
                            </div>
                            <Button
                                variant="primary"
                                size="lg"
                                className="w-full"
                                onClick={handleConfirmTip}
                            >
                                Continue to Payment
                                <ArrowRight className="w-5 h-5 ml-2" />
                            </Button>
                        </div>
                    </div>
                );

            case 'method':
                return (
                    <div className="flex flex-col h-full">
                        {/* Header */}
                        <div className="flex-shrink-0 flex items-center justify-between p-4 border-b border-surface-200 dark:border-surface-700">
                            <button
                                onClick={handleBack}
                                className="p-2 -ml-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800"
                            >
                                <ChevronLeft className="w-5 h-5 text-surface-500" />
                            </button>
                            <h2 className="text-lg font-semibold text-surface-900 dark:text-white">
                                Payment Method
                            </h2>
                            <button
                                onClick={handleClose}
                                className="p-2 -mr-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800"
                            >
                                <X className="w-5 h-5 text-surface-500" />
                            </button>
                        </div>

                        {/* Payment Methods */}
                        <div className="flex-1 overflow-y-auto p-4">
                            <PaymentMethods
                                selected={paymentMethod}
                                onSelect={setPaymentMethod}
                                showSplit={true}
                                onSplitClick={handleSplitClick}
                            />
                        </div>

                        {/* Footer */}
                        <div className="flex-shrink-0 p-4 border-t border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-900">
                            <div className="flex justify-between text-lg font-bold mb-4">
                                <span className="text-surface-900 dark:text-white">Total</span>
                                <span className="text-primary-600 dark:text-primary-400">
                                    {formatCurrency(getTotal())}
                                </span>
                            </div>
                            <Button
                                variant="primary"
                                size="lg"
                                className="w-full"
                                onClick={handleConfirmMethod}
                            >
                                Pay {formatCurrency(getTotal())}
                            </Button>
                        </div>
                    </div>
                );

            case 'processing':
                return (
                    <div className="flex flex-col items-center justify-center h-full p-8">
                        <div className="relative mb-6">
                            <div className="w-20 h-20 rounded-full bg-primary-100 dark:bg-primary-900/50" />
                            <Loader2 className="absolute inset-0 m-auto w-10 h-10 text-primary-600 dark:text-primary-400 animate-spin" />
                        </div>
                        <h2 className="text-2xl font-bold text-surface-900 dark:text-white mb-2">
                            Processing Payment
                        </h2>
                        <p className="text-surface-500 text-center">
                            Please wait while we process your {paymentMethod} payment...
                        </p>
                    </div>
                );

            case 'split':
                return (
                    <SplitBillModal
                        total={getTotal()}
                        onConfirm={handleConfirmSplit}
                        onCancel={() => {
                            cancelSplit();
                            setStep('method');
                        }}
                    />
                );

            case 'split-payment':
                return (
                    <div className="flex flex-col h-full">
                        {/* Header */}
                        <div className="flex-shrink-0 flex items-center justify-between p-4 border-b border-surface-200 dark:border-surface-700">
                            <button
                                onClick={handleBack}
                                className="p-2 -ml-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800"
                            >
                                <ChevronLeft className="w-5 h-5 text-surface-500" />
                            </button>
                            <h2 className="text-lg font-semibold text-surface-900 dark:text-white">
                                Payment {currentSplitIndex + 1} of {splitCount}
                            </h2>
                            <button
                                onClick={handleClose}
                                className="p-2 -mr-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800"
                            >
                                <X className="w-5 h-5 text-surface-500" />
                            </button>
                        </div>

                        {/* Progress */}
                        <div className="flex-shrink-0 p-4 bg-surface-50 dark:bg-surface-800/50">
                            <div className="flex gap-2 mb-3">
                                {Array.from({ length: splitCount }).map((_, i) => (
                                    <div
                                        key={i}
                                        className={cn(
                                            'flex-1 h-2 rounded-full',
                                            i < currentSplitIndex
                                                ? 'bg-accent-500'
                                                : i === currentSplitIndex
                                                    ? 'bg-primary-500'
                                                    : 'bg-surface-200 dark:bg-surface-700'
                                        )}
                                    />
                                ))}
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-surface-500">
                                    Remaining: {formatCurrency(getRemainingAmount())}
                                </span>
                                <span className="text-surface-500">
                                    This payment: {formatCurrency(getSplitAmount())}
                                </span>
                            </div>
                        </div>

                        {/* Payment Methods */}
                        <div className="flex-1 overflow-y-auto p-4">
                            <PaymentMethods
                                selected={paymentMethod}
                                onSelect={setPaymentMethod}
                                showSplit={false}
                            />
                        </div>

                        {/* Footer */}
                        <div className="flex-shrink-0 p-4 border-t border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-900">
                            <Button
                                variant="primary"
                                size="lg"
                                className="w-full"
                                onClick={handleSplitPayment}
                            >
                                Pay {formatCurrency(getSplitAmount())}
                            </Button>
                        </div>
                    </div>
                );

            case 'receipt':
                return completedPayment ? (
                    <Receipt
                        order={order}
                        payment={completedPayment}
                        onClose={handleReceiptClose}
                        onPrint={() => window.print()}
                        onEmail={() => console.log('Email receipt')}
                    />
                ) : null;

            default:
                return null;
        }
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={step === 'processing' ? () => { } : handleClose}
            size={isMobile ? 'full' : 'lg'}
            showCloseButton={false}
        >
            <div className={cn(
                'bg-white dark:bg-surface-900',
                isMobile ? 'h-screen' : 'h-[85vh] max-h-[700px]'
            )}>
                {renderContent()}
            </div>
        </Modal>
    );
}
