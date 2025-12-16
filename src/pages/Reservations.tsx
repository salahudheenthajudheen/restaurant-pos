import { useState, useMemo } from 'react';
import {
    Calendar,
    Clock,
    Users,
    Plus,
    ChevronLeft,
    ChevronRight,
    ListOrdered,
} from 'lucide-react';
import { Button } from '@/components/common';
import { ReservationCard, AddReservationModal } from '@/components/reservations';
import { useReservationStore } from '@/stores/reservationStore';
import { useDeviceType } from '@/hooks/useDeviceType';
import { cn } from '@/lib/utils';

export function ReservationsPage() {
    const { type: deviceType } = useDeviceType();
    const isMobile = deviceType === 'mobile';

    const { reservations, waitlist, getReservationsByDate, removeFromWaitlist } = useReservationStore();

    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [showAddModal, setShowAddModal] = useState(false);
    const [view, setView] = useState<'reservations' | 'waitlist'>('reservations');

    const dayReservations = useMemo(() =>
        getReservationsByDate(selectedDate).sort((a, b) => a.time.localeCompare(b.time)),
        [selectedDate, reservations, getReservationsByDate]
    );

    const pendingCount = dayReservations.filter(r => r.status === 'pending').length;
    const confirmedCount = dayReservations.filter(r => r.status === 'confirmed').length;
    const seatedCount = dayReservations.filter(r => r.status === 'seated').length;

    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr + 'T00:00:00');
        return date.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric'
        });
    };

    const navigateDate = (direction: 'prev' | 'next') => {
        const current = new Date(selectedDate + 'T00:00:00');
        current.setDate(current.getDate() + (direction === 'next' ? 1 : -1));
        setSelectedDate(current.toISOString().split('T')[0]);
    };

    const isToday = selectedDate === new Date().toISOString().split('T')[0];

    return (
        <div className="h-full flex flex-col">
            {/* Header */}
            <div className="flex-shrink-0 px-4 py-4 md:px-6 border-b border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-900">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">
                            Reservations
                        </h1>
                        <p className="text-sm text-surface-500">
                            Manage reservations and waitlist
                        </p>
                    </div>
                    <Button
                        variant="primary"
                        leftIcon={<Plus className="w-4 h-4" />}
                        onClick={() => setShowAddModal(true)}
                    >
                        {isMobile ? 'Add' : 'New Reservation'}
                    </Button>
                </div>

                {/* Date Navigation */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => navigateDate('prev')}
                            className="p-2 rounded-lg bg-surface-100 dark:bg-surface-800 hover:bg-surface-200 dark:hover:bg-surface-700 transition-colors"
                        >
                            <ChevronLeft className="w-5 h-5 text-surface-600 dark:text-surface-400" />
                        </button>
                        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-100 dark:bg-surface-800">
                            <Calendar className="w-4 h-4 text-surface-500" />
                            <span className="font-medium text-surface-900 dark:text-white">
                                {formatDate(selectedDate)}
                            </span>
                            {isToday && (
                                <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400">
                                    Today
                                </span>
                            )}
                        </div>
                        <button
                            onClick={() => navigateDate('next')}
                            className="p-2 rounded-lg bg-surface-100 dark:bg-surface-800 hover:bg-surface-200 dark:hover:bg-surface-700 transition-colors"
                        >
                            <ChevronRight className="w-5 h-5 text-surface-600 dark:text-surface-400" />
                        </button>
                    </div>

                    {/* View Toggle */}
                    <div className="flex gap-1 p-1 rounded-xl bg-surface-100 dark:bg-surface-800">
                        <button
                            onClick={() => setView('reservations')}
                            className={cn(
                                'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all',
                                view === 'reservations'
                                    ? 'bg-white dark:bg-surface-700 text-surface-900 dark:text-white shadow-sm'
                                    : 'text-surface-600 dark:text-surface-400'
                            )}
                        >
                            <Calendar className="w-4 h-4" />
                            Reservations
                        </button>
                        <button
                            onClick={() => setView('waitlist')}
                            className={cn(
                                'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all',
                                view === 'waitlist'
                                    ? 'bg-white dark:bg-surface-700 text-surface-900 dark:text-white shadow-sm'
                                    : 'text-surface-600 dark:text-surface-400'
                            )}
                        >
                            <ListOrdered className="w-4 h-4" />
                            Waitlist
                            {waitlist.length > 0 && (
                                <span className="px-1.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 text-xs">
                                    {waitlist.length}
                                </span>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Stats */}
            {view === 'reservations' && (
                <div className="flex-shrink-0 px-4 py-3 md:px-6 border-b border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-950">
                    <div className="flex gap-4">
                        <div className="flex items-center gap-2">
                            <span className="text-sm text-surface-500">Total:</span>
                            <span className="font-semibold text-surface-900 dark:text-white">
                                {dayReservations.length}
                            </span>
                        </div>
                        {pendingCount > 0 && (
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-amber-500" />
                                <span className="text-sm text-surface-600 dark:text-surface-400">
                                    {pendingCount} pending
                                </span>
                            </div>
                        )}
                        {confirmedCount > 0 && (
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-blue-500" />
                                <span className="text-sm text-surface-600 dark:text-surface-400">
                                    {confirmedCount} confirmed
                                </span>
                            </div>
                        )}
                        {seatedCount > 0 && (
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-green-500" />
                                <span className="text-sm text-surface-600 dark:text-surface-400">
                                    {seatedCount} seated
                                </span>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-surface-50 dark:bg-surface-950">
                {view === 'reservations' ? (
                    dayReservations.length > 0 ? (
                        <div className={cn(
                            'grid gap-4',
                            isMobile ? 'grid-cols-1' : 'sm:grid-cols-2 lg:grid-cols-3'
                        )}>
                            {dayReservations.map((reservation) => (
                                <ReservationCard key={reservation.id} reservation={reservation} />
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-12 text-center">
                            <Calendar className="w-12 h-12 text-surface-300 dark:text-surface-600 mb-4" />
                            <h3 className="text-lg font-semibold text-surface-900 dark:text-white mb-2">
                                No reservations
                            </h3>
                            <p className="text-surface-500 max-w-sm mb-4">
                                No reservations for {formatDate(selectedDate)}
                            </p>
                            <Button
                                variant="primary"
                                leftIcon={<Plus className="w-4 h-4" />}
                                onClick={() => setShowAddModal(true)}
                            >
                                Add Reservation
                            </Button>
                        </div>
                    )
                ) : (
                    // Waitlist View
                    waitlist.length > 0 ? (
                        <div className="space-y-3">
                            {waitlist.map((entry, index) => (
                                <div
                                    key={entry.id}
                                    className="card p-4 flex items-center gap-4"
                                >
                                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 font-bold">
                                        {index + 1}
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-medium text-surface-900 dark:text-white">
                                            {entry.customerName}
                                        </h3>
                                        <div className="flex items-center gap-4 mt-1 text-sm text-surface-500">
                                            <span className="flex items-center gap-1">
                                                <Users className="w-3 h-3" />
                                                {entry.partySize} guests
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Clock className="w-3 h-3" />
                                                ~{entry.estimatedWait} min
                                            </span>
                                        </div>
                                        {entry.notes && (
                                            <p className="text-sm text-surface-400 mt-1">{entry.notes}</p>
                                        )}
                                    </div>
                                    <Button
                                        variant="success"
                                        size="sm"
                                        onClick={() => {
                                            removeFromWaitlist(entry.id);
                                        }}
                                    >
                                        Seat
                                    </Button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-12 text-center">
                            <ListOrdered className="w-12 h-12 text-surface-300 dark:text-surface-600 mb-4" />
                            <h3 className="text-lg font-semibold text-surface-900 dark:text-white mb-2">
                                Waitlist is empty
                            </h3>
                            <p className="text-surface-500 max-w-sm">
                                No one is currently waiting for a table
                            </p>
                        </div>
                    )
                )}
            </div>

            {/* Add Reservation Modal */}
            <AddReservationModal
                isOpen={showAddModal}
                onClose={() => setShowAddModal(false)}
                initialDate={selectedDate}
            />
        </div>
    );
}
