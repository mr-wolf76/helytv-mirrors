import React, { useState, useEffect } from 'react';
import { Download, X, Smartphone, Check, ArrowRight } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallPrompt() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showFirstVisitPrompt, setShowFirstVisitPrompt] = useState(false);
  const [showIOSModal, setShowIOSModal] = useState(false);

  useEffect(() => {
    // If already installed in standalone mode, do not prompt
    if (isInstalled) return;

    // Check if user has already dismissed or interacted on this device
    const dismissed = localStorage.getItem('helytv_pwa_install_dismissed');
    if (dismissed) return;

    // Show prompt on first visit after a brief 1.5s delay to let the page load smoothly
    const timer = setTimeout(() => {
      setShowFirstVisitPrompt(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, [isInstalled]);

  const handleDismiss = () => {
    setShowFirstVisitPrompt(false);
    localStorage.setItem('helytv_pwa_install_dismissed', 'true');
  };

  const handleInstallClick = async () => {
    if (isIOS) {
      setShowIOSModal(true);
      setShowFirstVisitPrompt(false);
      return;
    }

    if (isInstallable) {
      const success = await install();
      if (success) {
        setShowFirstVisitPrompt(false);
      }
    } else {
      // Fallback instruction for browsers where beforeinstallprompt isn't fired yet
      const isMobile = /android|iphone|ipad|ipod/i.test(navigator.userAgent);
      if (isMobile) {
        alert("To install HelyTV: Tap your browser's menu (⋮) and select 'Add to Home screen' or 'Install app'.");
      } else {
        alert("To install HelyTV: Click the install icon in your browser's address bar (or menu > Install HelyTV).");
      }
      handleDismiss();
    }
  };

  if (isInstalled) return null;

  return (
    <>
      {/* First Visit Install Banner / Prompt Dialog */}
      {showFirstVisitPrompt && (
        <div 
          id="pwa-install-dialog"
          className="fixed bottom-3 sm:bottom-5 left-3 right-3 sm:left-auto sm:right-6 sm:max-w-md z-50 bg-[#0f172a] border border-amber-500/40 rounded-2xl p-4 sm:p-5 shadow-[0_10px_40px_rgba(0,0,0,0.8)] backdrop-blur-xl animate-in fade-in slide-in-from-bottom-5 duration-300"
          role="dialog"
          aria-labelledby="pwa-dialog-title"
          aria-describedby="pwa-dialog-desc"
        >
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="flex items-center gap-3">
              <img 
                src="/icon.png" 
                alt="HelyTV Icon" 
                className="w-11 h-11 rounded-xl border border-slate-700/80 shadow-md p-0.5 bg-[#070b14] shrink-0 object-contain"
              />
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded tracking-wider">
                    Official App
                  </span>
                  <span className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    Fast & Free
                  </span>
                </div>
                <h3 id="pwa-dialog-title" className="text-sm sm:text-base font-black text-white leading-snug mt-0.5">
                  Install HelyTV App
                </h3>
              </div>
            </div>

            <button
              onClick={handleDismiss}
              aria-label="Dismiss install prompt"
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p id="pwa-dialog-desc" className="text-xs text-slate-300 leading-relaxed mb-3.5">
            Add HelyTV to your home screen for 1-tap instant access to verified live sports streaming mirrors anytime without typing the URL.
          </p>

          <div className="flex items-center gap-2">
            <button
              onClick={handleInstallClick}
              id="pwa-confirm-install-btn"
              className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-slate-950 text-xs sm:text-sm font-black transition-all shadow-md active:scale-95 cursor-pointer"
            >
              <Download className="w-4 h-4 text-slate-950" />
              <span>Install Now</span>
            </button>

            <button
              onClick={handleDismiss}
              id="pwa-dismiss-install-btn"
              className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs sm:text-sm font-bold transition-all cursor-pointer"
            >
              Maybe Later
            </button>
          </div>
        </div>
      )}

      {/* iOS Safari Guide Modal */}
      {showIOSModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-sm rounded-2xl bg-[#0f172a] border border-amber-500/40 p-5 shadow-2xl text-slate-100">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-white text-base">Install on iPhone / iPad</h3>
              </div>
              <button 
                onClick={() => setShowIOSModal(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-300 mb-4 leading-relaxed">
              Safari on iOS requires adding to Home Screen manually:
            </p>

            <div className="space-y-3 mb-5">
              <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 text-xs font-black flex items-center justify-center shrink-0 mt-0.5">1</span>
                <p className="text-xs text-slate-200 leading-relaxed">
                  Tap the <strong className="text-amber-400">Share</strong> icon (<i className="fas fa-arrow-up-from-bracket mx-1 text-amber-400"></i> or box with arrow) in Safari's bottom toolbar.
                </p>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 text-xs font-black flex items-center justify-center shrink-0 mt-0.5">2</span>
                <p className="text-xs text-slate-200 leading-relaxed">
                  Scroll down and tap <strong className="text-white">"Add to Home Screen"</strong> (<i className="fas fa-plus-square mx-1 text-slate-300"></i>).
                </p>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 text-xs font-black flex items-center justify-center shrink-0 mt-0.5">3</span>
                <p className="text-xs text-slate-200 leading-relaxed">
                  Tap <strong className="text-amber-400">Add</strong> in the top-right corner.
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowIOSModal(false)}
              className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-all shadow-md cursor-pointer"
            >
              Got it!
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export function HeaderInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSModal, setShowIOSModal] = useState(false);

  if (isInstalled) return null;

  const handleClick = async () => {
    if (isIOS) {
      setShowIOSModal(true);
      return;
    }

    if (isInstallable) {
      await install();
    } else {
      const isMobile = /android|iphone|ipad|ipod/i.test(navigator.userAgent);
      if (isMobile) {
        alert("To install HelyTV: Tap your browser's menu (⋮) and select 'Add to Home screen' or 'Install app'.");
      } else {
        alert("To install HelyTV: Click the install icon in your browser's address bar (or menu > Install HelyTV).");
      }
    }
  };

  return (
    <>
      <button
        onClick={handleClick}
        id="header-install-btn"
        className="text-amber-400 hover:bg-amber-500/10 p-2 sm:px-3 sm:py-1.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all border border-amber-500/30 active:scale-95 shrink-0 cursor-pointer"
        title="Install HelyTV App on your device"
      >
        <Download className="w-4 h-4 text-amber-400" />
        <span className="hidden sm:inline">Install</span>
      </button>

      {showIOSModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-sm rounded-2xl bg-[#0f172a] border border-amber-500/40 p-5 shadow-2xl text-slate-100">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-white text-base">Install on iPhone / iPad</h3>
              </div>
              <button 
                onClick={() => setShowIOSModal(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 mb-5">
              <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 text-xs font-black flex items-center justify-center shrink-0 mt-0.5">1</span>
                <p className="text-xs text-slate-200 leading-relaxed">
                  Tap the <strong className="text-amber-400">Share</strong> button in Safari's bottom bar.
                </p>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 text-xs font-black flex items-center justify-center shrink-0 mt-0.5">2</span>
                <p className="text-xs text-slate-200 leading-relaxed">
                  Tap <strong className="text-white">"Add to Home Screen"</strong>.
                </p>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 text-xs font-black flex items-center justify-center shrink-0 mt-0.5">3</span>
                <p className="text-xs text-slate-200 leading-relaxed">
                  Tap <strong className="text-amber-400">Add</strong> in top-right.
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowIOSModal(false)}
              className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-all shadow-md cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </>
  );
}
