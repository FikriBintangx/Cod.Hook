"use client";

import { useState } from "react";
import { X, Settings, Loader2, Bell, ShieldCheck, Clock } from "lucide-react";

export function SettingsModal({ isOpen, onClose, config, onSave }: { 
  isOpen: boolean, 
  onClose: () => void, 
  config: any,
  onSave: () => void 
}) {
  const [formData, setFormData] = useState({
    telegramToken: config?.telegramToken || "",
    telegramChatId: config?.telegramChatId || "",
    scanIntervalMins: config?.scanIntervalMins || 5,
    antiScamKeywords: config?.antiScamKeywords || "minus,bypass,locked,iCloud"
  });
  const [isPending, setIsPending] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsPending(true);
    try {
      const res = await fetch('/api/scraper/settings', {
        method: 'POST',
        body: JSON.stringify(formData),
        headers: { 'Content-Type': 'application/json' }
      });

      if (res.ok) {
        onSave();
        onClose();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-[#0a0a0a] border border-white/10 w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b border-white/5">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-primary" />
            <h3 className="text-xl font-bold">System Settings</h3>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-6 max-h-[80vh] overflow-y-auto">
          {/* Notifications */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold flex items-center gap-2 text-primary/80">
              <Bell className="w-4 h-4" />
              Notifications (Telegram)
            </h4>
            <div className="grid grid-cols-1 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Bot Token</label>
                <input 
                  type="password"
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary/50 transition-all text-sm font-mono text-white"
                  value={formData.telegramToken}
                  onChange={e => setFormData({...formData, telegramToken: e.target.value})}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Chat ID</label>
                <input 
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary/50 transition-all text-sm font-mono text-white"
                  value={formData.telegramChatId}
                  onChange={e => setFormData({...formData, telegramChatId: e.target.value})}
                />
              </div>
            </div>
          </div>

          {/* Filtering */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold flex items-center gap-2 text-primary/80">
              <ShieldCheck className="w-4 h-4" />
              Intelligence & Filtering
            </h4>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Scam Keywords (comma separated)</label>
              <textarea 
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary/50 transition-all text-sm min-h-[80px] text-white"
                value={formData.antiScamKeywords}
                onChange={e => setFormData({...formData, antiScamKeywords: e.target.value})}
              />
            </div>
          </div>

          {/* Engine */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold flex items-center gap-2 text-primary/80">
              <Clock className="w-4 h-4" />
              Engine Performance
            </h4>
            
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Scrape Interval (minutes)</label>
              <input 
                type="number"
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary/50 transition-all text-sm text-white"
                value={formData.scanIntervalMins}
                onChange={e => setFormData({...formData, scanIntervalMins: parseInt(e.target.value)})}
              />
            </div>
          </div>

          <button 
            type="submit"
            disabled={isPending}
            className="mt-4 bg-white text-black font-black py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-primary transition-all disabled:opacity-50"
          >
            {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : null}
            SAVE CONFIGURATION
          </button>
        </form>
      </div>
    </div>
  );
}
