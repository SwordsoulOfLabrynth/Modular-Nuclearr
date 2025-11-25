# 🚀 Modular Nuclear Reactor Dashboard

A comprehensive, real-time dashboard for managing Small Modular Nuclear Reactor (SMR) systems with AI-powered optimization, energy marketplace, and advanced monitoring capabilities.

![React](https://img.shields.io/badge/React-18.3.1-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Vite](https://img.shields.io/badge/Vite-6.3.5-purple)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-blue)

## ✨ Features

### 🎯 Core Functionality
- **Real-time System Monitoring**: Live updates of reactor performance, efficiency, and metrics
- **AI-Powered Optimization**: Machine learning recommendations for system improvements
- **Energy Marketplace**: Buy and sell excess electricity with dynamic pricing
- **Dual User Roles**: Separate dashboards for administrators and end users
- **Advanced Analytics**: Comprehensive charts and visualizations for production, consumption, and sales

### 🤖 AI Control Center
- **Smart Recommendations**: AI-driven suggestions for optimization, efficiency, revenue, and maintenance
- **Real-time Monitoring**: Live tracking of AI system performance
- **Undo Functionality**: Rollback changes with confirmation dialogs
- **Performance Metrics**: Track improvements in efficiency, cost savings, waste reduction, and revenue

### 📊 Admin Dashboard
- **System Overview**: Real-time metrics for reactor status, efficiency, excess capacity, and revenue
- **Production Analytics**: Detailed charts for electricity and heat production/consumption
- **Transaction Management**: View and track all energy sales
- **System Alerts**: Real-time notifications for system status and maintenance

### 👤 User Dashboard
- **Energy Marketplace**: Browse available electricity slots with dynamic pricing
- **Purchase Management**: Buy electricity with real-time price updates
- **Purchase History**: Track all transactions with filtering and search
- **Price Trends**: Visualize price trends over time

### 🎨 Design & UX
- **Modern UI**: Beautiful gradient-based design with glassmorphism effects
- **Smooth Animations**: Polished transitions and micro-interactions
- **Responsive Design**: Fully responsive across all device sizes
- **Accessibility**: ARIA labels, keyboard navigation, and screen reader support
- **Dark Theme**: Professional dark theme optimized for data visualization

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm (or yarn/pnpm)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd "Modular Nuclear Reactor Dashboard"
```

2. Install dependencies:
```bash
npm install
```

3. Copy environment variables:
```bash
cp .env.example .env
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The production build will be in the `build` directory.

### Preview Production Build

```bash
npm run preview
```

### Type Checking

```bash
npm run type-check
```

For detailed deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md)

## 🔐 Demo Accounts

### Admin Access
- **Email**: Any email containing "admin" (e.g., `admin@smr.energy`)
- **Password**: Any password
- Or click "Admin Demo" button on login page

### User Access
- **Email**: Any email (e.g., `user@industrial.com`)
- **Password**: Any password
- Or click "User Demo" button on login page

## 🏗️ Project Structure

```
src/
├── components/
│   ├── AdminDashboard.tsx    # Admin control panel with system monitoring
│   ├── UserDashboard.tsx     # User marketplace and purchase interface
│   ├── AIControlPanel.tsx    # AI optimization and recommendations
│   ├── LoginPage.tsx         # Authentication interface
│   └── ui/                   # Reusable UI components (shadcn/ui)
├── App.tsx                   # Main application component
├── main.tsx                  # Application entry point
└── index.css                 # Global styles
```

## 🛠️ Technologies Used

- **React 18.3.1**: Modern React with hooks
- **TypeScript**: Type-safe development
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **Recharts**: Beautiful charting library
- **Lucide React**: Modern icon library
- **Sonner**: Toast notifications
- **Radix UI**: Accessible component primitives

## 📈 Key Metrics Tracked

- **System Efficiency**: Real-time efficiency percentage
- **Production/Consumption**: Electricity and heat metrics
- **Revenue**: Daily and weekly revenue tracking
- **Excess Capacity**: Available energy for marketplace
- **AI Performance**: Monitoring of AI system effectiveness
- **Transaction History**: Complete purchase/sale records

## 🎯 Hackathon Highlights

This project demonstrates:
- ✅ **Real-time Data**: Live updates and simulations
- ✅ **AI Integration**: Machine learning recommendations
- ✅ **Modern Stack**: Latest React and TypeScript patterns
- ✅ **Professional UI**: Polished, production-ready design
- ✅ **Accessibility**: WCAG compliant components
- ✅ **Performance**: Optimized with React hooks (useMemo, useCallback)
- ✅ **User Experience**: Smooth animations and interactions
- ✅ **Code Quality**: Clean, maintainable, well-documented code

## 🔒 Security

See [SECURITY.md](./SECURITY.md) for security considerations and best practices.

## 📋 Production Checklist

See [PRODUCTION_CHECKLIST.md](./PRODUCTION_CHECKLIST.md) for a complete production readiness checklist.

## 📝 License

This project is created for educational and hackathon purposes.

## 🙏 Acknowledgments

Original design concept from [Figma](https://www.figma.com/design/rRnZAIlLBbXbyzREwcVkAd/Modular-Nuclear-Reactor-Dashboard)

---

Built with ❤️ for the hackathon

## 🚀 Production Ready Features

- ✅ Error boundaries and error handling
- ✅ Input validation and sanitization
- ✅ Loading states and skeletons
- ✅ TypeScript strict mode
- ✅ Environment configuration
- ✅ Production build optimizations
- ✅ Security best practices
- ✅ Accessibility compliance
- ✅ Performance optimizations
- ✅ Comprehensive documentation
