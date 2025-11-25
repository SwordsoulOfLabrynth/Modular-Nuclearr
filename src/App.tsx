import { useState, useEffect, Suspense } from 'react';
import { AdminDashboard } from './components/AdminDashboard';
import { UserDashboard } from './components/UserDashboard';
import { LoginPage } from './components/LoginPage';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LoadingSpinner } from './components/LoadingSpinner';
import ChatBot from './components/ChatBot';
import { Zap, Shield, LogOut, Settings, Bell } from 'lucide-react';
import { Toaster } from 'sonner';
import { getStorageItem, setStorageItem, removeStorageItem } from './utils/storage';
import { logError } from './utils/errorHandler';

export type UserRole = 'admin' | 'user' | null;

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  company?: string;
}

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [notifications, setNotifications] = useState(3);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    // Check for stored session
    try {
      const storedUser = getStorageItem<User>('user');
      if (storedUser) {
        setCurrentUser(storedUser);
      }
    } catch (error) {
      logError(error, 'App initialization');
      // Clear corrupted data
      removeStorageItem('user');
    }
  }, []);

  const handleLogin = (user: User) => {
    try {
      setCurrentUser(user);
      setStorageItem('user', user);
    } catch (error) {
      logError(error, 'User login');
    }
  };

  const handleLogout = () => {
    try {
      setCurrentUser(null);
      removeStorageItem('user');
    } catch (error) {
      logError(error, 'User logout');
    }
  };

  if (!currentUser) {
    return (
      <ErrorBoundary>
        <LoginPage onLogin={handleLogin} />
        <Toaster position="top-right" richColors />
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      {/* Header */}
      <header className="bg-black/30 backdrop-blur-sm border-b border-blue-500/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-blue-500/20 p-2 rounded-lg">
                <Zap className="w-8 h-8 text-blue-400" />
              </div>
              <div>
                <h1 className="text-white">SMR Energy Network</h1>
                <p className="text-blue-300 text-sm">Small Modular Nuclear Reactor System</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              {/* User Info */}
              <div className="hidden md:flex items-center gap-2 bg-black/40 px-4 py-2 rounded-lg">
                <div className={`w-2 h-2 rounded-full ${currentUser.role === 'admin' ? 'bg-purple-400' : 'bg-blue-400'}`} />
                <div className="text-right">
                  <p className="text-white text-sm">{currentUser.name}</p>
                  <p className="text-blue-300 text-xs capitalize">{currentUser.role} Access</p>
                </div>
              </div>

              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-2 rounded-lg bg-black/40 text-blue-300 hover:bg-blue-500/20 transition-all"
                >
                  <Bell className="w-5 h-5" />
                  {notifications > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {notifications}
                    </span>
                  )}
                </button>
                
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-slate-900 border border-blue-500/20 rounded-lg shadow-xl">
                    <div className="p-4 border-b border-blue-500/20">
                      <h3 className="text-white">Notifications</h3>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      <div className="p-4 border-b border-blue-500/10 hover:bg-blue-500/10 cursor-pointer">
                        <p className="text-white text-sm">New electricity available at $0.08/kWh</p>
                        <p className="text-blue-400 text-xs mt-1">2 minutes ago</p>
                      </div>
                      <div className="p-4 border-b border-blue-500/10 hover:bg-blue-500/10 cursor-pointer">
                        <p className="text-white text-sm">Your purchase order #1247 completed</p>
                        <p className="text-blue-400 text-xs mt-1">1 hour ago</p>
                      </div>
                      <div className="p-4 hover:bg-blue-500/10 cursor-pointer">
                        <p className="text-white text-sm">System maintenance scheduled: Nov 30</p>
                        <p className="text-blue-400 text-xs mt-1">3 hours ago</p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setNotifications(0);
                        setShowNotifications(false);
                      }}
                      className="w-full p-3 text-center text-blue-400 hover:bg-blue-500/10 text-sm"
                    >
                      Mark all as read
                    </button>
                  </div>
                )}
              </div>

              {/* Settings */}
              <button className="p-2 rounded-lg bg-black/40 text-blue-300 hover:bg-blue-500/20 transition-all">
                <Settings className="w-5 h-5" />
              </button>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/20 text-red-300 hover:bg-red-500/30 transition-all"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentUser.role === 'admin' ? <AdminDashboard /> : <UserDashboard user={currentUser} />}
      </main>

      {/* Footer */}
      <footer className="bg-black/30 backdrop-blur-sm border-t border-blue-500/20 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-blue-300 text-sm">
              © 2025 SMR Energy Network. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-blue-400 text-sm">
              <a href="#" className="hover:text-blue-300">Privacy Policy</a>
              <a href="#" className="hover:text-blue-300">Terms of Service</a>
              <a href="#" className="hover:text-blue-300">Support</a>
            </div>
          </div>
        </div>
      </footer>

        <Toaster position="top-right" richColors />
        {currentUser && (
          <ChatBot 
            userRole={currentUser.role} 
            userName={currentUser.name} 
          />
        )} {/* Temporarily always showing for testing */}
      </div>
    </ErrorBoundary>
  );
}
