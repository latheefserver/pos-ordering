import { useState } from 'react';
import { useApp } from '../context/AppContext';

interface Props {
  combo: any;
  onClose: () => void;
}

export default function ComboModal({ combo, onClose }: Props) {
  const { addToCart } = useApp();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart({
      id: `${combo.id}-${Date.now()}`,
      itemId: combo.id,
      name: combo.name + ' (Combo)',
      price: combo.comboPrice,
      quantity,
      selectedModifiers: [],
      specialInstructions: '',
      image: combo.image,
    });
    setAdded(true);
    setTimeout(() => onClose(), 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full sm:max-w-md glass rounded-t-3xl sm:rounded-2xl overflow-hidden animate-slide-up border border-white/10 shadow-2xl">
        {/* Image */}
        <div className="relative h-44">
          <img src={combo.image} alt={combo.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 to-transparent" />
          <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center text-white/100 hover:text-white transition-all">✕</button>
          <div className="absolute top-4 left-4 badge bg-green-500 text-white font-bold">Save ${combo.savings.toFixed(2)}</div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h2 className="font-display text-2xl font-bold text-white mb-2">{combo.name}</h2>
          <p className="text-white/50 text-sm mb-4">{combo.description}</p>

          {/* Includes */}
          <div className="glass-light rounded-xl p-4 mb-5">
            <p className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-3">What's Included</p>
            <div className="space-y-2">
              {combo.includes.map((item: string, i: number) => (
                <div key={i} className="flex items-center gap-2 text-white/70 text-sm">
                  <span className="text-brand-400">✓</span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Price comparison */}
          <div className="flex items-center justify-between mb-5 p-3 glass-light rounded-xl">
            <div>
              <p className="text-xs text-white/40">Original Price</p>
              <p className="text-white/40 line-through font-semibold">${combo.originalPrice.toFixed(2)}</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-green-400 font-semibold">You Save</p>
              <p className="text-green-400 font-bold">${combo.savings.toFixed(2)}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-white/40">Combo Price</p>
              <p className="text-brand-400 font-bold text-xl">${combo.comboPrice.toFixed(2)}</p>
            </div>
          </div>

          {/* Qty & Add */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 glass-light rounded-xl p-1">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/20 text-white font-bold flex items-center justify-center transition-all">−</button>
              <span className="text-white font-bold w-6 text-center">{quantity}</span>
              <button onClick={() => setQuantity(q => q + 1)} className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/20 text-white font-bold flex items-center justify-center transition-all">+</button>
            </div>
            <button
              onClick={handleAdd}
              className={`flex-1 btn-primary flex items-center justify-center gap-2 ${added ? 'bg-green-500 hover:bg-green-500' : ''}`}
            >
              {added ? '✓ Added!' : `🎁 Add Combo · $${(combo.comboPrice * quantity).toFixed(2)}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
