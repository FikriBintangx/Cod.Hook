import { prisma } from "@/lib/prisma";
import { Sidebar } from "@/components/Sidebar";
import { Package, TrendingUp, DollarSign } from "lucide-react";

export default async function InventoryPage() {
  const stock = await prisma.listing.findMany({
    where: { status: "BOUGHT" },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#050505] text-white">
      <Sidebar />
      <main className="flex-1 p-8">
        <header className="mb-10">
          <h1 className="text-4xl font-black italic uppercase italic">Stock Room<span className="text-primary">.</span></h1>
          <p className="text-white/40">Manage your active inventory and sales tracking.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white/5 p-6 rounded-3xl border border-white/10">
            <TrendingUp className="text-primary mb-2" />
            <p className="text-sm text-white/40">Total Active Stock</p>
            <p className="text-3xl font-black">{stock.length} Units</p>
          </div>
          <div className="bg-white/5 p-6 rounded-3xl border border-white/10">
            <DollarSign className="text-green-500 mb-2" />
            <p className="text-sm text-white/40">Total Invested</p>
            <p className="text-3xl font-black">Rp {stock.reduce((a, b) => a + b.price, 0).toLocaleString('id-ID')}</p>
          </div>
        </div>

        <div className="bg-white/5 rounded-3xl border border-white/10 p-8 text-center">
           <p className="text-white/20 italic">No inventory items marked yet. Move a hit to 'Bought' to see it here.</p>
        </div>
      </main>
    </div>
  );
}
