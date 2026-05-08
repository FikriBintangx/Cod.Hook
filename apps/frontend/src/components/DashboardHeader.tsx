"use client";

import { useState } from "react";
import { ScraperControl } from "./ScraperControl";
import { AddTargetModal } from "./AddTargetModal";
import { SettingsModal } from "./SettingsModal";
import { useRouter } from "next/navigation";
import { Settings, Plus } from "lucide-react";

export function DashboardHeader({ initialScraperStatus, config }: { initialScraperStatus: boolean, config: any }) {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const router = useRouter();

  return (
    <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white/[0.03] border border-white/5 p-6 md:p-8 rounded-3xl backdrop-blur-md shadow-2xl gap-6">
      <div>
        <p className="text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-1">Systems Online</p>
        <h2 className="text-2xl md:text-4xl font-black tracking-tight">Control Center</h2>
      </div>
      <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
        <ScraperControl initialStatus={initialScraperStatus} />
        
        <div className="flex items-center gap-2 flex-1 sm:flex-none">
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold rounded-xl transition-all text-sm"
          >
            <Plus className="w-4 h-4 text-primary" />
            <span>New Target</span>
          </button>
          
          <button 
            onClick={() => setIsSettingsModalOpen(true)}
            className="p-3 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-xl transition-all"
            title="Settings"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>

      <AddTargetModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        onAdd={() => router.refresh()} 
      />

      <SettingsModal 
        isOpen={isSettingsModalOpen} 
        onClose={() => setIsSettingsModalOpen(false)} 
        config={config}
        onSave={() => router.refresh()} 
      />
    </header>
  );
}
