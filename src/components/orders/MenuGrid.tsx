import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import type { MenuItem as MenuItemType, MenuCategory } from '@/types';
import { MenuItem } from './MenuItem';
import { CategoryTabs } from './CategoryTabs';
import { Input } from '@/components/common/Input';

interface MenuGridProps {
    items: MenuItemType[];
    categories: MenuCategory[];
    onAddItem: (item: MenuItemType) => void;
}

export function MenuGrid({ items, categories, onAddItem }: MenuGridProps) {
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');

    const filteredItems = useMemo(() => {
        let result = items;

        // Filter by category
        if (selectedCategory) {
            result = result.filter((item) => item.categoryId === selectedCategory);
        }

        // Filter by search
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            result = result.filter(
                (item) =>
                    item.name.toLowerCase().includes(query) ||
                    item.description.toLowerCase().includes(query)
            );
        }

        // Sort by availability and sort order
        return result.sort((a, b) => {
            if (a.isAvailable !== b.isAvailable) {
                return a.isAvailable ? -1 : 1;
            }
            return a.sortOrder - b.sortOrder;
        });
    }, [items, selectedCategory, searchQuery]);

    return (
        <div className="flex flex-col h-full">
            {/* Search */}
            <div className="px-4 pt-4 pb-2">
                <Input
                    placeholder="Search menu..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    leftIcon={<Search className="w-5 h-5" />}
                />
            </div>

            {/* Categories */}
            <div className="px-4 py-2">
                <CategoryTabs
                    categories={categories}
                    selectedCategoryId={selectedCategory}
                    onSelectCategory={setSelectedCategory}
                />
            </div>

            {/* Grid */}
            <div className="flex-1 overflow-y-auto px-4 pb-4">
                {filteredItems.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                        <span className="text-4xl mb-4">🍽️</span>
                        <p className="text-surface-500 dark:text-surface-400">
                            {searchQuery
                                ? 'No items match your search'
                                : 'No items in this category'}
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
                        {filteredItems.map((item) => (
                            <MenuItem key={item.id} item={item} onAdd={onAddItem} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
