import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';

interface Props {
  orderId: string;
  onNavigate: (page: string) => void;
}

const statusSteps = [
  { key: 'placed', label: 'Order Placed', icon: '📝', description: 'We received your order' },
  { key: 'confirmed', label: 'Confirmed', icon: '✅', description: 'Restaurant confirmed your order' },
  { key: 'preparing', label: 'Preparing', icon: '👨‍🍳', description: 'Your food is being prepared' },
  { key: 'ready', label: 'Out for Delivery', icon: '🛵', description: 'Driver is on the way' },
  { key: 'delivered', label: 'Delivered', icon: '🎉', description: 'Enjoy your meal!' },
];

export default function OrderConfirmationPage({ orderId, onNavigate }: Props) {
  const { activeOrders } = useApp();
  const [currentStatusIdx, setCurrentStatusIdx] = useState(2); // 'preparing'
  const [showConfetti, setShowConfetti] = useState(true);

  // Simulate order progress
  useEffect(() => {
    const timer1 = setTimeout(() => setCurrentStatusIdx(3), 8000);
    const timer2 = setTimeout(() => setCurrentStatusIdx(4), 20000);
    const timer3 = setTimeout(() => setShowConfetti(false), 3000);
    return () => { clearTimeout(timer1); clearTimeout(timer2); clearTimeout(timer3); };
  }, []);

  const order = activeOrders[0]; // Most recently placed

  const estimatedTime = '25-35 min';
  const driverName = 'Marcus T.';
  const driverRating = '4.9';

  return (
    <div className="min-h-screen pb-24 md:pb-8 relative overflow-hidden">
      {/* Confetti animation */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 50}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${1 + Math.random()}s`,
                fontSize: '24px',
              }}
            >
              {['🎉', '🎊', '⭐', '🍔', '🎈'][Math.floor(Math.random() * 5)]}
            </div>
          ))}
        </div>
      )}

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Success header */}
        <div className="text-center mb-10 animate-slide-up">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-500/20 border-2 border-green-500/40 rounded-full mb-4 glow-orange">
            <span className="text-4xl">🎉</span>
          </div>
          <h1 className="font-display text-4xl font-bold text-white mb-2">Order Placed!</h1>
          <p className="text-white/60">Your delicious meal is on its way</p>
          <div className="inline-flex items-center gap-2 glass-light rounded-full px-4 py-2 mt-3 border border-white/10">
            <span className="text-white/50 text-sm">Order ID:</span>
            <span className="font-mono text-brand-400 font-semibold text-sm">{orderId}</span>
          </div>
        </div>

        {/* ETA Card */}
        <div className="relative rounded-2xl overflow-hidden mb-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="absolute inset-0">
            <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80" alt="" className="w-full h-full object-cover opacity-20" />
            <div className="absolute inset-0 bg-gradient-to-r from-dark-900 to-dark-900/90" />
          </div>
          <div className="relative p-6 flex items-center justify-between gap-4">
            <div>
              <p className="text-white/50 text-sm mb-1">Estimated Delivery</p>
              <p className="font-display text-4xl font-bold gradient-text">{estimatedTime}</p>
              <p className="text-white/40 text-sm mt-1">📍 88 Parkview Dr, Apt 4B</p>
            </div>
            <div className="text-right">
              <div className="inline-flex items-center gap-2 bg-brand-500/20 border border-brand-500/30 rounded-xl px-4 py-3">
                <div className="w-10 h-10 bg-brand-500 rounded-full flex items-center justify-center font-bold text-white text-sm">MT</div>
                <div>
                  <p className="text-white font-semibold text-sm">{driverName}</p>
                  <p className="text-brand-400 text-xs">⭐ {driverRating} Driver</p>
                </div>
              </div>
              <div className="flex gap-2 mt-2 justify-end">
                <button className="badge bg-white/10 text-white/60 hover:bg-white/20 transition-colors cursor-pointer">📞 Call</button>
                <button className="badge bg-white/10 text-white/60 hover:bg-white/20 transition-colors cursor-pointer">💬 Text</button>
              </div>
            </div>
          </div>
        </div>

        {/* Order Status Tracker */}
        <div className="card p-6 mb-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <h2 className="font-display text-xl font-bold text-white mb-6">Order Tracking</h2>

          <div className="relative">
            {/* Progress line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-white/10" />
            <div
              className="absolute left-6 top-0 w-px bg-gradient-to-b from-brand-500 to-brand-400 transition-all duration-1000"
              style={{ height: `${(currentStatusIdx / (statusSteps.length - 1)) * 100}%` }}
            />

            <div className="space-y-6">
              {statusSteps.map((step, idx) => {
                const isDone = idx <= currentStatusIdx;
                const isCurrent = idx === currentStatusIdx;
                return (
                  <div key={step.key} className="flex gap-4 relative">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 border-2 transition-all duration-500 z-10 ${
                      isDone
                        ? 'border-brand-500 bg-brand-500/20 text-white'
                        : 'border-white/20 bg-dark-900 text-white/30'
                    } ${isCurrent ? 'animate-pulse-slow' : ''}`}>
                      <span className="text-xl">{step.icon}</span>
                    </div>
                    <div className="flex-1 pt-1">
                      <div className="flex items-center gap-2">
                        <p className={`font-semibold text-sm ${isDone ? 'text-white' : 'text-white/30'}`}>{step.label}</p>
                        {isCurrent && (
                          <span className="badge bg-brand-500/20 border border-brand-500/30 text-brand-400 text-xs">Current</span>
                        )}
                        {isDone && !isCurrent && (
                          <span className="text-green-400 text-xs">✓</span>
                        )}
                      </div>
                      <p className={`text-xs mt-0.5 ${isDone ? 'text-white/50' : 'text-white/20'}`}>{step.description}</p>
                      {isCurrent && (
                        <div className="flex gap-1 mt-2">
                          {[...Array(3)].map((_, i) => (
                            <div
                              key={i}
                              className="w-1.5 h-1.5 bg-brand-400 rounded-full animate-bounce"
                              style={{ animationDelay: `${i * 0.2}s` }}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                    {isDone && idx > 0 && (
                      <div className="text-white/30 text-xs self-start mt-1">
                        {new Date(Date.now() - (statusSteps.length - 1 - idx) * 120000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Map placeholder */}
        <div className="card overflow-hidden mb-6 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <div className="relative h-48 bg-gradient-to-br from-blue-900/30 to-dark-900">
            <div className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 24px, rgba(255,255,255,0.1) 24px, rgba(255,255,255,0.1) 25px), repeating-linear-gradient(90deg, transparent, transparent 24px, rgba(255,255,255,0.1) 24px, rgba(255,255,255,0.1) 25px)',
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-5xl mb-2 animate-float">🛵</div>
                <p className="text-white/50 text-sm">Live tracking available in app</p>
              </div>
            </div>
            {/* Fake map markers */}
            <div className="absolute top-1/3 left-1/4 text-2xl animate-pulse">📍</div>
            <div className="absolute bottom-1/3 right-1/3 text-2xl">🏠</div>
          </div>
          <div className="p-4 flex items-center justify-between">
            <div className="text-sm text-white/60">
              <span>🛵 {driverName} is on the way</span>
            </div>
            <button className="badge bg-brand-500/20 border border-brand-500/30 text-brand-400 text-xs hover:bg-brand-500/30 transition-colors cursor-pointer">
              Open Maps
            </button>
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-3 animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <button
            onClick={() => onNavigate('orders')}
            className="btn-secondary flex items-center justify-center gap-2 py-3"
          >
            📋 View All Orders
          </button>
          <button
            onClick={() => onNavigate('home')}
            className="btn-primary flex items-center justify-center gap-2 py-3"
          >
            🍽️ Order Again
          </button>
        </div>
      </div>
    </div>
  );
}
