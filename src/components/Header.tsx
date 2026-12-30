import React, { useState } from 'react';
import { Sparkles, Menu, X, PhoneCall } from 'lucide-react';

interface HeaderProps {
  onOpenEnquiry: (contextTitle?: string, configuration?: string) => void;
  activePath?: string;
  onNavigate?: (path: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenEnquiry, activePath = '/', onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Overview', path: '/' },
    { label: 'Floor Plans', path: '/floor-plans' },
    { label: 'Amenities', path: '/amenities' },
    { label: 'Location', path: '/location' },
    { label: 'Blog', path: '/blog' },
    { label: 'Contact', path: '/contact' }
  ];

  const handleNavClick = (path: string) => {
    setMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(path);
    } else {
      window.location.pathname = path;
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full shadow-md shadow-black/10">
      {/* Compliance strip — visible without scrolling, wraps on mobile */}
      <div className="bg-[#071426] text-[#F7F4EE] border-b border-[#C9A86A]/50 px-3 py-1.5">
        <p className="max-w-6xl mx-auto text-[10px] leading-tight text-center sm:text-left">
          Marketing website by Elite Capital Advisors, UP RERA Agent Reg. No. [to be supplied]. Not the
          official project website.{' '}
          <span className="whitespace-nowrap font-semibold text-[#DFBF82]">
            UP RERA Reg. No. UPRERAPRJ880689/10/2026
          </span>{' '}
          ·{' '}
          <a
            href="https://www.dxnorion.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-[#C9A86A] underline-offset-2 hover:text-[#DFBF82]"
          >
            www.dxnorion.com
          </a>
        </p>
      </div>

      {/* Main bar */}
      <div className="bg-[#0B1F3A] border-b border-[#C9A86A]/40 px-4 py-2.5">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          <a
            href="/"
            onClick={(e) => { e.preventDefault(); handleNavClick('/'); }}
            aria-label="DXN Orion Sector 22D Yamuna Expressway – Home"
            className="flex items-center group cursor-pointer shrink-0"
          >
            <span className="bg-[#F7F4EE] rounded-md px-2 py-1 flex items-center group-hover:opacity-90 transition-opacity">
              <img
                src="/logo.png"
                alt="DXN Orion Yamuna Expressway logo"
                width={178}
                height={63}
                className="h-8 sm:h-9 w-auto"
              />
            </span>
          </a>

          <nav className="hidden md:flex items-center space-x-6 text-xs uppercase tracking-wider font-medium text-[#F7F4EE]/80">
            {navItems.map((item) => {
              const isActive = activePath === item.path || (item.path !== '/' && activePath.startsWith(item.path));
              return (
                <button
                  key={item.path}
                  onClick={() => handleNavClick(item.path)}
                  className={`transition-colors cursor-pointer py-1 ${
                    isActive
                      ? 'text-[#DFBF82] font-bold border-b border-[#C9A86A]'
                      : 'hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center space-x-2 sm:space-x-3">
            <a
              href="tel:+917217227777"
              className="hidden sm:flex items-center gap-1.5 text-xs text-[#F7F4EE] px-2 py-1 rounded-lg border border-[#C9A86A]/50 transition-colors hover:border-[#C9A86A]"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#DFBF82]" />
              <span className="font-semibold">+91 72172 27777</span>
            </a>

            <button
              onClick={() => onOpenEnquiry('Brochure and Price on Request')}
              className="gold-gradient-bg active:scale-95 text-xs font-bold px-3.5 py-1.5 rounded-full transition-all duration-200 flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Brochure</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 rounded-lg text-[#F7F4EE] hover:bg-white/10 transition-colors"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#DFBF82]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden mt-3 pt-3 border-t border-[#C9A86A]/30 px-1 pb-3 space-y-1">
            {navItems.map((item) => {
              const isActive = activePath === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => handleNavClick(item.path)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-xs uppercase tracking-wider font-semibold transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-white/10 text-[#DFBF82] border border-[#C9A86A]/40'
                      : 'text-[#F7F4EE] hover:bg-white/5'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#C9A86A]" />}
                </button>
              );
            })}
            <div className="pt-2 px-1">
              <a
                href="tel:+917217227777"
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-[#C9A86A]/50 text-[#F7F4EE] text-xs font-bold"
              >
                <PhoneCall className="w-4 h-4 text-[#DFBF82]" />
                <span>Call: +91 72172 27777</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
