import React, { useEffect, useState, useMemo } from 'react';
import { 
  Bookmark, 
  Globe, 
  Tv, 
  ChevronDown, 
  Search, 
  Share2, 
  Check, 
  HelpCircle, 
  Smartphone, 
  Laptop, 
  Star,
  ShieldCheck,
  Zap,
  Radio,
  Trophy
} from 'lucide-react';
import { AdSense } from './components/AdSense';
import { POPULAR_SITES } from './data/bookmarks';
import { BookmarkCard } from './components/BookmarkCard';
import { ShareModal } from './components/ShareModal';
import { PWAInstallPrompt, HeaderInstallButton } from './components/PWAInstallPrompt';

const FAQItem = ({ question, answer }: { question: string, answer: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <article className="border border-slate-800 bg-[#0f172a] rounded-xl mb-2.5 overflow-hidden shadow-sm">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left px-4 sm:px-5 py-3 sm:py-3.5 flex items-center justify-between font-bold text-white hover:bg-slate-800/50 transition-colors cursor-pointer text-xs sm:text-sm"
        aria-expanded={isOpen}
      >
        <span className="pr-2">{question}</span>
        <ChevronDown className={`w-4 h-4 text-amber-400 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="px-4 sm:px-5 pb-4 pt-1 text-slate-300 text-xs sm:text-sm leading-relaxed border-t border-slate-800/80">
          {answer}
        </div>
      )}
    </article>
  );
};

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [copiedShareNotice, setCopiedShareNotice] = useState(false);

  useEffect(() => {
    // Read search param from URL if present (e.g. ?q=cricket or ?search=helytv)
    const params = new URLSearchParams(window.location.search);
    const initialQuery = params.get('q') || params.get('search');
    if (initialQuery) {
      setSearchQuery(initialQuery);
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleShareClick = async () => {
    const shareData = {
      title: 'HelyTV Official — Live Sports Streaming Mirror Network',
      text: 'Watch Live Cricket, IPL, Football, Premier League, UCL, F1, and UFC free with verified working mirrors on HelyTV:',
      url: window.location.href,
    };

    if (navigator.share && typeof navigator.canShare === 'function' ? navigator.canShare(shareData) : Boolean(navigator.share)) {
      try {
        await navigator.share(shareData);
      } catch (error) {
        // If user cancelled, or if share sheet failed, open the interactive modal
        if ((error as Error)?.name !== 'AbortError') {
          setIsShareModalOpen(true);
        }
      }
    } else {
      // Fallback to rich Share Modal showing all apps (WhatsApp, Telegram, Twitter, FB, Reddit, etc.)
      setIsShareModalOpen(true);
    }
  };

  // Filter sites based on search query
  const filteredSites = useMemo(() => {
    if (!searchQuery.trim()) return POPULAR_SITES;
    const query = searchQuery.toLowerCase();
    return POPULAR_SITES.filter(site => {
      return (
        site.name.toLowerCase().includes(query) ||
        site.url.toLowerCase().includes(query) ||
        site.description.toLowerCase().includes(query) ||
        (site.supportedSports && site.supportedSports.some(s => s.toLowerCase().includes(query)))
      );
    });
  }, [searchQuery]);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#070b14] text-slate-100 selection:bg-amber-500 selection:text-slate-950 overflow-x-hidden">
      
      {/* Top Navigation Bar - Sleek & Compact */}
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#070b14]/95 backdrop-blur-md shadow-lg border-b border-slate-800'
            : 'bg-[#070b14]/80 backdrop-blur-sm border-b border-slate-800/40'
        }`}
      >
        <div className="max-w-6xl mx-auto px-3 sm:px-6 flex items-center justify-between h-13 sm:h-14">
          {/* Logo */}
          <a href="/" className="flex items-center gap-1.5 shrink-0 group" title="HelyTV Official Portal Home">
            <span className="text-xl sm:text-2xl font-black italic text-white tracking-tighter group-hover:text-amber-400 transition-colors">
              HELY <span className="text-amber-500">TV</span>
            </span>
            <span className="bg-amber-500 text-slate-950 text-[9px] sm:text-[10px] font-black px-1.5 py-0.2 rounded uppercase tracking-wider -skew-x-12 inline-block ml-0.5 shadow-sm">
              PORTAL
            </span>
          </a>

          {/* Header Actions */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <HeaderInstallButton />
            <button
              onClick={handleShareClick}
              id="header-share-btn"
              className="text-amber-400 hover:bg-amber-500/10 p-2 sm:px-3 sm:py-1.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all border border-amber-500/30 active:scale-95 shrink-0 cursor-pointer"
              title="Share HelyTV with Friends"
            >
              <Share2 className="w-4 h-4 text-amber-400" />
              <span className="hidden sm:inline">Share</span>
            </button>

            <a
              href="https://discord.gg/helytv"
              target="_blank"
              rel="noopener noreferrer"
              id="discord-btn"
              className="text-[#5865F2] hover:bg-[#5865F2]/10 p-2 sm:px-3.5 sm:py-1.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all border border-[#5865F2]/30 active:scale-95 shrink-0"
              title="Join HelyTV Discord Community"
            >
              <i className="fab fa-discord text-base sm:text-sm"></i>
              <span className="hidden sm:inline">Discord</span>
            </a>

            <a
              href="https://t.me/helytv"
              target="_blank"
              rel="noopener noreferrer"
              id="telegram-btn"
              className="text-[#29b6f6] hover:bg-[#29b6f6]/10 p-2 sm:px-3.5 sm:py-1.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all border border-[#29b6f6]/30 active:scale-95 shrink-0"
              title="Join HelyTV Telegram Channel"
            >
              <i className="fab fa-telegram text-base sm:text-sm"></i>
              <span className="hidden sm:inline">Telegram</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Welcome Banner */}
      <section className="pt-18 sm:pt-20 pb-4 sm:pb-6 px-3 sm:px-6 max-w-6xl mx-auto w-full google-ad-ignore" data-google-ad-ignore="true" aria-label="Official Streaming Directory Overview">
        <div className="rounded-2xl bg-gradient-to-b from-[#111c30] via-[#0f172a] to-[#0b1220] border border-slate-800 p-4 sm:p-6 md:p-8 relative overflow-hidden shadow-xl text-center md:text-left">
          <div className="absolute -right-16 -top-16 w-60 h-60 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-[11px] sm:text-xs font-bold text-amber-300 mb-2.5">
              <Globe className="w-3.5 h-3.5" />
              Official Verified Live Sports Streaming Mirrors & Working Proxies
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight leading-tight mb-3 sm:mb-4">
              Choose a Mirror to <span className="text-amber-500">Watch Live Sports Online</span>
            </h1>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
              <button
                onClick={handleShareClick}
                id="share-portal-btn"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-slate-950 text-xs sm:text-sm font-black transition-all shadow-md active:scale-95 cursor-pointer"
              >
                <Share2 className="w-4 h-4 text-slate-950" />
                <span>Share This Page</span>
              </button>

              <div className="inline-flex items-center gap-2 text-xs text-slate-300 bg-slate-900/80 px-3.5 py-2.5 rounded-xl border border-slate-800">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="font-semibold">{POPULAR_SITES.length} Verified Mirrors Online</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="flex-grow max-w-6xl mx-auto px-3 sm:px-6 pb-12 w-full space-y-8 sm:space-y-10">

        {/* Official Mirrors Grid Section */}
        <section aria-label="Official Streaming Mirrors" id="mirrors" className="google-ad-ignore" data-google-ad-ignore="true">
          {/* Header & Search */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-4 sm:mb-5">
            <div>
              <div className="inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-wider text-amber-400 mb-0.5">
                <Tv className="w-3.5 h-3.5" /> Working Mirrors & Proxies
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">
                Official Streaming Mirrors
              </h2>
            </div>

            {/* Quick Search */}
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search mirror, website or sport..."
                id="mirror-search-input"
                className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl pl-9 pr-4 py-2 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-amber-500 shadow-inner transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white bg-slate-800 px-2 py-0.5 rounded cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Cards Grid */}
          {filteredSites.length === 0 ? (
            <div className="rounded-2xl border border-slate-800 bg-[#0f172a] p-8 text-center">
              <Globe className="w-10 h-10 text-slate-500 mx-auto mb-2" />
              <h3 className="text-base font-bold text-white mb-1">No mirror found for "{searchQuery}"</h3>
              <button
                onClick={() => setSearchQuery('')}
                className="mt-2.5 px-4 py-2 rounded-xl bg-amber-500 text-slate-950 text-xs font-bold hover:bg-amber-400 transition-colors cursor-pointer"
              >
                Show All Mirrors
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-4">
              {filteredSites.map((site, index) => (
                <BookmarkCard key={site.id} site={site} indexNumber={index + 1} />
              ))}
            </div>
          )}
        </section>

        {/* AdSense Placement */}
        <div className="w-full flex items-center justify-center min-h-[90px] my-2 overflow-hidden">
          <AdSense slot="4730947456" />
        </div>

        {/* 🌟 Visual Bookmark / Save Guide */}
        <section className="bg-gradient-to-br from-[#0e1628] via-[#0d1524] to-[#0a101b] border border-slate-800 rounded-2xl p-4 sm:p-6 md:p-8 relative overflow-hidden shadow-xl" aria-label="Bookmark Instructions">
          <div className="absolute top-0 right-0 w-60 h-60 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-4 border-b border-slate-800/80">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center shadow-inner shrink-0">
                  <Bookmark className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-black text-white uppercase tracking-wide">
                    How to Bookmark & Save This Hub
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Save this official directory so you always have direct access when stream links change.
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700 text-xs font-bold text-amber-300 shrink-0 self-start sm:self-auto">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>1-Tap Instant Access</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Mobile Device Guide */}
              <div className="bg-[#141e30] p-4 sm:p-5 rounded-xl border border-slate-700/70 hover:border-amber-500/50 transition-colors flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center">
                        <Smartphone className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-bold text-white text-sm">Mobile Phones & Tablets</h3>
                        <p className="text-[11px] text-slate-400">Chrome, Safari, Brave, Samsung</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">Android / iOS</span>
                  </div>

                  <div className="space-y-2 mt-3">
                    <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
                      <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">1</span>
                      <p className="text-xs text-slate-200 leading-relaxed">
                        Tap the browser menu button (<strong>⋮</strong> on Android or <i className="fas fa-share-square mx-1 text-amber-400"></i> on iPhone).
                      </p>
                    </div>

                    <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
                      <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">2</span>
                      <p className="text-xs text-slate-200 leading-relaxed">
                        Select <strong>"Add to Home screen"</strong> or <strong>"Add Bookmark"</strong>.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-800 text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5" />
                  <span>Creates an instant app icon on your home screen!</span>
                </div>
              </div>
              
              {/* Computer / PC Guide */}
              <div className="bg-[#141e30] p-4 sm:p-5 rounded-xl border border-slate-700/70 hover:border-amber-500/50 transition-colors flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-blue-500/15 border border-blue-500/30 text-blue-400 flex items-center justify-center">
                        <Laptop className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-bold text-white text-sm">Laptops & Desktop PCs</h3>
                        <p className="text-[11px] text-slate-400">Windows, Mac, Linux, Chrome, Edge</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">PC / Mac</span>
                  </div>

                  <div className="space-y-2 mt-3">
                    <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
                      <span className="w-5 h-5 rounded-full bg-blue-500 text-white text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">1</span>
                      <div className="text-xs text-slate-200 leading-relaxed">
                        <strong>Windows / Linux:</strong> Press <kbd className="bg-slate-800 text-amber-300 px-1.5 py-0.5 rounded border border-slate-700 font-mono text-[11px] mx-1">Ctrl</kbd> + <kbd className="bg-slate-800 text-amber-300 px-1.5 py-0.5 rounded border border-slate-700 font-mono text-[11px] mx-1">D</kbd>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
                      <span className="w-5 h-5 rounded-full bg-blue-500 text-white text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">2</span>
                      <div className="text-xs text-slate-200 leading-relaxed">
                        <strong>Apple Mac:</strong> Press <kbd className="bg-slate-800 text-amber-300 px-1.5 py-0.5 rounded border border-slate-700 font-mono text-[11px] mx-1">Cmd ⌘</kbd> + <kbd className="bg-slate-800 text-amber-300 px-1.5 py-0.5 rounded border border-slate-700 font-mono text-[11px] mx-1">D</kbd>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-800 text-xs font-semibold text-blue-400 flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5" />
                  <span>Saves directly to your browser's Top Bookmarks bar!</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 🚀 SEO Network Overview & Directory Guide */}
        <section className="bg-[#0f172a] border border-slate-800 rounded-2xl p-4 sm:p-6 md:p-8 shadow-xl" aria-label="Official Streaming Network Information" id="guide">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <Trophy className="w-4 h-4" />
            </div>
            <h2 className="text-lg sm:text-xl font-black text-white uppercase tracking-wide">
              Official Sports Streaming Network Guide
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm text-slate-300">
            <div className="bg-[#141e30] p-4 rounded-xl border border-slate-800">
              <div className="flex items-center gap-2 font-bold text-white mb-2">
                <Radio className="w-4 h-4 text-amber-400" />
                <h3>HelyTV & HelyTV 76</h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                <strong>HelyTV</strong> (<a href="https://helytv.xyz" className="text-amber-400 hover:underline">helytv.xyz</a>) and <strong>HelyTV 76</strong> (<a href="https://helytv76.xyz" className="text-amber-400 hover:underline">helytv76.xyz</a>) deliver uninterrupted sports coverage for international cricket, IPL, T20 World Cups, and UFC.
              </p>
            </div>

            <div className="bg-[#141e30] p-4 rounded-xl border border-slate-800">
              <div className="flex items-center gap-2 font-bold text-white mb-2">
                <Trophy className="w-4 h-4 text-amber-500" />
                <h3>ColaLive Mirror</h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                <strong>ColaLive</strong> (<a href="https://colalive.pages.dev/" className="text-amber-400 hover:underline">colalive.pages.dev</a>) provides complete coverage for live European football, Premier League, Champions League, and NBA basketball matches.
              </p>
            </div>

            <div className="bg-[#141e30] p-4 rounded-xl border border-slate-800">
              <div className="flex items-center gap-2 font-bold text-white mb-2">
                <Zap className="w-4 h-4 text-emerald-400" />
                <h3>YosinTV Mirror</h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                <strong>YosinTV</strong> (<a href="https://yosintv76.pages.dev/" className="text-emerald-400 hover:underline">yosintv76.pages.dev</a>) specializes in low-latency feeds for live cricket (IPL 2025, ICC World Cup, Asia Cup, PSL), Indian Super League, and football.
              </p>
            </div>

            <div className="bg-[#141e30] p-4 rounded-xl border border-slate-800">
              <div className="flex items-center gap-2 font-bold text-white mb-2">
                <ShieldCheck className="w-4 h-4 text-blue-400" />
                <h3>TimStreams & Streamed</h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                <strong>TimStreams</strong> (<a href="https://timstreams.pages.dev/" className="text-blue-400 hover:underline">timstreams.pages.dev</a>) and <strong>Streamed.st</strong> (<a href="https://streamed-bzh.pages.dev/" className="text-blue-400 hover:underline">streamed-bzh.pages.dev</a>) provide multi-language streams for F1, MotoGP, NBA, and NFL.
              </p>
            </div>
          </div>
        </section>

        {/* Helpful FAQs with Schema-aligned markup */}
        <section aria-label="Frequently Asked Questions" id="faq">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <HelpCircle className="w-4 h-4" />
            </div>
            <h2 className="text-lg sm:text-xl font-black text-white uppercase tracking-wide">
              Help & Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-2">
            <FAQItem 
              question="What is HelyTV and where can I find the official working links?" 
              answer="HelyTV is a leading sports streaming directory portal. You can access all active working mirrors including HelyTV Official (helytv.xyz), ColaLive (colalive.pages.dev), YosinTV (yosintv76.pages.dev), TimStreams (timstreams.pages.dev), and Streamed.st (streamed-bzh.pages.dev) directly on this page."
            />
            <FAQItem 
              question="How to watch Live Cricket & IPL free on HelyTV?" 
              answer="To watch Live Cricket (including IPL, T20 World Cup, and international bilateral matches), select any mirror on our list (such as Mirror #1 HelyTV or Mirror #3 YosinTV). All streams load in high definition without subscriptions."
            />
            <FAQItem 
              question="What should I do if a mirror link is blocked by my internet service provider (ISP)?" 
              answer="If any domain is temporarily blocked or slow on your ISP, simply choose another mirror from our list (such as Mirror #2 ColaLive, Mirror #3 YosinTV, Mirror #4 TimStreams, or Mirror #6 HelyTV76). All mirrors broadcast the exact same live match feeds."
            />
            <FAQItem 
              question="Do I need to download any app, player, or create an account?" 
              answer="No software downloads or account registrations are required! All streams play directly in your web browser with HTML5 players. If any website asks you to download a suspicious file or install extensions, close that popup."
            />
            <FAQItem 
              question="What sports tournaments are covered across these mirrors?" 
              answer="Our network mirrors broadcast International Cricket (ICC World Cups, T20 World Cup, IPL, BBL, PSL), Football (English Premier League, UEFA Champions League, La Liga, Serie A, Bundesliga), Formula 1, MotoGP, NBA, and UFC Championship fights."
            />
            <FAQItem 
              question="Why choose HelyTV mirrors over StreamEast, Hesgoal, Footybite, or TotalSportek?" 
              answer="HelyTV actively monitors server uptime and health. If one domain goes down, alternative high-speed CDNs (like YosinTV or TimStreams) are immediately available in one single click."
            />
            <FAQItem 
              question="How do I get the cleanest viewing experience?" 
              answer="If a sponsor ad opens when clicking Play, simply close that new tab once. The video will then stream continuously without interruptions."
            />
          </div>
        </section>

        {/* Second Ad Slot */}
        <div className="w-full flex items-center justify-center min-h-[90px] overflow-hidden">
          <AdSense slot="2671760323" />
        </div>

      </main>

      {/* Install App First-Visit Prompt & iOS Guide */}
      <PWAInstallPrompt />

      {/* Share Modal for all device apps & direct sharing */}
      <ShareModal 
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
      />

      {/* Footer */}
      <footer className="bg-[#04070e] text-slate-400 mt-auto border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div className="text-center sm:text-left">
              <p className="font-semibold text-slate-300">&copy; {new Date().getFullYear()} HelyTV Official Mirror Network.</p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Official Directory Portal indexing verified sports streaming mirror links.
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <button
                onClick={handleShareClick}
                className="text-amber-400 hover:underline font-bold flex items-center gap-1 cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" /> Share Hub
              </button>
              <a href="https://discord.gg/helytv" target="_blank" rel="noopener noreferrer" className="text-[#5865F2] hover:underline font-bold flex items-center gap-1">
                <i className="fab fa-discord"></i> Discord
              </a>
              <a href="https://t.me/helytv" target="_blank" rel="noopener noreferrer" className="text-[#29b6f6] hover:underline font-bold flex items-center gap-1">
                <i className="fab fa-telegram"></i> Telegram
              </a>
              <a href="mailto:contact@helytv.com" className="hover:text-slate-200">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
