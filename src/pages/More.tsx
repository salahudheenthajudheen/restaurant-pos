import { ChefHat, BarChart3, Users, Settings as SettingsIcon, LogOut, Moon, Sun, Bell, Info, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card } from '@/components/common/Card';
import { useAuthStore } from '@/stores/authStore';
import { useUIStore } from '@/stores/uiStore';
import { cn } from '@/lib/utils';

export function MorePage() {
    const { user, logout } = useAuthStore();
    const { isDarkMode, toggleDarkMode } = useUIStore();

    const menuItems = [
        { icon: ChefHat, label: 'Kitchen Display', href: '/kitchen', color: 'text-primary-600' },
        { icon: BarChart3, label: 'Reports', href: '/reports', color: 'text-blue-600' },
        { icon: Users, label: 'Staff', href: '/staff', color: 'text-green-600' },
        { icon: SettingsIcon, label: 'Settings', href: '/settings', color: 'text-purple-600' },
    ];

    return (
        <div className="p-4 lg:p-6 space-y-6 max-w-lg mx-auto">
            {/* User card */}
            {user && (
                <Card padding="lg">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold text-xl">
                            {user.name.charAt(0)}
                        </div>
                        <div>
                            <h2 className="text-lg font-semibold text-surface-900 dark:text-white">
                                {user.name}
                            </h2>
                            <p className="text-surface-500 dark:text-surface-400 capitalize">
                                {user.role}
                            </p>
                            <p className="text-sm text-green-600 dark:text-green-400 flex items-center gap-1 mt-1">
                                <span className="w-2 h-2 rounded-full bg-green-500" />
                                Clocked in
                            </p>
                        </div>
                    </div>
                </Card>
            )}

            {/* Menu items */}
            <div className="space-y-2">
                {menuItems.map(({ icon: Icon, label, href, color }) => (
                    <Link
                        key={label}
                        to={href}
                        className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-surface-800 border border-surface-200 dark:border-surface-700 hover:bg-surface-50 dark:hover:bg-surface-700 transition-colors"
                    >
                        <div className={cn('w-10 h-10 rounded-xl bg-surface-100 dark:bg-surface-700 flex items-center justify-center', color)}>
                            <Icon className="w-5 h-5" />
                        </div>
                        <span className="font-medium text-surface-900 dark:text-white">{label}</span>
                    </Link>
                ))}
            </div>

            {/* Toggle settings */}
            <Card padding="none">
                <button
                    onClick={toggleDarkMode}
                    className="w-full flex items-center justify-between p-4 border-b border-surface-200 dark:border-surface-700"
                >
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-surface-100 dark:bg-surface-700 flex items-center justify-center text-amber-600 dark:text-amber-400">
                            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        </div>
                        <span className="font-medium text-surface-900 dark:text-white">Dark Mode</span>
                    </div>
                    <div className={cn(
                        'w-12 h-7 rounded-full transition-colors relative',
                        isDarkMode ? 'bg-primary-600' : 'bg-surface-300'
                    )}>
                        <div className={cn(
                            'absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-transform',
                            isDarkMode ? 'translate-x-6' : 'translate-x-1'
                        )} />
                    </div>
                </button>

                <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-surface-100 dark:bg-surface-700 flex items-center justify-center text-blue-600">
                            <Bell className="w-5 h-5" />
                        </div>
                        <span className="font-medium text-surface-900 dark:text-white">Notifications</span>
                    </div>
                    <div className="w-12 h-7 rounded-full bg-primary-600 relative">
                        <div className="absolute top-1 translate-x-6 w-5 h-5 rounded-full bg-white shadow" />
                    </div>
                </div>
            </Card>

            {/* Help section */}
            <div className="space-y-2">
                <button className="w-full flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-surface-800 border border-surface-200 dark:border-surface-700">
                    <div className="w-10 h-10 rounded-xl bg-surface-100 dark:bg-surface-700 flex items-center justify-center text-surface-600 dark:text-surface-400">
                        <HelpCircle className="w-5 h-5" />
                    </div>
                    <span className="font-medium text-surface-900 dark:text-white">Help & Support</span>
                </button>

                <button className="w-full flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-surface-800 border border-surface-200 dark:border-surface-700">
                    <div className="w-10 h-10 rounded-xl bg-surface-100 dark:bg-surface-700 flex items-center justify-center text-surface-600 dark:text-surface-400">
                        <Info className="w-5 h-5" />
                    </div>
                    <span className="font-medium text-surface-900 dark:text-white">About</span>
                </button>
            </div>

            {/* Logout */}
            <button
                onClick={logout}
                className="w-full flex items-center gap-4 p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800"
            >
                <div className="w-10 h-10 rounded-xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-red-600 dark:text-red-400">
                    <LogOut className="w-5 h-5" />
                </div>
                <span className="font-medium text-red-600 dark:text-red-400">Sign Out</span>
            </button>

            {/* Version */}
            <p className="text-center text-sm text-surface-400">
                RestaurantPOS v1.0.0
            </p>
        </div>
    );
}
