import { CheckCircle, Printer, Mail } from 'lucide-react';
import { Button } from '@/components/common';
import { formatCurrency } from '@/lib/utils';
import type { Order, Payment } from '@/types';

interface ReceiptProps {
    order: Order;
    payment: Payment;
    onClose: () => void;
    onPrint?: () => void;
    onEmail?: () => void;
}

export function Receipt({
    order,
    payment,
    onClose,
    onPrint,
    onEmail,
}: ReceiptProps) {
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
        });
    };

    return (
        <div className="flex flex-col h-full">
            {/* Success Header */}
            <div className="text-center py-8 bg-gradient-to-b from-accent-50 to-transparent dark:from-accent-950/30">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent-100 dark:bg-accent-900/50 mb-4">
                    <CheckCircle className="w-8 h-8 text-accent-600 dark:text-accent-400" />
                </div>
                <h2 className="text-2xl font-bold text-surface-900 dark:text-white mb-1">
                    Payment Complete
                </h2>
                <p className="text-surface-500">
                    Transaction ID: {payment.transactionId}
                </p>
            </div>

            {/* Receipt Content */}
            <div className="flex-1 overflow-y-auto px-6 pb-6">
                {/* Restaurant Info */}
                <div className="text-center py-6 border-b border-dashed border-surface-200 dark:border-surface-700">
                    <h3 className="text-xl font-bold text-surface-900 dark:text-white">
                        RestaurantPOS
                    </h3>
                    <p className="text-sm text-surface-500 mt-1">
                        123 Main Street, City, ST 12345
                    </p>
                    <p className="text-sm text-surface-500">
                        Tel: (555) 123-4567
                    </p>
                </div>

                {/* Order Details */}
                <div className="py-4 border-b border-dashed border-surface-200 dark:border-surface-700">
                    <div className="flex justify-between text-sm text-surface-500 mb-2">
                        <span>Order #{order.orderNumber}</span>
                        <span>{formatDate(payment.createdAt)}</span>
                    </div>
                    <div className="flex justify-between text-sm text-surface-500">
                        <span>Server: {order.serverName}</span>
                        <span>Guests: {order.guestCount}</span>
                    </div>
                    {order.tableId && (
                        <div className="text-sm text-surface-500">
                            Table: {order.tableId}
                        </div>
                    )}
                </div>

                {/* Order Items */}
                <div className="py-4 border-b border-dashed border-surface-200 dark:border-surface-700">
                    <div className="space-y-3">
                        {order.items.map((item, index) => (
                            <div key={index} className="flex justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm font-medium text-surface-700 dark:text-surface-300">
                                            {item.quantity}x
                                        </span>
                                        <span className="text-surface-900 dark:text-white">
                                            {item.name}
                                        </span>
                                    </div>
                                    {item.modifiers.length > 0 && (
                                        <div className="ml-6 text-xs text-surface-500">
                                            {item.modifiers.map(m => m.name).join(', ')}
                                        </div>
                                    )}
                                </div>
                                <span className="text-surface-900 dark:text-white">
                                    {formatCurrency(item.price * item.quantity)}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Totals */}
                <div className="py-4 space-y-2">
                    <div className="flex justify-between text-surface-600 dark:text-surface-400">
                        <span>Subtotal</span>
                        <span>{formatCurrency(order.subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-surface-600 dark:text-surface-400">
                        <span>Tax</span>
                        <span>{formatCurrency(order.tax)}</span>
                    </div>
                    <div className="flex justify-between text-surface-600 dark:text-surface-400">
                        <span>Tip</span>
                        <span>{formatCurrency(payment.tipAmount)}</span>
                    </div>
                    <div className="flex justify-between text-xl font-bold text-surface-900 dark:text-white pt-2 border-t border-surface-200 dark:border-surface-700">
                        <span>Total</span>
                        <span>{formatCurrency(payment.totalAmount)}</span>
                    </div>
                </div>

                {/* Payment Info */}
                <div className="py-4 bg-surface-50 dark:bg-surface-800/50 rounded-xl px-4">
                    <div className="flex justify-between items-center">
                        <span className="text-surface-600 dark:text-surface-400">
                            Paid with
                        </span>
                        <span className="font-medium text-surface-900 dark:text-white capitalize">
                            {payment.method}
                            {payment.cardLast4 && ` •••• ${payment.cardLast4}`}
                        </span>
                    </div>
                </div>

                {/* Thank You */}
                <div className="text-center py-6">
                    <p className="text-lg font-medium text-surface-900 dark:text-white">
                        Thank you for dining with us!
                    </p>
                    <p className="text-sm text-surface-500 mt-1">
                        Please come again
                    </p>
                </div>
            </div>

            {/* Actions */}
            <div className="flex-shrink-0 p-4 border-t border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-900">
                <div className="flex gap-3 mb-3">
                    {onPrint && (
                        <Button
                            variant="secondary"
                            className="flex-1"
                            onClick={onPrint}
                        >
                            <Printer className="w-4 h-4 mr-2" />
                            Print
                        </Button>
                    )}
                    {onEmail && (
                        <Button
                            variant="secondary"
                            className="flex-1"
                            onClick={onEmail}
                        >
                            <Mail className="w-4 h-4 mr-2" />
                            Email
                        </Button>
                    )}
                </div>
                <Button
                    variant="primary"
                    className="w-full"
                    onClick={onClose}
                >
                    Done
                </Button>
            </div>
        </div>
    );
}
