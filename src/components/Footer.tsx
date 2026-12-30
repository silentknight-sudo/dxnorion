import React from 'react';
import { ShieldCheck } from 'lucide-react';

interface FooterProps {
  // Kept for compatibility with existing callers; the registered number below is authoritative.
  reraNumber?: string;
  onNavigate?: (path: string) => void;
}

const RERA_NUMBER = 'UPRERAPRJ880689/10/2026';

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNavClick = (path: string) => {
    if (onNavigate) {
      onNavigate(path);
    } else {
      window.location.pathname = path;
    }
  };

  const navItems = [
    { label: 'Overview', path: '/' },
    { label: 'Floor Plans', path: '/floor-plans' },
    { label: 'Amenities', path: '/amenities' },
    { label: 'Location', path: '/location' },
    { label: 'Blog', path: '/blog' },
    { label: 'Contact', path: '/contact' },
    { label: 'FAQs', path: '/faq' }
  ];

  return (
    <footer className="border-t-2 border-[#C9A86A] bg-[#0B1F3A] py-10 px-4 text-center text-[#F7F4EE]/80">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-center">
          <span className="bg-[#F7F4EE] rounded-md px-3 py-1.5 inline-flex">
            <img src="/logo.png" alt="DXN Orion Yamuna Expressway logo" width={178} height={63} loading="lazy" className="h-10 w-auto" />
          </span>
        </div>

        <p className="text-xs text-[#DFBF82] font-semibold uppercase tracking-wider leading-relaxed">
          Plot No. GH-01/TS-06, Greenbay Golf Village, Sector 22D, Yamuna Expressway
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-medium">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => handleNavClick(item.path)}
              className="hover:text-[#DFBF82] transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* RERA badge with QR */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 border-t border-white/10 pt-6">
          <span className="bg-white p-1.5 rounded-lg inline-flex shrink-0">
            <img
              src="/rera-qr.svg"
              alt={`UP RERA QR code for DXN Orion, ${RERA_NUMBER}`}
              width={72}
              height={72}
              loading="lazy"
              className="w-[72px] h-[72px]"
            />
          </span>
          <div className="text-left space-y-1.5 max-w-md">
            <p className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#C9A86A]/60 text-[#DFBF82] text-[11px] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>UP RERA Reg. No. {RERA_NUMBER} dated 08-10-2026</span>
            </p>
            <p className="text-[11px] leading-relaxed">
              Promoter: Emerald Promoters Pvt. Ltd. Verify project details at{' '}
              <a href="https://www.up-rera.in/" target="_blank" rel="noopener noreferrer" className="underline decoration-[#C9A86A] underline-offset-2 hover:text-[#DFBF82]">
                www.up-rera.in
              </a>
              . Official project website:{' '}
              <a href="https://www.dxnorion.com/" target="_blank" rel="noopener noreferrer" className="underline decoration-[#C9A86A] underline-offset-2 hover:text-[#DFBF82]">
                www.dxnorion.com
              </a>
              .
            </p>
            <p className="text-[11px] leading-relaxed">
              Marketing website by Elite Capital Advisors, UP RERA Agent Reg. No. [to be supplied]. Not the
              official project website.
            </p>
          </div>
        </div>

        <div className="max-w-2xl mx-auto space-y-3 text-[10px] leading-relaxed border-t border-white/10 pt-5 text-[#F7F4EE]/70">
          <p>
            Disclaimer: DXN Orion is a RERA-registered project (UP RERA Reg. No. {RERA_NUMBER} dated
            08-10-2026). This marketing website is for information only and does not constitute an offer or
            agreement. No advance or booking amount is collected through this website; any
            payment should be made only as per the UP RERA-registered project details and the agreement
            for sale. Prices are available on request and are subject to change without notice.
          </p>
          <p>
            Images shown are an artist&apos;s impression and are indicative only; actual development may
            differ. Areas, distances and amenities mentioned are approximate and subject to approvals and
            the registered project documents. Please verify all details on www.up-rera.in before making a
            decision.
          </p>
        </div>

        <div className="border-t border-white/10 pt-4 flex flex-col sm:flex-row items-center justify-between text-[10px] gap-2">
          <p>© 2026 Elite Capital Advisors. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <button onClick={() => handleNavClick('/privacy-policy')} className="hover:text-[#DFBF82] transition-colors cursor-pointer">
              Privacy Policy
            </button>
            <span>•</span>
            <button onClick={() => handleNavClick('/disclaimer')} className="hover:text-[#DFBF82] transition-colors cursor-pointer">
              Disclaimer
            </button>
            <span>•</span>
            <a href="/sitemap.xml" target="_blank" rel="noopener" className="hover:text-[#DFBF82] transition-colors">
              XML Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
