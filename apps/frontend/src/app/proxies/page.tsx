import { prisma } from "@/lib/prisma";
import { Sidebar } from "@/components/Sidebar";
import { Globe, Plus, Zap, Shield } from "lucide-react";

export default async function ProxiesPage() {
  const proxies = await prisma.proxy.findMany({
    orderBy: { lastUsed: "desc" },
  });

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#050505] text-white">
      <Sidebar />
      <main className="flex-1 p-8">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-black italic uppercase">Proxies<span className="text-primary">.</span></h1>
            <p className="text-white/40">Rotate your IP address to bypass marketplace search limits.</p>
          </div>
          <button className="bg-primary text-black px-6 py-3 rounded-2xl font-black flex items-center gap-2 hover:scale-105 transition-all">
            <Plus className="w-5 h-5" /> ADD PROXY
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {proxies.length === 0 ? (
            <div className="col-span-full p-12 text-center bg-white/5 rounded-3xl border border-dashed border-white/10">
               <Globe className="w-12 h-12 text-white/10 mx-auto mb-4" />
               <p className="text-white/20 italic">No proxies added yet. Scraper is currently using local IP.</p>
            </div>
          ) : (
            proxies.map((p) => (
              <div key={p.id} className="bg-white/5 border border-white/10 rounded-3xl p-6 relative group overflow-hidden">
                <div className="flex items-center gap-4 mb-6">
                   <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-primary">
                     <Globe className="w-6 h-6" />
                   </div>
                   <div>
                     <h3 className="text-lg font-bold">{p.host}</h3>
                     <p className="text-xs text-white/40 font-bold tracking-widest uppercase">Port: {p.port}</p>
                   </div>
                </div>

                <div className="flex items-center gap-4 mt-6">
                  <div className="bg-white/5 px-4 py-2 rounded-xl flex items-center gap-2 text-[10px] font-black uppercase text-green-500">
                    <Zap className="w-3 h-3" /> High Speed
                  </div>
                  <div className="bg-white/5 px-4 py-2 rounded-xl flex items-center gap-2 text-[10px] font-black uppercase text-blue-500">
                    <Shield className="w-3 h-3" /> Encrypted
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
