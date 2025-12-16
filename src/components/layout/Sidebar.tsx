import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    UtensilsCrossed,
    Grid3X3,
    ChefHat,
    BarChart3,
    Package,
    CalendarCheck,
    Users,
    Settings,
    LogOut,
    Moon,
    Sun,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/stores/authStore';
import { useUIStore } from '@/stores/uiStore';

const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/orders', icon: UtensilsCrossed, label: 'Orders' },
    { path: '/tables', icon: Grid3X3, label: 'Tables' },
    { path: '/kitchen', icon: ChefHat, label: 'Kitchen' },
    { path: '/reports', icon: BarChart3, label: 'Reports' },
    { path: '/inventory', icon: Package, label: 'Inventory' },
    { path: '/reservations', icon: CalendarCheck, label: 'Reservations' },
    { path: '/staff', icon: Users, label: 'Staff' },
    { path: '/settings', icon: Settings, label: 'Settings' },
];

export function Sidebar() {
    const { user, logout } = useAuthStore();
    const { isDarkMode, toggleDarkMode, isSidebarCollapsed } = useUIStore();

    return (
        <aside
            className={cn(
                'hidden lg:flex flex-col h-screen bg-white dark:bg-surface-900',
                'border-r border-surface-200 dark:border-surface-700',
                'transition-all duration-300',
                isSidebarCollapsed ? 'w-20' : 'w-64'
            )}
        >
            {/* Logo */}
            <div className="h-16 flex items-center px-6 border-b border-surface-200 dark:border-surface-700">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                        <UtensilsCrossed className="w-5 h-5 text-white" />
                    </div>
                    {!isSidebarCollapsed && (
                        <span className="text-lg font-bold text-surface-900 dark:text-white font-display">
                            RestaurantPOS
                        </span>
                    )}
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 py-4 px-3 overflow-y-auto">
                <ul className="space-y-1">
                    {navItems.map(({ path, icon: Icon, label }) => (
                        <li key={path}>
                            <NavLink
                                to={path}
                                className={({ isActive }) =>
                                    cn(
                                        'flex items-center gap-3 px-3 py-3 rounded-xl',
                                        'transition-all duration-200',
                                        'hover:bg-surface-100 dark:hover:bg-surface-800',
                                        isActive
                                            ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 font-medium'
                                            : 'text-surface-600 dark:text-surface-400'
                                    )
                                }
                            >
                                <Icon className="w-5 h-5 flex-shrink-0" />
                                {!isSidebarCollapsed && <span>{label}</span>}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* Footer */}
            <div className="p-4 border-t border-surface-200 dark:border-surface-700">
                {/* User info */}
                {user && !isSidebarCollapsed && (
                    <div className="flex items-center gap-3 mb-4 px-2">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-medium">
                            {user.name.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-surface-900 dark:text-white truncate">
                                {user.name}
                            </p>
                            <p className="text-xs text-surface-500 capitalize">{user.role}</p>
                        </div>
                    </div>
                )}

                {/* Action buttons */}
                <div className={cn('flex gap-2', isSidebarCollapsed && 'flex-col')}>
                    <button
                        onClick={toggleDarkMode}
                        className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400 hover:bg-surface-200 dark:hover:bg-surface-700 transition-colors"
                        aria-label="Toggle theme"
                    >
                        {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        {!isSidebarCollapsed && <span className="text-sm">{isDarkMode ? 'Light' : 'Dark'}</span>}
                    </button>
                    <button
                        onClick={logout}
                        className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/50 transition-colors"
                        aria-label="Log out"
                    >
                        <LogOut className="w-5 h-5" />
                        {!isSidebarCollapsed && <span className="text-sm">Logout</span>}
                    </button>
                </div>
            </div>
        </aside>
    );
}
