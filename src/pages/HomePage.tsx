import React, { useState } from 'react';
import {
  Home, Users, Trees, Flag, Download, Compass, Building2, Landmark, Ruler,
  FileText, Waves, Dumbbell, Flower2, GraduationCap, Route,
  ShieldCheck, MapPin, Plane, Navigation, BadgeCheck,
  ChevronDown, Shield, Loader2, ArrowUpRight
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { getStoredUtm } from '../utils/utm.ts';
import { fireLeadConversion, trackEvent } from '../utils/analytics.ts';
import { LeadConfiguration, LeadSource } from '../types/index.ts';
import { firestoreService } from '../lib/firestoreService.ts';
import { safeJson } from '../utils/adminAuth.ts';

interface HomePageProps {
  onOpenEnquiry: (contextTitle?: string, configuration?: string) => void;
  onNavigate: (path: string) => void;
  onLeadSuccess: (leadId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onOpenEnquiry,
  onNavigate,
  onLeadSuccess
}) => {
  // Hero Form State
  const [heroName, setHeroName] = useState('');
  const [heroPhone, setHeroPhone] = useState('');
  const [heroEmail, setHeroEmail] = useState('');
  const [heroConfig, setHeroConfig] = useState<LeadConfiguration>('3BHK');
  const [heroLoading, setHeroLoading] = useState(false);
  const [heroError, setHeroError] = useState<string | null>(null);

  // Second Section Form State
  const [secName, setSecName] = useState('');
  const [secPhone, setSecPhone] = useState('');
  const [secEmail, setSecEmail] = useState('');
  const [secConfig, setSecConfig] = useState<LeadConfiguration>('3BHK_SERVANT');
  const [secLoading, setSecLoading] = useState(false);
  const [secError, setSecError] = useState<string | null>(null);

  const handleHeroSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setHeroError(null);

    const cleanPhone = heroPhone.replace(/\D/g, '').slice(-10);
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setHeroError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    if (heroName.trim().length < 2) {
      setHeroError('Please enter your full name (at least 2 characters).');
      return;
    }

    setHeroLoading(true);

    try {
      const utmData = getStoredUtm();
      const generatedId = 'lead-' + Math.random().toString(36).substring(2, 9);

      // 1. Direct Firebase Firestore save (guarantees lead is recorded instantly)
      await firestoreService.saveLead({
        id: generatedId,
        name: heroName.trim(),
        phone: cleanPhone,
        email: heroEmail.trim() || undefined,
        configuration: heroConfig,
        source: 'hero_form',
        landingPage: '/',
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
            name: heroName.trim(),
            phone: cleanPhone,
            email: heroEmail.trim() || undefined,
            configuration: heroConfig,
            source: 'hero_form' as LeadSource,
            landingPage: '/',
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
        console.warn('API sync background notice:', apiErr);
      }

      fireLeadConversion({ configuration: heroConfig, source: 'hero_form', leadId: finalLeadId });

      try {
        confetti({
          particleCount: 75,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#0E4D92', '#F26522', '#FFFFFF', '#111827']
        });
      } catch (e) {}

      onLeadSuccess(finalLeadId);
    } catch (err: any) {
      setHeroError(err.message || 'Error submitting details. Please try again.');
    } finally {
      setHeroLoading(false);
    }
  };

  const handleSecSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSecError(null);

    const cleanPhone = secPhone.replace(/\D/g, '').slice(-10);
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setSecError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    if (secName.trim().length < 2) {
      setSecError('Please enter your full name.');
      return;
    }

    setSecLoading(true);

    try {
      const utmData = getStoredUtm();
      const generatedId = 'lead-' + Math.random().toString(36).substring(2, 9);

      // 1. Direct Firebase Firestore save
      await firestoreService.saveLead({
        id: generatedId,
        name: secName.trim(),
        phone: cleanPhone,
        email: secEmail.trim() || undefined,
        configuration: secConfig,
        source: 'modal',
        landingPage: '/',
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
            name: secName.trim(),
            phone: cleanPhone,
            email: secEmail.trim() || undefined,
            configuration: secConfig,
            source: 'modal' as LeadSource,
            landingPage: '/',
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

      fireLeadConversion({ configuration: secConfig, source: 'section_8_form', leadId: finalLeadId });

      try {
        confetti({
          particleCount: 75,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#0E4D92', '#F26522', '#FFFFFF', '#111827']
        });
      } catch (e) {}

      onLeadSuccess(finalLeadId);
    } catch (err: any) {
      setSecError(err.message || 'Error submitting details.');
    } finally {
      setSecLoading(false);
    }
  };

  return (
    <div className="w-full pb-20 bg-[#F7F4EE]">
      {/* Hero — full bleed */}
      <section className="relative w-full min-h-[88vh] flex flex-col justify-end overflow-hidden bg-[#0B1F3A]">
        <div className="absolute inset-0 z-0 deco-hero-bg">
          <img
            alt="Artist's impression of DXN Orion residential towers beside a golf estate at dusk"
            className="w-full h-full object-cover object-center text-transparent"
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5pTukeE2hQkmXut-7c8iJ0yI61f-uCHv8VYP7ZWazC1nbxF-o6pZvc6bFD3qPLWuYYhW71XwY4fTfHHwN1OAV-ys3BryEpwm_4AYB9zjJIhanugWiuBmzXz-WNtiCeUe6JUKF21nViuaD5Uwoz001Z1sooeyVwR4Dj4g2gtzSFZZ49Rn8E8ypv6H5ci2hAfbohZCltgRHA0jBdnC5NS4fCMwyvXMc1bhWpY6IKdHJeF8ZetQ9hb3d=w1600"
            srcSet="https://lh3.googleusercontent.com/aida-public/AB6AXuD5pTukeE2hQkmXut-7c8iJ0yI61f-uCHv8VYP7ZWazC1nbxF-o6pZvc6bFD3qPLWuYYhW71XwY4fTfHHwN1OAV-ys3BryEpwm_4AYB9zjJIhanugWiuBmzXz-WNtiCeUe6JUKF21nViuaD5Uwoz001Z1sooeyVwR4Dj4g2gtzSFZZ49Rn8E8ypv6H5ci2hAfbohZCltgRHA0jBdnC5NS4fCMwyvXMc1bhWpY6IKdHJeF8ZetQ9hb3d=w480 480w, https://lh3.googleusercontent.com/aida-public/AB6AXuD5pTukeE2hQkmXut-7c8iJ0yI61f-uCHv8VYP7ZWazC1nbxF-o6pZvc6bFD3qPLWuYYhW71XwY4fTfHHwN1OAV-ys3BryEpwm_4AYB9zjJIhanugWiuBmzXz-WNtiCeUe6JUKF21nViuaD5Uwoz001Z1sooeyVwR4Dj4g2gtzSFZZ49Rn8E8ypv6H5ci2hAfbohZCltgRHA0jBdnC5NS4fCMwyvXMc1bhWpY6IKdHJeF8ZetQ9hb3d=w1600 768w"
            sizes="100vw"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/90 via-[#0B1F3A]/35 to-transparent" />
          <span className="absolute top-3 right-4 text-[10px] tracking-widest uppercase text-white/70">Artist&apos;s impression</span>
        </div>

        <div className="relative z-10 w-full max-w-6xl mx-auto px-4 pt-14 pb-8 space-y-4 reveal">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B1F3A]/85 border border-[#C9A86A]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#DFBF82]" />
              <span className="text-[10px] font-bold tracking-widest uppercase text-[#F7F4EE]">
                RERA REGISTERED | SEC 22D
              </span>
            </span>
            <span className="text-[11px] font-semibold tracking-wide text-white drop-shadow">
              UP RERA Reg. No. UPRERAPRJ880689/10/2026
            </span>
          </div>

          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight drop-shadow">
              DXN Orion, Sector 22D, Yamuna Expressway
            </h1>
            <p className="text-sm sm:text-lg text-white/95 mt-3 leading-relaxed">
              3, 3.5, 4 and 4.5 BHK residences, 2,160–3,415 sq ft, in seven Art Deco-inspired towers within an established golf estate.
            </p>
            <p className="text-[11px] text-white/75 mt-2">
              Plot No. GH-01/TS-06, Greenbay Golf Village, Sector 22D, Yamuna Expressway · Price on request
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] max-w-3xl">
            {[
              { icon: Home, label: '3–4.5 BHK residences' },
              { icon: Building2, label: '7 towers' },
              { icon: Trees, label: 'Approx. 10.5 acres' },
              { icon: Flag, label: 'Golf estate setting' }
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 bg-[#F7F4EE]/95 border border-[#C9A86A]/60 rounded-lg p-2">
                <Icon className="w-4 h-4 text-[#0B1F3A] shrink-0" />
                <span className="font-medium text-[#14213A]">{label}</span>
              </div>
            ))}
          </div>

          <div className="glass-panel p-4 sm:p-6 rounded-2xl mt-3 max-w-xl">
            <div className="mb-3 pb-2 border-b border-[#E3DCCB]">
              <p className="text-xs sm:text-sm font-bold tracking-wide text-[#0B1F3A] uppercase">
                Request the brochure and floor plans
              </p>
              <p className="text-xs text-[#4A4A44] mt-0.5">
                Price on request. Share your details and we will get back to you.
              </p>
            </div>

            {heroError && (
              <div className="p-2 mb-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs">
                {heroError}
              </div>
            )}

            <form className="space-y-3" onSubmit={handleHeroSubmit}>
              <div>
                <label className="sr-only" htmlFor="hero-name">Full name</label>
                <input
                  id="hero-name"
                  className="w-full bg-white border border-[#E3DCCB] rounded-xl px-3 py-2.5 text-sm text-[#14213A] placeholder-[#8A8A80] focus:outline-none focus:border-[#C9A86A] focus:ring-1 focus:ring-[#C9A86A]/50"
                  placeholder="Full Name"
                  required
                  type="text"
                  autoComplete="name"
                  value={heroName}
                  onChange={(e) => setHeroName(e.target.value)}
                />
              </div>
              <div className="flex gap-2">
                <span className="inline-flex items-center px-2.5 rounded-xl border border-[#E3DCCB] bg-[#F7F4EE] text-xs text-[#0B1F3A] font-medium">
                  +91
                </span>
                <label className="sr-only" htmlFor="hero-phone">Phone number</label>
                <input
                  id="hero-phone"
                  className="w-full bg-white border border-[#E3DCCB] rounded-xl px-3 py-2.5 text-sm text-[#14213A] placeholder-[#8A8A80] focus:outline-none focus:border-[#C9A86A] focus:ring-1 focus:ring-[#C9A86A]/50"
                  pattern="[0-9]{10}"
                  placeholder="Phone Number"
                  required
                  type="tel"
                  autoComplete="tel-national"
                  value={heroPhone}
                  onChange={(e) => setHeroPhone(e.target.value)}
                />
              </div>
              <button
                className="w-full gold-gradient-bg active:scale-[0.98] transition-all font-bold py-3 rounded-xl text-sm flex items-center justify-center gap-2 shadow-md mt-2 cursor-pointer disabled:opacity-50"
                type="submit"
                disabled={heroLoading}
              >
                {heroLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending your request…</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>Request Brochure &amp; Floor Plans</span>
                  </>
                )}
              </button>
              <p className="text-[10px] text-center text-[#4A4A44]">
                By submitting, you agree to be contacted about this project. No amount is collected on this website.
              </p>
            </form>
          </div>

          <p className="text-[10px] text-white/70">Image: Artist&apos;s impression. Indicative only.</p>
        </div>
      </section>

      {/* Trust strip */}
      <section className="w-full border-y border-[#C9A86A]/50 bg-[#0B1F3A] py-5 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          {[
            { value: '7 Towers', label: 'Art Deco-inspired design' },
            { value: '2,160–3,415 sq ft', label: 'Saleable area range' },
            { value: 'Approx. 10.5 acres', label: 'Project land area' },
            { value: 'Approx. 80%', label: 'Planned open space' }
          ].map((tile) => (
            <div key={tile.label} className="px-1">
              <p className="text-[#DFBF82] font-bold text-base sm:text-xl tracking-tight">{tile.value}</p>
              <p className="text-[10px] sm:text-xs text-[#F7F4EE]/80 mt-0.5 leading-tight">{tile.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why this registered project */}
      <section className="w-full py-14 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-[10px] sm:text-xs font-bold text-[#A98A52] uppercase tracking-widest">
              A registered project
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#0B1F3A] mt-1">Why consider DXN Orion?</h2>
            <div className="w-14 h-0.5 bg-[#C9A86A] mx-auto mt-3" />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {[
              {
                icon: ShieldCheck,
                title: 'RERA registered',
                text: 'Registered with UP RERA as UPRERAPRJ880689/10/2026 dated 08-10-2026. Project details can be verified at www.up-rera.in before you decide.'
              },
              {
                icon: Landmark,
                title: 'Art Deco-inspired towers in a golf estate',
                text: 'Seven Art Deco-inspired towers within the established Greenbay Golf Village estate in Sector 22D, Yamuna Expressway, spread over approx. 10.5 acres.'
              },
              {
                icon: Ruler,
                title: 'Generous residence sizes',
                text: '3, 3.5, 4 and 4.5 BHK residences with saleable areas from 2,160 to 3,415 sq ft, with approx. 80% planned open space.'
              },
              {
                icon: Plane,
                title: 'Connected Yamuna Expressway location',
                text: 'Approx. 33 km from Noida International Airport (Jewar) and approx. 13 km from Pari Chowk, Greater Noida.'
              }
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="glass-panel p-5 rounded-2xl flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-[#0B1F3A] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#DFBF82]" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#0B1F3A]">{title}</h3>
                  <p className="text-sm text-[#4A4A44] mt-1 leading-relaxed">{text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-7 text-center">
            <button
              className="w-full sm:w-auto py-3 px-8 rounded-xl gold-gradient-bg font-bold text-sm tracking-wider uppercase shadow-md flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98] transition-all mx-auto"
              onClick={() => onOpenEnquiry('Brochure and Price on Request')}
            >
              <FileText className="w-4 h-4" />
              <span>Request Brochure &amp; Price on Request</span>
            </button>
          </div>
        </div>
      </section>

      {/* Configurations */}
      <section className="w-full py-14 px-4 bg-white/60 border-y border-[#E3DCCB]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-[10px] sm:text-xs font-bold text-[#A98A52] uppercase tracking-widest">
              Configurations
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#0B1F3A] mt-1">Residences at DXN Orion</h2>
            <p className="text-sm text-[#4A4A44] mt-2 max-w-2xl mx-auto">
              3, 3.5, 4 and 4.5 BHK residences. Saleable areas below are as per the registered project
              details; floor plans for every configuration are available on request.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                type: '3 BHK',
                area: '2,160–2,300 sq ft',
                note: 'Saleable area',
                code: '3BHK'
              },
              {
                type: '3 BHK + Servant',
                area: '2,740–2,865 sq ft',
                note: 'Saleable area',
                code: '3BHK_SERVANT'
              },
              {
                type: '4 BHK',
                area: '3,415 sq ft',
                note: 'Saleable area',
                code: '4BHK_SERVANT'
              }
            ].map((config) => (
              <div key={config.type} className="glass-panel rounded-2xl overflow-hidden flex flex-col">
                <div className="p-5 bg-[#0B1F3A] text-center">
                  <h3 className="text-xl font-bold text-[#F7F4EE]">{config.type}</h3>
                  <p className="text-[#DFBF82] font-bold mt-1">{config.area}</p>
                  <p className="text-[11px] uppercase tracking-widest text-[#F7F4EE]/70 mt-0.5">{config.note}</p>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center justify-between text-sm mb-5">
                    <span className="text-[#4A4A44]">Price</span>
                    <span className="font-bold text-[#0B1F3A]">Price on Request</span>
                  </div>
                  <button
                    className="mt-auto w-full py-3 rounded-xl border border-[#C9A86A] bg-[#F7F4EE] hover:bg-[#0B1F3A] hover:text-[#F7F4EE] text-[#0B1F3A] font-bold text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-2 cursor-pointer"
                    onClick={() => onOpenEnquiry(`Floor Plan Request — ${config.type}`, config.code)}
                  >
                    <FileText className="w-4 h-4" />
                    <span>Request {config.type} Floor Plan</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-[#4A4A44] mt-5">
            3.5 and 4.5 BHK configurations are also part of the project; please ask for their floor plans and
            saleable areas.
          </p>
          <div className="mt-4 text-center">
            <button
              onClick={() => onNavigate('/floor-plans')}
              className="text-sm text-[#0B1F3A] underline decoration-[#C9A86A] underline-offset-4 font-semibold cursor-pointer"
            >
              View floor plans &rarr;
            </button>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="w-full py-14 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-[10px] sm:text-xs font-bold text-[#A98A52] uppercase tracking-widest">
              Clubhouse &amp; recreation
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#0B1F3A] mt-1">Planned amenities</h2>
            <p className="text-sm text-[#4A4A44] mt-2 max-w-2xl mx-auto">
              Clubhouse and recreation spaces of approx. 50,000 sq ft are planned within approx. 80% planned
              open space. Please refer to the brochure and registered project documents for the detailed list.
            </p>
          </div>

          <figure className="relative rounded-2xl overflow-hidden border border-[#E3DCCB] mb-6 shadow-lg">
            <img
              alt="Artist's impression of clubhouse and pool deck at DXN Orion"
              className="w-full h-56 sm:h-80 object-cover"
              loading="lazy"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZh4yQ8pDNsgkv2XSHTd53fMGCg7XNEzc1L1W5jf6hqrpE7RKe8LCnoNpwwIHgkCRNn_Vbt3jn361tf5p4Nvxb1zejlam__Uy26CcR2QMDUwEg9RtsibbEla0m04Z-lt-eiQSrE-XwOVLgXGmylZl8s04h_oxrF5WIbhwcmUbMH6HHZd5hg2GDrYjbBJ_6KR-Ei3NbNHdJpDGuYbReHgKC2rPWsYxkWtPaABCDUEVOugSo_ukA9ufC=w1600"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/85 via-transparent to-transparent" />
            <figcaption className="absolute bottom-3 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-bold text-white">
                Clubhouse &amp; recreation — approx. 50,000 sq ft
              </span>
              <span className="text-[10px] text-white/80">Artist&apos;s impression</span>
            </figcaption>
          </figure>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { icon: Landmark, title: 'Clubhouse', text: 'Approx. 50,000 sq ft with recreation' },
              { icon: Trees, title: 'Planned open space', text: 'Approx. 80% of the project area' },
              { icon: Flag, title: 'Golf estate', text: 'Within Greenbay Golf Village' },
              { icon: Flower2, title: 'Landscaped greens', text: 'Planned gardens and open areas' },
              { icon: Waves, title: 'Pool deck', text: 'Planned as part of recreation' },
              { icon: Dumbbell, title: 'Fitness areas', text: 'Planned indoor recreation spaces' },
              { icon: Users, title: 'Social spaces', text: 'Planned community areas' },
              { icon: Compass, title: 'Walking areas', text: 'Planned within the open space' }
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="glass-panel p-4 rounded-xl flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#0B1F3A] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-[#DFBF82]" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0B1F3A]">{title}</h3>
                  <p className="text-[11px] text-[#4A4A44] mt-0.5 leading-snug">{text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 text-center">
            <button
              onClick={() => onNavigate('/amenities')}
              className="text-sm text-[#0B1F3A] underline decoration-[#C9A86A] underline-offset-4 font-semibold cursor-pointer"
            >
              View amenities &rarr;
            </button>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="w-full py-14 px-4 bg-white/60 border-y border-[#E3DCCB]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-[10px] sm:text-xs font-bold text-[#A98A52] uppercase tracking-widest">
              Location
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#0B1F3A] mt-1">Sector 22D, Yamuna Expressway</h2>
            <p className="text-sm text-[#4A4A44] mt-2">
              Plot No. GH-01/TS-06, Greenbay Golf Village, Sector 22D, Yamuna Expressway. Distances below are
              approximate.
            </p>
          </div>

          <div className="glass-panel p-5 sm:p-7 rounded-2xl max-w-3xl mx-auto">
            <div className="space-y-4">
              {[
                { icon: GraduationCap, place: 'Galgotias University', distance: 'Approx. 4 km' },
                { icon: MapPin, place: 'Pari Chowk, Greater Noida', distance: 'Approx. 13 km' },
                { icon: Route, place: 'Noida Expressway', distance: 'Approx. 13 km' },
                { icon: Plane, place: 'Noida International Airport (Jewar)', distance: 'Approx. 33 km' },
                { icon: Navigation, place: 'Indira Gandhi International Airport, Delhi', distance: 'Approx. 61 km' }
              ].map(({ icon: Icon, place, distance }) => (
                <div key={place} className="flex items-center justify-between gap-3 pb-3 border-b border-[#E3DCCB] last:border-0 last:pb-0">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#0B1F3A] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-[#DFBF82]" />
                    </div>
                    <span className="text-sm font-medium text-[#14213A]">{place}</span>
                  </div>
                  <span className="text-xs font-bold text-[#0B1F3A] bg-[#F7F4EE] border border-[#C9A86A]/60 px-2.5 py-1 rounded-full whitespace-nowrap">
                    {distance}
                  </span>
                </div>
              ))}
            </div>

            <button
              className="w-full mt-6 py-3 rounded-xl border border-[#C9A86A] text-[#0B1F3A] text-sm font-bold hover:bg-[#0B1F3A] hover:text-[#F7F4EE] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              onClick={() => onOpenEnquiry('Location Details Request')}
            >
              <Download className="w-4 h-4" />
              <span>Request Location Details</span>
            </button>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="w-full py-14 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-[10px] sm:text-xs font-bold text-[#A98A52] uppercase tracking-widest">
              Gallery
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#0B1F3A] mt-1">Art Deco-inspired living</h2>
            <p className="text-xs text-[#4A4A44] mt-2">All images are an artist&apos;s impression and are indicative only.</p>
          </div>

          <div className="space-y-3">
            <figure className="relative rounded-2xl overflow-hidden border border-[#E3DCCB]">
              <img
                alt="Artist's impression of a residence interior at DXN Orion overlooking the golf estate"
                className="w-full h-60 sm:h-96 object-cover"
                loading="lazy"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6HwftogRFHzOgLRfLPH-nqLJnnNbwAivmQj-e3eS12gQ28ChzDsQJRxjkHoxhV0oeAqyOzGg3okKjjIqLLjNildWfYZ8kBFzbDt2jTB9kwywbZa_ucL5_F0uxZ40NEoaPzE89CZ4FRuWlf6S-PVkpONhUh2IrQBDibcYV3gpp4XREiDFUow_SoCa8lNpnCvrqwAWBqooWwXEk24FlH84O1Nh0L_4rx3Bh2HLJcve68wdjFR0Kcaul=w1600"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/85 via-transparent to-transparent" />
              <figcaption className="absolute bottom-3 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-bold text-white">Residences overlooking the golf estate</span>
                <span className="text-[10px] text-white/80">Artist&apos;s impression</span>
              </figcaption>
            </figure>

            <div className="grid grid-cols-2 gap-3">
              <figure className="relative rounded-xl overflow-hidden border border-[#E3DCCB] h-36 sm:h-52">
                <img
                  alt="Artist's impression of the DXN Orion towers"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5pTukeE2hQkmXut-7c8iJ0yI61f-uCHv8VYP7ZWazC1nbxF-o6pZvc6bFD3qPLWuYYhW71XwY4fTfHHwN1OAV-ys3BryEpwm_4AYB9zjJIhanugWiuBmzXz-WNtiCeUe6JUKF21nViuaD5Uwoz001Z1sooeyVwR4Dj4g2gtzSFZZ49Rn8E8ypv6H5ci2hAfbohZCltgRHA0jBdnC5NS4fCMwyvXMc1bhWpY6IKdHJeF8ZetQ9hb3d=w1600"
                />
                <figcaption className="absolute bottom-2 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-white drop-shadow">Seven towers</span>
                  <span className="text-[9px] text-white/85 drop-shadow">Artist&apos;s impression</span>
                </figcaption>
              </figure>
              <figure className="relative rounded-xl overflow-hidden border border-[#E3DCCB] h-36 sm:h-52">
                <img
                  alt="Artist's impression of the clubhouse and recreation area at DXN Orion"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZh4yQ8pDNsgkv2XSHTd53fMGCg7XNEzc1L1W5jf6hqrpE7RKe8LCnoNpwwIHgkCRNn_Vbt3jn361tf5p4Nvxb1zejlam__Uy26CcR2QMDUwEg9RtsibbEla0m04Z-lt-eiQSrE-XwOVLgXGmylZl8s04h_oxrF5WIbhwcmUbMH6HHZd5hg2GDrYjbBJ_6KR-Ei3NbNHdJpDGuYbReHgKC2rPWsYxkWtPaABCDUEVOugSo_ukA9ufC=w1600"
                />
                <figcaption className="absolute bottom-2 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-white drop-shadow">Clubhouse &amp; recreation</span>
                  <span className="text-[9px] text-white/85 drop-shadow">Artist&apos;s impression</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & compliance */}
      <section className="w-full py-14 px-4 bg-[#0B1F3A]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-[10px] sm:text-xs font-bold text-[#DFBF82] uppercase tracking-widest">
              Trust &amp; compliance
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#F7F4EE] mt-1">Registered project details</h2>
            <p className="text-sm text-[#F7F4EE]/80 mt-2 max-w-2xl mx-auto">
              Promoter: Emerald Promoters Pvt. Ltd. Project website — see{' '}
              <a href="https://www.dxnorion.com/" target="_blank" rel="noopener noreferrer" className="underline decoration-[#C9A86A] underline-offset-2 hover:text-[#DFBF82]">
                www.dxnorion.com
              </a>
              .
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4 items-stretch">
            <div className="bg-[#F7F4EE] rounded-2xl p-5 text-center flex flex-col items-center justify-center">
              <span className="bg-white p-2 rounded-lg border border-[#E3DCCB] inline-flex">
                <img
                  src="/rera-qr.svg"
                  alt="UP RERA QR code for DXN Orion, UPRERAPRJ880689/10/2026"
                  width={150}
                  height={150}
                  loading="lazy"
                  className="w-[150px] h-[150px]"
                />
              </span>
              <p className="text-xs font-semibold text-[#0B1F3A] mt-3">Scan to verify on UP RERA</p>
              <p className="text-[11px] text-[#4A4A44] mt-1">UPRERAPRJ880689/10/2026</p>
            </div>

            <div className="md:col-span-2 bg-white/5 border border-[#C9A86A]/40 rounded-2xl p-5 sm:p-6">
              <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
                {[
                  ['Promoter', 'Emerald Promoters Pvt. Ltd.'],
                  ['UP RERA Reg. No.', 'UPRERAPRJ880689/10/2026'],
                  ['Registration date', '08-10-2026'],
                  ['Proposed project start date', '17-08-2026'],
                  ['Project address', 'Plot No. GH-01/TS-06, Greenbay Golf Village, Sector 22D, Yamuna Expressway'],
                  ['Verify at', 'www.up-rera.in'],
                  ['Collection account details', '[to be supplied from UP RERA]']
                ].map(([term, value]) => (
                  <div key={term}>
                    <dt className="text-[10px] uppercase tracking-widest text-[#DFBF82] font-bold">{term}</dt>
                    <dd className="text-[#F7F4EE] mt-0.5 leading-relaxed">
                      {term === 'Verify at' ? (
                        <a href="https://www.up-rera.in/" target="_blank" rel="noopener noreferrer" className="underline decoration-[#C9A86A] underline-offset-2 inline-flex items-center gap-1 hover:text-[#DFBF82]">
                          {value}
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="text-[11px] text-[#F7F4EE]/70 leading-relaxed mt-5 border-t border-white/10 pt-4">
                No advance or booking amount is collected through this website. Please verify the registered
                project details, including the collection account, on www.up-rera.in and proceed only as per
                the agreement for sale.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final enquiry */}
      <section className="w-full py-14 px-4" id="enquire">
        <div className="max-w-6xl mx-auto">
          <div className="glass-panel p-6 sm:p-10 rounded-3xl border border-[#C9A86A] max-w-2xl mx-auto">
            <div className="text-center mb-6">
              <span className="text-[10px] sm:text-xs text-[#A98A52] uppercase font-bold tracking-widest">
                DXN Orion · Sector 22D
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-1">
                Request the brochure, floor plans and price
              </h2>
              <p className="text-sm text-[#4A4A44] mt-2">
                3, 3.5, 4 and 4.5 BHK residences, 2,160–3,415 sq ft. Price on request.
              </p>
            </div>

            {secError && (
              <div className="p-2 mb-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs">
                {secError}
              </div>
            )}

            <form className="space-y-3 max-w-lg mx-auto" onSubmit={handleSecSubmit}>
              <div>
                <label className="text-xs text-[#4A4A44] block mb-1" htmlFor="sec-name">Your Name</label>
                <input
                  id="sec-name"
                  className="w-full bg-white border border-[#E3DCCB] rounded-xl px-3 py-2.5 text-sm text-[#14213A] placeholder-[#8A8A80] focus:border-[#C9A86A] focus:outline-none focus:ring-1 focus:ring-[#C9A86A]/50"
                  placeholder="Full Name"
                  required
                  type="text"
                  autoComplete="name"
                  value={secName}
                  onChange={(e) => setSecName(e.target.value)}
                />
              </div>
              <div>
                <label className="text-xs text-[#4A4A44] block mb-1" htmlFor="sec-phone">Contact Number</label>
                <div className="flex gap-2">
                  <span className="inline-flex items-center px-3 rounded-xl border border-[#E3DCCB] bg-[#F7F4EE] text-xs text-[#0B1F3A] font-medium">
                    +91
                  </span>
                  <input
                    id="sec-phone"
                    className="w-full bg-white border border-[#E3DCCB] rounded-xl px-3 py-2.5 text-sm text-[#14213A] placeholder-[#8A8A80] focus:border-[#C9A86A] focus:outline-none focus:ring-1 focus:ring-[#C9A86A]/50"
                    pattern="[0-9]{10}"
                    placeholder="10-digit mobile"
                    required
                    type="tel"
                    autoComplete="tel-national"
                    value={secPhone}
                    onChange={(e) => setSecPhone(e.target.value)}
                  />
                </div>
              </div>
              <button
                className="w-full py-3 rounded-xl gold-gradient-bg font-bold text-sm uppercase tracking-wider shadow-md active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-2 cursor-pointer disabled:opacity-50"
                type="submit"
                disabled={secLoading}
              >
                {secLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending your request…</span>
                  </>
                ) : (
                  <>
                    <BadgeCheck className="w-4 h-4" />
                    <span>Request Details</span>
                  </>
                )}
              </button>
              <div className="flex items-start justify-center gap-2 text-[10px] leading-relaxed text-[#4A4A44] pt-1 text-center">
                <Shield className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#A98A52]" />
                <span>
                  UP RERA Reg. No. UPRERAPRJ880689/10/2026. No amount is collected on this website.
                </span>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="w-full pb-14 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-[10px] sm:text-xs font-bold text-[#A98A52] uppercase tracking-widest">
              Questions
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#0B1F3A] mt-1">Frequently asked questions</h2>
          </div>

          <div className="space-y-2.5 max-w-3xl mx-auto">
            {[
              {
                q: 'Where is DXN Orion located?',
                a: 'At Plot No. GH-01/TS-06, Greenbay Golf Village, Sector 22D, Yamuna Expressway. It is approx. 4 km from Galgotias University, approx. 13 km from Pari Chowk and the Noida Expressway, approx. 33 km from Noida International Airport (Jewar) and approx. 61 km from Indira Gandhi International Airport, Delhi.'
              },
              {
                q: 'Is the project RERA registered?',
                a: 'Yes. DXN Orion is registered with UP RERA under Reg. No. UPRERAPRJ880689/10/2026 dated 08-10-2026. The promoter is Emerald Promoters Pvt. Ltd. You can verify the details at www.up-rera.in or by scanning the QR code on this page.'
              },
              {
                q: 'What configurations and sizes are available?',
                a: '3, 3.5, 4 and 4.5 BHK residences in seven Art Deco-inspired towers over approx. 10.5 acres. Saleable areas include 3 BHK at 2,160–2,300 sq ft, 3 BHK + Servant at 2,740–2,865 sq ft and 4 BHK at 3,415 sq ft. Floor plans for all configurations are available on request.'
              },
              {
                q: 'What is the price?',
                a: 'Price is available on request. Share your details through the enquiry form, call or WhatsApp, and the current price for your preferred configuration will be shared with you.'
              },
              {
                q: 'What amenities and open space are planned?',
                a: 'Clubhouse and recreation spaces of approx. 50,000 sq ft are planned, within approx. 80% planned open space in the Greenbay Golf Village estate. Please refer to the brochure and registered project documents for the detailed list.'
              },
              {
                q: 'Who operates this website?',
                a: 'This website is operated by the DXN Orion Sales Desk for enquiries about the project. It is not the official project website; the official website is www.dxnorion.com. No advance or booking amount is collected through this website.'
              },
              {
                q: 'How do I get the brochure and floor plans?',
                a: 'Fill in the enquiry form on this page, or contact us by call or WhatsApp. The brochure, floor plans and price on request will be shared with you.'
              }
            ].map((item) => (
              <details key={item.q} className="group glass-panel rounded-xl overflow-hidden">
                <summary className="flex justify-between items-center gap-3 p-4 cursor-pointer list-none select-none text-sm font-semibold text-[#0B1F3A]">
                  <span>{item.q}</span>
                  <ChevronDown className="w-4 h-4 shrink-0 text-[#A98A52] transform transition-transform group-open:rotate-180" />
                </summary>
                <div className="px-4 pb-4 text-sm text-[#4A4A44] border-t border-[#E3DCCB] pt-3 leading-relaxed">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
