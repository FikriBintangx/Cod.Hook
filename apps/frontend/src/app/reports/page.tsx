import { prisma } from "@/lib/prisma";
import { Sidebar } from "@/components/Sidebar";
import { BarChart3, Target, MousePointer2, Calculator } from "lucide-react";

export default async function ReportsPage() {
  const stats = await prisma.dailyStats.findMany({
    orderBy: { date: "desc" },
    take: 7
  });

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#050505] text-white">
      <Sidebar />
      <main className="flex-1 p-8">
        <header className="mb-10">
          <h1 className="text-4xl font-black italic uppercase italic">Performance<span className="text-primary">.</span></h1>
          <p className="text-white/40">Daily analytics and hunting efficiency metrics.</p>
        </header>

        <div className="grid grid-cols-1 gap-6">
          {stats.length === 0 ? (
            <div className="p-20 text-center bg-white/5 rounded-3xl border border-dashed border-white/10">
              <p className="text-white/20 italic">No data collected yet. Scraper must complete at least one cycle.</p>
            </div>
          ) : (
            stats.map(s => (
              <div key={s.date.toISOString()} className="bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex flex-col">
                  <p className="text-xs font-black text-primary uppercase tracking-widest">{new Date(s.date).toLocaleDateString('id-ID', { weekday: 'long' })}</p>
                  <h3 className="text-2xl font-bold">{new Date(s.date).toLocaleDateString('id-ID')}</h3>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-3 gap-8 flex-1">
                  <div className="flex items-center gap-3">
                    <MousePointer2 className="text-white/20" />
                    <div>
                      <p className="text-[10px] uppercase font-bold text-white/40">Scanned</p>
                      <p className="text-xl font-black">{s.totalScanned}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Target className="text-primary" />
                    <div>
                      <p className="text-[10px] uppercase font-bold text-white/40">Hits</p>
                      <p className="text-xl font-black">{s.totalHits}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Calculator className="text-green-500" />
                    <div>
                      <p className="text-[10px] uppercase font-bold text-white/40">Potential Cuan</p>
                      <p className="text-xl font-black">Rp {s.potentialProfit.toLocaleString('id-ID')}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
