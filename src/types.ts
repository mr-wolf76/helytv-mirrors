export type AdLevel = 'zero-ads' | 'low-ads' | 'moderate-ads' | 'adblock-recommended';

export interface BookmarkSite {
  id: string;
  name: string;
  url: string;
  category: 'sports' | 'cricket' | 'football' | 'streaming' | 'utilities' | 'tools';
  logoUrl?: string;
  iconName?: string;
  customFavicon?: string;
  logoBg?: string;
  badge?: string;
  status: 'online' | 'backup' | 'high-traffic' | 'fast';
  adLevel: AdLevel;
  adScore: number;
  description: string;
  highlights: string[];
  tipsForLeastAds: string;
  serverSpeed?: 'Ultra Fast' | 'Fast' | 'Standard' | string;
  supportedSports?: string[];
  isPrimary?: boolean;
}

export interface UserCustomBookmark {
  id: string;
  name: string;
  url: string;
  category: string;
  description: string;
  adLevel: AdLevel;
  tipsForLeastAds?: string;
  addedAt: number;
}
