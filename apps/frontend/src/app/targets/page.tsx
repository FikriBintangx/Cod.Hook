import { prisma } from "@/lib/prisma";
import { Sidebar } from "@/components/Sidebar";
import { Target, Plus, Trash2 } from "lucide-react";

export default async function TargetsPage() {
  const targets = await prisma.searchTarget.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#050505] text-white">
      <Sidebar />
      <main className="flex-1 p-8">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-black italic uppercase">Hunt Targets<span className="text-primary">.</span></h1>
            <p className="text-white/40">Define the models and price ranges you want to snipe.</p>
          </div>
          <button className="bg-primary text-black px-6 py-3 rounded-2xl font-black flex items-center gap-2 hover:scale-105 transition-all">
            <Plus className="w-5 h-5" /> ADD NEW
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {targets.map((t) => (
            <div key={t.id} className="bg-white/5 border border-white/10 rounded-3xl p-6 relative group overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="text-red-500 hover:bg-red-500/10 p-2 rounded-xl transition-all">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
              
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center text-primary">
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">{t.model}</h3>
                  <p className="text-xs text-white/40 uppercase font-black tracking-widest">{t.keywords || "Any Version"}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="bg-black/40 p-3 rounded-2xl border border-white/5">
                  <p className="text-[10px] text-white/20 font-bold uppercase">Target Price</p>
                  <p className="text-lg font-black text-primary">Rp {t.targetPrice.toLocaleString('id-ID')}</p>
                </div>
                <div className="bg-black/40 p-3 rounded-2xl border border-white/5">
                  <p className="text-[10px] text-white/20 font-bold uppercase">Max Price</p>
                  <p className="text-lg font-black">Rp {t.maxPrice.toLocaleString('id-ID')}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
