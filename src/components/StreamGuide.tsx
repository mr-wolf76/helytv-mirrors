import React from 'react';
import { 
  ShieldCheck, 
  Sparkles, 
  MousePointerClick, 
  Cpu, 
  Wifi, 
  AlertTriangle, 
  Lock, 
  CheckCircle2, 
  Smartphone, 
  Monitor 
} from 'lucide-react';

export const StreamGuide: React.FC = () => {
  return (
    <div id="min-ads-guide" className="rounded-2xl bg-gradient-to-b from-[#111827] to-[#0b101b] border border-slate-700/80 p-6 md:p-8 shadow-xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700/60 pb-6 mb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-bold uppercase tracking-wider mb-2">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            Ad-Free Streaming Master Guide
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            How to Watch Live Streams with <span className="text-amber-400">Zero / Minimum Ads</span>
          </h2>
          <p className="text-slate-400 text-sm mt-1 max-w-2xl">
            Follow these golden rules to bypass fake pop-ups, avoid malware redirects, and get clean, stutter-free video playback.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        {/* Step 1 */}
        <div className="bg-[#162032] border border-slate-700/70 rounded-xl p-5 relative overflow-hidden flex flex-col justify-between">
          <div className="absolute -top-3 -right-2 text-6xl font-black text-slate-700/20 pointer-events-none">
            01
          </div>
          <div>
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 mb-3.5">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white mb-1.5">
              1. Use an Ad Shield Browser
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Open the bookmarks using <strong>Brave Browser</strong> or install <strong>uBlock Origin</strong> on Chrome/Edge. This blocks 99% of sneaky click-jackers and overlay ads before they load.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-700/50 flex items-center gap-1.5 text-xs text-blue-300 font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            Works on PC & Android/iOS
          </div>
        </div>

        {/* Step 2 */}
        <div className="bg-[#162032] border border-slate-700/70 rounded-xl p-5 relative overflow-hidden flex flex-col justify-between">
          <div className="absolute -top-3 -right-2 text-6xl font-black text-slate-700/20 pointer-events-none">
            02
          </div>
          <div>
            <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-3.5">
              <MousePointerClick className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white mb-1.5">
              2. The "Double-Click" Rule
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Most free players open a sponsor tab on the first click. <strong>Do not panic</strong>—simply close the new tab immediately and return to click Play again. The stream will begin smoothly.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-700/50 flex items-center gap-1.5 text-xs text-amber-300 font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            Never install downloaded .exe/files
          </div>
        </div>

        {/* Step 3 */}
        <div className="bg-[#162032] border border-slate-700/70 rounded-xl p-5 relative overflow-hidden flex flex-col justify-between">
          <div className="absolute -top-3 -right-2 text-6xl font-black text-slate-700/20 pointer-events-none">
            03
          </div>
          <div>
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-3.5">
              <Wifi className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white mb-1.5">
              3. Bypass ISP Site Blocks
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              If a link says "This site can't be reached", switch your device DNS to <strong>1.1.1.1 (Cloudflare)</strong> or <strong>8.8.8.8 (Google)</strong>. Or use one of the backup mirror URLs listed below.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-700/50 flex items-center gap-1.5 text-xs text-emerald-300 font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            100% Free & No speed throttling
          </div>
        </div>
      </div>

      {/* Quick Comparison Bar */}
      <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-4 sm:p-5">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-amber-400" />
          Quick Safety Checklist Before Watching
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="flex items-start gap-2 bg-slate-800/50 p-2.5 rounded-lg border border-slate-700/40">
            <span className="text-emerald-400 font-bold text-base leading-none">✓</span>
            <span className="text-slate-300"><strong>Never enter credit cards</strong> – Official HelyTV & mirrors are 100% free.</span>
          </div>
          <div className="flex items-start gap-2 bg-slate-800/50 p-2.5 rounded-lg border border-slate-700/40">
            <span className="text-emerald-400 font-bold text-base leading-none">✓</span>
            <span className="text-slate-300"><strong>Ignore "Update Flash/Video Player"</strong> – Streams use native HTML5 video.</span>
          </div>
          <div className="flex items-start gap-2 bg-slate-800/50 p-2.5 rounded-lg border border-slate-700/40">
            <span className="text-emerald-400 font-bold text-base leading-none">✓</span>
            <span className="text-slate-300"><strong>Use Server 1 / Server 2 toggle</strong> if one stream starts buffering.</span>
          </div>
          <div className="flex items-start gap-2 bg-slate-800/50 p-2.5 rounded-lg border border-slate-700/40">
            <span className="text-emerald-400 font-bold text-base leading-none">✓</span>
            <span className="text-slate-300"><strong>Bookmark this portal</strong> (Ctrl+D / Cmd+D) to keep fresh working domains.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
