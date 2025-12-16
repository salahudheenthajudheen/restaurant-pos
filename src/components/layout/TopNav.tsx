import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    UtensilsCrossed,
    Grid3X3,
    ChefHat,
    BarChart3,
    Menu,
    Bell,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/stores/authStore';

const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/orders', icon: UtensilsCrossed, label: 'Orders' },
    { path: '/tables', icon: Grid3X3, label: 'Tables' },
    { path: '/kitchen', icon: ChefHat, label: 'Kitchen' },
    { path: '/reports', icon: BarChart3, label: 'Reports' },
];

interface TopNavProps {
    onMenuClick?: () => void;
}

export function TopNav({ onMenuClick }: TopNavProps) {
    const { user } = useAuthStore();

    return (
        <header className="hidden md:flex lg:hidden items-center h-16 px-4 bg-white dark:bg-surface-900 border-b border-surface-200 dark:border-surface-700">
            {/* Menu button */}
            <button
                onClick={onMenuClick}
                className="p-2 rounded-xl hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
                aria-label="Open menu"
            >
                <Menu className="w-6 h-6 text-surface-600 dark:text-surface-400" />
            </button>

            {/* Navigation */}
            <nav className="flex-1 flex items-center justify-center gap-1">
                {navItems.map(({ path, icon: Icon, label }) => (
                    <NavLink
                        key={path}
                        to={path}
                        className={({ isActive }) =>
                            cn(
                                'flex items-center gap-2 px-4 py-2 rounded-xl',
                                'transition-all duration-200',
                                'hover:bg-surface-100 dark:hover:bg-surface-800',
                                isActive
                                    ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 font-medium'
                                    : 'text-surface-600 dark:text-surface-400'
                            )
                        }
                    >
                        <Icon className="w-5 h-5" />
                        <span className="text-sm">{label}</span>
                    </NavLink>
                ))}
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-2">
                <button
                    className="p-2 rounded-xl hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors relative"
                    aria-label="Notifications"
                >
                    <Bell className="w-5 h-5 text-surface-600 dark:text-surface-400" />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-primary-500 rounded-full" />
                </button>

                {user && (
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-medium text-sm">
                        {user.name.charAt(0)}
                    </div>
                )}
            </div>
        </header>
    );
}
