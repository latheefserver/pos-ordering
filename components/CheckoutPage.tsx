import { useState } from 'react';
import { useApp } from '../context/AppContext';

interface Props {
  onNavigate: (page: string) => void;
  onOrderPlaced: (orderId: string) => void;
}

export default function CheckoutPage({ onNavigate, onOrderPlaced }: Props) {
  const { cart, cartTotal, cartCount, selectedRestaurant, placeOrder, user } = useApp();
  const [step, setStep] = useState<'delivery' | 'payment' | 'review'>('delivery');
  const [loading, setLoading] = useState(false);

  const [deliveryInfo, setDeliveryInfo] = useState({
    address: '88 Parkview Dr, Apt 4B, New York, NY 10001',
    name: user?.name || '',
    phone: '(555) 123-4567',
    instructions: '',
  });

  const [paymentInfo, setPaymentInfo] = useState({
    method: 'card',
    cardNumber: '',
    expiry: '',
    cvv: '',
    name: user?.name || '',
    savedCard: 'pay-1',
  });

  const [tip, setTip] = useState(15);
  const [customTip, setCustomTip] = useState('');

  const deliveryFee = selectedRestaurant?.deliveryFee || 2.99;
  const taxRate = 0.0875;
  const tipAmount = customTip ? parseFloat(customTip) : cartTotal * (tip / 100);
  const tax = cartTotal * taxRate;
  const total = cartTotal + tax + deliveryFee + tipAmount;

  const savedCards = [
    { id: 'pay-1', type: 'visa', last4: '4242', expiry: '12/26' },
    { id: 'pay-2', type: 'mastercard', last4: '8888', expiry: '09/25' },
  ];

  const handlePlaceOrder = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 2000));
    const orderId = placeOrder({
      restaurantName: selectedRestaurant?.name,
      restaurantId: selectedRestaurant?.id,
      items: cart.map(i => ({
        name: i.name,
        quantity: i.quantity,
        price: i.price,
        modifiers: i.selectedModifiers.map(m => m.modifierName),
      })),
      subtotal: cartTotal,
      tax,
      deliveryFee,
      tip: tipAmount,
      total,
      estimatedTime: selectedRestaurant?.deliveryTime || '25-35 min',
      address: deliveryInfo.address,
    });
    setLoading(false);
    onOrderPlaced(orderId);
  };

  const steps = ['delivery', 'payment', 'review'];
  const stepIdx = steps.indexOf(step);

  return (
    <div className="min-h-screen pb-24 md:pb-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => onNavigate('cart')} className="text-white/50 hover:text-white transition-colors text-sm flex items-center gap-1">
            ← Cart
          </button>
          <h1 className="font-display text-3xl font-bold text-white">Checkout</h1>
        </div>

        {/* Step Progress */}
        <div className="flex items-center gap-0 mb-8">
          {['Delivery', 'Payment', 'Review'].map((s, i) => (
            <div key={s} className="flex items-center flex-1">
              <div className={`flex items-center gap-2 cursor-pointer ${i <= stepIdx ? 'opacity-100' : 'opacity-40'}`}
                onClick={() => i < stepIdx && setStep(steps[i] as any)}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  i < stepIdx ? 'bg-green-500 text-white' :
                  i === stepIdx ? 'bg-brand-500 text-white glow-orange' :
                  'bg-white/10 text-white/40'
                }`}>
                  {i < stepIdx ? '✓' : i + 1}
                </div>
                <span className="text-sm font-medium text-white hidden sm:block">{s}</span>
              </div>
              {i < 2 && <div className={`flex-1 h-px mx-2 transition-all ${i < stepIdx ? 'bg-green-500/50' : 'bg-white/10'}`} />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Step content */}
          <div className="lg:col-span-2 space-y-4">
            {/* Step 1: Delivery */}
            {step === 'delivery' && (
              <div className="animate-fade-in space-y-4">
                <div className="card p-5">
                  <h2 className="font-display text-xl font-bold text-white mb-4">📍 Delivery Address</h2>

                  {/* Saved addresses */}
                  <div className="space-y-2 mb-4">
                    {[
                      { id: 'addr-1', label: 'Home', address: '88 Parkview Dr, Apt 4B, New York, NY 10001' },
                      { id: 'addr-2', label: 'Work', address: '350 Fifth Ave, Suite 2100, New York, NY 10118' },
                    ].map(addr => (
                      <button
                        key={addr.id}
                        onClick={() => setDeliveryInfo(d => ({ ...d, address: addr.address }))}
                        className={`w-full text-left p-3 rounded-xl border transition-all ${
                          deliveryInfo.address === addr.address
                            ? 'border-brand-500/50 bg-brand-500/10'
                            : 'border-white/10 bg-white/5 hover:border-white/20'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                            deliveryInfo.address === addr.address ? 'border-brand-500 bg-brand-500' : 'border-white/30'
                          }`}>
                            {deliveryInfo.address === addr.address && <div className="w-2 h-2 bg-white rounded-full" />}
                          </div>
                          <span className="badge bg-brand-500/20 text-brand-400 text-xs">{addr.label}</span>
                          <span className="text-white/70 text-sm">{addr.address}</span>
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-white/40 uppercase tracking-wider mb-1.5">Full Name</label>
                      <input type="text" value={deliveryInfo.name} onChange={e => setDeliveryInfo(d => ({ ...d, name: e.target.value }))} className="input-field text-sm" placeholder="Your name" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-white/40 uppercase tracking-wider mb-1.5">Phone</label>
                      <input type="tel" value={deliveryInfo.phone} onChange={e => setDeliveryInfo(d => ({ ...d, phone: e.target.value }))} className="input-field text-sm" placeholder="(555) 000-0000" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-white/40 uppercase tracking-wider mb-1.5">Delivery Instructions</label>
                      <input type="text" value={deliveryInfo.instructions} onChange={e => setDeliveryInfo(d => ({ ...d, instructions: e.target.value }))} className="input-field text-sm" placeholder="Gate code, floor, ring bell, etc." />
                    </div>
                  </div>
                </div>

                {/* Delivery options */}
                <div className="card p-5">
                  <h2 className="font-display text-xl font-bold text-white mb-4">🚚 Delivery Options</h2>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { id: 'standard', label: 'Standard', time: selectedRestaurant?.deliveryTime || '25-35 min', fee: deliveryFee },
                      { id: 'express', label: 'Express', time: '15-20 min', fee: deliveryFee + 3.99 },
                    ].map(opt => (
                      <button key={opt.id} className="p-4 rounded-xl border border-brand-500/40 bg-brand-500/10 text-left">
                        <p className="text-brand-400 font-semibold text-sm">{opt.label}</p>
                        <p className="text-white/60 text-xs mt-1">🕐 {opt.time}</p>
                        <p className="text-white font-bold mt-2">${opt.fee.toFixed(2)}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <button onClick={() => setStep('payment')} className="btn-primary w-full">
                  Continue to Payment →
                </button>
              </div>
            )}

            {/* Step 2: Payment */}
            {step === 'payment' && (
              <div className="animate-fade-in space-y-4">
                <div className="card p-5">
                  <h2 className="font-display text-xl font-bold text-white mb-4">💳 Payment Method</h2>

                  {/* Payment method tabs */}
                  <div className="flex gap-2 mb-4">
                    {[
                      { id: 'card', label: '💳 Card' },
                      { id: 'apple', label: '🍎 Apple Pay' },
                      { id: 'google', label: '🔵 Google Pay' },
                      { id: 'cash', label: '💵 Cash' },
                    ].map(m => (
                      <button
                        key={m.id}
                        onClick={() => setPaymentInfo(p => ({ ...p, method: m.id }))}
                        className={`flex-1 py-2 px-2 rounded-lg text-xs font-semibold transition-all ${
                          paymentInfo.method === m.id ? 'bg-brand-500 text-white' : 'bg-white/5 text-white/50 hover:bg-white/10'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>

                  {paymentInfo.method === 'card' && (
                    <div className="space-y-4">
                      {/* Saved cards */}
                      <div className="space-y-2">
                        {savedCards.map(card => (
                          <button
                            key={card.id}
                            onClick={() => setPaymentInfo(p => ({ ...p, savedCard: card.id }))}
                            className={`w-full p-3 rounded-xl border transition-all flex items-center gap-3 ${
                              paymentInfo.savedCard === card.id
                                ? 'border-brand-500/50 bg-brand-500/10'
                                : 'border-white/10 bg-white/5 hover:border-white/20'
                            }`}
                          >
                            <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                              paymentInfo.savedCard === card.id ? 'border-brand-500 bg-brand-500' : 'border-white/30'
                            }`}>
                              {paymentInfo.savedCard === card.id && <div className="w-2 h-2 bg-white rounded-full" />}
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="badge bg-blue-500/20 text-blue-400 text-xs uppercase font-bold">{card.type}</span>
                              <span className="text-white/70 text-sm">•••• {card.last4}</span>
                              <span className="text-white/40 text-xs">exp {card.expiry}</span>
                            </div>
                            {card.id === 'pay-1' && <span className="ml-auto badge bg-green-500/15 text-green-400 text-xs">Default</span>}
                          </button>
                        ))}
                      </div>

                      <div className="border-t border-white/10 pt-4">
                        <p className="text-xs font-semibold text-white/40 mb-3">Or add a new card</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="sm:col-span-2">
                            <label className="block text-xs font-semibold text-white/40 uppercase tracking-wider mb-1.5">Card Number</label>
                            <input type="text" value={paymentInfo.cardNumber} onChange={e => setPaymentInfo(p => ({ ...p, cardNumber: e.target.value, savedCard: '' }))} className="input-field text-sm font-mono" placeholder="1234 5678 9012 3456" maxLength={19} />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-white/40 uppercase tracking-wider mb-1.5">Expiry</label>
                            <input type="text" value={paymentInfo.expiry} onChange={e => setPaymentInfo(p => ({ ...p, expiry: e.target.value }))} className="input-field text-sm font-mono" placeholder="MM/YY" maxLength={5} />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-white/40 uppercase tracking-wider mb-1.5">CVV</label>
                            <input type="text" value={paymentInfo.cvv} onChange={e => setPaymentInfo(p => ({ ...p, cvv: e.target.value }))} className="input-field text-sm font-mono" placeholder="•••" maxLength={4} />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {(paymentInfo.method === 'apple' || paymentInfo.method === 'google') && (
                    <div className="text-center py-8 text-white/40">
                      <div className="text-5xl mb-3">{paymentInfo.method === 'apple' ? '🍎' : '🔵'}</div>
                      <p className="font-semibold text-white/70">{paymentInfo.method === 'apple' ? 'Apple Pay' : 'Google Pay'} Ready</p>
                      <p className="text-sm mt-1">Click "Place Order" to authenticate</p>
                    </div>
                  )}

                  {paymentInfo.method === 'cash' && (
                    <div className="text-center py-8 text-white/40">
                      <div className="text-5xl mb-3">💵</div>
                      <p className="font-semibold text-white/70">Pay with cash on delivery</p>
                      <p className="text-sm mt-1">Please have exact change ready</p>
                    </div>
                  )}
                </div>

                {/* Tip */}
                <div className="card p-5">
                  <h2 className="font-display text-xl font-bold text-white mb-4">💝 Tip Your Driver</h2>
                  <div className="flex gap-2 mb-3">
                    {[10, 15, 20, 25].map(t => (
                      <button
                        key={t}
                        onClick={() => { setTip(t); setCustomTip(''); }}
                        className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                          tip === t && !customTip ? 'bg-brand-500 text-white' : 'bg-white/5 text-white/60 hover:bg-white/10'
                        }`}
                      >
                        {t}%
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-2 items-center">
                    <span className="text-white/40 text-sm">Custom:</span>
                    <input
                      type="number"
                      value={customTip}
                      onChange={e => { setCustomTip(e.target.value); setTip(0); }}
                      placeholder="Enter amount"
                      className="input-field py-2 text-sm flex-1"
                    />
                  </div>
                  <p className="text-white/40 text-xs mt-2">
                    Tip amount: ${tipAmount.toFixed(2)} {!customTip && `(${tip}% of subtotal)`}
                  </p>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep('delivery')} className="btn-secondary flex-1">← Back</button>
                  <button onClick={() => setStep('review')} className="btn-primary flex-1">Review Order →</button>
                </div>
              </div>
            )}

            {/* Step 3: Review */}
            {step === 'review' && (
              <div className="animate-fade-in space-y-4">
                <div className="card p-5">
                  <h2 className="font-display text-xl font-bold text-white mb-4">📋 Order Review</h2>

                  {/* Items */}
                  <div className="space-y-3 mb-4">
                    {cart.map(item => (
                      <div key={item.id} className="flex gap-3">
                        {item.image && <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover flex-shrink-0" />}
                        <div className="flex-1">
                          <div className="flex justify-between">
                            <span className="text-white text-sm font-medium">{item.quantity}× {item.name}</span>
                            <span className="text-brand-400 text-sm font-semibold">
                              ${((item.price + item.selectedModifiers.reduce((s, m) => s + m.price, 0)) * item.quantity).toFixed(2)}
                            </span>
                          </div>
                          {item.selectedModifiers.length > 0 && (
                            <p className="text-white/30 text-xs mt-0.5">
                              {item.selectedModifiers.map(m => m.modifierName).join(', ')}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-white/10 pt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/50">Delivery to:</span>
                      <span className="text-white/70 text-right max-w-xs">{deliveryInfo.address}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-white/50">Payment:</span>
                      <span className="text-white/70">
                        {paymentInfo.method === 'card' ? `•••• ${savedCards.find(c => c.id === paymentInfo.savedCard)?.last4 || 'New Card'}` :
                         paymentInfo.method === 'apple' ? 'Apple Pay' :
                         paymentInfo.method === 'google' ? 'Google Pay' : 'Cash on Delivery'}
                      </span>
                    </div>
                  </div>
                </div>

                {loading && (
                  <div className="card p-8 text-center animate-fade-in">
                    <div className="inline-block w-12 h-12 border-4 border-brand-500/30 border-t-brand-500 rounded-full animate-spin mb-4" />
                    <p className="text-white font-semibold">Processing your order...</p>
                    <p className="text-white/40 text-sm mt-1">Please don't close this window</p>
                  </div>
                )}

                {!loading && (
                  <div className="flex gap-3">
                    <button onClick={() => setStep('payment')} className="btn-secondary flex-1">← Back</button>
                    <button onClick={handlePlaceOrder} className="btn-primary flex-1 text-base glow-orange">
                      🎉 Place Order · ${total.toFixed(2)}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: Order summary */}
          <div className="lg:col-span-1">
            <div className="card p-5 sticky top-24">
              <h2 className="font-display text-lg font-bold text-white mb-4">Order Summary</h2>
              <div className="text-sm text-white/50 mb-1">{selectedRestaurant?.name}</div>
              <div className="text-xs text-white/30 mb-4">{cartCount} items</div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-white/60">
                  <span>Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-white/60">
                  <span>Delivery</span>
                  <span>${deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-white/60">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-white/60">
                  <span>Tip</span>
                  <span>${tipAmount.toFixed(2)}</span>
                </div>
                <div className="border-t border-white/10 pt-2 flex justify-between font-bold text-white">
                  <span>Total</span>
                  <span className="text-brand-400">${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-4 p-3 glass-light rounded-xl border border-white/5">
                <div className="flex items-center gap-2 text-xs text-white/40">
                  <span>🕐</span>
                  <span>Estimated delivery: {selectedRestaurant?.deliveryTime || '25-35 min'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
