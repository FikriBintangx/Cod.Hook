"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Target, 
  History, 
  Settings, 
  ShieldAlert, 
  Users, 
  Package, 
  BarChart3, 
  Globe 
} from "lucide-react";

export function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/" },
    { name: "Hunt Targets", icon: Target, path: "/targets" },
    { name: "History (Hits)", icon: History, path: "/history" },
    { name: "Inventory (Stok)", icon: Package, path: "/inventory" },
    { name: "FB Accounts", icon: Users, path: "/accounts" },
    { name: "Proxies", icon: Globe, path: "/proxies" },
    { name: "Daily Report", icon: BarChart3, path: "/reports" },
    { name: "Settings", icon: Settings, path: "/settings" },
  ];

  return (
    <aside className="w-full md:w-64 bg-[#0a0a0a] border-r border-white/5 flex flex-col h-full md:h-screen sticky top-0">
      <div className="p-6">
        <h1 className="text-2xl font-black italic uppercase tracking-tighter flex items-center gap-2">
          <ShieldAlert className="text-primary w-8 h-8" />
          HUNTER<span className="text-primary">V3</span>
        </h1>
        <p className="text-[10px] text-white/20 font-bold uppercase tracking-widest mt-1">
          Ultimate Marketplace Sniper
        </p>
      </div>

      <nav className="flex-1 px-4 py-2 flex flex-col gap-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.path;
          return (
            <Link
              key={item.path}
              href={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold text-sm ${
                isActive 
                ? "bg-primary text-black" 
                : "text-white/40 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon className="w-5 h-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/5">
        <div className="bg-white/5 p-4 rounded-2xl">
          <p className="text-[10px] font-black text-white/20 uppercase tracking-tighter">Status</p>
          <div className="flex items-center gap-2 mt-1">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <p className="text-xs font-bold text-green-500 uppercase">System Online</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
