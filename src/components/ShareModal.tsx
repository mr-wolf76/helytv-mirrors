import React, { useState } from 'react';
import { X, Copy, Check, Share2 } from 'lucide-react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const currentUrl = typeof window !== 'undefined' ? window.location.href : 'https://helytv.xyz';
  const shareTitle = 'HelyTV Official — Live Sports Streaming Mirrors';
  const shareText = 'Watch live cricket, IPL, football, Premier League, F1, and UFC streams with verified working mirrors on HelyTV:';

  const fullShareMessage = `${shareText} ${currentUrl}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDeviceNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: currentUrl,
        });
      } catch (err) {
        // User cancelled or share failed
        console.log('Share dismissed or cancelled', err);
      }
    }
  };

  const shareApps = [
    {
      name: 'WhatsApp',
      iconClass: 'fab fa-whatsapp',
      color: 'bg-[#25D366] hover:bg-[#20bd5a] text-white',
      url: `https://api.whatsapp.com/send?text=${encodeURIComponent(fullShareMessage)}`,
    },
    {
      name: 'Telegram',
      iconClass: 'fab fa-telegram',
      color: 'bg-[#229ED9] hover:bg-[#1e8cc0] text-white',
      url: `https://t.me/share/url?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(shareText)}`,
    },
    {
      name: 'X (Twitter)',
      iconClass: 'fab fa-x-twitter',
      color: 'bg-slate-900 hover:bg-black text-white border border-slate-700',
      url: `https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(shareText)}`,
    },
    {
      name: 'Facebook',
      iconClass: 'fab fa-facebook',
      color: 'bg-[#1877F2] hover:bg-[#166fe5] text-white',
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`,
    },
    {
      name: 'Reddit',
      iconClass: 'fab fa-reddit-alien',
      color: 'bg-[#FF4500] hover:bg-[#e03d00] text-white',
      url: `https://reddit.com/submit?url=${encodeURIComponent(currentUrl)}&title=${encodeURIComponent(shareTitle)}`,
    },
    {
      name: 'SMS / Messages',
      iconClass: 'fas fa-comment-dots',
      color: 'bg-emerald-600 hover:bg-emerald-500 text-white',
      url: `sms:?&body=${encodeURIComponent(fullShareMessage)}`,
    },
    {
      name: 'Email / Gmail',
      iconClass: 'fas fa-envelope',
      color: 'bg-amber-600 hover:bg-amber-500 text-white',
      url: `mailto:?subject=${encodeURIComponent(shareTitle)}&body=${encodeURIComponent(fullShareMessage)}`,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      {/* Backdrop click dismiss */}
      <div className="fixed inset-0" onClick={onClose} />

      <div 
        id="share-dialog"
        className="relative z-10 w-full max-w-md bg-[#0f172a] border border-slate-800 rounded-2xl shadow-2xl overflow-hidden p-5 sm:p-6"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <Share2 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black text-white uppercase tracking-wide">
                Share HelyTV Portal
              </h3>
              <p className="text-xs text-slate-400">Share active streaming mirrors with friends</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Native device share option if supported */}
        {typeof navigator !== 'undefined' && typeof navigator.share === 'function' && (
          <div className="mt-4">
            <button
              onClick={handleDeviceNativeShare}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-98 cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>Share via Device Apps (WhatsApp, Telegram, etc.)</span>
            </button>
          </div>
        )}

        {/* Grid of direct app shares */}
        <div className="mt-4">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2.5">
            Or Choose an App
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
            {shareApps.map((app) => (
              <a
                key={app.name}
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center p-2.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 transition-all group cursor-pointer text-center"
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm shadow-sm transition-transform group-hover:scale-110 ${app.color}`}>
                  <i className={app.iconClass}></i>
                </div>
                <span className="text-[11px] font-semibold text-slate-300 mt-1.5 truncate max-w-full">
                  {app.name}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Copy Link Input Section */}
        <div className="mt-5 pt-4 border-t border-slate-800">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
            Page URL Link
          </p>
          <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl p-1.5 pl-3">
            <span className="text-xs text-slate-300 font-mono truncate flex-1 select-all">
              {currentUrl}
            </span>
            <button
              onClick={handleCopyLink}
              id="modal-copy-btn"
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shrink-0 ${
                copied 
                  ? 'bg-emerald-500 text-slate-950 font-bold' 
                  : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
