import React, { useState } from 'react';
import { FileText, CheckCircle2, Layers, ShieldCheck } from 'lucide-react';

interface FloorPlansPageProps {
  onOpenEnquiry: (contextTitle: string, config: string) => void;
  onNavigate: (path: string) => void;
}

type PlanConfig = '3BHK' | '3BHK_SERVANT' | '4BHK_SERVANT';

interface Plan {
  id: string;
  towerGroup: string;
  towers: string;
  configuration: string;
  saleableArea: string;
  config: PlanConfig;
}

const PLAN_GROUPS: { towerGroup: string; towers: string; plans: Plan[] }[] = [
  {
    towerGroup: 'Prestige & Monarch',
    towers: 'Towers A & B',
    plans: ['2,160', '2,230', '2,250', '2,300'].map((area) => ({
      id: `prestige-monarch-${area}`,
      towerGroup: 'Prestige & Monarch',
      towers: 'Towers A & B',
      configuration: '3 BHK',
      saleableArea: `${area} sq. ft.`,
      config: '3BHK' as PlanConfig
    }))
  },
  {
    towerGroup: 'Elegant & Regal',
    towers: 'Towers C & D',
    plans: ['2,160', '2,230', '2,250', '2,300'].map((area) => ({
      id: `elegant-regal-${area}`,
      towerGroup: 'Elegant & Regal',
      towers: 'Towers C & D',
      configuration: '3 BHK',
      saleableArea: `${area} sq. ft.`,
      config: '3BHK' as PlanConfig
    }))
  },
  {
    towerGroup: 'Majestic',
    towers: 'Tower E',
    plans: [
      {
        id: 'majestic-3415',
        towerGroup: 'Majestic',
        towers: 'Tower E',
        configuration: '4 BHK',
        saleableArea: '3,415 sq. ft.',
        config: '4BHK_SERVANT' as PlanConfig
      }
    ]
  },
  {
    towerGroup: 'Princely & Imperial',
    towers: 'Towers F & G',
    plans: ['2,740', '2,865'].map((area) => ({
      id: `princely-imperial-${area}`,
      towerGroup: 'Princely & Imperial',
      towers: 'Towers F & G',
      configuration: '3 BHK + Servant',
      saleableArea: `${area} sq. ft.`,
      config: '3BHK_SERVANT' as PlanConfig
    }))
  }
];

const ALL_PLANS = PLAN_GROUPS.flatMap((group) => group.plans);

export const FloorPlansPage: React.FC<FloorPlansPageProps> = ({ onOpenEnquiry }) => {
  const [selectedId, setSelectedId] = useState<string>(ALL_PLANS[0].id);
  const current = ALL_PLANS.find((plan) => plan.id === selectedId) || ALL_PLANS[0];

  return (
    <div className="max-w-5xl mx-auto pt-20 pb-24 px-4">
      <div className="text-center mb-8">
        <span className="text-[10px] sm:text-xs font-bold text-[#0E4D92] uppercase tracking-widest block mb-1">
          Seven Art Deco-Inspired Towers
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#111827]">
          DXN Orion Floor Plans
        </h1>
        <p className="text-xs sm:text-sm text-[#4B5563] mt-2 max-w-2xl mx-auto">
          3, 3.5, 4 and 4.5 BHK residences across approx. 10.5 acres at Plot No. GH-01/TS-06,
          Greenbay Golf Village, Sector 22D, Yamuna Expressway, Greater Noida. Areas below are
          saleable areas. Price on request.
        </p>
        <p className="text-[11px] text-[#4B5563] mt-2">
          UP RERA Reg. No. UPRERAPRJ880689/10/2026 dated 08-10-2026 · www.up-rera.in
        </p>
      </div>

      <div className="space-y-6">
        {PLAN_GROUPS.map((group) => (
          <section
            key={group.towerGroup}
            className="glass-panel rounded-3xl border border-[#E5E7EB] shadow-xl p-5 sm:p-7"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#E5E7EB]">
              <h2 className="text-lg sm:text-xl font-bold text-[#111827]">
                {group.towerGroup}
              </h2>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0E4D92]">
                {group.towers}
              </span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
              {group.plans.map((plan) => {
                const isSelected = plan.id === selectedId;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setSelectedId(plan.id)}
                    aria-pressed={isSelected}
                    className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#0E4D92] bg-[#EAF1FB] shadow-md'
                        : 'border-[#E5E7EB] bg-white/60 hover:border-[#0E4D92]/50'
                    }`}
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#0E4D92] block">
                      {plan.configuration}
                    </span>
                    <span className="text-xl font-bold text-[#111827] block mt-1">
                      {plan.saleableArea}
                    </span>
                    <span className="text-[10px] text-[#4B5563] block">Saleable area</span>
                    <span className="text-xs font-semibold text-[#0E4D92] block mt-2">
                      Price on request
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <div className="glass-panel rounded-3xl border border-[#0E4D92] shadow-2xl p-6 sm:p-8 mt-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#0E4D92] flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              {current.towerGroup} · {current.towers}
            </span>
            <h2 className="text-2xl font-bold text-[#111827] mt-1">
              {current.configuration} — {current.saleableArea}
            </h2>
            <p className="text-xs text-[#4B5563] mt-1">
              Saleable area · Price on request. Detailed floor plans are shared by the
              Elite Capital Advisors sales desk on enquiry.
            </p>
          </div>
          <button
            onClick={() =>
              onOpenEnquiry(
                `Floor plan enquiry: ${current.towerGroup} (${current.towers}) ${current.configuration}, ${current.saleableArea} saleable area`,
                current.config
              )
            }
            className="w-full sm:w-auto py-3 px-8 rounded-xl gold-gradient-bg text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-black/5 cursor-pointer active:scale-95 flex items-center justify-center gap-2"
          >
            <FileText className="w-4 h-4 text-white" />
            <span>Request Floor Plan &amp; Price</span>
          </button>
        </div>

        <div className="grid sm:grid-cols-3 gap-3 mt-6 text-xs">
          {[
            'Approx. 50,000 sq. ft. clubhouse & recreation',
            'Approx. 80% planned open space',
            'Golf-estate setting in Greenbay Golf Village'
          ].map((item) => (
            <div key={item} className="flex items-start gap-2 p-3 bg-white/60 rounded-xl border border-[#E5E7EB]">
              <CheckCircle2 className="w-4 h-4 text-[#0E4D92] shrink-0 mt-0.5" />
              <span className="text-[#4B5563]">{item}</span>
            </div>
          ))}
        </div>

        <p className="flex items-start gap-2 text-[11px] text-[#4B5563] leading-relaxed mt-6 pt-4 border-t border-[#E5E7EB]">
          <ShieldCheck className="w-4 h-4 text-[#0E4D92] shrink-0 mt-0.5" />
          <span>
            Plans and images shown or shared are artist&apos;s impressions and indicative only.
            Please verify configuration, saleable area, specifications and availability with
            Elite Capital Advisors and against the project details on www.up-rera.in before
            making any decision. Promoter: Emerald Promoters Pvt. Ltd.
          </span>
        </p>
      </div>
    </div>
  );
};
