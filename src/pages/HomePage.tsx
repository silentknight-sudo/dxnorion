import React, { useEffect, useRef, useState } from 'react';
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

  // Brochure renders (supplied by owner), web variants generated at build from media-src
  const IMG_TOWERS = "/media/hero-towers-1920.jpg";
  const IMG_AERIAL = "/media/aerial-1600.jpg";
  const IMG_CLUB = "/media/entrance-1600.jpg";
  const IMG_HOME = "/media/pool-balcony-1600.jpg";
  const IMG_GOLF = "/media/golf-aerial-1600.jpg";
  const filmRef = useRef<HTMLVideoElement>(null);
  const [filmMuted, setFilmMuted] = useState(true);
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.target.classList.contains('io-reveal') && e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      if (e.target === filmRef.current) {
        if (e.isIntersecting && !reduced) filmRef.current?.play().catch(() => {});
        else filmRef.current?.pause();
      }
    }), { threshold: 0.25 });
    document.querySelectorAll('.io-reveal').forEach((el) => io.observe(el));
    if (filmRef.current) io.observe(filmRef.current);
    let raf = 0;
    const onScroll = () => { if (reduced) return; cancelAnimationFrame(raf); raf = requestAnimationFrame(() => {
      document.documentElement.style.setProperty('--hero-py', `${Math.min(window.scrollY * 0.12, 60)}px`);
    }); };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);
  const chapter = (no: string, name: string, title: string, copy: string, dark = false) => (
    <div className="max-w-3xl relative io-reveal">
      <span aria-hidden="true" className={`ghost-no ${dark ? 'text-white/[0.05]' : 'text-[#0B1F3A]/[0.05]'}`}>{no}</span>
      <div className="flex items-center gap-3">
        <span className="font-serif text-4xl sm:text-5xl text-[#C9A86A] leading-none">{no}</span>
        <span className="deco-divider" aria-hidden="true" />
        <span className={`text-[10px] sm:text-xs font-bold uppercase tracking-[0.28em] ${dark ? 'text-[#DFBF82]' : 'text-[#A98A52]'}`}>{name}</span>
      </div>
      <h2 className={`chapter-title mt-4 ${dark ? 'text-[#F7F4EE]' : 'text-[#0B1F3A]'}`}>{title}</h2>
      <p className={`mt-4 text-sm sm:text-base leading-relaxed ${dark ? 'text-[#F7F4EE]/85' : 'text-[#4A4A44]'}`}>{copy}</p>
    </div>
  );

  return (
    <div className="w-full pb-20 bg-[#F7F4EE] overflow-x-clip">
      {/* HERO — cinematic, builder-style arrival, original copy */}
      <section className="relative w-full min-h-[100svh] flex overflow-hidden bg-[#071426]">
        <div className="absolute inset-0 deco-hero-bg" aria-hidden="true">
          <picture className="block w-full h-full">
            <source media="(max-width: 767px)" srcSet="/media/hero-mobile.jpg" />
          <img alt="" className="hero-parallax w-full h-full object-cover object-[center_35%]" src={IMG_TOWERS}
            srcSet="/media/hero-towers-800.jpg 800w, /media/hero-towers-1280.jpg 1280w, /media/hero-towers-1920.jpg 1920w" sizes="100vw" fetchPriority="high"
            onError={(e) => { e.currentTarget.style.display = 'none'; }} />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/95 via-[#0B1F3A]/35 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071426]/70 via-transparent to-transparent" />
        </div>
        <span className="absolute top-3 right-4 z-10 text-[10px] tracking-widest uppercase text-white/75">Artist&apos;s impression</span>
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 pt-16 pb-24 grid lg:grid-cols-[1.12fr_0.88fr] gap-8 items-end">
          <div className="reveal min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#071426]/90 border border-[#C9A86A]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#DFBF82]" />
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#F7F4EE]">RERA Registered · Sector 22D</span>
              </span>
              <span className="text-[11px] sm:text-xs font-semibold text-white">UP RERA Reg. No. UPRERAPRJ880689/10/2026</span>
            </div>
            <p className="mt-8 text-[11px] font-bold uppercase tracking-[0.32em] text-[#DFBF82]">DXN Orion · Greenbay Golf Village</p>
            <h1 className="hero-title mt-3 text-white">Golf ke saamne,<br /><span className="text-[#DFBF82]">ghar ka naya</span><br />andaz.</h1>
            <p className="mt-5 max-w-xl text-base sm:text-xl text-white/95 leading-relaxed">
              Seven Art Deco-inspired towers rise over an established golf estate on the Yamuna Expressway —
              3, 3.5, 4 and 4.5 BHK residences of 2,160–3,415 sq ft, planned around approx. 80% open space.
            </p>
            <p className="mt-3 text-xs sm:text-sm text-white/75">Plot No. GH-01/TS-06, Greenbay Golf Village, Sector 22D, Yamuna Expressway · Price on request</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {[['7','Art Deco towers'],['10.5 acres','approx. project area'],['80%','planned open space'],['33 km','to Jewar airport']].map(([v,l]) => (
                <div key={l} className="border border-[#C9A86A]/60 bg-[#071426]/70 px-3 py-2 rounded-lg">
                  <span className="font-serif text-lg text-[#DFBF82]">{v}</span>
                  <span className="block text-[10px] uppercase tracking-wider text-white/75">{l}</span>
                </div>
              ))}
            </div>
            <a href="#chapter-01" className="mt-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-white/85 hover:text-[#DFBF82]">
              <span className="scroll-cue inline-flex w-8 h-8 rounded-full border border-[#C9A86A] items-center justify-center"><ChevronDown className="w-4 h-4" /></span>
              Scroll — the story begins
            </a>
          </div>

          <div className="glass-panel float-card p-5 sm:p-6 rounded-2xl w-full max-w-xl lg:justify-self-end reveal-delay-1">
            <p className="text-xs sm:text-sm font-bold tracking-wide text-[#0B1F3A] uppercase">Request the brochure and floor plans</p>
            <p className="text-xs text-[#4A4A44] mt-1">Price on request. Share your details and we will get back to you.</p>
            {heroError && <div className="p-2 mt-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs">{heroError}</div>}
            <form className="space-y-3 mt-4" onSubmit={handleHeroSubmit}>
              <div>
                <label className="sr-only" htmlFor="hero-name">Full name</label>
                <input id="hero-name" className="w-full bg-white border border-[#E3DCCB] rounded-xl px-3 py-3 text-sm text-[#14213A] placeholder-[#8A8A80] focus:outline-none focus:border-[#C9A86A]" placeholder="Full Name" required type="text" autoComplete="name" value={heroName} onChange={(e) => setHeroName(e.target.value)} />
              </div>
              <div className="flex gap-2">
                <span className="inline-flex items-center px-2.5 rounded-xl border border-[#E3DCCB] bg-[#F7F4EE] text-xs text-[#0B1F3A] font-medium">+91</span>
                <label className="sr-only" htmlFor="hero-phone">Phone number</label>
                <input id="hero-phone" className="w-full min-w-0 bg-white border border-[#E3DCCB] rounded-xl px-3 py-3 text-sm text-[#14213A] placeholder-[#8A8A80] focus:outline-none focus:border-[#C9A86A]" pattern="[0-9]{10}" placeholder="Phone Number" required type="tel" autoComplete="tel-national" value={heroPhone} onChange={(e) => setHeroPhone(e.target.value)} />
              </div>
              <button className="w-full gold-gradient-bg font-bold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50" type="submit" disabled={heroLoading}>
                {heroLoading ? <><Loader2 className="w-4 h-4 animate-spin" /><span>Sending your request…</span></> : <><Download className="w-4 h-4" /><span>Request Brochure &amp; Floor Plans</span></>}
              </button>
              <p className="text-[10px] text-center text-[#4A4A44]">By submitting, you agree to be contacted about this project. No amount is collected on this website.</p>
            </form>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="bg-[#0B1F3A] border-y border-[#C9A86A]/50 px-4 py-7">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-5 text-center">
          {[['7','Towers'],['10.5 acres','Approx. project area'],['80%','Planned open space'],['2,160–3,415','Sq ft saleable area'],['50,000 sq ft','Clubhouse & recreation, approx.'],['33 km','Noida Intl. Airport, approx.']].map(([v,l]) => (
            <div key={l} className="px-1"><p className="font-serif text-xl sm:text-2xl text-[#DFBF82]">{v}</p><p className="text-[10px] sm:text-xs uppercase tracking-wider text-[#F7F4EE]/75 mt-1 leading-tight">{l}</p></div>
          ))}
        </div>
      </section>

      {/* The Film */}
      <section className="px-4 sm:px-8 py-16 sm:py-24 bg-[#071426] overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative mx-auto w-full max-w-[380px] io-reveal">
            <div aria-hidden="true" className="absolute -inset-3 rounded-t-[12rem] rounded-b-3xl border border-[#C9A86A]/40" />
            <div className="relative rounded-t-[11rem] rounded-b-3xl overflow-hidden border-2 border-[#C9A86A]/70 shadow-2xl shadow-black/50 bg-black aspect-[9/16]">
              <video ref={filmRef} className="w-full h-full object-cover" src="/media/dxn-orion-film.mp4" poster="/media/film-poster.jpg"
                muted={filmMuted} loop playsInline preload="metadata" controls aria-label="DXN Orion film" />
            </div>
            <button onClick={() => { const v = filmRef.current; if (!v) return; v.muted = !v.muted; setFilmMuted(v.muted); if (!v.muted) v.play().catch(() => {}); }}
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 py-2 px-5 rounded-full gold-gradient-bg font-bold text-xs uppercase tracking-wider cursor-pointer whitespace-nowrap">
              {filmMuted ? 'Sound on' : 'Mute'}
            </button>
          </div>
          <div>
            {chapter('00','The Film','Ek minute mein, poora DXN Orion.','Towers, golf greens, clubhouse aur location — project ki ek chhoti si jhalak. Film ke baad brochure aur floor plans ke liye enquiry karein; price on request hai, saaf aur seedha.', true)}
            <div className="flex flex-wrap gap-3 mt-8">
              <button onClick={() => onOpenEnquiry('Brochure and Price on Request')} className="py-3 px-7 rounded-xl gold-gradient-bg font-bold text-sm inline-flex items-center gap-2 cursor-pointer"><FileText className="w-4 h-4" />Request Brochure</button>
              <a href="tel:+917217227777" className="py-3 px-7 rounded-xl border border-[#C9A86A] text-[#F7F4EE] font-bold text-sm inline-flex items-center gap-2">Call +91 72172 27777</a>
            </div>
            <p className="text-[11px] text-[#F7F4EE]/60 mt-5">Film is an artist&apos;s impression. Please verify project details on www.up-rera.in (Reg. No. UPRERAPRJ880689/10/2026).</p>
          </div>
        </div>
      </section>

      {/* 01 Arrival */}
      <section id="chapter-01" className="px-4 sm:px-8 py-16 sm:py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          {chapter('01','Arrival','Pehla kadam, poori pehchan.','Sector 22D mein, Greenbay Golf Village ke andar — jahan sheher ki raftaar dheere hoti hai aur hariyali saans leti hai. DXN Orion is a RERA-registered address: verify every detail before you fall in love with the view.')}
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-10">
            {[
              {icon:ShieldCheck,title:'RERA registered',text:'UP RERA Reg. No. UPRERAPRJ880689/10/2026 dated 08-10-2026. Verify at www.up-rera.in.'},
              {icon:Landmark,title:'Art Deco-inspired towers',text:'Seven towers within the established Greenbay Golf Village estate, over approx. 10.5 acres.'},
              {icon:Ruler,title:'Generous sizes',text:'3, 3.5, 4 and 4.5 BHK residences, 2,160–3,415 sq ft saleable area.'},
              {icon:Plane,title:'Connected location',text:'Approx. 33 km from Noida International Airport (Jewar); approx. 13 km from Pari Chowk.'},
            ].map(({icon:Icon,title,text}) => (
              <div key={title} className="glass-panel tilt-card p-5 rounded-2xl">
                <div className="w-11 h-11 rounded-full bg-[#0B1F3A] flex items-center justify-center"><Icon className="w-5 h-5 text-[#DFBF82]" /></div>
                <h3 className="text-lg font-bold text-[#0B1F3A] mt-4">{title}</h3>
                <p className="text-sm text-[#4A4A44] mt-1 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
          <button className="mt-8 py-3 px-8 rounded-xl gold-gradient-bg font-bold text-sm tracking-wider uppercase inline-flex items-center gap-2 cursor-pointer" onClick={() => onOpenEnquiry('Brochure and Price on Request')}>
            <FileText className="w-4 h-4" /><span>Request Brochure &amp; Price on Request</span>
          </button>
        </div>
      </section>

      {/* Image band — interior */}
      <figure className="image-band relative h-[62svh] min-h-[380px] overflow-hidden bg-[#0B1F3A]">
        <img alt="Artist's impression of a residence interior at DXN Orion overlooking the golf estate" className="w-full h-full object-cover object-center" loading="lazy" src={IMG_HOME} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/90 via-transparent to-[#071426]/20" />
        <figcaption className="absolute bottom-0 inset-x-0 px-4 sm:px-8 py-8"><div className="max-w-7xl mx-auto flex flex-wrap items-end justify-between gap-3">
          <div><p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#DFBF82]">02 · The Greens</p>
          <p className="font-serif text-3xl sm:text-5xl text-white mt-2">Subah golf greens ke saath.</p></div>
          <span className="text-[10px] uppercase tracking-widest text-white/75">Artist&apos;s impression</span>
        </div></figcaption>
      </figure>

      {/* 02 Greens */}
      <section className="px-4 sm:px-8 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-start">
          {chapter('02','The Greens & Views','Jahan 80% zameen, aasmaan ke liye khuli hai.','Approx. 80% planned open space means the towers breathe — landscaped greens, walking areas and long views across the golf estate, instead of wall-to-wall concrete. Yeh sirf view nahi, roz ki zindagi ka rhythm hai.')}
          <div className="grid grid-cols-2 gap-3">
            {[{icon:Trees,t:'Planned open space',d:'Approx. 80% of project area'},{icon:Flag,t:'Golf estate setting',d:'Within Greenbay Golf Village'},{icon:Flower2,t:'Landscaped greens',d:'Planned gardens & open areas'},{icon:Compass,t:'Walking areas',d:'Planned within open space'}].map(({icon:Icon,t,d}) => (
              <div key={t} className="glass-panel p-4 rounded-xl"><Icon className="w-5 h-5 text-[#A98A52]" /><h3 className="text-sm font-bold text-[#0B1F3A] mt-2">{t}</h3><p className="text-xs text-[#4A4A44] mt-1">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 Residences */}
      <section className="px-4 sm:px-8 py-16 sm:py-24 bg-white/60 border-y border-[#E3DCCB]">
        <div className="max-w-7xl mx-auto">
          {chapter('03','Residences','Bade ghar, saaf hisaab.','3, 3.5, 4 and 4.5 BHK residences across seven towers. Saleable areas below are from the registered project details — floor plans for every configuration are available on request. Price on request, hamesha saaf taur par.')}
          <div className="grid md:grid-cols-3 gap-4 mt-10">
            {[
              {type:'3 BHK',area:'2,160–2,300 sq ft',code:'3BHK'},
              {type:'3 BHK + Servant',area:'2,740–2,865 sq ft',code:'3BHK_SERVANT'},
              {type:'4 BHK',area:'3,415 sq ft',code:'4BHK_SERVANT'},
            ].map((c) => (
              <div key={c.type} className="glass-panel tilt-card rounded-2xl overflow-hidden flex flex-col">
                <div className="p-6 bg-[#0B1F3A]"><p className="text-[10px] uppercase tracking-[0.28em] text-[#DFBF82]">Saleable area</p>
                  <h3 className="font-serif text-3xl text-[#F7F4EE] mt-2">{c.type}</h3><p className="text-[#DFBF82] font-bold mt-1">{c.area}</p></div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex justify-between text-sm mb-5"><span className="text-[#4A4A44]">Price</span><span className="font-bold text-[#0B1F3A]">Price on Request</span></div>
                  <button className="mt-auto w-full py-3 rounded-xl border border-[#C9A86A] bg-[#F7F4EE] hover:bg-[#0B1F3A] hover:text-[#F7F4EE] text-[#0B1F3A] font-bold text-xs tracking-wider uppercase inline-flex justify-center gap-2 cursor-pointer" onClick={() => onOpenEnquiry(`Floor Plan Request — ${c.type}`, c.code)}>
                    <FileText className="w-4 h-4" /><span>Request {c.type} Floor Plan</span></button>
                </div>
              </div>
            ))}
          </div>
          <div className="glass-panel rounded-2xl mt-6 overflow-x-auto">
            <table className="w-full text-sm min-w-[560px]">
              <caption className="text-left p-5 pb-2 font-serif text-xl text-[#0B1F3A]">Seven towers — floor-plan summary</caption>
              <thead><tr className="text-left text-[10px] uppercase tracking-widest text-[#A98A52] border-b border-[#E3DCCB]"><th className="p-4">Configuration</th><th className="p-4">Saleable</th><th className="p-4">Carpet</th><th className="p-4">Balcony</th><th className="p-4">Price</th><th className="p-4">Plans</th></tr></thead>
              <tbody>
                {[['3 BHK','2,160','1,203','246'],['3 BHK','2,230','1,174','272'],['3 BHK','2,250','1,231','292'],['3 BHK','2,300','1,260','283'],['3 BHK + Servant','2,740','1,544','298'],['3 BHK + Servant','2,865','1,544','379'],['4 BHK + Servant','3,415','1,929','381']].map(([a,b,c,d]) => (
                  <tr key={a+b} className="border-b border-[#E3DCCB] last:border-0"><td className="p-4 font-semibold text-[#0B1F3A]">{a}</td><td className="p-4">{b} sq ft</td><td className="p-4">{c} sq ft</td><td className="p-4">{d} sq ft</td><td className="p-4">On request</td>
                  <td className="p-4"><button onClick={() => onNavigate('/floor-plans')} className="underline decoration-[#C9A86A] underline-offset-4 font-semibold text-[#0B1F3A] cursor-pointer">View floor plans</button></td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#4A4A44] mt-4">Areas in sq ft, rounded, from the project brochure; 3.5 and 4.5 BHK configurations are also part of the project — please ask for their floor plans. Approx. 12 ft floor-to-floor height.</p>
        </div>
      </section>

      {/* Image band — clubhouse */}
      <figure className="image-band relative h-[62svh] min-h-[380px] overflow-hidden bg-[#0B1F3A]">
        <img alt="Artist's impression of clubhouse and pool deck at DXN Orion" className="w-full h-full object-cover object-[center_35%]" loading="lazy" src={IMG_CLUB} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/90 via-transparent to-[#071426]/20" />
        <figcaption className="absolute bottom-0 inset-x-0 px-4 sm:px-8 py-8"><div className="max-w-7xl mx-auto flex flex-wrap items-end justify-between gap-3">
          <div><p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#DFBF82]">04 · Privilege</p>
          <p className="font-serif text-3xl sm:text-5xl text-white mt-2">Shaam, clubhouse ke naam.</p></div>
          <span className="text-[10px] uppercase tracking-widest text-white/75">Artist&apos;s impression</span>
        </div></figcaption>
      </figure>

      {/* 04 Amenities */}
      <section className="px-4 sm:px-8 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto">
          {chapter('04','Privilege & Amenities','50,000 sq ft, sirf aapke liye.','Clubhouse and recreation spaces of approx. 50,000 sq ft are planned within the open greens. Detailed list ke liye brochure aur registered project documents dekhein — jo confirm hai, wahi yahan likha hai.')}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-10">
            {[
              {icon:Landmark,title:'Clubhouse',text:'Approx. 50,000 sq ft with recreation'},
              {icon:Trees,title:'Planned open space',text:'Approx. 80% of the project area'},
              {icon:Flag,title:'Golf estate',text:'Within Greenbay Golf Village'},
              {icon:Flower2,title:'Landscaped greens',text:'Planned gardens and open areas'},
              {icon:Waves,title:'Pool deck',text:'Planned as part of recreation'},
              {icon:Dumbbell,title:'Fitness areas',text:'Planned indoor recreation spaces'},
              {icon:Users,title:'Social spaces',text:'Planned community areas'},
              {icon:Compass,title:'Walking areas',text:'Planned within the open space'},
            ].map(({icon:Icon,title,text}) => (
              <div key={title} className="glass-panel p-4 rounded-xl"><div className="w-9 h-9 rounded-lg bg-[#0B1F3A] flex items-center justify-center"><Icon className="w-4 h-4 text-[#DFBF82]" /></div>
              <h3 className="text-sm font-bold text-[#0B1F3A] mt-3">{title}</h3><p className="text-[11px] text-[#4A4A44] mt-0.5 leading-snug">{text}</p></div>
            ))}
          </div>
          <button onClick={() => onNavigate('/amenities')} className="mt-6 text-sm text-[#0B1F3A] underline decoration-[#C9A86A] underline-offset-4 font-semibold cursor-pointer">View amenities &rarr;</button>
          <div className="mt-12 io-reveal">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#0B1F3A]">Specifications, saaf shabdon mein</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-6">
              {[['861 homes','29–32 storey towers, 4 lifts per block'],['Approx. 12 ft','Floor-to-floor height, all blocks'],['RCC shear-wall structure','Earthquake-resistant frame, no brickwork walls'],['Flooring','Vitrified tiles; wooden laminate in master bedroom'],['Air-conditioning','Split AC provision — living + bedrooms'],['Power backup','DG sets; 3 kVA (3/3.5 BHK), 5 kVA (4 BHK)'],['Safety','CCTV at entrances, fire systems as per norms'],['Green measures','Rainwater harvesting, STP reuse, LED common lighting']].map(([t,d]) => (
                <div key={t} className="glass-panel tilt-card p-4 rounded-xl"><h4 className="text-sm font-bold text-[#0B1F3A]">{t}</h4><p className="text-[11px] text-[#4A4A44] mt-1 leading-snug">{d}</p></div>
              ))}
            </div>
            <p className="text-[11px] text-[#4A4A44] mt-4">Specifications summarised from the project brochure; please confirm against the registered project documents and agreement for sale.</p>
          </div>
        </div>
      </section>

      {/* 05 Location */}
      <section className="px-4 sm:px-8 py-16 sm:py-24 bg-[#0B1F3A]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[0.9fr_1.1fr] gap-10 items-start">
          <div>
            {chapter('05','Proximity','Expressway paas, shor door.','Plot No. GH-01/TS-06, Greenbay Golf Village, Sector 22D, Yamuna Expressway. University, Pari Chowk aur Jewar airport — sab ek seedhi, saaf drive par. Distances are approximate.', true)}
            <button className="mt-8 py-3 px-7 rounded-xl border border-[#C9A86A] text-[#F7F4EE] text-sm font-bold hover:bg-[#C9A86A] hover:text-[#0B1F3A] inline-flex items-center gap-2 cursor-pointer" onClick={() => onOpenEnquiry('Location Details Request')}>
              <Download className="w-4 h-4" /><span>Request Location Details</span></button>
          </div>
          <div className="bg-[#F7F4EE] rounded-2xl p-5 sm:p-7">
            {[
              {icon:Route,place:'Yamuna Expressway',distance:'Direct access'},
              {icon:GraduationCap,place:'Galgotias University',distance:'Approx. 4 km'},
              {icon:GraduationCap,place:'Gautam Buddha University',distance:'Approx. 6 km'},
              {icon:Flag,place:'Yamuna Sports City & Buddh Intl. Circuit',distance:'Approx. 7 km'},
              {icon:MapPin,place:'Pari Chowk, Aqua Line Metro & Noida Expressway',distance:'Approx. 13 km'},
              {icon:Plane,place:'Noida International Airport (Jewar)',distance:'Approx. 33 km'},
              {icon:GraduationCap,place:'Amity University, Noida',distance:'Approx. 35 km'},
              {icon:MapPin,place:'DLF Mall of India, Sector 18',distance:'Approx. 38 km'},
              {icon:Route,place:'DND Flyway',distance:'Approx. 40 km'},
              {icon:Navigation,place:'Connaught Place, Delhi',distance:'Approx. 53 km'},
              {icon:Plane,place:'Indira Gandhi International Airport, Delhi',distance:'Approx. 61 km'},
            ].map(({icon:Icon,place,distance}) => (
              <div key={place} className="flex items-center justify-between gap-3 py-3.5 border-b border-[#E3DCCB] last:border-0">
                <span className="flex items-center gap-3 min-w-0"><span className="w-9 h-9 rounded-full bg-[#0B1F3A] flex items-center justify-center shrink-0"><Icon className="w-4 h-4 text-[#DFBF82]" /></span>
                <span className="text-sm font-medium text-[#14213A]">{place}</span></span>
                <span className="text-xs font-bold text-[#0B1F3A] border border-[#C9A86A]/60 px-2.5 py-1 rounded-full whitespace-nowrap">{distance}</span>
              </div>
            ))}
            <button onClick={() => onNavigate('/location')} className="mt-4 text-sm text-[#0B1F3A] underline decoration-[#C9A86A] underline-offset-4 font-semibold cursor-pointer">Explore the location &rarr;</button>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="px-4 sm:px-8 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto">
          {chapter('—','Gallery','Art Deco, har frame mein.','All images are an artist\u2019s impression and are indicative only.')}
          <div className="grid md:grid-cols-3 gap-3 mt-10">
            {[
              {src:IMG_AERIAL,alt:"Artist's impression aerial view of DXN Orion towers and greens",cap:'Aerial view',pos:'object-center',span:'md:col-span-2 h-72 sm:h-[28rem]'},
              {src:IMG_HOME,alt:"Artist's impression of pool deck seen from a DXN Orion balcony",cap:'Pool & balcony views',pos:'object-center',span:'h-72 sm:h-[28rem]'},
              {src:IMG_CLUB,alt:"Artist's impression of the DXN Orion entrance and clubhouse arrival",cap:'The arrival',pos:'object-center',span:'h-64 sm:h-80'},
              {src:IMG_GOLF,alt:'Greenbay Golf Village greens near DXN Orion',cap:'Golf estate setting',pos:'object-center',span:'md:col-span-2 h-64 sm:h-80'},
            ].map((g) => (
              <figure key={g.cap} className={`image-band relative rounded-2xl overflow-hidden border border-[#E3DCCB] bg-[#0B1F3A] ${g.span}`}>
                <img alt={g.alt} className={`w-full h-full object-cover ${g.pos}`} loading="lazy" src={g.src} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/85 via-transparent to-transparent" />
                <figcaption className="absolute bottom-3 left-4 right-4 flex flex-wrap justify-between gap-2">
                  <span className="text-sm font-bold text-white">{g.cap}</span><span className="text-[10px] text-white/80">Artist&apos;s impression</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Registered details */}
      <section className="px-4 sm:px-8 py-16 sm:py-24 bg-[#071426]">
        <div className="max-w-7xl mx-auto">
          {chapter('✓','Trust & Compliance','Kagaz pehle, sapna baad mein.','DXN Orion Sales Desk. Not the official project website — see www.dxnorion.com.', true)}
          <div className="grid md:grid-cols-3 gap-4 mt-10 items-stretch">
            <div className="bg-[#F7F4EE] rounded-2xl p-5 text-center flex flex-col items-center justify-center">
              <span className="bg-white p-2 rounded-lg border border-[#E3DCCB] inline-flex">
                <img src="/rera-qr.svg" alt="UP RERA QR code for DXN Orion, UPRERAPRJ880689/10/2026" width={150} height={150} loading="lazy" className="w-[150px] h-[150px]" />
              </span>
              <p className="text-xs font-semibold text-[#0B1F3A] mt-3">Scan to verify on UP RERA</p>
              <p className="text-[11px] text-[#4A4A44] mt-1">UPRERAPRJ880689/10/2026</p>
              <a href="https://www.dxnorion.com/" target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-[#0B1F3A] underline decoration-[#C9A86A] underline-offset-4 mt-3 inline-flex items-center gap-1">Official project website: www.dxnorion.com <ArrowUpRight className="w-3.5 h-3.5" /></a>
            </div>
            <div className="md:col-span-2 border border-[#C9A86A]/40 rounded-2xl p-5 sm:p-6">
              <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
                {[
                  ['Promoter','Emerald Promoters Pvt. Ltd.'],
                  ['UP RERA Reg. No.','UPRERAPRJ880689/10/2026'],
                  ['Registration date','08-10-2026'],
                  ['Proposed project start date','17-08-2026'],
                  ['Project address','Plot No. GH-01/TS-06, Greenbay Golf Village, Sector 22D, Yamuna Expressway'],
                  ['Verify at','www.up-rera.in'],
                  ['Collection account details','[to be supplied from UP RERA]'],
                ].map(([term,value]) => (
                  <div key={term}><dt className="text-[10px] uppercase tracking-widest text-[#DFBF82] font-bold">{term}</dt>
                  <dd className="text-[#F7F4EE] mt-0.5 leading-relaxed">{term === 'Verify at'
                    ? <a href="https://www.up-rera.in/" target="_blank" rel="noopener noreferrer" className="underline decoration-[#C9A86A] underline-offset-2 inline-flex items-center gap-1 hover:text-[#DFBF82]">{value}<ArrowUpRight className="w-3.5 h-3.5" /></a>
                    : value}</dd></div>
                ))}
              </dl>
              <p className="text-[11px] text-[#F7F4EE]/70 leading-relaxed mt-5 border-t border-white/10 pt-4">
                No advance or booking amount is collected through this website. Please verify the registered project details, including the collection account, on www.up-rera.in and proceed only as per the agreement for sale.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 06 Enquire */}
      <section className="px-4 sm:px-8 py-16 sm:py-24" id="enquire">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
          <div>
            {chapter('06','Community & Enquire','Apna chapter yahan se shuru karein.','Brochure, floor plans aur price on request — ek form, ek call, ya WhatsApp. 3, 3.5, 4 and 4.5 BHK residences, 2,160–3,415 sq ft, Sector 22D, Yamuna Expressway.')}
            <div className="flex flex-wrap gap-3 mt-7">
              <a href="tel:+917217227777" className="py-3 px-6 rounded-xl bg-[#0B1F3A] text-[#F7F4EE] font-bold text-sm inline-flex items-center gap-2"><Home className="w-4 h-4 text-[#DFBF82]" />Call +91 72172 27777</a>
              <button onClick={() => onOpenEnquiry('DXN Orion Enquiry')} className="py-3 px-6 rounded-xl border border-[#C9A86A] text-[#0B1F3A] font-bold text-sm cursor-pointer">Open enquiry form</button>
            </div>
          </div>
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-[#C9A86A] w-full">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A]">Request the brochure, floor plans and price</h2>
            <p className="text-sm text-[#4A4A44] mt-2">Price on request. No amount is collected on this website.</p>
            {secError && <div className="p-2 mt-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs">{secError}</div>}
            <form className="space-y-3 mt-5" onSubmit={handleSecSubmit}>
              <div><label className="text-xs text-[#4A4A44] block mb-1" htmlFor="sec-name">Your Name</label>
                <input id="sec-name" className="w-full bg-white border border-[#E3DCCB] rounded-xl px-3 py-3 text-sm text-[#14213A] placeholder-[#8A8A80] focus:border-[#C9A86A] focus:outline-none" placeholder="Full Name" required type="text" autoComplete="name" value={secName} onChange={(e) => setSecName(e.target.value)} /></div>
              <div><label className="text-xs text-[#4A4A44] block mb-1" htmlFor="sec-phone">Contact Number</label>
                <div className="flex gap-2"><span className="inline-flex items-center px-3 rounded-xl border border-[#E3DCCB] bg-[#F7F4EE] text-xs text-[#0B1F3A] font-medium">+91</span>
                <input id="sec-phone" className="w-full min-w-0 bg-white border border-[#E3DCCB] rounded-xl px-3 py-3 text-sm text-[#14213A] placeholder-[#8A8A80] focus:border-[#C9A86A] focus:outline-none" pattern="[0-9]{10}" placeholder="10-digit mobile" required type="tel" autoComplete="tel-national" value={secPhone} onChange={(e) => setSecPhone(e.target.value)} /></div></div>
              <button className="w-full py-3.5 rounded-xl gold-gradient-bg font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50" type="submit" disabled={secLoading}>
                {secLoading ? <><Loader2 className="w-4 h-4 animate-spin" /><span>Sending your request…</span></> : <><BadgeCheck className="w-4 h-4" /><span>Request Details</span></>}
              </button>
              <div className="flex items-start gap-2 text-[10px] leading-relaxed text-[#4A4A44] pt-1">
                <Shield className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#A98A52]" />
                <span>UP RERA Reg. No. UPRERAPRJ880689/10/2026. No amount is collected on this website.</span>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 sm:px-8 pb-16 sm:pb-24">
        <div className="max-w-7xl mx-auto">
          {chapter('?','Questions','Sawaal saaf, jawaab saaf.','Everything below matches the registered project details shown on this page.')}
          <div className="space-y-2.5 max-w-3xl mt-10">
            {[
              {q:'Where is DXN Orion located?',a:'At Plot No. GH-01/TS-06, Greenbay Golf Village, Sector 22D, Yamuna Expressway. It is approx. 4 km from Galgotias University, approx. 13 km from Pari Chowk and the Noida Expressway, approx. 33 km from Noida International Airport (Jewar) and approx. 61 km from Indira Gandhi International Airport, Delhi.'},
              {q:'Is the project RERA registered?',a:'Yes. DXN Orion is registered with UP RERA under Reg. No. UPRERAPRJ880689/10/2026 dated 08-10-2026. The promoter is Emerald Promoters Pvt. Ltd. You can verify the details at www.up-rera.in or by scanning the QR code on this page.'},
              {q:'What configurations and sizes are available?',a:'3, 3.5, 4 and 4.5 BHK residences in seven Art Deco-inspired towers over approx. 10.5 acres. Saleable areas include 3 BHK at 2,160–2,300 sq ft, 3 BHK + Servant at 2,740–2,865 sq ft and 4 BHK at 3,415 sq ft. Floor plans for all configurations are available on request.'},
              {q:'What is the price?',a:'Price is available on request. Share your details through the enquiry form, call or WhatsApp, and the current price for your preferred configuration will be shared with you.'},
              {q:'What amenities and open space are planned?',a:'Clubhouse and recreation spaces of approx. 50,000 sq ft are planned, within approx. 80% planned open space in the Greenbay Golf Village estate. Please refer to the brochure and registered project documents for the detailed list.'},
              {q:'Who operates this website?',a:'This website is operated by the DXN Orion Sales Desk. It is not the official project website; the official website is www.dxnorion.com. No advance or booking amount is collected through this website.'},
              {q:'How do I get the brochure and floor plans?',a:'Fill in the enquiry form on this page, or contact us by call or WhatsApp. The brochure, floor plans and price on request will be shared with you.'},
            ].map((item) => (
              <details key={item.q} className="group glass-panel rounded-xl overflow-hidden">
                <summary className="flex justify-between items-center gap-3 p-4 cursor-pointer list-none select-none text-sm font-semibold text-[#0B1F3A]">
                  <span>{item.q}</span><ChevronDown className="w-4 h-4 shrink-0 text-[#A98A52] transition-transform group-open:rotate-180" />
                </summary>
                <div className="px-4 pb-4 text-sm text-[#4A4A44] border-t border-[#E3DCCB] pt-3 leading-relaxed">{item.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
