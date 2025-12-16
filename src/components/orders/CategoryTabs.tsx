import { cn } from '@/lib/utils';
import type { MenuCategory } from '@/types';

interface CategoryTabsProps {
    categories: MenuCategory[];
    selectedCategoryId: string | null;
    onSelectCategory: (categoryId: string | null) => void;
}

export function CategoryTabs({
    categories,
    selectedCategoryId,
    onSelectCategory,
}: CategoryTabsProps) {
    return (
        <div className="overflow-x-auto scrollbar-hide">
            <div className="flex gap-2 pb-2 min-w-max px-1">
                {/* All items button */}
                <button
                    onClick={() => onSelectCategory(null)}
                    className={cn(
                        'flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm',
                        'transition-all duration-200 whitespace-nowrap',
                        'active:scale-95',
                        selectedCategoryId === null
                            ? 'bg-primary-600 text-white shadow-glow'
                            : 'bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400 hover:bg-surface-200 dark:hover:bg-surface-700'
                    )}
                >
                    <span>🍴</span>
                    <span>All</span>
                </button>

                {/* Category buttons */}
                {categories.map((category) => (
                    <button
                        key={category.id}
                        onClick={() => onSelectCategory(category.id)}
                        className={cn(
                            'flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm',
                            'transition-all duration-200 whitespace-nowrap',
                            'active:scale-95',
                            selectedCategoryId === category.id
                                ? 'bg-primary-600 text-white shadow-glow'
                                : 'bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400 hover:bg-surface-200 dark:hover:bg-surface-700'
                        )}
                    >
                        <span>{category.icon}</span>
                        <span>{category.name}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}
