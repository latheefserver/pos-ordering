import { useState } from 'react';
import { useApp } from '../context/AppContext';

interface NavProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navigation({ currentPage, onNavigate }: NavProps) {
  const { user, cartCount, logout, selectedRestaurant } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Restaurants', icon: '🏪' },
    { id: 'orders', label: 'Orders', icon: '📋' },
    { id: 'profile', label: 'Profile', icon: '👤' },
  ];

  return (
    <>
      {/* Desktop Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <span className="text-2xl">🍽️</span>
              <span className="font-display text-xl font-bold gradient-text hidden sm:block">TRAY</span>
            </button>

            {/* Breadcrumb */}
            {selectedRestaurant && currentPage !== 'home' && (
              <div className="hidden md:flex items-center gap-2 text-sm text-white/50">
                <button onClick={() => onNavigate('home')} className="hover:text-white/80 transition-colors">
                  Restaurants
                </button>
                <span>›</span>
                <span className="text-white/70">{selectedRestaurant.name}</span>
                {currentPage === 'cart' && (
                  <>
                    <span>›</span>
                    <span className="text-brand-400">Cart</span>
                  </>
                )}
                {currentPage === 'checkout' && (
                  <>
                    <span>›</span>
                    <span className="text-brand-400">Checkout</span>
                  </>
                )}
              </div>
            )}

            {/* Right side */}
            <div className="flex items-center gap-2">
              {/* Desktop nav links */}
              <div className="hidden md:flex items-center gap-1 mr-2">
                {navItems.map(item => (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      currentPage === item.id
                        ? 'bg-brand-500/20 text-brand-400'
                        : 'text-white/60 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>

              {/* Cart button */}
              {currentPage !== 'cart' && currentPage !== 'checkout' && (
                <button
                  onClick={() => onNavigate('cart')}
                  className="relative flex items-center gap-1.5 px-3 py-2 rounded-xl bg-brand-500/10 border border-brand-500/20 hover:bg-brand-500/20 transition-all duration-200"
                >
                  <span className="text-lg">🛒</span>
                  <span className="text-white text-sm font-medium hidden sm:block">Cart</span>
                  {cartCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-brand-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold animate-scale-in">
                      {cartCount}
                    </span>
                  )}
                </button>
              )}

              {/* User avatar */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-sm font-bold text-white hover:from-brand-400 hover:to-brand-600 transition-all duration-200"
              >
                {user?.avatar || user?.name?.substring(0, 2).toUpperCase() || 'U'}
              </button>

              {/* Dropdown */}
              {menuOpen && (
                <div className="absolute top-16 right-4 glass rounded-xl border border-white/10 p-2 min-w-[180px] animate-slide-up shadow-2xl">
                  <div className="px-3 py-2 border-b border-white/10 mb-1">
                    <div className="text-sm font-semibold text-white">{user?.name}</div>
                    <div className="text-xs text-white/50">{user?.email}</div>
                  </div>
                  <button
                    onClick={() => { onNavigate('profile'); setMenuOpen(false); }}
                    className="w-full text-left px-3 py-2 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                  >
                    👤 My Profile
                  </button>
                  <button
                    onClick={() => { onNavigate('orders'); setMenuOpen(false); }}
                    className="w-full text-left px-3 py-2 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                  >
                    📋 My Orders
                  </button>
                  <button
                    onClick={() => { logout(); setMenuOpen(false); }}
                    className="w-full text-left px-3 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors mt-1 border-t border-white/10"
                  >
                    🚪 Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden mobile-bottom-nav glass border-t border-white/5">
        <div className="flex items-center justify-around py-2 px-4">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center gap-1 px-4 py-1 rounded-lg transition-all duration-200 ${
                currentPage === item.id ? 'text-brand-400' : 'text-white/50'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ))}
          <button
            onClick={() => onNavigate('cart')}
            className={`flex flex-col items-center gap-1 px-4 py-1 rounded-lg transition-all duration-200 relative ${
              currentPage === 'cart' ? 'text-brand-400' : 'text-white/50'
            }`}
          >
            <span className="text-xl">🛒</span>
            <span className="text-xs font-medium">Cart</span>
            {cartCount > 0 && (
              <span className="absolute top-0 right-2 bg-brand-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Click outside to close menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} />
      )}
    </>
  );
}
