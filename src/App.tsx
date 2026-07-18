import React, { useEffect, useState } from 'react';
import { Bookmark, Globe, ShieldAlert, ArrowRight, ExternalLink, Info, Tv, ChevronDown } from 'lucide-react';
import { AdSense } from './components/AdSense';

const DOMAINS = [
  { url: 'https://helytv.xyz', status: 'Primary', label: 'Main Mirror' },
  { url: 'https://helytv76.xyz', status: 'Backup', label: 'Old Mirror -> Himalaya HD' },
];

const FAQItem = ({ question, answer }: { question: string, answer: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border border-slate-700 bg-brand-card rounded-xl mb-4 overflow-hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left px-6 py-4 flex items-center justify-between font-bold text-white hover:bg-slate-800/50 transition-colors"
      >
        <span>{question}</span>
        <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="px-6 pb-4 pt-2 text-slate-400 text-sm leading-relaxed border-t border-slate-700/50">
          {answer}
        </div>
      )}
    </div>
  );
};

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Header */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 py-3 ${
          isScrolled
            ? 'bg-[#07090d]/95 backdrop-blur-md shadow-[0_4px_6px_-1px_rgba(0,0,0,0.3)] border-b border-slate-700/50'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between h-14">
          <a href="/" className="flex items-center gap-2 shrink-0">
            <span className="text-xl font-black italic text-white tracking-tighter">
              HELY <span className="text-brand-orange">TV</span>
            </span>
            <span className="bg-[#ea580c] text-white text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-widest -skew-x-12 inline-block ml-1">
              .com
            </span>
          </a>

          <div className="flex items-center gap-1 sm:gap-3">
            <a
              href="https://discord.gg/helytv"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#5865F2] hover:bg-[#5865F2]/10 p-2 sm:px-4 sm:py-2 rounded-full text-sm font-bold flex items-center gap-2 transition-colors"
              title="Join Discord"
            >
              <i className="fab fa-discord text-lg sm:text-xl"></i>
              <span className="hidden sm:inline">Discord</span>
            </a>
            <a
              href="https://t.me/helytv"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#29b6f6] hover:bg-[#29b6f6]/10 p-2 sm:px-4 sm:py-2 rounded-full text-sm font-bold flex items-center gap-2 transition-colors"
              title="Join Telegram"
            >
              <i className="fab fa-telegram text-lg sm:text-xl"></i>
              <span className="hidden sm:inline">Telegram</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto px-4 md:px-6 pt-20 sm:pt-24 pb-12 w-full">
        
        <div className="mb-8 flex items-center gap-3">
          <Globe className="text-brand-orange w-6 h-6" />
          <h2 className="text-2xl font-bold text-white uppercase tracking-wide">
            Official Active Mirrors
          </h2>
        </div>

        {/* Domains Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-16">
          {DOMAINS.map((domain, idx) => (
            <a
              key={idx}
              href={domain.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glow-card block relative bg-brand-card border border-slate-700 rounded-2xl overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-slate-800/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="p-6 relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-[10px] font-bold uppercase tracking-wider text-slate-300">
                    <span className={`w-2 h-2 rounded-full pulse-dot ${domain.status === 'Primary' ? 'bg-brand-green' : 'bg-brand-orange'}`}></span>
                    {domain.status}
                  </div>
                  <ExternalLink className="w-5 h-5 text-slate-500 group-hover:text-brand-orange transition-colors" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-2 tracking-tight group-hover:text-brand-orange transition-colors">
                  {domain.url.replace('https://', '')}
                </h3>
                <p className="text-slate-400 text-sm font-medium">
                  {domain.label}
                </p>
              </div>

              <div className="bg-slate-800/30 px-6 py-4 border-t border-slate-700/50 flex items-center justify-between">
                <span className="text-sm font-bold text-slate-300 uppercase tracking-wider">Access Site</span>
                <ArrowRight className="w-4 h-4 text-brand-orange group-hover:translate-x-1 transition-transform" />
              </div>
            </a>
          ))}
        </div>

        {/* Ad Placeholder */}
        <div className="w-full my-8 flex items-center justify-center min-h-[90px]">
          <AdSense slot="4730947456" />
        </div>

        {/* Bookmark Guide */}
        <div className="bg-brand-surface border border-slate-700 rounded-2xl p-5 sm:p-6 md:p-8 relative overflow-hidden mb-12 sm:mb-16">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Bookmark className="w-32 h-32" />
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-brand-orange/20 text-brand-orange p-2 rounded-lg">
                <Bookmark className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-white uppercase tracking-wide">
                How to Bookmark
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              <div className="bg-brand-card p-5 rounded-xl border border-slate-700/50">
                <h3 className="font-bold text-white mb-2 flex items-center gap-2">
                  <i className="fab fa-windows text-slate-400"></i> Windows / Linux
                </h3>
                <p className="text-slate-400 text-sm">
                  Press <kbd className="bg-slate-800 text-slate-200 px-2 py-1 rounded border border-slate-700 font-mono text-xs mx-1">Ctrl</kbd> + <kbd className="bg-slate-800 text-slate-200 px-2 py-1 rounded border border-slate-700 font-mono text-xs mx-1">D</kbd> to save this page to your bookmarks.
                </p>
              </div>
              
              <div className="bg-brand-card p-5 rounded-xl border border-slate-700/50">
                <h3 className="font-bold text-white mb-2 flex items-center gap-2">
                  <i className="fab fa-apple text-slate-400"></i> Mac OS
                </h3>
                <p className="text-slate-400 text-sm">
                  Press <kbd className="bg-slate-800 text-slate-200 px-2 py-1 rounded border border-slate-700 font-mono text-xs mx-1">Cmd ⌘</kbd> + <kbd className="bg-slate-800 text-slate-200 px-2 py-1 rounded border border-slate-700 font-mono text-xs mx-1">D</kbd> to save this page to your bookmarks.
                </p>
              </div>
              
              <div className="bg-brand-card p-5 rounded-xl border border-slate-700/50">
                <h3 className="font-bold text-white mb-2 flex items-center gap-2">
                  <i className="fas fa-mobile-alt text-slate-400"></i> Mobile
                </h3>
                <p className="text-slate-400 text-sm">
                  Tap the menu icon (three dots) in your browser and select <strong>Add to Home Screen</strong> or the star icon.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* About Section (SEO / AdSense Optimization) */}
        <div className="mb-12 sm:mb-16">
          <div className="flex items-center gap-3 mb-6">
            <Info className="text-brand-orange w-6 h-6" />
            <h2 className="text-2xl font-bold text-white uppercase tracking-wide">
              About Hely TV Network
            </h2>
          </div>
          <div className="bg-brand-surface border border-slate-700 rounded-2xl p-6 md:p-8 text-slate-300 leading-relaxed space-y-4">
            <p>
              Welcome to the official <strong>Hely TV Network</strong> portal. We are dedicated to providing sports enthusiasts around the globe with uninterrupted access to high-quality live sports streaming. Whether you are looking to watch live cricket matches, international football tournaments, or other major sporting events, Hely TV ensures you never miss a moment of the action.
            </p>
            <p>
              Our platform acts as a comprehensive directory, curating links to the best free sports streams available on the internet. We understand how frustrating it can be when your favorite streaming site goes down or gets blocked by your Internet Service Provider. That is why we have established this bookmark network—a reliable hub where you can always find our active, official mirror sites. By bookmarking this page, you guarantee your access to our backup domains, ensuring a seamless viewing experience.
            </p>
            <p>
              At Hely TV, we prioritize user experience and reliability. Our official mirrors are regularly updated and maintained to provide the same fast, secure, and user-friendly interface you expect from our main domain. Join our growing community of sports fans today, and enjoy the thrill of live football and cricket streaming without any subscriptions or hidden fees.
            </p>
          </div>
        </div>

        {/* FAQ Section */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <Info className="text-brand-orange w-6 h-6" />
            <h2 className="text-2xl font-bold text-white uppercase tracking-wide">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="max-w-3xl">
            <FAQItem 
              question="Why are mirror sites necessary?" 
              answer="Due to regional restrictions and occasional ISP (Internet Service Provider) blocks, our main domain may sometimes be inaccessible in certain regions. These official mirror sites act as backups, ensuring you always have uninterrupted access to our services, even if the primary site is temporarily unavailable."
            />
            <FAQItem 
              question="How can I bypass ISP blocks?" 
              answer={
                <div className="space-y-3">
                  <p>If you're having trouble accessing our sites, your ISP might be blocking them. You can bypass this by:</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li><strong>Using a VPN:</strong> Connect to a VPN server in a different country to bypass local restrictions.</li>
                    <li><strong>Changing your DNS:</strong> Update your device's DNS settings to use <a href="https://developers.cloudflare.com/1.1.1.1/setting-up-1.1.1.1/" target="_blank" rel="noopener noreferrer" className="text-brand-orange hover:underline">Cloudflare (1.1.1.1)</a> or <a href="https://developers.google.com/speed/public-dns/docs/using" target="_blank" rel="noopener noreferrer" className="text-brand-orange hover:underline">Google DNS (8.8.8.8)</a>, which often bypasses basic ISP blocks.</li>
                    <li><strong>Using a Mirror:</strong> Simply use one of the official backup domains listed on this page.</li>
                  </ul>
                </div>
              }
            />
            <FAQItem 
              question="Are these mirror sites safe to use?" 
              answer="Yes. The domains listed on this page are the official backup sites operated directly by the Hely TV team. They contain the exact same content and security measures as our main site. Please beware of unofficial clones and only use the domains listed here."
            />
          </div>
        </div>

        {/* Ad Placeholder */}
        <div className="w-full mt-4 mb-12 flex items-center justify-center min-h-[90px]">
          <AdSense slot="2671760323" />
        </div>

      </main>

      {/* Footer */}
      <footer className="bg-[#030712] text-slate-400 mt-auto border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-12">
          
          <div className="mb-8">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">
              <i className="fas fa-shield-alt mr-2"></i> Legal & Disclaimer
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-white font-bold text-sm mb-2">DMCA</h4>
                <p className="text-xs leading-relaxed text-justify">
                  Hely TV is in compliance with 17 U.S.C. § 512 and the Digital Millennium Copyright Act ("DMCA"). 
                  This domain serves strictly as a directory and bookmarking portal. It is our policy to respond expeditiously 
                  to any infringement notices. If you want material removed, please submit a DMCA takedown notice via our email.
                </p>
              </div>
              <div>
                <h4 className="text-white font-bold text-sm mb-2">Disclaimer</h4>
                <p className="text-xs leading-relaxed text-justify">
                  Hely TV does not host, store, or upload any video files on its servers. All content accessible through our network 
                  is provided by non-affiliated third-party services and is hosted on external servers not under our control. 
                  Hely TV acts solely as a directory of publicly available content.
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-between pt-6 border-t border-slate-800 text-xs">
            <div className="flex flex-col items-center md:items-start mb-4 md:mb-0 gap-2">
              <p>&copy; {new Date().getFullYear()} Hely TV Network. All rights reserved.</p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4 text-slate-500">
                <a href="/privacy" className="hover:text-brand-orange transition-colors">Privacy Policy</a>
                <a href="/terms" className="hover:text-brand-orange transition-colors">Terms of Service</a>
                <a href="mailto:contact@helytv.com" className="hover:text-brand-orange transition-colors">Contact Us</a>
              </div>
            </div>
            <div className="flex flex-wrap justify-center md:justify-end gap-4 md:gap-6">
              <a href="mailto:dmca@helytv.com" className="hover:text-brand-orange transition-colors">DMCA Policy</a>
              <a href="https://discord.gg/helytv" target="_blank" rel="noopener noreferrer" className="hover:text-brand-orange transition-colors">Discord</a>
              <a href="https://t.me/helytv" target="_blank" rel="noopener noreferrer" className="hover:text-brand-orange transition-colors">Telegram</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
