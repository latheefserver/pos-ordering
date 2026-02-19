import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import Navigation from './Navigation';
import RestaurantPage from './RestaurantPage';
import CartPage from './CartPage';
import CheckoutPage from './CheckoutPage';
import OrderConfirmationPage from './OrderConfirmationPage';
import OrdersPage from './OrdersPage';
import ProfilePage from './ProfilePage';
import { restaurants } from '../data/staticData';

export default function HomePage() {
  const { selectRestaurant, selectedRestaurant } = useApp();
  const [currentPage, setCurrentPage] = useState('home');
  const [search, setSearch] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState('All');
  const [confirmedOrderId, setConfirmedOrderId] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  const cuisines = ['All', 'American', 'Japanese', 'Italian', 'Indian', 'Mexican', 'Vegan'];

  const filtered = useMemo(() => {
    let results = restaurants;
    if (search) {
      const q = search.toLowerCase();
      results = results.filter(r =>
        r.name.toLowerCase().includes(q) ||
        r.cuisine.toLowerCase().includes(q) ||
        r.tags.some(t => t.toLowerCase().includes(q))
      );
    }
    if (selectedCuisine !== 'All') {
      results = results.filter(r => r.tags.includes(selectedCuisine) || r.cuisine.includes(selectedCuisine));
    }
    if (sortBy === 'rating') results = [...results].sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'delivery') results = [...results].sort((a, b) => a.deliveryFee - b.deliveryFee);
    else if (sortBy === 'featured') results = [...results].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    return results;
  }, [search, selectedCuisine, sortBy]);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    if (page === 'home') {
      selectRestaurant(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectRestaurant = (restaurant: any) => {
    selectRestaurant(restaurant);
    setCurrentPage('restaurant');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOrderPlaced = (orderId: string) => {
    setConfirmedOrderId(orderId);
    setCurrentPage('confirmation');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'restaurant': return <RestaurantPage onNavigate={handleNavigate} />;
      case 'cart': return <CartPage onNavigate={handleNavigate} />;
      case 'checkout': return <CheckoutPage onNavigate={handleNavigate} onOrderPlaced={handleOrderPlaced} />;
      case 'confirmation': return <OrderConfirmationPage orderId={confirmedOrderId} onNavigate={handleNavigate} />;
      case 'orders': return <OrdersPage onNavigate={handleNavigate} />;
      case 'profile': return <ProfilePage onNavigate={handleNavigate} />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-dark-950">
      <Navigation currentPage={currentPage} onNavigate={handleNavigate} />

      {currentPage !== 'home' ? (
        <div className="pt-16">
          {renderPage()}
        </div>
      ) : (
        <>
          {/* Hero Section */}
          <div className="relative pt-16 overflow-hidden">
            <div className="absolute inset-0">
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80"
                alt="Restaurant"
                className="w-full h-full object-cover opacity-15"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-dark-950/60 via-dark-950/80 to-dark-950" />
            </div>
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 badge bg-brand-500/15 border border-brand-500/25 text-brand-300 mb-4">
                  <span className="w-2 h-2 bg-brand-400 rounded-full animate-pulse" />
                  <span>50+ restaurants delivering now</span>
                </div>
                <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
                  Crave it. <span className="gradient-text">Order it.</span>
                  <br />Love it.
                </h1>
                <p className="text-white/50 text-lg mb-8 leading-relaxed">
                  Premium dining experiences delivered to your door. From Michelin-starred chefs to beloved local spots.
                </p>

                {/* Search bar */}
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 text-xl">🔍</div>
                  <input
                    type="text"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Search restaurants, cuisines, dishes..."
                    className="w-full input-field pl-12 pr-32 py-4 text-base rounded-2xl"
                  />
                  <button className="absolute right-2 top-1/2 -translate-y-1/2 btn-primary py-2.5 px-6 rounded-xl text-sm">
                    Search
                  </button>
                </div>

                {/* Quick stats */}
                <div className="flex flex-wrap gap-6 mt-8">
                  {[
                    { value: '4.9', label: 'Avg Rating' },
                    { value: '25min', label: 'Avg Delivery' },
                    { value: '50+', label: 'Restaurants' },
                  ].map(s => (
                    <div key={s.label}>
                      <div className="text-2xl font-bold font-display gradient-text">{s.value}</div>
                      <div className="text-xs text-white/40 font-medium">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 md:pb-8">
            {/* Cuisine Filter & Sort */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-8">
              <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
                {cuisines.map(cuisine => (
                  <button
                    key={cuisine}
                    onClick={() => setSelectedCuisine(cuisine)}
                    className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                      selectedCuisine === cuisine
                        ? 'bg-brand-500 text-white'
                        : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white border border-white/10'
                    }`}
                  >
                    {cuisine}
                  </button>
                ))}
              </div>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="input-field py-2 text-sm w-auto pr-8 flex-shrink-0"
              >
                <option value="featured">Featured</option>
                <option value="rating">Top Rated</option>
                <option value="delivery">Lowest Delivery Fee</option>
              </select>
            </div>

            {/* Featured banner */}
            {selectedCuisine === 'All' && !search && (
              <div className="relative rounded-2xl overflow-hidden mb-8 h-48 group cursor-pointer"
                onClick={() => handleSelectRestaurant(restaurants[0])}
              >
                <img
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80"
                  alt="Featured"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-dark-950/90 via-dark-950/50 to-transparent" />
                <div className="absolute inset-0 p-6 flex flex-col justify-center max-w-sm">
                  <div className="badge bg-brand-500 text-white w-fit mb-2 text-xs">⭐ Featured Pick</div>
                  <h2 className="font-display text-2xl font-bold text-white mb-1">{restaurants[0].name}</h2>
                  <p className="text-white/70 text-sm mb-3">{restaurants[0].description?.substring(0, 80)}...</p>
                  <div className="flex gap-3 text-sm text-white/60">
                    <span>⭐ {restaurants[0].rating}</span>
                    <span>🕐 {restaurants[0].deliveryTime}</span>
                    <span className="text-brand-400 font-semibold">{restaurants[0].promoTag}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Results count */}
            <div className="text-white/40 text-sm mb-4">
              {filtered.length} restaurant{filtered.length !== 1 ? 's' : ''} found
              {search && <span> for "{search}"</span>}
            </div>

            {/* Restaurant Grid */}
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🍽️</div>
                <h3 className="text-xl font-semibold text-white/70 mb-2">No restaurants found</h3>
                <p className="text-white/40 text-sm">Try a different search term or cuisine</p>
                <button onClick={() => { setSearch(''); setSelectedCuisine('All'); }} className="btn-secondary mt-4 text-sm py-2">
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filtered.map((r, idx) => (
                  <div
                    key={r.id}
                    className={`card cursor-pointer group ${!r.isOpen ? 'opacity-60' : ''}`}
                    onClick={() => r.isOpen && handleSelectRestaurant(r)}
                    style={{ animationDelay: `${idx * 0.05}s` }}
                  >
                    {/* Image */}
                    <div className="relative h-44 overflow-hidden">
                      <img
                        src={r.image}
                        alt={r.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-transparent to-transparent" />

                      {/* Badges */}
                      <div className="absolute top-3 left-3 flex gap-2">
                        {r.featured && (
                          <span className="badge bg-brand-500 text-white text-xs">⭐ Featured</span>
                        )}
                        {!r.isOpen && (
                          <span className="badge bg-dark-800/90 text-white/60 border border-white/10 text-xs">Closed</span>
                        )}
                      </div>

                      {r.promoTag && r.isOpen && (
                        <div className="absolute top-3 right-3">
                          <span className="badge bg-green-500/90 text-white text-xs font-semibold">🎉 {r.promoTag}</span>
                        </div>
                      )}

                      {/* Rating */}
                      <div className="absolute bottom-3 left-3 flex items-center gap-1 glass-light rounded-lg px-2 py-1">
                        <span className="text-yellow-400">⭐</span>
                        <span className="text-white text-sm font-bold">{r.rating}</span>
                        <span className="text-white/40 text-xs">({r.reviewCount.toLocaleString()})</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-display font-bold text-white text-lg group-hover:text-brand-400 transition-colors">
                            {r.name}
                          </h3>
                          <p className="text-white/50 text-sm">{r.cuisine}</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1 mb-3">
                        {r.tags.map(tag => (
                          <span key={tag} className="badge bg-white/5 text-white/40 border border-white/10 text-xs">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-3 text-xs text-white/50 pt-3 border-t border-white/5">
                        <span>🕐 {r.deliveryTime}</span>
                        <span>📍 {r.distance}</span>
                        <span>{r.deliveryFee === 0 ? '🎉 Free delivery' : `$${r.deliveryFee.toFixed(2)} delivery`}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
