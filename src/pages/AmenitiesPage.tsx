import React, { useState } from 'react';
import { Crown, Flower2, Sparkle, Trees, Waves, ShieldCheck } from 'lucide-react';

interface AmenitiesPageProps {
  onOpenEnquiry: (contextTitle: string) => void;
  onNavigate: (path: string) => void;
}

export const AmenitiesPage: React.FC<AmenitiesPageProps> = ({ onOpenEnquiry }) => {
  const [filter, setFilter] = useState<'all' | 'club' | 'wellness' | 'nature'>('all');

  const amenities = [
    {
      icon: Crown,
      title: 'Approx. 50,000 Sq. Ft. Clubhouse & Recreation',
      category: 'club',
      desc: 'Clubhouse and recreation spaces planned across approx. 50,000 sq. ft. within the development.'
    },
    {
      icon: Waves,
      title: 'Resort-Inspired Recreation',
      category: 'club',
      desc: 'Leisure and recreation areas planned in a resort-inspired setting for residents.'
    },
    {
      icon: Flower2,
      title: 'Landscaped Gardens',
      category: 'nature',
      desc: 'Landscaped gardens and green surroundings woven through the residential development.'
    },
    {
      icon: Sparkle,
      title: 'Wellness Facilities',
      category: 'wellness',
      desc: 'Wellness facilities planned as part of the clubhouse and recreation offering.'
    },
    {
      icon: Trees,
      title: 'Golf-Estate Setting',
      category: 'nature',
      desc: 'Set within Greenbay Golf Village, Sector 22D, Yamuna Expressway, Greater Noida.'
    },
    {
      icon: ShieldCheck,
      title: 'Approx. 80% Planned Open Space',
      category: 'nature',
      desc: 'Approx. 80% planned open space across approx. 10.5 acres with seven Art Deco-inspired towers.'
    }
  ];

  const filtered = filter === 'all' ? amenities : amenities.filter((a) => a.category === filter);

  return (
    <div className="max-w-5xl mx-auto pt-20 pb-24 px-4">
      <div className="text-center mb-8">
        <span className="text-[10px] sm:text-xs font-bold text-[#0E4D92] uppercase tracking-widest block mb-1">
          Clubhouse &amp; Recreation
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#111827]">
          DXN Orion Amenities
        </h1>
        <p className="text-xs sm:text-sm text-[#4B5563] mt-2 max-w-xl mx-auto">
          Approx. 50,000 sq. ft. of clubhouse &amp; recreation, landscaped gardens and
          approx. 80% planned open space in a golf-estate setting.
        </p>
      </div>

      <div className="relative rounded-3xl overflow-hidden border border-[#E5E7EB] mb-10 shadow-2xl">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZh4yQ8pDNsgkv2XSHTd53fMGCg7XNEzc1L1W5jf6hqrpE7RKe8LCnoNpwwIHgkCRNn_Vbt3jn361tf5p4Nvxb1zejlam__Uy26CcR2QMDUwEg9RtsibbEla0m04Z-lt-eiQSrE-XwOVLgXGmylZl8s04h_oxrF5WIbhwcmUbMH6HHZd5hg2GDrYjbBJ_6KR-Ei3NbNHdJpDGuYbReHgKC2rPWsYxkWtPaABCDUEVOugSo_ukA9ufC=w1600"
          alt="Artist's impression of clubhouse and recreation areas"
          loading="lazy"
          decoding="async"
          className="w-full h-64 sm:h-96 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-[10px] text-[#FF8A3D] uppercase font-bold tracking-widest">
              Artist&apos;s Impression
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
              Clubhouse &amp; Recreation — Approx. 50,000 Sq. Ft.
            </h3>
            <p className="text-xs text-white/85 mt-1 max-w-lg">
              Resort-inspired recreation, wellness facilities and landscaped gardens within
              Greenbay Golf Village.
            </p>
          </div>
          <button
            onClick={() => onOpenEnquiry('Clubhouse & Amenities Enquiry')}
            className="py-2.5 px-6 rounded-xl gold-gradient-bg text-white font-bold text-xs uppercase tracking-wider shrink-0 cursor-pointer shadow-lg shadow-black/5"
          >
            Enquire About Amenities
          </button>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {[
          { key: 'all', label: 'All Amenities' },
          { key: 'club', label: 'Clubhouse & Recreation' },
          { key: 'wellness', label: 'Wellness' },
          { key: 'nature', label: 'Gardens & Open Space' }
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key as typeof filter)}
            className={`py-2 px-4 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              filter === tab.key
                ? 'gold-gradient-bg text-white shadow-md shadow-black/5'
                : 'glass-panel text-[#111827] hover:bg-[#F4F6FA]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="glass-panel p-5 rounded-2xl border border-[#E5E7EB] hover:border-[#0E4D92]/40 transition-all group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#EAF1FB] border border-[#E5E7EB] flex items-center justify-center text-[#0E4D92] mb-3 group-hover:scale-110 transition-transform">
                <Icon className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-[#111827]">{item.title}</h4>
              <p className="text-xs text-[#4B5563] mt-1.5 leading-relaxed">{item.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="glass-panel mt-12 p-6 rounded-3xl border border-[#0E4D92] text-center max-w-xl mx-auto space-y-3">
        <h3 className="font-bold text-lg text-[#111827]">
          Amenities at DXN Orion, Sector 22D
        </h3>
        <p className="text-xs text-[#4B5563] leading-relaxed">
          Amenities, facilities and open-space areas are subject to promoter confirmation and
          applicable approvals. Images are artist&apos;s impressions. Please verify the final
          amenity list with the DXN Orion Sales Desk and on www.up-rera.in
          (UP RERA Reg. No. UPRERAPRJ880689/10/2026 dated 08-10-2026).
        </p>
        <button
          onClick={() => onOpenEnquiry('Amenities Enquiry')}
          className="py-2.5 px-8 rounded-xl gold-gradient-bg text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-black/5 cursor-pointer"
        >
          Enquire About Amenities
        </button>
      </div>
    </div>
  );
};
