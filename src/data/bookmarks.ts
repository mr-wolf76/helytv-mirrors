import { BookmarkSite } from '../types';

export const POPULAR_SITES: BookmarkSite[] = [
  {
    id: 'helytv-xyz',
    name: 'HelyTV Official',
    url: 'https://helytv.xyz',
    category: 'sports',
    badge: 'Mirror #1',
    status: 'online',
    adLevel: 'low-ads',
    adScore: 1,
    isPrimary: true,
    customFavicon: 'https://helytv.xyz/icon.png',
    description: 'Main official streaming hub for HD live cricket, football, sports tournaments, and live TV channels.',
    highlights: [],
    tipsForLeastAds: '',
    serverSpeed: 'Fastest Server',
    supportedSports: ['Cricket', 'Football', 'F1', 'UFC']
  },
  {
    id: 'colalive',
    name: 'ColaLive Official',
    url: 'https://colalive.pages.dev/',
    category: 'sports',
    badge: 'Mirror #2',
    status: 'online',
    adLevel: 'low-ads',
    adScore: 1,
    isPrimary: true,
    customFavicon: 'https://colatv60.live/favicon.png',
    description: 'Dedicated sports streaming mirror providing HD coverage for all football leagues and NBA basketball matches.',
    highlights: [],
    tipsForLeastAds: '',
    serverSpeed: 'Ultra Fast',
    supportedSports: ['Football', 'Basketball', 'NBA']
  },
  {
    id: 'yosintv76',
    name: 'YosinTV Official',
    url: 'https://yosintv76.pages.dev/',
    category: 'sports',
    badge: 'Mirror #3',
    status: 'online',
    adLevel: 'low-ads',
    adScore: 1,
    isPrimary: true,
    customFavicon: 'https://yosin-tv.getemoji.online/logo.png',
    logoBg: 'bg-white',
    description: 'High-speed official YosinTV mirror for buffer-free live cricket, ISL, and international football matches.',
    highlights: [],
    tipsForLeastAds: '',
    serverSpeed: 'Ultra Fast',
    supportedSports: ['Cricket', 'Football', 'IPL']
  },
  {
    id: 'timstreams',
    name: 'TimStreams.st Officials',
    url: 'https://timstreams.pages.dev/',
    category: 'sports',
    badge: 'Mirror #4',
    status: 'fast',
    adLevel: 'low-ads',
    adScore: 1,
    isPrimary: true,
    customFavicon: 'https://timstreams.pages.dev/favicon.ico',
    description: 'Direct sports streaming portal with multiple servers for cricket, football, NBA, and racing events.',
    highlights: [],
    tipsForLeastAds: '',
    serverSpeed: 'Ultra Fast',
    supportedSports: ['Cricket', 'Football', 'NBA', 'F1']
  },
  {
    id: 'streamed-bzh',
    name: 'Streamed.st Official',
    url: 'https://streamed-bzh.pages.dev/',
    category: 'sports',
    badge: 'Mirror #5',
    status: 'online',
    adLevel: 'low-ads',
    adScore: 1,
    isPrimary: true,
    customFavicon: 'https://streamed.st/favicon.png',
    description: 'Fast streaming mirror featuring live match schedules, clean video player, and multi-sport feeds.',
    highlights: [],
    tipsForLeastAds: '',
    serverSpeed: 'Ultra Fast',
    supportedSports: ['Football', 'Cricket', 'Motorsport']
  },
  {
    id: 'helytv76-xyz',
    name: 'HelyTV Mirror',
    url: 'https://helytv76.xyz',
    category: 'sports',
    badge: 'Mirror #6',
    status: 'fast',
    adLevel: 'low-ads',
    adScore: 1,
    isPrimary: true,
    customFavicon: 'https://helytv.xyz/icon.png',
    description: 'Reliable backup mirror that works in all countries and bypasses local internet provider blocks.',
    highlights: [],
    tipsForLeastAds: '',
    serverSpeed: 'Fast Backup',
    supportedSports: ['Cricket', 'Football', 'Kabaddi']
  }
];

export const AD_LEVEL_CONFIG = {
  'zero-ads': {
    label: 'No Ads',
    bg: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    dot: 'bg-emerald-400',
    description: 'Clean & Safe: No annoying pop-up ads.'
  },
  'low-ads': {
    label: 'Low Ads (1-Click)',
    bg: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    dot: 'bg-emerald-400',
    description: 'Minimal: Close single initial popup to watch.'
  },
  'moderate-ads': {
    label: 'Standard',
    bg: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    dot: 'bg-amber-400',
    description: 'May have 1-2 ads on play.'
  },
  'adblock-recommended': {
    label: 'Use AdBlock',
    bg: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    dot: 'bg-rose-400',
    description: 'Recommended to use with AdBlock.'
  }
};
