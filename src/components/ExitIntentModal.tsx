import React, { useState, useEffect } from 'react';
import { X, FileText } from 'lucide-react';

interface ExitIntentModalProps {
  onOpenEnquiry: (context: string) => void;
}

/**
 * Gentle brochure reminder card. It renders as a small bottom sheet/card
 * (z-30, below the enquiry LeadModal at z-50 and the sticky bar at z-40)
 * inside a pointer-events-none wrapper, so it never covers or blocks an
 * enquiry form. It also stays hidden while the visitor is typing in a form.
 */
export const ExitIntentModal: React.FC<ExitIntentModalProps> = ({ onOpenEnquiry }) => {
  const [shown, setShown] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('dxn_exit_intent_dismissed')) {
      return;
    }

    const maybeShow = () => {
      if (sessionStorage.getItem('dxn_exit_intent_dismissed')) return;
      const active = document.activeElement;
      const typingInForm =
        active instanceof HTMLInputElement ||
        active instanceof HTMLTextAreaElement ||
        active instanceof HTMLSelectElement;
      if (!typingInForm) {
        setShown(true);
      }
    };

    const timer = setTimeout(maybeShow, 30000);

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !dismissed) {
        maybeShow();
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [dismissed]);

  const handleDismiss = () => {
    setShown(false);
    setDismissed(true);
    sessionStorage.setItem('dxn_exit_intent_dismissed', 'true');
  };

  const handleRequest = () => {
    handleDismiss();
    onOpenEnquiry('Brochure and Floor Plans Request');
  };

  if (!shown) return null;

  return (
    <div className="fixed inset-x-0 bottom-24 sm:inset-x-auto sm:right-4 sm:bottom-24 z-30 pointer-events-none px-4 sm:px-0">
      <div
        role="complementary"
        aria-label="Request the DXN Orion brochure"
        className="pointer-events-auto relative mx-auto sm:mx-0 w-full max-w-sm glass-panel p-4 rounded-2xl border border-[#C9A86A] shadow-2xl reveal"
      >
        <button
          onClick={handleDismiss}
          aria-label="Close"
          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-[#F7F4EE] border border-[#E3DCCB] flex items-center justify-center text-[#4A4A44] hover:text-[#0B1F3A] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-start gap-3 pr-6">
          <div className="w-9 h-9 rounded-xl bg-[#0B1F3A] flex items-center justify-center shrink-0 text-[#DFBF82]">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#A98A52]">
              DXN Orion · Sector 22D
            </span>
            <h4 className="text-sm font-bold text-[#0B1F3A] leading-tight mt-0.5">
              Would you like the brochure and floor plans?
            </h4>
            <p className="text-[11px] text-[#4A4A44] mt-1 leading-relaxed">
              3, 3.5, 4 and 4.5 BHK residences, 2,160–3,415 sq ft. Price on request.
              UP RERA Reg. No. UPRERAPRJ880689/10/2026.
            </p>
          </div>
        </div>

        <button
          onClick={handleRequest}
          className="w-full mt-3 py-2.5 rounded-xl gold-gradient-bg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Request Brochure</span>
        </button>
      </div>
    </div>
  );
};
