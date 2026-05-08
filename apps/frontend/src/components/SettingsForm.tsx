"use client";

import { useState } from "react";
import { Save, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

export function SettingsForm({ config }: { config: any }) {
  const [isPending, setIsPending] = useState(false);
  const router = useRouter();

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsPending(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      telegramToken: formData.get("telegramToken"),
      telegramChatId: formData.get("telegramChatId"),
      antiScamKeywords: formData.get("antiScamKeywords"),
      scanIntervalMins: parseInt(formData.get("scanIntervalMins") as string),
    };

    try {
      const res = await fetch("/api/scraper/settings", {
        method: "POST",
        body: JSON.stringify(data),
        headers: { "Content-Type": "application/json" },
      });

      if (res.ok) {
        alert("Settings saved successfully!");
        router.refresh();
      }
    } catch (err) {
      console.error(err);
      alert("Failed to save settings.");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="grid grid-cols-1 gap-6">
      {/* Telegram Config */}
      <div className="bg-white/5 rounded-3xl border border-white/10 p-6 md:p-8 backdrop-blur-xl flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 2L11 13"/><path d="M22 2L15 22L11 13L2 9L22 2Z"/></svg>
          </div>
          <h2 className="text-xl font-bold">Notifications (Telegram)</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Bot Token</label>
            <input 
              name="telegramToken"
              type="password" 
              defaultValue={config?.telegramToken || ""}
              placeholder="8687741258:AAFr..."
              className="bg-black/40 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary transition-all font-mono text-sm"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Chat ID</label>
            <input 
              name="telegramChatId"
              type="text" 
              defaultValue={config?.telegramChatId || ""}
              placeholder="-100123456789"
              autoComplete="off"
              required
              className="bg-black/40 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary transition-all font-mono text-sm"
              onInput={(e) => {
                const target = e.target as HTMLInputElement;
                target.value = target.value.replace(/[^0-9-]/g, ''); // Hanya boleh angka dan minus
              }}
            />
          </div>
        </div>
      </div>

      {/* Anti-Scam Config */}
      <div className="bg-white/5 rounded-3xl border border-white/10 p-6 md:p-8 backdrop-blur-xl flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-red-500/20 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-400"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <h2 className="text-xl font-bold">Anti-Scam Filters</h2>
        </div>
        
        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Banned Keywords (Comma separated)</label>
          <textarea 
            name="antiScamKeywords"
            defaultValue={config?.antiScamKeywords || ""}
            rows={3}
            className="bg-black/40 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary transition-all text-sm"
            placeholder="dp, cicilan, kredit..."
          />
        </div>
      </div>

      {/* Scraper Config */}
      <div className="bg-white/5 rounded-3xl border border-white/10 p-6 md:p-8 backdrop-blur-xl flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-yellow-500/20 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-400"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          </div>
          <h2 className="text-xl font-bold">Scraper Logic</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Scan Interval (Minutes)</label>
            <input 
              name="scanIntervalMins"
              type="number" 
              defaultValue={config?.scanIntervalMins || 5}
              className="bg-black/40 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary transition-all text-sm"
            />
          </div>
        </div>
      </div>

      <button 
        type="submit"
        disabled={isPending}
        className="flex items-center justify-center gap-2 w-full py-4 bg-primary text-black font-black uppercase tracking-tighter rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_0_30px_rgba(var(--primary-rgb),0.3)] disabled:opacity-50"
      >
        {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
        {isPending ? "Saving..." : "Save All Configurations"}
      </button>
    </form>
  );
}
