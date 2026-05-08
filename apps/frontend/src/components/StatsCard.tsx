interface StatsCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: string;
  subtitle?: string;
}

export function StatsCard({ title, value, icon, trend, subtitle }: StatsCardProps) {
  return (
    <div className="glass p-6 rounded-2xl flex flex-col gap-4">
      <div className="flex justify-between items-start">
        <span className="text-foreground/40 text-xs font-bold uppercase tracking-wider">{title}</span>
        <div className="p-2 bg-white/5 rounded-lg text-primary">{icon}</div>
      </div>
      <div>
        <div className="flex items-baseline gap-3">
          <span className="text-3xl font-bold">{value}</span>
          {trend && <span className="text-green-500 text-xs font-bold">{trend}</span>}
        </div>
        {subtitle && <p className="text-foreground/40 text-xs mt-1">{subtitle}</p>}
      </div>
    </div>
  );
}
