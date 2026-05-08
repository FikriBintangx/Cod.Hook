"use client";

import { useEffect, useState, useRef } from "react";
import { Terminal as TerminalIcon, RefreshCw, Trash2 } from "lucide-react";

interface Log {
  id: string;
  message: string;
  level: string;
  timestamp: string;
}

export function Terminal() {
  const [logs, setLogs] = useState<Log[]>([]);
  const [isPaused, setIsPaused] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const fetchLogs = async () => {
    if (isPaused) return;
    try {
      const res = await fetch("/api/logs");
      const data = await res.json();
      setLogs(data);
    } catch (error) {
      console.error("Failed to fetch logs", error);
    }
  };

  useEffect(() => {
    const handleClear = () => setLogs([]);
    window.addEventListener('clear-terminal', handleClear);
    
    fetchLogs();
    const interval = setInterval(fetchLogs, 1000);
    
    return () => {
      window.removeEventListener('clear-terminal', handleClear);
      clearInterval(interval);
    };
  }, [isPaused]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="flex items-center justify-between px-2">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <TerminalIcon className="w-5 h-5 text-primary" />
          Live Hunter Console
        </h3>
        <div className="flex gap-2">
          <button 
            onClick={() => setIsPaused(!isPaused)}
            className={`p-2 rounded-lg transition-all ${isPaused ? 'bg-yellow-500/20 text-yellow-500' : 'bg-white/5 text-white/40'}`}
            title={isPaused ? "Resume" : "Pause"}
          >
            <RefreshCw className={`w-4 h-4 ${!isPaused && 'animate-spin-slow'}`} />
          </button>
          <button 
            onClick={() => {
              const text = logs.map(l => `[${new Date(l.timestamp).toLocaleTimeString()}] ${l.message}`).join('\n');
              navigator.clipboard.writeText(text);
              alert('Logs copied to clipboard!');
            }}
            className="p-2 rounded-lg bg-white/5 text-white/40 hover:text-white transition-all"
            title="Copy Logs"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg>
          </button>
        </div>
      </div>
      
      <div className="relative group">
        {/* Glow Effect */}
        <div className="absolute -inset-0.5 bg-primary/20 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-1000"></div>
        
        <div className="relative bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden font-mono text-sm">
          {/* Terminal Header */}
          <div className="flex items-center gap-2 px-4 py-2 border-b border-white/5 bg-white/5">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" />
            </div>
            <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold ml-2">Session: fb-market-hunter-v2</span>
          </div>

          {/* Logs Container */}
          <div 
            ref={scrollRef}
            className="h-64 overflow-y-auto p-4 flex flex-col gap-1 scrollbar-thin scrollbar-thumb-white/10"
          >
            {!Array.isArray(logs) || logs.length === 0 ? (
              <div className="text-white/20 italic">
                {!Array.isArray(logs) ? "Error loading logs..." : "Waiting for logs..."}
              </div>
            ) : (
              logs.map((log) => (
                <div key={log.id} className="flex gap-3 animate-in fade-in slide-in-from-left-1 duration-300">
                  <span className="text-white/20 shrink-0">
                    [{new Date(log.timestamp).toLocaleTimeString()}]
                  </span>
                  <span className={
                    log.level === 'ERROR' ? 'text-red-400' : 
                    log.level === 'WARN' ? 'text-yellow-400' : 
                    'text-green-400/90'
                  }>
                    {log.message}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
