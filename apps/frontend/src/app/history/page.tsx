import { prisma } from "@/lib/prisma";
import { Sidebar } from "@/components/Sidebar";
import { History as HistoryIcon, ExternalLink, Calendar, Tag } from "lucide-react";

export default async function HistoryPage() {
  const listings = await prisma.listing.findMany({
    orderBy: { createdAt: "desc" },
    include: { searchTarget: true },
    take: 50
  });

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#050505] text-white font-sans">
      <Sidebar />
      
      <main className="flex-1 p-4 md:p-8 overflow-y-auto relative">
        <div className="max-w-6xl mx-auto flex flex-col gap-8">
          <header>
            <h1 className="text-3xl font-black italic uppercase tracking-tighter">Hunt History<span className="text-primary">.</span></h1>
            <p className="text-white/40">Review all historical hits and findings from Facebook Marketplace.</p>
          </header>

          <div className="grid grid-cols-1 gap-4">
            {listings.length === 0 ? (
              <div className="p-12 text-center bg-white/5 rounded-3xl border border-dashed border-white/10">
                <p className="text-white/20 italic">No history recorded yet. Start hunting!</p>
              </div>
            ) : (
              listings.map((item) => (
                <div key={item.id} className="group relative bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/[0.07] transition-all flex flex-col md:flex-row items-center gap-6">
                  <div className="w-full md:w-24 h-24 bg-black/40 rounded-xl overflow-hidden border border-white/5 flex items-center justify-center relative">
                    <img src={item.imageUrl || ""} alt={item.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute top-2 left-2 px-2 py-0.5 bg-primary/20 backdrop-blur-md rounded-md border border-primary/30 text-[10px] font-black text-primary uppercase">
                      {item.searchTarget?.model || "iPhone"}
                    </div>
                  </div>
                  
                  <div className="flex-1 flex flex-col gap-1">
                    <h2 className="text-lg font-bold line-clamp-1">{item.title}</h2>
                    <div className="flex flex-wrap gap-4 text-sm text-white/40">
                      <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {new Date(item.createdAt).toLocaleString('id-ID')}</span>
                      <span className="flex items-center gap-1.5"><Tag className="w-4 h-4" /> Rp {item.price.toLocaleString('id-ID')}</span>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <div className="text-xl font-black text-primary">
                      +Rp {item.profit?.toLocaleString('id-ID') || "0"}
                    </div>
                    <a 
                      href={item.url} 
                      target="_blank" 
                      className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl border border-white/10 text-xs font-bold hover:bg-white/10 transition-all"
                    >
                      View on FB <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
