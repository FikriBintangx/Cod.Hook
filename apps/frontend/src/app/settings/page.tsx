import { prisma } from "@/lib/prisma";
import { Sidebar } from "@/components/Sidebar";
import { Settings, Save, Bell, Cpu, ShieldCheck } from "lucide-react";

export default async function SettingsPage() {
  const settings = await prisma.settings.findUnique({
    where: { id: "system-settings" },
  });

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#050505] text-white">
      <Sidebar />
      <main className="flex-1 p-8">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-black italic uppercase">Control Center<span className="text-primary">.</span></h1>
            <p className="text-white/40">Fine-tune your scraper logic and notification channels.</p>
          </div>
          <button className="bg-primary text-black px-8 py-4 rounded-2xl font-black flex items-center gap-2 hover:scale-105 transition-all">
            <Save className="w-5 h-5" /> SAVE CONFIG
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Notifications */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Bell className="text-primary w-5 h-5" /> NOTIFICATIONS
            </h2>
            <div className="space-y-6">
              <div>
                <label className="text-[10px] font-black text-white/40 uppercase mb-2 block">Telegram Bot Token</label>
                <input type="password" value={settings?.telegramBotToken || ""} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-primary outline-none" />
              </div>
              <div>
                <label className="text-[10px] font-black text-white/40 uppercase mb-2 block">Discord Webhook URL</label>
                <input type="text" value={settings?.discordWebhook || ""} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-primary outline-none" />
              </div>
            </div>
          </div>

          {/* AI & Logic */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Cpu className="text-primary w-5 h-5" /> SCANNER LOGIC
            </h2>
            <div className="space-y-6">
              <div>
                <label className="text-[10px] font-black text-white/40 uppercase mb-2 block">Scan Interval (Minutes)</label>
                <input type="number" value={settings?.scanIntervalMins || 5} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-primary outline-none" />
              </div>
              <div>
                <label className="text-[10px] font-black text-white/40 uppercase mb-2 block">Anti-Scam Intensity</label>
                <select className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-primary outline-none appearance-none">
                  <option>Low (Keywords Only)</option>
                  <option selected>Medium (Price + Keywords)</option>
                  <option>High (AI Vision Analysis)</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
