import { prisma } from "@/lib/prisma";
import { Sidebar } from "@/components/Sidebar";
import { Terminal } from "@/components/Terminal";
import { TrendingUp, Target, ShieldCheck, DollarSign } from "lucide-react";

export default async function DashboardPage() {
  const stats = await prisma.dailyStats.findFirst({
    orderBy: { date: "desc" }
  });
  
  const activeTargets = await prisma.searchTarget.count({ where: { isActive: true } });
  const totalHits = await prisma.listing.count();

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#050505] text-white">
      <Sidebar />
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="mb-10">
          <h1 className="text-4xl font-black italic uppercase">System Overview<span className="text-primary">.</span></h1>
          <p className="text-white/40">Real-time status of your autonomous marketplace hunter.</p>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
            <Target className="text-primary mb-2" />
            <p className="text-xs font-bold text-white/20 uppercase">Active Targets</p>
            <p className="text-3xl font-black">{activeTargets}</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
            <TrendingUp className="text-green-500 mb-2" />
            <p className="text-xs font-bold text-white/20 uppercase">Total Hits</p>
            <p className="text-3xl font-black">{totalHits}</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
            <ShieldCheck className="text-blue-500 mb-2" />
            <p className="text-xs font-bold text-white/20 uppercase">Scanned Today</p>
            <p className="text-3xl font-black">{stats?.totalScanned || 0}</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-6 rounded-3xl bg-primary/10 border-primary/20">
            <DollarSign className="text-primary mb-2" />
            <p className="text-xs font-bold text-primary/40 uppercase">Potential Cuan</p>
            <p className="text-3xl font-black text-primary">Rp {(stats?.potentialProfit || 0).toLocaleString('id-ID')}</p>
          </div>
        </div>

        {/* Live Logs */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
           <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
             <div className="w-2 h-2 bg-red-500 rounded-full animate-ping" />
             LIVE SYSTEM LOGS
           </h2>
           <Terminal />
        </div>
      </main>
    </div>
  );
}
