import { useState } from 'react';
import { useApp } from '../context/AppContext';

interface Props {
  onNavigate: (page: string) => void;
}

export default function ProfilePage({ onNavigate }: Props) {
  const { user, logout } = useApp();
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [editedName, setEditedName] = useState(user?.name || '');

  const toggleSection = (section: string) => {
    setActiveSection(prev => prev === section ? null : section);
  };

  const sections = [
    {
      id: 'addresses',
      title: 'Saved Addresses',
      icon: '📍',
      content: (
        <div className="space-y-3 pt-3">
          {[
            { label: 'Home', address: '88 Parkview Dr, Apt 4B, New York, NY 10001', isDefault: true },
            { label: 'Work', address: '350 Fifth Ave, Suite 2100, New York, NY 10118', isDefault: false },
          ].map(addr => (
            <div key={addr.label} className="flex items-start justify-between gap-3 p-3 glass-light rounded-xl border border-white/5">
              <div className="flex gap-3">
                <span className="text-xl mt-0.5">{addr.label === 'Home' ? '🏠' : '🏢'}</span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-white font-medium text-sm">{addr.label}</span>
                    {addr.isDefault && <span className="badge bg-brand-500/20 text-brand-400 text-xs">Default</span>}
                  </div>
                  <p className="text-white/40 text-xs mt-0.5">{addr.address}</p>
                </div>
              </div>
              <button className="text-white/30 hover:text-brand-400 text-xs transition-colors">Edit</button>
            </div>
          ))}
          <button className="btn-secondary w-full text-sm py-2.5 flex items-center justify-center gap-2">
            + Add New Address
          </button>
        </div>
      ),
    },
    {
      id: 'payment',
      title: 'Payment Methods',
      icon: '💳',
      content: (
        <div className="space-y-3 pt-3">
          {[
            { type: 'visa', last4: '4242', expiry: '12/26', isDefault: true },
            { type: 'mastercard', last4: '8888', expiry: '09/25', isDefault: false },
          ].map(card => (
            <div key={card.last4} className="flex items-center justify-between gap-3 p-3 glass-light rounded-xl border border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-7 bg-gradient-to-br from-blue-500 to-blue-700 rounded flex items-center justify-center text-white text-xs font-bold">
                  {card.type === 'visa' ? 'VISA' : 'MC'}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-white text-sm font-mono">•••• {card.last4}</span>
                    {card.isDefault && <span className="badge bg-brand-500/20 text-brand-400 text-xs">Default</span>}
                  </div>
                  <p className="text-white/40 text-xs">Expires {card.expiry}</p>
                </div>
              </div>
              <button className="text-white/30 hover:text-red-400 text-xs transition-colors">Remove</button>
            </div>
          ))}
          <button className="btn-secondary w-full text-sm py-2.5 flex items-center justify-center gap-2">
            + Add Payment Method
          </button>
        </div>
      ),
    },
    {
      id: 'notifications',
      title: 'Notifications',
      icon: '🔔',
      content: (
        <div className="space-y-3 pt-3">
          {[
            { label: 'Order updates', desc: 'Track your order in real-time', enabled: true },
            { label: 'Promotions', desc: 'Deals and special offers', enabled: true },
            { label: 'New restaurants', desc: 'Discover new places near you', enabled: false },
            { label: 'Email digest', desc: 'Weekly food recommendations', enabled: false },
          ].map(pref => (
            <div key={pref.label} className="flex items-center justify-between p-3 glass-light rounded-xl border border-white/5">
              <div>
                <p className="text-white text-sm font-medium">{pref.label}</p>
                <p className="text-white/40 text-xs">{pref.desc}</p>
              </div>
              <button
                className={`relative w-11 h-6 rounded-full transition-all duration-300 ${
                  pref.enabled ? 'bg-brand-500' : 'bg-white/10'
                }`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all duration-300 ${
                  pref.enabled ? 'left-6' : 'left-1'
                }`} />
              </button>
            </div>
          ))}
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen pb-24 md:pb-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <h1 className="font-display text-3xl font-bold text-white mb-6">Profile</h1>

        {/* Profile Header */}
        <div className="card p-6 mb-4 animate-slide-up">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-16 h-16 bg-gradient-to-br from-brand-500 to-brand-700 rounded-2xl flex items-center justify-center font-display text-2xl font-bold text-white">
                {user?.name?.substring(0, 2).toUpperCase() || 'U'}
              </div>
              <button className="absolute -bottom-1 -right-1 w-6 h-6 bg-brand-500 rounded-full flex items-center justify-center text-xs text-white border-2 border-dark-950">
                ✎
              </button>
            </div>

            <div className="flex-1">
              {editMode ? (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={editedName}
                    onChange={e => setEditedName(e.target.value)}
                    className="input-field py-1.5 text-sm flex-1"
                    autoFocus
                  />
                  <button onClick={() => setEditMode(false)} className="badge bg-brand-500/20 border border-brand-500/30 text-brand-400 hover:bg-brand-500/30 transition-colors cursor-pointer text-xs">
                    Save
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-xl font-bold text-white">{user?.name}</h2>
                  <button onClick={() => setEditMode(true)} className="text-white/30 hover:text-white transition-colors text-sm">✎</button>
                </div>
              )}
              <p className="text-white/50 text-sm">{user?.email}</p>
            </div>
          </div>

          {/* Loyalty Points */}
          <div className="mt-4 p-4 bg-gradient-to-r from-brand-500/15 to-brand-700/10 rounded-xl border border-brand-500/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-white/50 mb-1">🌟 Loyalty Points</p>
                <p className="font-display text-2xl font-bold gradient-text">1,240</p>
                <p className="text-white/40 text-xs mt-0.5">≈ $12.40 in rewards</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-white/50 mb-2">Gold Member</p>
                <div className="w-24 h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full w-3/4 bg-gradient-to-r from-yellow-500 to-orange-400 rounded-full" />
                </div>
                <p className="text-xs text-white/30 mt-1">760 to Platinum</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-3 gap-3 mb-4 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          {[
            { label: 'Total Orders', value: '47', icon: '🛍️' },
            { label: 'Fav Restaurant', value: 'Golden Fork', icon: '❤️' },
            { label: 'Money Saved', value: '$89', icon: '💰' },
          ].map(stat => (
            <div key={stat.label} className="card p-3 text-center">
              <div className="text-xl mb-1">{stat.icon}</div>
              <div className="font-bold text-white text-sm">{stat.value}</div>
              <div className="text-white/30 text-xs">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Sections */}
        <div className="space-y-2 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          {sections.map(section => (
            <div key={section.id} className="card overflow-hidden">
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{section.icon}</span>
                  <span className="text-white font-medium">{section.title}</span>
                </div>
                <span className={`text-white/30 transition-transform duration-300 ${activeSection === section.id ? 'rotate-180' : ''}`}>
                  ▼
                </span>
              </button>
              {activeSection === section.id && (
                <div className="px-4 pb-4 border-t border-white/5 animate-slide-up">
                  {section.content}
                </div>
              )}
            </div>
          ))}

          {/* Settings links */}
          {[
            { icon: '🔒', label: 'Privacy & Security', action: () => {} },
            { icon: '📞', label: 'Support & Help', action: () => {} },
            { icon: '📜', label: 'Terms & Privacy Policy', action: () => {} },
          ].map(item => (
            <button
              key={item.label}
              onClick={item.action}
              className="card w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">{item.icon}</span>
                <span className="text-white font-medium">{item.label}</span>
              </div>
              <span className="text-white/30">›</span>
            </button>
          ))}

          {/* Sign out */}
          <button
            onClick={() => { logout(); }}
            className="card w-full flex items-center gap-3 p-4 hover:bg-red-500/10 transition-colors border-red-500/10 hover:border-red-500/20 text-left"
          >
            <span className="text-xl">🚪</span>
            <span className="text-red-400 font-medium">Sign Out</span>
          </button>
        </div>

        {/* App version */}
        <p className="text-center text-white/20 text-xs mt-8">
          ForkQueue v1.0.0 · Made with ❤️ for great food
        </p>
      </div>
    </div>
  );
}
