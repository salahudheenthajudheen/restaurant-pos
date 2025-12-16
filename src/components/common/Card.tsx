import { type ReactNode, type HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'elevated' | 'outlined' | 'glass';
    padding?: 'none' | 'sm' | 'md' | 'lg';
    hoverable?: boolean;
    selected?: boolean;
}

const variantStyles = {
    default: 'bg-white dark:bg-surface-800 border border-surface-100 dark:border-surface-700',
    elevated: 'bg-white dark:bg-surface-800 shadow-soft-lg',
    outlined: 'bg-transparent border-2 border-surface-200 dark:border-surface-700',
    glass: 'glass border border-white/20 dark:border-surface-700/50',
};

const paddingStyles = {
    none: '',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6',
};

export const Card = forwardRef<HTMLDivElement, CardProps>(
    (
        {
            variant = 'default',
            padding = 'md',
            hoverable = false,
            selected = false,
            className,
            children,
            ...props
        },
        ref
    ) => {
        return (
            <div
                ref={ref}
                className={cn(
                    'rounded-2xl transition-all duration-200',
                    variantStyles[variant],
                    paddingStyles[padding],
                    hoverable && 'cursor-pointer hover:shadow-soft-lg hover:border-surface-300 dark:hover:border-surface-600 active:scale-[0.99]',
                    selected && 'ring-2 ring-primary-500 border-primary-500',
                    className
                )}
                {...props}
            >
                {children}
            </div>
        );
    }
);

Card.displayName = 'Card';

// Card Header
interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
    title: string;
    subtitle?: string;
    action?: ReactNode;
}

export function CardHeader({
    title,
    subtitle,
    action,
    className,
    ...props
}: CardHeaderProps) {
    return (
        <div
            className={cn('flex items-start justify-between mb-4', className)}
            {...props}
        >
            <div>
                <h3 className="text-lg font-semibold text-surface-900 dark:text-surface-50">
                    {title}
                </h3>
                {subtitle && (
                    <p className="text-sm text-surface-500 dark:text-surface-400 mt-0.5">
                        {subtitle}
                    </p>
                )}
            </div>
            {action && <div className="ml-4">{action}</div>}
        </div>
    );
}

// Metric Card
interface MetricCardProps {
    label: string;
    value: string | number;
    change?: number;
    changeLabel?: string;
    icon?: ReactNode;
    trend?: 'up' | 'down' | 'neutral';
}

export function MetricCard({
    label,
    value,
    change,
    changeLabel,
    icon,
    trend = 'neutral',
}: MetricCardProps) {
    return (
        <Card variant="default" padding="lg">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm text-surface-500 dark:text-surface-400 mb-1">
                        {label}
                    </p>
                    <p className="text-2xl font-bold text-surface-900 dark:text-surface-50 tabular-nums">
                        {value}
                    </p>
                    {change !== undefined && (
                        <p
                            className={cn(
                                'text-sm mt-1 flex items-center gap-1',
                                trend === 'up' && 'text-green-600 dark:text-green-400',
                                trend === 'down' && 'text-red-600 dark:text-red-400',
                                trend === 'neutral' && 'text-surface-500'
                            )}
                        >
                            {trend === 'up' && '↑'}
                            {trend === 'down' && '↓'}
                            {change > 0 && '+'}
                            {change}%{changeLabel && ` ${changeLabel}`}
                        </p>
                    )}
                </div>
                {icon && (
                    <div className="p-3 rounded-xl bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400">
                        {icon}
                    </div>
                )}
            </div>
        </Card>
    );
}
