"use client";

import { useState } from "react";
import { MoreVertical, Power, Loader2, Trash2 } from "lucide-react";

interface Target {
  id: string;
  model: string;
  storage: string;
  buyPrice: number;
  sellPrice: number;
  isActive: boolean;
  _count: { listings: number };
}

export function TargetManager({ targets: initialTargets }: { targets: Target[] }) {
  const [targets, setTargets] = useState(initialTargets);
  const [pendingId, setPendingId] = useState<string | null>(null);

  const toggleTarget = async (id: string, currentStatus: boolean) => {
    setPendingId(id);
    try {
      const res = await fetch('/api/targets/toggle', {
        method: 'POST',
        body: JSON.stringify({ id, isActive: !currentStatus }),
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (res.ok) {
        setTargets(prev => prev.map(t => t.id === id ? { ...t, isActive: !currentStatus } : t));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setPendingId(null);
    }
  };

  const deleteTarget = async (id: string) => {
    if (!confirm('Are you sure you want to delete this target?')) return;
    
    setPendingId(id);
    try {
      const res = await fetch(`/api/targets/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setTargets(prev => prev.filter(t => t.id !== id));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setPendingId(null);
    }
  };

  return (
    <div className="glass rounded-2xl overflow-hidden">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-white/5 bg-white/5">
            <th className="p-4 text-xs font-bold uppercase tracking-widest text-foreground/40">Model</th>
            <th className="p-4 text-xs font-bold uppercase tracking-widest text-foreground/40 text-center">Hits</th>
            <th className="p-4 text-xs font-bold uppercase tracking-widest text-foreground/40 text-right">Target Price</th>
            <th className="p-4 text-xs font-bold uppercase tracking-widest text-foreground/40 text-right">Market</th>
            <th className="p-4 text-xs font-bold uppercase tracking-widest text-foreground/40 text-center">Status</th>
            <th className="p-4 w-10"></th>
          </tr>
        </thead>
        <tbody>
          {targets.map((t) => (
            <tr key={t.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
              <td className="p-4">
                <div className="flex flex-col">
                  <span className="font-bold">{t.model}</span>
                  <span className="text-xs text-foreground/40">{t.keywords}</span>
                </div>
              </td>
              <td className="p-4 text-center">
                <span className="text-sm font-medium px-2 py-1 bg-white/5 rounded-md">{t._count.listings}</span>
              </td>
              <td className="p-4 text-right font-mono text-sm text-primary">
                Rp {t.targetPrice?.toLocaleString('id-ID') || 0}
              </td>
              <td className="p-4 text-right font-mono text-sm text-foreground/60">
                Rp {t.maxPrice?.toLocaleString('id-ID') || 0}
              </td>
              <td className="p-4 text-center">
                <button 
                  onClick={() => toggleTarget(t.id, t.isActive)}
                  disabled={pendingId === t.id}
                  className={`p-2 rounded-lg transition-all ${t.isActive ? 'bg-primary/20 text-primary glow' : 'bg-white/5 text-foreground/20'}`}
                >
                  {pendingId === t.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Power className="w-4 h-4" />}
                </button>
              </td>
              <td className="p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => deleteTarget(t.id)}
                  className="text-red-500/40 hover:text-red-500 p-2"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </td>
            </tr>
          ))}
          {targets.length === 0 && (
            <tr>
              <td colSpan={6} className="p-12 text-center text-foreground/20 italic">
                No hunt targets defined. Start by adding one!
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
