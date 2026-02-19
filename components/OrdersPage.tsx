import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { orders as staticOrders } from '../data/staticData';

interface Props {
  onNavigate: (page: string) => void;
}

const statusConfig: Record<string, { label: string; color: string; icon: string }> = {
  placed: { label: 'Placed', color: 'text-blue-400', icon: '📝' },
  confirmed: { label: 'Confirmed', color: 'text-blue-400', icon: '✅' },
  preparing: { label: 'Preparing', color: 'text-yellow-400', icon: '👨‍🍳' },
  ready: { label: 'Out for Delivery', color: 'text-orange-400', icon: '🛵' },
  delivered: { label: 'Delivered', color: 'text-green-400', icon: '✅' },
  cancelled: { label: 'Cancelled', color: 'text-red-400', icon: '❌' },
};

export default function OrdersPage({ onNavigate }: Props) {
  const { activeOrders } = useApp();
  const [activeTab, setActiveTab] = useState<'active' | 'past'>('active');
  const [selectedOrder, setSelectedOrder] = useState<any>(null);

  const allActiveOrders = [...activeOrders];
  const pastOrders = staticOrders.filter(o => o.status === 'delivered');
  const liveOrders = staticOrders.filter(o => o.status === 'preparing');

  const activeList = [...allActiveOrders, ...liveOrders];
  const pastList = [...pastOrders];

  const displayOrders = activeTab === 'active' ? activeList : pastList;

  return (
    <div className="min-h-screen pb-24 md:pb-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <h1 className="font-display text-3xl font-bold text-white mb-6">My Orders</h1>

        {/* Tabs */}
        <div className="flex gap-1 glass rounded-xl p-1 w-fit mb-6">
          <button
            onClick={() => setActiveTab('active')}
            className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeTab === 'active' ? 'bg-brand-500 text-white' : 'text-white/50 hover:text-white'
            }`}
          >
            🔴 Active ({activeList.length})
          </button>
          <button
            onClick={() => setActiveTab('past')}
            className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeTab === 'past' ? 'bg-brand-500 text-white' : 'text-white/50 hover:text-white'
            }`}
          >
            📋 Past ({pastList.length})
          </button>
        </div>

        {displayOrders.length === 0 ? (
          <div className="text-center py-20 animate-fade-in">
            <div className="text-6xl mb-4">{activeTab === 'active' ? '🛵' : '📋'}</div>
            <h3 className="text-xl font-semibold text-white/70 mb-2">
              {activeTab === 'active' ? 'No active orders' : 'No past orders'}
            </h3>
            <p className="text-white/40 text-sm mb-6">
              {activeTab === 'active' ? "You don't have any ongoing orders" : "Your order history is empty"}
            </p>
            <button onClick={() => onNavigate('home')} className="btn-primary">Order Now</button>
          </div>
        ) : (
          <div className="space-y-4">
            {displayOrders.map((order: any, idx) => {
              const status = statusConfig[order.status] || statusConfig.placed;
              return (
                <div
                  key={order.id}
                  className="card p-5 cursor-pointer animate-slide-up"
                  style={{ animationDelay: `${idx * 0.05}s` }}
                  onClick={() => setSelectedOrder(selectedOrder?.id === order.id ? null : order)}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-white">{order.restaurantName}</h3>
                        <span className={`badge text-xs ${status.color} bg-white/5 border border-white/10`}>
                          {status.icon} {status.label}
                        </span>
                        {order.status === 'preparing' && (
                          <span className="flex gap-1">
                            {[...Array(3)].map((_, i) => (
                              <div key={i} className="w-1 h-1 bg-yellow-400 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                            ))}
                          </span>
                        )}
                      </div>

                      <p className="text-white/40 text-xs mb-2">
                        #{order.id} · {order.placedAt} · {order.items?.length} items
                      </p>

                      <div className="flex flex-wrap gap-1">
                        {(order.items || []).slice(0, 3).map((item: any, i: number) => (
                          <span key={i} className="badge bg-white/5 border border-white/10 text-white/40 text-xs">
                            {item.quantity}× {item.name}
                          </span>
                        ))}
                        {(order.items || []).length > 3 && (
                          <span className="badge bg-white/5 text-white/30 text-xs">+{(order.items || []).length - 3} more</span>
                        )}
                      </div>
                    </div>

                    <div className="text-right flex-shrink-0">
                      <div className="font-bold text-brand-400 text-lg">${order.total?.toFixed(2)}</div>
                      {order.estimatedTime && order.status !== 'delivered' && (
                        <div className="text-white/40 text-xs mt-0.5">🕐 {order.estimatedTime}</div>
                      )}
                      <div className="text-white/30 text-xs mt-2">{selectedOrder?.id === order.id ? '▲' : '▼'}</div>
                    </div>
                  </div>

                  {/* Expanded order details */}
                  {selectedOrder?.id === order.id && (
                    <div className="mt-4 pt-4 border-t border-white/10 animate-slide-up">
                      {/* Status timeline */}
                      <div className="mb-4">
                        <div className="flex items-center gap-0 overflow-x-auto pb-1">
                          {(order.statusHistory || []).map((s: any, i: number) => (
                            <div key={s.status} className="flex items-center">
                              <div className="flex flex-col items-center text-center min-w-[60px]">
                                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${
                                  s.done ? 'border-brand-500 bg-brand-500/30 text-brand-400' : 'border-white/20 bg-dark-900 text-white/20'
                                }`}>
                                  {s.done ? '✓' : i + 1}
                                </div>
                                <span className={`text-xs mt-1 ${s.done ? 'text-white/60' : 'text-white/20'}`}>
                                  {s.status.charAt(0).toUpperCase() + s.status.slice(1)}
                                </span>
                                {s.time && <span className="text-white/30 text-xs">{s.time}</span>}
                              </div>
                              {i < (order.statusHistory?.length - 1) && (
                                <div className={`w-8 h-px flex-shrink-0 mb-4 ${s.done ? 'bg-brand-500/40' : 'bg-white/10'}`} />
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Items breakdown */}
                      <div className="space-y-2 mb-3">
                        {(order.items || []).map((item: any, i: number) => (
                          <div key={i} className="flex justify-between text-sm">
                            <span className="text-white/60">{item.quantity}× {item.name}</span>
                            <span className="text-white/60">${(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>

                      <div className="border-t border-white/10 pt-3 space-y-1.5 text-xs text-white/40">
                        <div className="flex justify-between"><span>Subtotal</span><span>${order.subtotal?.toFixed(2)}</span></div>
                        <div className="flex justify-between"><span>Tax</span><span>${order.tax?.toFixed(2)}</span></div>
                        <div className="flex justify-between"><span>Delivery</span><span>${order.deliveryFee?.toFixed(2)}</span></div>
                        <div className="flex justify-between"><span>Tip</span><span>${order.tip?.toFixed(2)}</span></div>
                        <div className="flex justify-between font-bold text-white text-sm pt-1 border-t border-white/10">
                          <span>Total</span>
                          <span className="text-brand-400">${order.total?.toFixed(2)}</span>
                        </div>
                      </div>

                      {order.status === 'delivered' && (
                        <div className="flex gap-2 mt-4">
                          <button
                            onClick={e => { e.stopPropagation(); onNavigate('home'); }}
                            className="btn-primary flex-1 py-2.5 text-sm"
                          >
                            🔄 Reorder
                          </button>
                          <button className="btn-secondary flex-1 py-2.5 text-sm">⭐ Rate Order</button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
