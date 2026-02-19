import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { modifierGroups as allModifierGroups } from '../data/staticData';

interface Props {
  item: any;
  onClose: () => void;
}

export default function ItemModal({ item, onClose }: Props) {
  const { addToCart } = useApp();
  const [quantity, setQuantity] = useState(1);
  const [selections, setSelections] = useState<Record<string, string[]>>({});
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [added, setAdded] = useState(false);

  const groups = (item.modifierGroups || []).map((key: string) => allModifierGroups[key as keyof typeof allModifierGroups]).filter(Boolean);

  // Initialize defaults
  useEffect(() => {
    const defaults: Record<string, string[]> = {};
    groups.forEach((group: any) => {
      const defaultMods = group.modifiers.filter((m: any) => m.default).map((m: any) => m.id);
      if (defaultMods.length > 0) defaults[group.id] = defaultMods;
    });
    setSelections(defaults);
  }, [item.id]);

  const toggleModifier = (groupId: string, modId: string, maxSelect: number) => {
    setSelections(prev => {
      const current = prev[groupId] || [];
      if (current.includes(modId)) {
        return { ...prev, [groupId]: current.filter(id => id !== modId) };
      } else {
        if (maxSelect === 1) {
          return { ...prev, [groupId]: [modId] };
        } else if (current.length < maxSelect) {
          return { ...prev, [groupId]: [...current, modId] };
        }
        return prev;
      }
    });
  };

  const getModifierPrice = (modId: string) => {
    for (const group of groups) {
      const mod = (group as any).modifiers.find((m: any) => m.id === modId);
      if (mod) return mod.price || 0;
    }
    return 0;
  };

  const modifiersTotal = Object.values(selections).flat().reduce((sum, modId) => sum + getModifierPrice(modId), 0);
  const itemTotal = (item.price + modifiersTotal) * quantity;

  const handleAddToCart = () => {
    // Validate required groups
    const errors: string[] = [];
    groups.forEach((group: any) => {
      if (group.required && (!selections[group.id] || selections[group.id].length < group.minSelect)) {
        errors.push(`Please select ${group.name}`);
      }
    });
    if (errors.length > 0) {
      setValidationErrors(errors);
      return;
    }

    const selectedModifiers = Object.entries(selections).flatMap(([groupId, modIds]) => {
      const group = groups.find((g: any) => g.id === groupId) as any;
      return modIds.map(modId => {
        const mod = group?.modifiers.find((m: any) => m.id === modId);
        return {
          groupId,
          groupName: group?.name || '',
          modifierId: modId,
          modifierName: mod?.name || '',
          price: mod?.price || 0,
        };
      });
    });

    addToCart({
      id: `${item.id}-${Date.now()}`,
      itemId: item.id,
      name: item.name,
      price: item.price,
      quantity,
      selectedModifiers,
      specialInstructions,
      image: item.image,
    });

    setAdded(true);
    setTimeout(() => onClose(), 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in" onClick={onClose} />

      {/* Modal */}
      <div className="relative z-10 w-full sm:max-w-lg glass rounded-t-3xl sm:rounded-2xl overflow-hidden max-h-[90vh] flex flex-col animate-slide-up shadow-2xl border border-white/10">
        {/* Item Image */}
        <div className="relative h-48 flex-shrink-0">
          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white/100 hover:text-white transition-all"
          >
            ✕
          </button>
          {item.popular && (
            <span className="absolute top-4 left-4 badge bg-brand-500 text-white text-xs">🔥 Popular</span>
          )}
        </div>

        {/* Content */}
        <div className="overflow-y-auto flex-1">
          {/* Item Info */}
          <div className="px-6 pt-4 pb-2">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-bold text-white">{item.name}</h2>
                <p className="text-white/50 text-sm mt-1 leading-relaxed">{item.description}</p>
              </div>
              <div className="text-brand-400 font-bold text-xl flex-shrink-0">
                ${item.price.toFixed(2)}
              </div>
            </div>
            <div className="flex gap-3 mt-3 text-xs text-white/40">
              {item.calories && <span>🔥 {item.calories} cal</span>}
              {item.tags?.map((t: string) => <span key={t} className="badge bg-white/5 border border-white/10">{t}</span>)}
            </div>
          </div>

          {/* Validation errors */}
          {validationErrors.length > 0 && (
            <div className="mx-6 my-2 bg-red-500/10 border border-red-500/20 rounded-xl p-3">
              {validationErrors.map(e => <p key={e} className="text-red-400 text-sm">⚠️ {e}</p>)}
            </div>
          )}

          {/* Modifier Groups */}
          {groups.map((group: any) => (
            <div key={group.id} className="px-6 py-4 border-t border-white/5">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-white text-sm">{group.name}</h3>
                  <p className="text-white/40 text-xs mt-0.5">
                    {group.required ? '(Required)' : '(Optional)'}
                    {group.maxSelect > 1 && ` · Choose up to ${group.maxSelect}`}
                  </p>
                </div>
                {group.required && (
                  <span className={`badge text-xs ${selections[group.id]?.length >= group.minSelect ? 'bg-green-500/15 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                    {selections[group.id]?.length >= group.minSelect ? '✓' : 'Required'}
                  </span>
                )}
              </div>
              <div className="space-y-2">
                {group.modifiers.map((mod: any) => {
                  const isSelected = (selections[group.id] || []).includes(mod.id);
                  const isMaxed = !isSelected && group.maxSelect > 1 && (selections[group.id] || []).length >= group.maxSelect;
                  return (
                    <button
                      key={mod.id}
                      onClick={() => !isMaxed && toggleModifier(group.id, mod.id, group.maxSelect)}
                      disabled={isMaxed}
                      className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all duration-150 text-left ${
                        isSelected
                          ? 'border-brand-500/50 bg-brand-500/15 text-white'
                          : isMaxed
                          ? 'border-white/5 bg-transparent text-white/30 cursor-not-allowed'
                          : 'border-white/10 bg-white/5 text-white/70 hover:border-white/20 hover:bg-white/10'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                          isSelected ? 'border-brand-500 bg-brand-500' : 'border-white/20'
                        }`}>
                          {isSelected && <span className="text-white text-xs">✓</span>}
                        </div>
                        <span className="text-sm font-medium">{mod.name}</span>
                      </div>
                      {mod.price !== 0 && (
                        <span className={`text-sm font-semibold ${isSelected ? 'text-brand-400' : 'text-white/50'}`}>
                          {mod.price > 0 ? '+' : ''}{mod.price.toFixed(2)}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Special Instructions */}
          <div className="px-6 py-4 border-t border-white/5">
            <label className="block text-sm font-semibold text-white/70 mb-2">Special Instructions</label>
            <textarea
              value={specialInstructions}
              onChange={e => setSpecialInstructions(e.target.value)}
              placeholder="Any allergies, special requests, or notes..."
              rows={3}
              className="input-field resize-none text-sm"
              maxLength={200}
            />
            <p className="text-xs text-white/30 mt-1 text-right">{specialInstructions.length}/200</p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-white/10 bg-dark-950/50 flex-shrink-0">
          {/* Quantity */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold flex items-center justify-center transition-all active:scale-95"
              >
                −
              </button>
              <span className="text-white font-bold text-lg w-6 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(q => q + 1)}
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold flex items-center justify-center transition-all active:scale-95"
              >
                +
              </button>
            </div>
            <div className="text-right">
              <div className="text-xs text-white/40">Total</div>
              <div className="text-xl font-bold text-white">${itemTotal.toFixed(2)}</div>
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            className={`btn-primary w-full flex items-center justify-center gap-2 ${added ? 'bg-green-500 hover:bg-green-500' : ''}`}
          >
            {added ? (
              <>✓ Added to Cart!</>
            ) : (
              <>🛒 Add to Cart · ${itemTotal.toFixed(2)}</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
