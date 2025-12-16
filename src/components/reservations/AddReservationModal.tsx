import { useState } from 'react';
import { Calendar, Clock, Users, Phone, Mail, MessageSquare } from 'lucide-react';
import { Button, Modal } from '@/components/common';
import { useReservationStore } from '@/stores/reservationStore';
import { useToast } from '@/components/common/Toast';
import { cn } from '@/lib/utils';

interface AddReservationModalProps {
    isOpen: boolean;
    onClose: () => void;
    initialDate?: string;
}

export function AddReservationModal({ isOpen, onClose, initialDate }: AddReservationModalProps) {
    const { addReservation } = useReservationStore();
    const toast = useToast();

    const [formData, setFormData] = useState({
        customerName: '',
        customerPhone: '',
        customerEmail: '',
        partySize: 2,
        date: initialDate || new Date().toISOString().split('T')[0],
        time: '19:00',
        notes: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.customerName || !formData.customerPhone) {
            toast.error('Please fill in required fields');
            return;
        }

        addReservation({
            customerName: formData.customerName,
            customerPhone: formData.customerPhone,
            customerEmail: formData.customerEmail || undefined,
            partySize: formData.partySize,
            date: formData.date,
            time: formData.time,
            notes: formData.notes || undefined,
        });

        toast.success('Reservation created');
        onClose();
        resetForm();
    };

    const resetForm = () => {
        setFormData({
            customerName: '',
            customerPhone: '',
            customerEmail: '',
            partySize: 2,
            date: initialDate || new Date().toISOString().split('T')[0],
            time: '19:00',
            notes: '',
        });
    };

    const timeSlots = [];
    for (let hour = 11; hour <= 22; hour++) {
        for (let min = 0; min < 60; min += 30) {
            const time = `${hour.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}`;
            timeSlots.push(time);
        }
    }

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="New Reservation"
            size="md"
        >
            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Customer Name */}
                <div>
                    <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">
                        Customer Name *
                    </label>
                    <input
                        type="text"
                        value={formData.customerName}
                        onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                        placeholder="John Smith"
                        className="w-full px-4 py-3 rounded-xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-800 text-surface-900 dark:text-white"
                        required
                    />
                </div>

                {/* Phone and Email */}
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">
                            Phone *
                        </label>
                        <div className="relative">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
                            <input
                                type="tel"
                                value={formData.customerPhone}
                                onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                                placeholder="(555) 123-4567"
                                className="w-full pl-10 pr-4 py-3 rounded-xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-800 text-surface-900 dark:text-white"
                                required
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">
                            Email
                        </label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
                            <input
                                type="email"
                                value={formData.customerEmail}
                                onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
                                placeholder="email@example.com"
                                className="w-full pl-10 pr-4 py-3 rounded-xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-800 text-surface-900 dark:text-white"
                            />
                        </div>
                    </div>
                </div>

                {/* Date and Time */}
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">
                            Date *
                        </label>
                        <div className="relative">
                            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
                            <input
                                type="date"
                                value={formData.date}
                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                min={new Date().toISOString().split('T')[0]}
                                className="w-full pl-10 pr-4 py-3 rounded-xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-800 text-surface-900 dark:text-white"
                                required
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">
                            Time *
                        </label>
                        <div className="relative">
                            <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
                            <select
                                value={formData.time}
                                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                                className="w-full pl-10 pr-4 py-3 rounded-xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-800 text-surface-900 dark:text-white appearance-none"
                                required
                            >
                                {timeSlots.map((time) => (
                                    <option key={time} value={time}>
                                        {time}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                {/* Party Size */}
                <div>
                    <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">
                        Party Size *
                    </label>
                    <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-surface-400" />
                        <div className="flex gap-2">
                            {[1, 2, 3, 4, 5, 6, 7, 8].map((size) => (
                                <button
                                    key={size}
                                    type="button"
                                    onClick={() => setFormData({ ...formData, partySize: size })}
                                    className={cn(
                                        'w-10 h-10 rounded-lg font-medium transition-all',
                                        formData.partySize === size
                                            ? 'bg-primary-600 text-white'
                                            : 'bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400 hover:bg-surface-200 dark:hover:bg-surface-700'
                                    )}
                                >
                                    {size}
                                </button>
                            ))}
                            <button
                                type="button"
                                onClick={() => {
                                    const size = prompt('Enter party size:', formData.partySize.toString());
                                    if (size) {
                                        setFormData({ ...formData, partySize: parseInt(size) || 2 });
                                    }
                                }}
                                className="px-3 h-10 rounded-lg bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400 hover:bg-surface-200 dark:hover:bg-surface-700 transition-all text-sm"
                            >
                                8+
                            </button>
                        </div>
                    </div>
                </div>

                {/* Notes */}
                <div>
                    <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">
                        Notes
                    </label>
                    <div className="relative">
                        <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-surface-400" />
                        <textarea
                            value={formData.notes}
                            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                            placeholder="Special requests, dietary restrictions, etc."
                            rows={3}
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-800 text-surface-900 dark:text-white resize-none"
                        />
                    </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-2">
                    <Button variant="secondary" className="flex-1" onClick={onClose} type="button">
                        Cancel
                    </Button>
                    <Button variant="primary" className="flex-1" type="submit">
                        Create Reservation
                    </Button>
                </div>
            </form>
        </Modal>
    );
}
