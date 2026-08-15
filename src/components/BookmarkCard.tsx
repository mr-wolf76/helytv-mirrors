import React, { useState } from 'react';
import { BookmarkSite } from '../types';
import { AD_LEVEL_CONFIG } from '../data/bookmarks';
import { 
  ExternalLink, 
  Copy, 
  Check, 
  Activity, 
  ArrowUpRight,
  Tv
} from 'lucide-react';

interface BookmarkCardProps {
  site: BookmarkSite;
  indexNumber?: number;
  onOpenGuideModal?: (site: BookmarkSite) => void;
}

export const BookmarkCard: React.FC<BookmarkCardProps> = ({ site }) => {
  const [copied, setCopied] = useState(false);
  const [imgErrorIndex, setImgErrorIndex] = useState(0);

  const adConfig = AD_LEVEL_CONFIG[site.adLevel];

  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(site.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Get domain name without https:// and trailing slashes
  const domainName = site.url.replace(/^https?:\/\//, '').replace(/\/$/, '');
  const originUrl = site.url.replace(/\/$/, '');

  // Ordered fallback sources for favicons
  const iconSources = [
    site.customFavicon,
    `https://www.google.com/s2/favicons?domain=${domainName}&sz=128`,
    `https://icons.duckduckgo.com/ip3/${domainName}.ico`,
    `${originUrl}/favicon.ico`,
    `${originUrl}/favicon.png`
  ].filter(Boolean) as string[];

  const currentIconUrl = iconSources[imgErrorIndex];

  const handleImageError = () => {
    if (imgErrorIndex < iconSources.length - 1) {
      setImgErrorIndex(prev => prev + 1);
    } else {
      setImgErrorIndex(iconSources.length);
    }
  };

  const isWhiteLogoBg = site.logoBg === 'bg-white' || site.id === 'yosintv76';

  return (
    <a 
      href={site.url}
      target="_blank"
      rel="noopener noreferrer"
      id={`bookmark-${site.id}`}
      className={`group relative rounded-xl border transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer no-underline block ${
        site.isPrimary 
          ? 'bg-gradient-to-b from-[#131d2e] to-[#0b121e] border-amber-500/40 hover:border-amber-500 shadow-[0_4px_20px_rgba(249,115,22,0.08)] hover:shadow-[0_8px_30px_rgba(249,115,22,0.18)] hover:-translate-y-0.5' 
          : 'bg-[#0f1724] border-slate-800 hover:border-slate-600 shadow-md hover:shadow-lg hover:-translate-y-0.5'
      }`}
    >
      {/* Glow highlight on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

      {/* Top Banner / Badges */}
      <div className="p-4 sm:p-5 pb-2.5">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-1.5 flex-wrap">
            {site.badge && (
              <span className={`text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                site.isPrimary 
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' 
                  : 'bg-slate-800 text-slate-300 border border-slate-700'
              }`}>
                {site.badge}
              </span>
            )}

            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium border ${adConfig.bg}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${adConfig.dot} animate-pulse`} />
              {adConfig.label}
            </span>
          </div>

          <button
            onClick={handleCopy}
            type="button"
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer relative z-10"
            title="Copy URL"
            id={`copy-btn-${site.id}`}
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Logo and Name */}
        <div className="flex items-start gap-3 mt-1">
          <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-lg p-1.5 flex items-center justify-center shrink-0 shadow-inner group-hover:scale-105 transition-transform overflow-hidden ${
            isWhiteLogoBg 
              ? 'bg-white border border-white shadow-sm' 
              : 'bg-slate-800/90 border border-slate-700/80'
          }`}>
            {imgErrorIndex < iconSources.length && currentIconUrl ? (
              <img 
                src={currentIconUrl} 
                alt={`${site.name} logo`}
                className="w-full h-full object-contain rounded-md"
                referrerPolicy="no-referrer"
                onError={handleImageError}
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center rounded-md bg-gradient-to-br from-amber-500/20 to-blue-500/20 text-amber-400">
                <Tv className="w-4 h-4" />
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="font-bold text-white group-hover:text-amber-400 transition-colors flex items-center gap-1 text-sm sm:text-base leading-snug">
              <span className="truncate">{site.name}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity shrink-0 text-amber-400" />
            </div>
            <p className="text-[11px] text-slate-400 font-mono flex items-center gap-1 mt-0.5 truncate">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block shrink-0"></span>
              <span className="truncate">{domainName}</span>
            </p>
          </div>
        </div>

        {/* Description */}
        <p className="text-slate-300 text-xs mt-2.5 leading-relaxed line-clamp-2 sm:line-clamp-none">
          {site.description}
        </p>
      </div>

      {/* Action Footer */}
      <div className="p-3 sm:p-4 pt-2.5 mt-1 border-t border-slate-800/80 flex items-center justify-between gap-2 bg-slate-900/30">
        <div className="flex items-center gap-1.5 text-xs text-slate-400">
          <Activity className="w-3 h-3 text-emerald-400" />
          <span className="text-[11px] font-medium">{site.serverSpeed || 'Ultra Fast CDN'}</span>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg bg-amber-500 group-hover:bg-amber-400 text-slate-950 text-xs font-bold transition-all shadow-sm group-hover:scale-102">
          <span>Launch Stream</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </div>
      </div>
    </a>
  );
};
