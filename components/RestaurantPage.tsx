import { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { menus } from '../data/staticData';
import ItemModal from './ItemModal';
import ComboModal from './ComboModal';

interface Props {
  onNavigate: (page: string) => void;
}

export default function RestaurantPage({ onNavigate }: Props) {
  const { selectedRestaurant, cart, cartTotal, cartCount } = useApp();
  const [activeCategory, setActiveCategory] = useState('');
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [selectedCombo, setSelectedCombo] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'menu' | 'combos' | 'info'>('menu');
  const categoryRefs = useRef<Record<string, HTMLDivElement | null>>({});

  if (!selectedRestaurant) {
    onNavigate('home');
    return null;
  }

  const menuData = menus[selectedRestaurant.id as keyof typeof menus];
  if (!menuData) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white/50">
        <div className="text-center">
          <div className="text-5xl mb-4">🚧</div>
          <p>Menu coming soon!</p>
          <button onClick={() => onNavigate('home')} className="btn-secondary mt-4 text-sm py-2 px-4">← Back</button>
        </div>
      </div>
    );
  }

  const scrollToCategory = (catId: string) => {
    setActiveCategory(catId);
    const el = categoryRefs.current[catId];
    if (el) {
      const offset = 160;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen">
      {/* Restaurant Hero Banner */}
      <div className="relative h-56 sm:h-72 overflow-hidden">
        <img
          src={selectedRestaurant.banner}
          alt={selectedRestaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="max-w-7xl mx-auto flex items-end justify-between gap-4">
            <div>
              <button
                onClick={() => onNavigate('home')}
                className="text-white/60 hover:text-white text-sm mb-3 flex items-center gap-1 transition-colors"
              >
                ← Back to restaurants
              </button>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">{selectedRestaurant.name}</h1>
              <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-white/60">
                <span>⭐ {selectedRestaurant.rating} ({selectedRestaurant.reviewCount.toLocaleString()} reviews)</span>
                <span>📍 {selectedRestaurant.distance}</span>
                <span>🕐 {selectedRestaurant.deliveryTime}</span>
                <span className={selectedRestaurant.isOpen ? 'text-green-400' : 'text-red-400'}>
                  {selectedRestaurant.isOpen ? '🟢 Open Now' : '🔴 Closed'}
                </span>
              </div>
            </div>
            {selectedRestaurant.promoTag && (
              <div className="hidden sm:block">
                <div className="badge bg-brand-500 text-white text-sm font-semibold py-2 px-4">
                  🎉 {selectedRestaurant.promoTag}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tabs */}
        <div className="flex gap-1 my-4 glass rounded-xl p-1 w-fit">
          {(['menu', 'combos', 'info'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold capitalize transition-all duration-200 ${
                activeTab === tab ? 'bg-brand-500 text-white' : 'text-white/50 hover:text-white'
              }`}
            >
              {tab === 'menu' ? '📋 Menu' : tab === 'combos' ? '🎁 Combos' : 'ℹ️ Info'}
            </button>
          ))}
        </div>

        {activeTab === 'info' && (
          <div className="card p-6 mb-6 animate-fade-in">
            <h2 className="font-display text-xl font-bold text-white mb-4">About {selectedRestaurant.name}</h2>
            <p className="text-white/60 leading-relaxed mb-6">{selectedRestaurant.description}</p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: '📍', label: 'Address', value: selectedRestaurant.address },
                { icon: '📞', label: 'Phone', value: selectedRestaurant.phone },
                { icon: '🕐', label: 'Hours', value: selectedRestaurant.hours },
                { icon: '🚚', label: 'Delivery Fee', value: `$${selectedRestaurant.deliveryFee}` },
                { icon: '💳', label: 'Min Order', value: `$${selectedRestaurant.minOrder}` },
                { icon: '🍽️', label: 'Cuisine', value: selectedRestaurant.cuisine },
              ].map(item => (
                <div key={item.label} className="glass-light rounded-xl p-3">
                  <div className="text-white/40 text-xs mb-1">{item.icon} {item.label}</div>
                  <div className="text-white text-sm font-medium">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'combos' && (
          <div className="animate-fade-in pb-24">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {(menuData.combos || []).map(combo => (
                <div
                  key={combo.id}
                  className="card cursor-pointer group"
                  onClick={() => setSelectedCombo(combo)}
                >
                  <div className="relative h-40 overflow-hidden">
                    <img src={combo.image} alt={combo.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-950 to-transparent" />
                    {combo.popular && <span className="absolute top-3 left-3 badge bg-brand-500 text-white text-xs">🔥 Popular</span>}
                    <div className="absolute top-3 right-3 badge bg-green-500/90 text-white text-xs font-bold">
                      Save ${combo.savings.toFixed(2)}
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-display font-bold text-white">{combo.name}</h3>
                    <p className="text-white/50 text-sm mt-1 mb-3">{combo.description}</p>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {combo.includes.map(item => (
                        <span key={item} className="badge bg-white/5 border border-white/10 text-white/40 text-xs">{item}</span>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xl font-bold text-brand-400">${combo.comboPrice.toFixed(2)}</span>
                      <span className="text-white/30 line-through text-sm">${combo.originalPrice.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'menu' && (
          <div className="flex gap-8 animate-fade-in">
            {/* Category sidebar - desktop */}
            <div className="hidden lg:block w-48 flex-shrink-0">
              <div className="sticky top-24 glass rounded-2xl p-3 border border-white/5">
                <p className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-2 px-2">Menu</p>
                {menuData.categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => scrollToCategory(cat.id)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-sm transition-all duration-200 mb-1 ${
                      activeCategory === cat.id
                        ? 'bg-brand-500/20 text-brand-400 font-semibold'
                        : 'text-white/60 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span className="mr-2">{cat.icon}</span>
                    {cat.name}
                    <span className="text-white/30 text-xs ml-1">({cat.items.length})</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Menu content */}
            <div className="flex-1 min-w-0">
              {/* Mobile category scroll */}
              <div className="lg:hidden flex gap-2 overflow-x-auto pb-2 mb-4">
                {menuData.categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => scrollToCategory(cat.id)}
                    className={`flex-shrink-0 flex items-center gap-1 px-3 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                      activeCategory === cat.id
                        ? 'bg-brand-500 text-white'
                        : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'
                    }`}
                  >
                    <span>{cat.icon}</span>
                    <span>{cat.name}</span>
                  </button>
                ))}
              </div>

              {/* Categories */}
              {menuData.categories.map(cat => (
                <div
                  key={cat.id}
                  ref={el => { categoryRefs.current[cat.id] = el; }}
                  className="mb-10"
                >
                  <h2 className="section-title flex items-center gap-2 mb-4">
                    <span>{cat.icon}</span>
                    {cat.name}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {cat.items.map(item => (
                      <div
                        key={item.id}
                        className="card flex gap-4 p-4 cursor-pointer group"
                        onClick={() => setSelectedItem(item)}
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start gap-2 mb-1">
                            <h3 className="font-semibold text-white text-sm group-hover:text-brand-400 transition-colors flex-1">{item.name}</h3>
                            {item.popular && <span className="text-xs">🔥</span>}
                          </div>
                          <p className="text-white/40 text-xs leading-relaxed mb-2 line-clamp-2">{item.description}</p>
                          <div className="flex items-center gap-2">
                            <span className="text-brand-400 font-bold">${item.price.toFixed(2)}</span>
                            {item.calories && <span className="text-white/30 text-xs">{item.calories} cal</span>}
                          </div>
                        </div>
                        <div className="relative flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 bg-black/40">
                            <span className="text-white text-xl">+</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              <div className="pb-32 md:pb-8" />
            </div>
          </div>
        )}
      </div>

      {/* Sticky Cart Bar */}
      {cartCount > 0 && (
        <div className="fixed bottom-16 md:bottom-4 left-0 right-0 z-40 px-4">
          <div className="max-w-lg mx-auto">
            <button
              onClick={() => onNavigate('cart')}
              className="w-full flex items-center justify-between glass border border-brand-500/30 bg-brand-500/20 hover:bg-brand-500/30 rounded-2xl px-5 py-4 transition-all duration-200 group shadow-glow"
            >
              <div className="flex items-center gap-3">
                <span className="bg-brand-500 text-white w-7 h-7 rounded-lg flex items-center justify-center text-sm font-bold">{cartCount}</span>
                <span className="text-white font-semibold">View Cart</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-brand-300 font-bold">${cartTotal.toFixed(2)}</span>
                <span className="text-white/60 group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* Modals */}
      {selectedItem && <ItemModal item={selectedItem} onClose={() => setSelectedItem(null)} />}
      {selectedCombo && <ComboModal combo={selectedCombo} onClose={() => setSelectedCombo(null)} />}
    </div>
  );
}
