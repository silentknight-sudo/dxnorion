import React from 'react';
import { PhoneCall, MessageCircle, FileText } from 'lucide-react';
import { trackEvent } from '../utils/analytics.ts';

interface StickyBottomBarProps {
  onOpenEnquiry: (context?: string) => void;
  phone?: string;
  whatsappNumber?: string;
}

export const StickyBottomBar: React.FC<StickyBottomBarProps> = ({
  onOpenEnquiry,
  phone = '+917217227777',
  whatsappNumber = '917217227777'
}) => {
  const cleanPhone = phone.replace(/[^\d+]/g, '');
  const cleanWa = whatsappNumber.replace(/\D/g, '');
  const prefilledMessage = encodeURIComponent(
    'Hi, I am interested in DXN Orion, Sector 22D, Yamuna Expressway. Please share the brochure, floor plans and price on request.'
  );

  const handleCallClick = () => {
    trackEvent('click_call', { phone: cleanPhone });
  };

  const handleWaClick = () => {
    trackEvent('click_whatsapp', { whatsapp: cleanWa });
  };

  return (
    <aside className="fixed bottom-0 left-0 right-0 z-40 bg-[#0B1F3A] border-t border-[#C9A86A]/60 px-3 py-2.5 shadow-2xl">
      <div className="max-w-md mx-auto grid grid-cols-3 gap-2">
        <a
          href={`tel:${cleanPhone}`}
          onClick={handleCallClick}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl border border-[#C9A86A]/50 text-[#F7F4EE] active:scale-95 transition-all text-center"
        >
          <PhoneCall className="w-4 h-4 text-[#DFBF82] mb-0.5" />
          <span className="text-[10px] font-semibold tracking-wider">Call</span>
        </a>

        <a
          href={`https://wa.me/${cleanWa}?text=${prefilledMessage}`}
          onClick={handleWaClick}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-[#25D366] border border-[#25D366] text-white active:scale-95 transition-all text-center"
        >
          <MessageCircle className="w-4 h-4 text-white mb-0.5" />
          <span className="text-[10px] font-semibold tracking-wider">WhatsApp</span>
        </a>

        <button
          onClick={() => onOpenEnquiry('Brochure and Floor Plans Request')}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl gold-gradient-bg font-bold shadow-md active:scale-95 transition-all cursor-pointer text-center"
        >
          <FileText className="w-4 h-4 mb-0.5" />
          <span className="text-[10px] uppercase tracking-wider font-extrabold">Enquire</span>
        </button>
      </div>
    </aside>
  );
};
