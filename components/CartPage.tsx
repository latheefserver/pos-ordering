import { useState } from 'react';
import { useApp } from '../context/AppContext';

interface Props {
  onNavigate: (page: string) => void;
}

export default function CartPage({ onNavigate }: Props) {
  const { cart, cartTotal, cartCount, removeFromCart, updateQuantity, selectedRestaurant } = useApp();
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  const deliveryFee = selectedRestaurant?.deliveryFee || 2.99;
  const taxRate = 0.0875;
  const discount = promoApplied ? cartTotal * 0.1 : 0;
  const subtotal = cartTotal;
  const tax = (subtotal - discount) * taxRate;
  const total = subtotal - discount + tax + deliveryFee;

  const handlePromo = () => {
    if (promoCode.toLowerCase() === 'fork10' || promoCode.toLowerCase() === 'save10') {
      setPromoApplied(true);
    }
  };

  if (cartCount === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center animate-fade-in">
          <div className="text-7xl mb-6 animate-float">🛒</div>
          <h2 className="font-display text-3xl font-bold text-white mb-3">Your cart is empty</h2>
          <p className="text-white/50 mb-8">Add some delicious items to get started</p>
          <button onClick={() => onNavigate('home')} className="btn-primary">
            Browse Restaurants
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-24 md:pb-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => onNavigate('restaurant')} className="text-white/50 hover:text-white transition-colors text-sm flex items-center gap-1">
            ← Back
          </button>
          <h1 className="font-display text-3xl font-bold text-white">Your Cart</h1>
          <span className="badge bg-brand-500/20 border border-brand-500/30 text-brand-400 text-sm">{cartCount} items</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-3">
            {selectedRestaurant && (
              <div className="flex items-center gap-3 glass-light rounded-xl p-3 border border-white/5 mb-4">
                <img src={selectedRestaurant.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
                <div>
                  <p className="text-white text-sm font-semibold">{selectedRestaurant.name}</p>
                  <p className="text-white/40 text-xs">{selectedRestaurant.deliveryTime} · {selectedRestaurant.distance}</p>
                </div>
              </div>
            )}

            {cart.map((item, idx) => (
              <div key={item.id} className="card p-4 flex gap-4 animate-slide-up" style={{ animationDelay: `${idx * 0.05}s` }}>
                {item.image && (
                  <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover flex-shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-white text-sm">{item.name}</h3>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-white/30 hover:text-red-400 transition-colors flex-shrink-0 text-lg leading-none"
                    >
                      ✕
                    </button>
                  </div>

                  {/* Modifiers */}
                  {item.selectedModifiers.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1 mb-2">
                      {item.selectedModifiers.map(m => (
                        <span key={m.modifierId} className="badge bg-white/5 border border-white/10 text-white/40 text-xs">
                          {m.modifierName}{m.price > 0 && ` +$${m.price.toFixed(2)}`}
                        </span>
                      ))}
                    </div>
                  )}

                  {item.specialInstructions && (
                    <p className="text-white/30 text-xs italic mt-1">"{item.specialInstructions}"</p>
                  )}

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold flex items-center justify-center transition-all text-sm"
                      >
                        −
                      </button>
                      <span className="text-white font-semibold w-5 text-center text-sm">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold flex items-center justify-center transition-all text-sm"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-brand-400 font-bold">
                      ${((item.price + item.selectedModifiers.reduce((s, m) => s + m.price, 0)) * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))}

            {/* Promo Code */}
            <div className="card p-4">
              <p className="text-sm font-semibold text-white/70 mb-3">🏷️ Promo Code</p>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoCode}
                  onChange={e => setPromoCode(e.target.value.toUpperCase())}
                  placeholder="Enter code (try FORK10)"
                  className="input-field flex-1 py-2.5 text-sm"
                  disabled={promoApplied}
                />
                <button
                  onClick={handlePromo}
                  disabled={promoApplied || !promoCode}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    promoApplied
                      ? 'bg-green-500/20 border border-green-500/30 text-green-400'
                      : 'btn-secondary text-sm py-2.5 px-4'
                  }`}
                >
                  {promoApplied ? '✓ Applied' : 'Apply'}
                </button>
              </div>
              {promoApplied && (
                <p className="text-green-400 text-xs mt-2 animate-slide-up">🎉 10% discount applied!</p>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="card p-5 sticky top-24">
              <h2 className="font-display text-lg font-bold text-white mb-4">Order Summary</h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-white/60">
                  <span>Subtotal ({cartCount} items)</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-400 animate-slide-up">
                    <span>Promo discount (10%)</span>
                    <span>−${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-white/60">
                  <span>Delivery fee</span>
                  <span>${deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-white/60">
                  <span>Tax (8.75%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="border-t border-white/10 pt-3 flex justify-between font-bold text-white text-base">
                  <span>Total</span>
                  <span className="text-brand-400">${total.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={() => onNavigate('checkout')}
                className="btn-primary w-full mt-5 flex items-center justify-center gap-2"
              >
                Proceed to Checkout →
              </button>

              {/* Trust signals */}
              <div className="mt-4 space-y-2">
                {[
                  { icon: '🔒', text: 'Secure 256-bit SSL payment' },
                  { icon: '🔄', text: 'Easy refund policy' },
                  { icon: '⭐', text: 'Satisfaction guaranteed' },
                ].map(s => (
                  <div key={s.text} className="flex items-center gap-2 text-xs text-white/30">
                    <span>{s.icon}</span>
                    <span>{s.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
