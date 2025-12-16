import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    UtensilsCrossed,
    Grid3X3,
    MoreHorizontal,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Home' },
    { path: '/orders', icon: UtensilsCrossed, label: 'Orders' },
    { path: '/tables', icon: Grid3X3, label: 'Tables' },
    { path: '/more', icon: MoreHorizontal, label: 'More' },
];

export function BottomNav() {
    return (
        <nav className="lg:hidden bottom-nav">
            {navItems.map(({ path, icon: Icon, label }) => (
                <NavLink
                    key={path}
                    to={path}
                    className={({ isActive }) =>
                        cn('bottom-nav-item', isActive && 'active')
                    }
                >
                    <Icon className="w-6 h-6" />
                    <span className="text-xs font-medium">{label}</span>
                </NavLink>
            ))}
        </nav>
    );
}
