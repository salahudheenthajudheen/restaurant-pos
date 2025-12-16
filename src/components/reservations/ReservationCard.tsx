import {
    Clock,
    Users,
    Phone,
    MessageSquare,
    Check,
    X,
    MoreHorizontal,
} from 'lucide-react';
import type { Reservation, ReservationStatus } from '@/types';
import { cn } from '@/lib/utils';
import { useReservationStore } from '@/stores/reservationStore';
import { useToast } from '@/components/common/Toast';
import { useState } from 'react';

interface ReservationCardProps {
    reservation: Reservation;
}

const statusConfig: Record<ReservationStatus, { color: string; bgColor: string; label: string }> = {
    pending: { color: 'text-amber-600', bgColor: 'bg-amber-100 dark:bg-amber-900/30', label: 'Pending' },
    confirmed: { color: 'text-blue-600', bgColor: 'bg-blue-100 dark:bg-blue-900/30', label: 'Confirmed' },
    seated: { color: 'text-green-600', bgColor: 'bg-green-100 dark:bg-green-900/30', label: 'Seated' },
    completed: { color: 'text-surface-600', bgColor: 'bg-surface-100 dark:bg-surface-800', label: 'Completed' },
    cancelled: { color: 'text-red-600', bgColor: 'bg-red-100 dark:bg-red-900/30', label: 'Cancelled' },
    'no-show': { color: 'text-red-600', bgColor: 'bg-red-100 dark:bg-red-900/30', label: 'No Show' },
};

export function ReservationCard({ reservation }: ReservationCardProps) {
    const { updateReservationStatus, deleteReservation } = useReservationStore();
    const toast = useToast();
    const [showActions, setShowActions] = useState(false);

    const status = statusConfig[reservation.status];

    const handleStatusChange = (newStatus: ReservationStatus) => {
        updateReservationStatus(reservation.id, newStatus);
        toast.success(`Reservation ${newStatus}`);
        setShowActions(false);
    };

    const handleDelete = () => {
        if (confirm('Delete this reservation?')) {
            deleteReservation(reservation.id);
            toast.success('Reservation deleted');
        }
    };

    const formatTime = (time: string) => {
        const [hours, minutes] = time.split(':');
        const hour = parseInt(hours);
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const displayHour = hour % 12 || 12;
        return `${displayHour}:${minutes} ${ampm}`;
    };

    return (
        <div className={cn(
            'card p-4 transition-all',
            reservation.status === 'pending' && 'ring-2 ring-amber-400/50'
        )}>
            <div className="flex items-start justify-between mb-3">
                <div>
                    <h3 className="font-semibold text-surface-900 dark:text-white">
                        {reservation.customerName}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                        <Phone className="w-3 h-3 text-surface-400" />
                        <span className="text-sm text-surface-500">{reservation.customerPhone}</span>
                    </div>
                </div>
                <span className={cn(
                    'text-xs font-medium px-2 py-1 rounded-full',
                    status.bgColor,
                    status.color
                )}>
                    {status.label}
                </span>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-3">
                <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-surface-400" />
                    <span className="text-sm font-medium text-surface-900 dark:text-white">
                        {formatTime(reservation.time)}
                    </span>
                </div>
                <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-surface-400" />
                    <span className="text-sm font-medium text-surface-900 dark:text-white">
                        {reservation.partySize} guests
                    </span>
                </div>
                {reservation.tableId && (
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-surface-500">Table</span>
                        <span className="text-sm font-medium text-surface-900 dark:text-white">
                            #{reservation.tableId.slice(-1)}
                        </span>
                    </div>
                )}
            </div>

            {reservation.notes && (
                <div className="flex items-start gap-2 mb-3 p-2 rounded-lg bg-surface-50 dark:bg-surface-800">
                    <MessageSquare className="w-4 h-4 text-surface-400 mt-0.5" />
                    <p className="text-sm text-surface-600 dark:text-surface-400">
                        {reservation.notes}
                    </p>
                </div>
            )}

            {/* Actions */}
            <div className="flex items-center gap-2 pt-2 border-t border-surface-100 dark:border-surface-800">
                {reservation.status === 'pending' && (
                    <>
                        <button
                            onClick={() => handleStatusChange('confirmed')}
                            className="flex-1 flex items-center justify-center gap-1 py-2 rounded-xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors text-sm font-medium"
                        >
                            <Check className="w-4 h-4" />
                            Confirm
                        </button>
                        <button
                            onClick={() => handleStatusChange('cancelled')}
                            className="flex-1 flex items-center justify-center gap-1 py-2 rounded-xl bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors text-sm font-medium"
                        >
                            <X className="w-4 h-4" />
                            Cancel
                        </button>
                    </>
                )}

                {reservation.status === 'confirmed' && (
                    <button
                        onClick={() => handleStatusChange('seated')}
                        className="flex-1 flex items-center justify-center gap-1 py-2 rounded-xl bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-900/50 transition-colors text-sm font-medium"
                    >
                        <Check className="w-4 h-4" />
                        Seat Guests
                    </button>
                )}

                {reservation.status === 'seated' && (
                    <button
                        onClick={() => handleStatusChange('completed')}
                        className="flex-1 flex items-center justify-center gap-1 py-2 rounded-xl bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400 hover:bg-surface-200 dark:hover:bg-surface-700 transition-colors text-sm font-medium"
                    >
                        <Check className="w-4 h-4" />
                        Complete
                    </button>
                )}

                <div className="relative">
                    <button
                        onClick={() => setShowActions(!showActions)}
                        className="p-2 rounded-xl bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400 hover:bg-surface-200 dark:hover:bg-surface-700 transition-colors"
                    >
                        <MoreHorizontal className="w-4 h-4" />
                    </button>

                    {showActions && (
                        <div className="absolute right-0 bottom-full mb-2 w-40 py-2 bg-white dark:bg-surface-800 rounded-xl shadow-lg border border-surface-200 dark:border-surface-700 z-10">
                            {reservation.status !== 'no-show' && reservation.status !== 'cancelled' && (
                                <button
                                    onClick={() => handleStatusChange('no-show')}
                                    className="w-full px-4 py-2 text-left text-sm text-red-600 dark:text-red-400 hover:bg-surface-50 dark:hover:bg-surface-700"
                                >
                                    Mark as No Show
                                </button>
                            )}
                            <button
                                onClick={handleDelete}
                                className="w-full px-4 py-2 text-left text-sm text-red-600 dark:text-red-400 hover:bg-surface-50 dark:hover:bg-surface-700"
                            >
                                Delete
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
