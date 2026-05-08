import { prisma } from "@/lib/prisma";
import { Sidebar } from "@/components/Sidebar";
import { Users, ShieldCheck, Plus, AlertCircle } from "lucide-react";

export default async function AccountsPage() {
  const accounts = await prisma.fBAccount.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#050505] text-white">
      <Sidebar />
      <main className="flex-1 p-8">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-black italic uppercase">FB Accounts<span className="text-primary">.</span></h1>
            <p className="text-white/40">Manage accounts for automatic rotation and stealth.</p>
          </div>
          <button className="bg-white text-black px-6 py-3 rounded-2xl font-black flex items-center gap-2 hover:bg-primary transition-all">
            <Plus className="w-5 h-5" /> CONNECT ACCOUNT
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {accounts.length === 0 ? (
            <div className="col-span-full p-12 text-center bg-white/5 rounded-3xl border border-dashed border-white/10">
               <Users className="w-12 h-12 text-white/10 mx-auto mb-4" />
               <p className="text-white/20 italic">No accounts connected yet. Add at least one for better results.</p>
            </div>
          ) : (
            accounts.map((acc) => (
              <div key={acc.id} className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:bg-white/[0.07] transition-all">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                    <Users className="w-6 h-6" />
                  </div>
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${
                    acc.status === 'ACTIVE' ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'
                  }`}>
                    {acc.status}
                  </span>
                </div>
                
                <h3 className="text-lg font-bold truncate mb-1">{acc.email}</h3>
                <p className="text-xs text-white/20 font-bold mb-6">Last used: {new Date(acc.lastUsed).toLocaleString('id-ID')}</p>

                <div className="flex items-center gap-2 text-[10px] font-black uppercase text-green-500 bg-green-500/10 p-2 rounded-xl">
                  <ShieldCheck className="w-3 h-3" /> Protected by rotation
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
