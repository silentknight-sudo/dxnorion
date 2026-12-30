import React, { useState } from 'react';
import { X, Send, Shield, Check, Loader2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { getStoredUtm } from '../utils/utm.ts';
import { fireLeadConversion } from '../utils/analytics.ts';
import { LeadConfiguration, LeadSource } from '../types/index.ts';
import { firestoreService } from '../lib/firestoreService.ts';
import { safeJson } from '../utils/adminAuth.ts';

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  contextTitle?: string;
  defaultConfig?: string;
  onSuccessRedirect?: (leadId: string) => void;
}

export const LeadModal: React.FC<LeadModalProps> = ({
  isOpen,
  onClose,
  contextTitle = 'Request Brochure and Floor Plans',
  defaultConfig = '3BHK_SERVANT',
  onSuccessRedirect
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [config, setConfig] = useState<LeadConfiguration>(defaultConfig as LeadConfiguration);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  if (!isOpen) return null;

  // Only neutral, known-safe enquiry titles are shown as-is.
  const displayTitle = /brochure|floor plan|price on request|location|enquir|callback|details/i.test(contextTitle)
    ? contextTitle
    : 'Request Brochure and Floor Plans';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Client-side Indian Phone validation
    const cleanPhone = phone.replace(/\D/g, '').slice(-10);
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setError('Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.');
      return;
    }

    if (name.trim().length < 2) {
      setError('Please enter your full name (minimum 2 characters).');
      return;
    }

    setLoading(true);

    try {
      const utmData = getStoredUtm();
      const generatedId = 'lead-' + Math.random().toString(36).substring(2, 9);

      // 1. Direct Firebase Firestore save
      await firestoreService.saveLead({
        id: generatedId,
        name: name.trim(),
        phone: cleanPhone,
        email: email.trim() || undefined,
        configuration: config,
        source: 'modal',
        landingPage: window.location.pathname,
        status: 'NEW',
        consent: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });

      // 2. Sync to API backend with safeJson
      let finalLeadId = generatedId;
      try {
        const res = await fetch('/api/leads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: name.trim(),
            phone: cleanPhone,
            email: email.trim() || undefined,
            configuration: config,
            source: 'modal' as LeadSource,
            landingPage: window.location.pathname,
            consent: true,
            utmSource: utmData?.utmSource,
            utmMedium: utmData?.utmMedium,
            utmCampaign: utmData?.utmCampaign,
            utmTerm: utmData?.utmTerm,
            utmContent: utmData?.utmContent,
            gclid: utmData?.gclid,
            fbclid: utmData?.fbclid,
            website: honeypot // honeypot spam trap
          })
        });

        const { ok, data } = await safeJson(res);
        if (ok && data?.leadId) {
          finalLeadId = data.leadId;
        }
      } catch (apiErr) {
        console.warn('API sync background notice:', apiErr);
      }

      // Success! Fire conversion and confetti
      fireLeadConversion({ configuration: config, source: 'modal', leadId: finalLeadId });

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#0E4D92', '#F26522', '#FFFFFF', '#111827']
        });
      } catch (e) {}

      setIsSuccess(true);
      if (onSuccessRedirect) {
        setTimeout(() => {
          onSuccessRedirect(finalLeadId);
        }, 1500);
      }
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resetAndClose = () => {
    setIsSuccess(false);
    setError(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071426]/70 transition-opacity">
      <div className="relative w-full max-w-sm glass-panel p-5 rounded-3xl border border-[#C9A86A] shadow-2xl overflow-hidden reveal">
        {/* Decorative Ambient Glow */}
        <div className="absolute -top-12 -right-12 w-28 h-28 bg-[#F1E8D2] rounded-full pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={resetAndClose}
          className="absolute top-3.5 right-3.5 w-7 h-7 rounded-full bg-[#F7F4EE] border border-[#E3DCCB] text-[#0B1F3A] flex items-center justify-center transition-colors z-20 cursor-pointer"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {!isSuccess ? (
          <div>
            <div className="mb-4">
              <span className="text-[10px] font-bold text-[#A98A52] uppercase tracking-wider block">
                DXN Orion · Sector 22D, Yamuna Expressway
              </span>
              <h3 className="text-base font-bold text-[#0B1F3A] mt-0.5">
                {displayTitle}
              </h3>
              <p className="text-[11px] text-[#4A4A44] mt-0.5">
                Share your details and we will send the brochure, floor plans and price on request.
              </p>
            </div>

            {error && (
              <div className="p-2 mb-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3">
              {/* Honeypot field (hidden from humans) */}
              <input
                type="text"
                name="website"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              <div>
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#FFFDF8] border border-[#E3DCCB] rounded-xl px-3 py-2 text-xs text-[#0B1F3A] placeholder-[#9CA3AF] focus:border-[#0B1F3A] focus:outline-none focus:ring-1 focus:ring-[#0B1F3A]/40"
                />
              </div>

              <div className="flex gap-2">
                <span className="inline-flex items-center px-2.5 rounded-xl border border-[#E3DCCB] bg-[#FFFDF8] text-xs text-[#0B1F3A] font-medium">
                  +91
                </span>
                <input
                  type="tel"
                  required
                  pattern="[0-9]{10}"
                  placeholder="WhatsApp Mobile"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-[#FFFDF8] border border-[#E3DCCB] rounded-xl px-3 py-2 text-xs text-[#0B1F3A] placeholder-[#9CA3AF] focus:border-[#0B1F3A] focus:outline-none focus:ring-1 focus:ring-[#0B1F3A]/40"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 rounded-xl gold-gradient-bg font-bold text-xs uppercase tracking-wider shadow-md flex items-center justify-center gap-2 mt-1 cursor-pointer active:scale-[0.98] transition-all disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Request Details</span>
                  </>
                )}
              </button>

              <div className="flex items-start justify-center gap-1.5 text-[9px] leading-relaxed text-[#4A4A44] pt-1 text-center">
                <Shield className="w-3 h-3 mt-0.5 shrink-0 text-[#A98A52]" />
                <span>
                  Marketing website by Elite Capital Advisors, UP RERA Agent Reg. No. [to be supplied].
                  UP RERA Reg. No. UPRERAPRJ880689/10/2026.
                </span>
              </div>
            </form>
          </div>
        ) : (
          <div className="py-6 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#F7F4EE] border border-[#C9A86A] flex items-center justify-center mx-auto text-[#0B1F3A]">
              <Check className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-[#0B1F3A]">Thank you</h3>
            <p className="text-xs text-[#4A4A44] leading-relaxed">
              Your enquiry has been received. The brochure, floor plans and price on request will be shared with you shortly.
            </p>
            <div className="pt-2">
              <button
                onClick={resetAndClose}
                className="w-full py-2.5 rounded-xl gold-gradient-bg font-bold text-xs cursor-pointer active:scale-95"
              >
                Return to Overview
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
