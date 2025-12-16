import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from '@/components/layout';
import {
    LoginPage,
    DashboardPage,
    OrdersPage,
    TablesPage,
    KitchenPage,
    ReportsPage,
    MorePage,
    InventoryPage,
    ReservationsPage,
} from '@/pages';
import { useAuthStore } from '@/stores/authStore';

function App() {
    const { isAuthenticated } = useAuthStore();

    if (!isAuthenticated) {
        return <LoginPage />;
    }

    return (
        <BrowserRouter>
            <MainLayout>
                <Routes>
                    <Route path="/" element={<DashboardPage />} />
                    <Route path="/orders" element={<OrdersPage />} />
                    <Route path="/tables" element={<TablesPage />} />
                    <Route path="/kitchen" element={<KitchenPage />} />
                    <Route path="/reports" element={<ReportsPage />} />
                    <Route path="/inventory" element={<InventoryPage />} />
                    <Route path="/reservations" element={<ReservationsPage />} />
                    <Route path="/staff" element={<MorePage />} />
                    <Route path="/settings" element={<MorePage />} />
                    <Route path="/more" element={<MorePage />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </MainLayout>
        </BrowserRouter>
    );
}

export default App;
