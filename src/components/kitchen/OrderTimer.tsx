import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { formatDuration, getElapsedSeconds } from '@/lib/utils';

interface OrderTimerProps {
    createdAt: string;
    targetMinutes?: number;
    size?: 'sm' | 'md' | 'lg';
    showProgress?: boolean;
}

export function OrderTimer({
    createdAt,
    targetMinutes = 15,
    size = 'md',
    showProgress = true
}: OrderTimerProps) {
    const [elapsed, setElapsed] = useState(getElapsedSeconds(createdAt));

    useEffect(() => {
        const interval = setInterval(() => {
            setElapsed(getElapsedSeconds(createdAt));
        }, 1000);
        return () => clearInterval(interval);
    }, [createdAt]);

    const targetSeconds = targetMinutes * 60;
    const progress = Math.min(elapsed / targetSeconds, 1.5); // Cap at 150%
    const isWarning = progress >= 0.7 && progress < 1;
    const isOverdue = progress >= 1;

    // Circle properties
    const sizes = {
        sm: { size: 40, stroke: 3, fontSize: 'text-xs' },
        md: { size: 56, stroke: 4, fontSize: 'text-sm' },
        lg: { size: 72, stroke: 5, fontSize: 'text-base' },
    };

    const { size: circleSize, stroke, fontSize } = sizes[size];
    const radius = (circleSize - stroke) / 2;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference * (1 - Math.min(progress, 1));

    const getColor = () => {
        if (isOverdue) return { stroke: '#ef4444', bg: 'bg-red-50 dark:bg-red-950/30' };
        if (isWarning) return { stroke: '#f59e0b', bg: 'bg-amber-50 dark:bg-amber-950/30' };
        return { stroke: '#22c55e', bg: 'bg-green-50 dark:bg-green-950/30' };
    };

    const colors = getColor();

    if (!showProgress) {
        return (
            <div
                className={cn(
                    'flex items-center gap-2 px-3 py-1.5 rounded-lg font-mono',
                    fontSize,
                    colors.bg,
                    isOverdue && 'animate-pulse'
                )}
            >
                <span
                    className={cn(
                        'font-semibold',
                        isOverdue && 'text-red-600 dark:text-red-400',
                        isWarning && !isOverdue && 'text-amber-600 dark:text-amber-400',
                        !isWarning && !isOverdue && 'text-green-600 dark:text-green-400'
                    )}
                >
                    {formatDuration(elapsed)}
                </span>
            </div>
        );
    }

    return (
        <div className={cn('relative', isOverdue && 'animate-pulse')}>
            <svg
                width={circleSize}
                height={circleSize}
                className="transform -rotate-90"
            >
                {/* Background circle */}
                <circle
                    cx={circleSize / 2}
                    cy={circleSize / 2}
                    r={radius}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={stroke}
                    className="text-surface-200 dark:text-surface-700"
                />
                {/* Progress circle */}
                <circle
                    cx={circleSize / 2}
                    cy={circleSize / 2}
                    r={radius}
                    fill="none"
                    stroke={colors.stroke}
                    strokeWidth={stroke}
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    className="transition-all duration-300"
                />
            </svg>
            {/* Time display */}
            <div
                className={cn(
                    'absolute inset-0 flex items-center justify-center font-mono',
                    fontSize
                )}
            >
                <span
                    className={cn(
                        'font-semibold',
                        isOverdue && 'text-red-600 dark:text-red-400',
                        isWarning && !isOverdue && 'text-amber-600 dark:text-amber-400',
                        !isWarning && !isOverdue && 'text-green-600 dark:text-green-400'
                    )}
                >
                    {formatDuration(elapsed)}
                </span>
            </div>
        </div>
    );
}
