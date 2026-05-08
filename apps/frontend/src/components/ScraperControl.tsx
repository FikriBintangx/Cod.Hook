"use client";

import { useState } from "react";
import { Zap, Play, Square, Loader2 } from "lucide-react";

export function ScraperControl({ initialStatus }: { initialStatus: boolean }) {
  const [isActive, setIsActive] = useState(initialStatus);
  const [isPending, setIsPending] = useState(false);

  const toggleScraper = async () => {
    setIsPending(true);
    try {
      // In a real app, this would be a server action or API call
      // For now we'll simulate it and update the DB
      const res = await fetch('/api/scraper/toggle', {
        method: 'POST',
        body: JSON.stringify({ active: !isActive }),
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (res.ok) {
        setIsActive(!isActive);
        // Jika dimatikan, kirim sinyal ke terminal untuk hapus isinya secara instan
        if (isActive) {
          window.dispatchEvent(new Event('clear-terminal'));
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className={`p-1 rounded-2xl transition-all duration-500 ${isActive ? 'bg-primary/20 ring-1 ring-primary/50 shadow-[0_0_20px_rgba(var(--primary-rgb),0.2)]' : 'bg-white/5 ring-1 ring-white/10'}`}>
      <button
        onClick={toggleScraper}
        disabled={isPending}
        className={`flex items-center gap-3 px-4 md:px-6 py-2 md:py-3 rounded-xl font-bold transition-all ${
          isActive 
            ? 'bg-primary text-black hover:scale-105' 
            : 'bg-white/10 text-white hover:bg-white/20'
        } disabled:opacity-50 disabled:scale-100 text-sm md:text-base`}
      >
        {isPending ? (
          <Loader2 className="w-5 h-5 animate-spin" />
        ) : isActive ? (
          <Square className="w-5 h-5 fill-current" />
        ) : (
          <Play className="w-5 h-5 fill-current" />
        )}
        <span>{isActive ? 'STOP HUNTER' : 'MULAI CARI'}</span>
      </button>
    </div>
  );
}
