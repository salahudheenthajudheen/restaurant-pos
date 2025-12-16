# RestaurantPOS

A modern, production-ready restaurant Point of Sale system built with React, TypeScript, and Tailwind CSS. Inspired by Toast POS with exceptional UX/UI design and Appwrite backend integration.

![RestaurantPOS](https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&h=400&fit=crop)

## Features

### Core Functionality
- 🍽️ **Order Management** - Quick-access menu grid, real-time cart, special instructions
- 📊 **Table Management** - Visual floor plan, status tracking, server assignments
- 💳 **Payment Processing** - Multiple payment methods, tip calculation, split bills
- 👨‍🍳 **Kitchen Display System** - Real-time order queue, priority indicators, bump orders
- 📈 **Analytics & Reports** - Sales charts, popular items, performance metrics
- 👥 **Staff Management** - Role-based login, clock in/out

### Design Highlights
- ✨ Modern, touch-first interface with 44px+ touch targets
- 🌓 Dark mode support for low-light environments
- 📱 Fully responsive: Mobile → Tablet → Desktop
- ⚡ Optimistic updates for instant feedback
- 🎨 Glassmorphism and smooth animations

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS with custom design system
- **State Management**: Zustand
- **Routing**: React Router v6
- **Charts**: Recharts
- **Icons**: Lucide React
- **Backend**: Appwrite (optional)

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone or navigate to the project
cd restaurant-pos

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Demo Login

Use these demo credentials:

| Role | PIN | Email |
|------|-----|-------|
| Admin | 1234 | admin@pos.demo |
| Server | 5678 | server@pos.demo |
| Kitchen | 9012 | kitchen@pos.demo |

## Project Structure

```
src/
├── components/
│   ├── common/       # Button, Modal, Card, Input, Toast
│   ├── layout/       # Sidebar, TopNav, BottomNav, MainLayout
│   ├── orders/       # MenuGrid, MenuItem, OrderCart
│   ├── tables/       # TableCard, FloorPlan
│   └── kitchen/      # KitchenOrderCard
├── hooks/           # useMediaQuery, useDeviceType
├── lib/             # appwrite.ts, utils.ts
├── pages/           # Login, Dashboard, Orders, Tables, Kitchen, Reports
├── stores/          # authStore, orderStore, tableStore, uiStore
├── types/           # TypeScript interfaces
└── data/            # Demo menu data
```

## Responsive Design

The app adapts to different screen sizes:

| Device | Features |
|--------|----------|
| **Mobile** (< 768px) | Bottom nav, full-screen cart overlay, list views |
| **Tablet** (768-1024px) | Top nav, side-by-side menu/cart, visual floor plan |
| **Desktop** (> 1024px) | Sidebar nav, multi-column layouts, detailed analytics |

## Appwrite Setup (Optional)

To connect to Appwrite backend:

1. Create an Appwrite project at [cloud.appwrite.io](https://cloud.appwrite.io)
2. Copy `.env.example` to `.env`
3. Fill in your project details:

```env
VITE_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
VITE_APPWRITE_PROJECT_ID=your-project-id
VITE_APPWRITE_DATABASE_ID=restaurant-pos
```

4. Create required collections in Appwrite console

## Build for Production

```bash
npm run build
npm run preview
```

## License

MIT
