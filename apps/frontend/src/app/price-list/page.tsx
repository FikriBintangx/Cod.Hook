import { prisma } from "@/lib/prisma";
import { Sidebar } from "@/components/Sidebar";
import { TargetManager } from "@/components/TargetManager";
import { Target, Plus, Search } from "lucide-react";
import { DashboardHeader } from "@/components/DashboardHeader";

export default async function PriceListPage() {
  const targets = await prisma.searchTarget.findMany({
    include: { _count: { select: { listings: true } } },
    orderBy: { createdAt: "desc" },
  });

  const appConfig = await prisma.settings.findUnique({
    where: { id: "system-settings" }
  });

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#050505] text-white selection:bg-primary/30 font-sans">
      <Sidebar />
      
      <main className="flex-1 p-4 md:p-8 overflow-y-auto z-10 relative">
        <div className="max-w-6xl mx-auto flex flex-col gap-8">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-black italic uppercase tracking-tighter">Price List Manager<span className="text-primary">.</span></h1>
              <p className="text-white/40">Define what you're looking for and set your profit margins.</p>
            </div>
            <button className="flex items-center gap-2 px-6 py-3 bg-primary text-black font-bold rounded-xl hover:scale-105 transition-all shadow-[0_0_20px_rgba(var(--primary-rgb),0.3)]">
              <Plus className="w-5 h-5" />
              Add New Target
            </button>
          </header>

          {/* Quick Filter Bar */}
          <div className="p-2 bg-white/5 rounded-2xl border border-white/5 flex items-center gap-4">
            <div className="flex-1 flex items-center gap-3 px-4 py-2 bg-black/40 rounded-xl border border-white/5">
              <Search className="w-4 h-4 text-white/20" />
              <input 
                type="text" 
                placeholder="Search targets..." 
                className="bg-transparent border-none outline-none text-sm w-full"
              />
            </div>
            <div className="hidden sm:flex gap-2 pr-2">
              <div className="px-3 py-1 bg-white/5 rounded-lg text-xs font-bold border border-white/5 text-white/40">All</div>
              <div className="px-3 py-1 bg-primary/20 rounded-lg text-xs font-bold border border-primary/20 text-primary">Active</div>
              <div className="px-3 py-1 bg-white/5 rounded-lg text-xs font-bold border border-white/5 text-white/40">Inactive</div>
            </div>
          </div>

          <div className="bg-white/5 rounded-3xl border border-white/10 p-6 md:p-8 backdrop-blur-xl">
             <TargetManager targets={targets} />
          </div>
        </div>
      </main>
    </div>
  );
}
