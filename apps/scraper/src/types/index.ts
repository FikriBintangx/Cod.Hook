export interface MarketplaceListing {
  id: string;
  title: string;
  price: number;
  location: string;
  link: string;
  imageUrl?: string;
  isSold: boolean;
  
  // New Fields for V3.0
  bh?: number;
  condition?: string;
  storage?: string;
  profit?: number;
  targetId?: string;
  isScam?: boolean;
  scamScore?: number;
  sellerName?: string;
  sellerJoined?: string;
  sellerRating?: number;
}

export interface ScraperConfig {
  searchQuery: string;
  locationSlug?: string;
  maxPrice?: number;
}
