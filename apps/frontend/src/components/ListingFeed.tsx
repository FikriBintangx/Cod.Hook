import { ExternalLink } from "lucide-react";

interface Listing {
  id: string;
  title: string;
  price: number;
  location: string;
  listingUrl: string;
  profit: number;
  createdAt: Date;
  searchTarget: { model: string };
}

export function ListingFeed({ listings }: { listings: Listing[] }) {
  return (
    <div className="flex flex-col gap-4">
      {listings.map((l) => (
        <div key={l.id} className="glass p-4 rounded-xl flex flex-col gap-3 group hover:border-primary/30 transition-all">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary px-2 py-0.5 bg-primary/10 rounded border border-primary/20">
              {l.searchTarget.model}
            </span>
            <span className="text-[10px] text-foreground/30">{new Date(l.createdAt).toLocaleTimeString()}</span>
          </div>
          
          <div>
            <h4 className="text-sm font-bold line-clamp-1 group-hover:text-primary transition-colors">{l.title}</h4>
            <p className="text-xs text-foreground/40 mt-0.5">{l.location}</p>
          </div>

          <div className="flex justify-between items-center mt-2">
            <div className="flex flex-col">
              <span className="text-lg font-bold text-primary">Rp {l.price.toLocaleString('id-ID')}</span>
              <span className="text-[10px] font-bold text-green-500 underline underline-offset-2">
                Profit: Rp {(l.profit || 0).toLocaleString('id-ID')}
              </span>
            </div>
            <a 
              href={l.url} 
              target="_blank" 
              className="p-2 bg-white/5 rounded-lg hover:bg-primary hover:text-black transition-all"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      ))}
      {listings.length === 0 && (
        <div className="p-8 text-center text-foreground/20 italic text-sm">
          No recent activity...
        </div>
      )}
    </div>
  );
}
