import React, { useState } from 'react';
import { PhoneCall, MessageCircle, Mail, MapPin, Clock, ShieldCheck, Send, Loader2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { getStoredUtm } from '../utils/utm.ts';
import { fireLeadConversion } from '../utils/analytics.ts';
import { LeadConfiguration, LeadSource } from '../types/index.ts';
import { firestoreService } from '../lib/firestoreService.ts';
import { safeJson } from '../utils/adminAuth.ts';

interface ContactPageProps {
  onLeadSuccess: (leadId: string) => void;
  phone?: string;
  whatsappNumber?: string;
  email?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  onLeadSuccess,
  phone = '+91 72172 27777',
  whatsappNumber = '917217227777',
  email = 'sales@dxn-orion.com'
}) => {
  const [name, setName] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [config, setConfig] = useState<LeadConfiguration>('3BHK_SERVANT');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const cleanPhone = phone.replace(/[^\d+]/g, '');
  const cleanWa = whatsappNumber.replace(/\D/g, '');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleanUserPhone = userPhone.replace(/\D/g, '').slice(-10);
    if (!/^[6-9]\d{9}$/.test(cleanUserPhone)) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    if (name.trim().length < 2) {
      setError('Please enter your full name.');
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
        phone: cleanUserPhone,
        email: userEmail.trim() || undefined,
        configuration: config,
        source: 'contact_page',
        message: message.trim() || undefined,
        landingPage: '/contact',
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
            phone: cleanUserPhone,
            email: userEmail.trim() || undefined,
            configuration: config,
            message: message.trim() || undefined,
            source: 'contact_page' as LeadSource,
            landingPage: '/contact',
            consent: true,
            utmSource: utmData?.utmSource,
            utmMedium: utmData?.utmMedium,
            utmCampaign: utmData?.utmCampaign,
            utmTerm: utmData?.utmTerm,
            utmContent: utmData?.utmContent,
            gclid: utmData?.gclid,
            fbclid: utmData?.fbclid
          })
        });

        const { ok, data } = await safeJson(res);
        if (ok && data?.leadId) {
          finalLeadId = data.leadId;
        }
      } catch (apiErr) {
        console.warn('API sync notice:', apiErr);
      }

      fireLeadConversion({ configuration: config, source: 'contact_page', leadId: finalLeadId });

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#0E4D92', '#F26522', '#FFFFFF', '#111827']
        });
      } catch (e) {}

      onLeadSuccess(finalLeadId);
    } catch (err: any) {
      setError(err.message || 'Error sending message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto pt-20 pb-24 px-4">
      {/* Header */}
      <div className="text-center mb-8">
        <span className="text-[10px] sm:text-xs font-bold text-[#0E4D92] uppercase tracking-widest block mb-1">
          Elite Capital Advisors
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#111827]">
          Contact Us About DXN Orion
        </h1>
        <p className="text-xs sm:text-sm text-[#4B5563] mt-2 max-w-xl mx-auto">
            This website is operated by Elite Capital Advisors (UP RERA agent registration: [to be supplied]) and is not the official website of the project. Promoter: Emerald Promoters Pvt. Ltd. UP RERA Reg. No. UPRERAPRJ880689/10/2026 dated 08-10-2026 · www.up-rera.in · Promoter website: dxnorion.com
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        {/* Contact Info Cards */}
        <div className="space-y-4">
          <div className="glass-panel p-5 rounded-2xl border border-[#E5E7EB]">
            <h3 className="font-bold text-base text-[#111827] mb-4">
              Direct Channels
            </h3>

            <div className="space-y-4 text-xs">
              <a
                href={`tel:${cleanPhone}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-white/60 border border-[#E5E7EB] hover:border-[#0E4D92] transition-colors"
              >
                <div className="w-9 h-9 rounded-lg bg-[#EAF1FB] flex items-center justify-center text-[#0E4D92] shrink-0">
                  <PhoneCall className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-[#4B5563] block">Phone</span>
                  <span className="font-bold text-[#111827]">{phone}</span>
                </div>
              </a>

              <a
                href={`https://wa.me/${cleanWa}?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20DXN%20Orion.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl bg-[#075E54]/20 border border-[#25D366]/30 hover:border-[#25D366] transition-colors"
              >
                <div className="w-9 h-9 rounded-lg bg-[#25D366]/20 flex items-center justify-center text-[#25D366] shrink-0">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-[#25D366] block font-semibold">WhatsApp</span>
                  <span className="font-bold text-[#111827]">{phone}</span>
                </div>
              </a>

              <a
                href={`mailto:${email}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-white/60 border border-[#E5E7EB] hover:border-[#0E4D92] transition-colors"
              >
                <div className="w-9 h-9 rounded-lg bg-[#EAF1FB] flex items-center justify-center text-[#0E4D92] shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-[#4B5563] block">Email</span>
                  <span className="font-bold text-[#111827]">{email}</span>
                </div>
              </a>
            </div>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-[#E5E7EB] text-xs space-y-3">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#0E4D92] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-[#111827] block">Project Address</span>
                <p className="text-[#4B5563] mt-0.5">
                  Plot No. GH-01/TS-06, Greenbay Golf Village, Sector 22D, Yamuna Expressway, Greater Noida
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-3 border-t border-[#E5E7EB]">
              <Clock className="w-5 h-5 text-[#0E4D92] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-[#111827] block">Working Hours</span>
                <p className="text-[#4B5563] mt-0.5">
                  Monday to Sunday: 9:30 AM – 7:00 PM
                </p>
              </div>
            </div>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-[#E5E7EB] text-xs space-y-2 text-[#4B5563] leading-relaxed">
            <p><span className="font-bold text-[#111827]">Website operator:</span> Elite Capital Advisors (UP RERA agent registration: [to be supplied]). This is not the official website of the project.</p>
            <p><span className="font-bold text-[#111827]">Promoter:</span> Emerald Promoters Pvt. Ltd.</p>
            <p><span className="font-bold text-[#111827]">UP RERA:</span> Reg. No. UPRERAPRJ880689/10/2026 dated 08-10-2026 · www.up-rera.in</p>
            <p><span className="font-bold text-[#111827]">Promoter website:</span>{' '}
              <a href="https://dxnorion.com" target="_blank" rel="noopener noreferrer" className="text-[#0E4D92] underline">dxnorion.com</a>
          </p>
          </div>
        </div>

        {/* Direct Query Form */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-[#0E4D92] shadow-2xl">
          <h3 className="font-bold text-lg text-[#111827] mb-1">
            Request a Callback
          </h3>
          <p className="text-xs text-[#4B5563] mb-4">
            Share your details and Elite Capital Advisors will contact you about DXN Orion. Price on request.
          </p>

          {error && (
            <div className="p-2 mb-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="text-[10px] text-[#4B5563] block mb-1">Your Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex. Devendra Singhania"
                className="w-full bg-white border border-[#E5E7EB] rounded-xl px-3 py-2 text-xs text-[#111827] placeholder-[#9CA3AF] focus:border-[#0E4D92] focus:outline-none"
              />
            </div>

            <div>
              <label className="text-[10px] text-[#4B5563] block mb-1">Mobile Number</label>
              <div className="flex gap-2">
                <span className="inline-flex items-center px-3 rounded-xl border border-[#E5E7EB] bg-white text-xs text-[#0E4D92] font-medium">
                  +91
                </span>
                <input
                  type="tel"
                  required
                  pattern="[0-9]{10}"
                  value={userPhone}
                  onChange={(e) => setUserPhone(e.target.value)}
                  placeholder="10-digit number"
                  className="w-full bg-white border border-[#E5E7EB] rounded-xl px-3 py-2 text-xs text-[#111827] placeholder-[#9CA3AF] focus:border-[#0E4D92] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] text-[#4B5563] block mb-1">Special Requirements (Optional)</label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Your questions about configurations, floor plans or a site visit..."
                className="w-full bg-white border border-[#E5E7EB] rounded-xl px-3 py-2 text-xs text-[#111827] placeholder-[#9CA3AF] focus:border-[#0E4D92] focus:outline-none resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl gold-gradient-bg text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-black/5 flex items-center justify-center gap-2 mt-2 cursor-pointer active:scale-98 transition-all hover:brightness-105 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 text-white" />
                  <span>Submit Enquiry</span>
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[9px] text-[#4B5563] pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0E4D92]" />
              <span>Operated by Elite Capital Advisors · Agent reg. [to be supplied] · Promoter: Emerald Promoters Pvt. Ltd.</span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
