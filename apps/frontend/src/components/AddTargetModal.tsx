"use client";

import { useState } from "react";
import { X, Plus, Loader2 } from "lucide-react";

export function AddTargetModal({ isOpen, onClose, onAdd }: { isOpen: boolean, onClose: () => void, onAdd: () => void }) {
  const [formData, setFormData] = useState({
    model: "",
    storage: "Any",
    buyPrice: "",
    sellPrice: ""
  });
  const [isPending, setIsPending] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsPending(true);
    try {
      const res = await fetch('/api/targets/add', {
        method: 'POST',
        body: JSON.stringify({
          model: formData.model,
          storage: formData.storage,
          buyPrice: parseInt(formData.buyPrice),
          sellPrice: parseInt(formData.sellPrice)
        }),
        headers: { 'Content-Type': 'application/json' }
      });

      if (res.ok) {
        onAdd();
        onClose();
        setFormData({ model: "", storage: "Any", buyPrice: "", sellPrice: "" });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-[#0a0a0a] border border-white/10 w-full max-w-md rounded-3xl overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b border-white/5">
          <h3 className="text-xl font-bold">Add New Hunt Target</h3>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-foreground/40 uppercase tracking-widest">Model Name</label>
            <input 
              required
              placeholder="e.g. iPhone 13 Pro"
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary/50 transition-all"
              value={formData.model}
              onChange={e => setFormData({...formData, model: e.target.value})}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-foreground/40 uppercase tracking-widest">Storage</label>
            <select 
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary/50 transition-all appearance-none"
              value={formData.storage}
              onChange={e => setFormData({...formData, storage: e.target.value})}
            >
              <option value="Any">Any Storage</option>
              <option value="64GB">64GB</option>
              <option value="128GB">128GB</option>
              <option value="256GB">256GB</option>
              <option value="512GB">512GB</option>
              <option value="1TB">1TB</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-foreground/40 uppercase tracking-widest">Buy Price (Max)</label>
              <input 
                required
                type="number"
                placeholder="7500000"
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary/50 transition-all"
                value={formData.buyPrice}
                onChange={e => setFormData({...formData, buyPrice: e.target.value})}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-foreground/40 uppercase tracking-widest">Sell Price (Est)</label>
              <input 
                required
                type="number"
                placeholder="9000000"
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary/50 transition-all"
                value={formData.sellPrice}
                onChange={e => setFormData({...formData, sellPrice: e.target.value})}
              />
            </div>
          </div>

          <button 
            type="submit"
            disabled={isPending}
            className="mt-4 bg-primary text-black font-black py-4 rounded-2xl flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
          >
            {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Plus className="w-5 h-5" />}
            START HUNTING
          </button>
        </form>
      </div>
    </div>
  );
}
