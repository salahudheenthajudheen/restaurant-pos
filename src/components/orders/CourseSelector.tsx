import { cn } from '@/lib/utils';

interface CourseSelectorProps {
    course: number;
    onChange: (course: number) => void;
    disabled?: boolean;
}

const COURSES = [
    { value: 1, label: '1st', description: 'Appetizers' },
    { value: 2, label: '2nd', description: 'Mains' },
    { value: 3, label: '3rd', description: 'Desserts' },
];

export function CourseSelector({ course, onChange, disabled = false }: CourseSelectorProps) {
    return (
        <div className="flex gap-1">
            {COURSES.map((c) => (
                <button
                    key={c.value}
                    onClick={() => onChange(c.value)}
                    disabled={disabled}
                    title={c.description}
                    className={cn(
                        'w-8 h-8 rounded-lg text-xs font-bold transition-all',
                        course === c.value
                            ? 'bg-primary-500 text-white'
                            : 'bg-surface-100 dark:bg-surface-700 text-surface-600 dark:text-surface-400 hover:bg-surface-200 dark:hover:bg-surface-600',
                        disabled && 'opacity-50 cursor-not-allowed'
                    )}
                >
                    {c.value}
                </button>
            ))}
        </div>
    );
}

// Badge component for displaying course in list views
export function CourseBadge({ course }: { course: number }) {
    const courseInfo = COURSES.find((c) => c.value === course);
    if (!courseInfo) return null;

    return (
        <span
            className={cn(
                'px-2 py-0.5 rounded text-xs font-medium',
                course === 1 && 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
                course === 2 && 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
                course === 3 && 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400'
            )}
        >
            C{course}
        </span>
    );
}
