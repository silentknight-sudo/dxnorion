import React from 'react';
import { ShieldCheck, ChevronRight } from 'lucide-react';

interface LegalPageProps {
  type: 'privacy' | 'disclaimer';
  reraNumber?: string;
  onNavigate: (path: string) => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({
  type,
  reraNumber = 'UPRERAPRJ880689/10/2026',
  onNavigate
}) => {
  return (
    <div className="max-w-3xl mx-auto pt-20 pb-24 px-4">
      <nav className="flex items-center space-x-2 text-[11px] text-[#4B5563] mb-6">
        <button onClick={() => onNavigate('/')} className="hover:text-[#0E4D92]">Home</button>
        <ChevronRight className="w-3 h-3 text-[#0E4D92]" />
        <span className="text-[#0E4D92]">{type === 'privacy' ? 'Privacy Policy' : 'Disclaimer'}</span>
      </nav>

      <div className="glass-panel p-6 sm:p-10 rounded-3xl border border-[#E5E7EB] space-y-6 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
        <div className="flex items-center gap-2 pb-4 border-b border-[#E5E7EB]">
          <ShieldCheck className="w-6 h-6 text-[#0E4D92] shrink-0" />
          <div>
            <h1 className="font-bold text-xl sm:text-2xl text-[#111827]">
              {type === 'privacy' ? 'Privacy Policy' : 'Disclaimer'}
            </h1>
            <span className="text-[10px] text-[#0E4D92] uppercase font-semibold">
              UP RERA Reg. No. {reraNumber} dated 08-10-2026 · www.up-rera.in
            </span>
          </div>
        </div>

        {type === 'privacy' ? (
          <>
            <section className="space-y-2">
              <h2 className="font-bold text-base text-[#111827]">1. Who operates this website</h2>
              <p>
                This website is operated by Elite Capital Advisors (UP RERA agent registration:
                [to be supplied]). It is not the official website of the project. The promoter
                of DXN Orion is Emerald Promoters Pvt. Ltd. The promoter&apos;s website is{' '}
                <a href="https://dxnorion.com" target="_blank" rel="noopener noreferrer" className="text-[#0E4D92] underline">
                  dxnorion.com
                </a>
                . DXN Orion is a RERA-registered project: UP RERA Reg. No. {reraNumber} dated
                08-10-2026, listed on www.up-rera.in. The project address is Plot No.
                GH-01/TS-06, Greenbay Golf Village, Sector 22D, Yamuna Expressway, Greater Noida.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-bold text-base text-[#111827]">2. Information we collect</h2>
              <p>
                When you submit an enquiry on this website, we may collect your name, mobile
                number, email address, preferred configuration, your message, and marketing
                referral data such as UTM attribution parameters.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-bold text-base text-[#111827]">3. How we use your information</h2>
              <p>Your contact details are used to:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Respond to your enquiry about DXN Orion, including floor plans and price on request.</li>
                <li>Coordinate a site visit or a call with the Elite Capital Advisors sales desk.</li>
                <li>Share project information that you have asked for.</li>
              </ul>
              <p>
                No advances or bookings are accepted on this website. Submitting an enquiry
                does not create a booking, allotment or any right in the project.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-bold text-base text-[#111827]">4. Sharing of information</h2>
              <p>
                We do not sell or rent your personal information to third-party telemarketers
                or advertisers. Your details may be shared with the promoter, Emerald Promoters
                Pvt. Ltd., or service providers only as needed to respond to your enquiry or
                as required by law.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-bold text-base text-[#111827]">5. Your choices</h2>
              <p>
                You may ask us to stop contacting you, or to correct or delete the personal
                information you submitted through this website, by contacting Elite Capital
                Advisors using the phone or email shown on the contact page.
              </p>
            </section>
          </>
        ) : (
          <>
            <section className="space-y-2">
              <h2 className="font-bold text-base text-[#111827]">1. Website operator and promoter</h2>
              <p>
                This website is operated by Elite Capital Advisors (UP RERA agent registration:
                [to be supplied]) for information purposes. It is not the official website of
                the project. The promoter of DXN Orion is Emerald Promoters Pvt. Ltd., and the
                promoter&apos;s website is{' '}
                <a href="https://dxnorion.com" target="_blank" rel="noopener noreferrer" className="text-[#0E4D92] underline">
                  dxnorion.com
                </a>
                . Nothing on this website is an offer, contract, booking or guarantee of
                allotment.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-bold text-base text-[#111827]">2. RERA registration</h2>
              <p>
                DXN Orion, at Plot No. GH-01/TS-06, Greenbay Golf Village, Sector 22D, Yamuna
                Expressway, Greater Noida, is registered with the Uttar Pradesh Real Estate
                Regulatory Authority under UP RERA Reg. No. {reraNumber} dated 08-10-2026.
                Project details are available on www.up-rera.in, and visitors should verify
                all project details there before making any decision.
              </p>
              <p>
                No advances or bookings are accepted on this website. Any enquiry submitted
                here is only a request for information or a callback.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-bold text-base text-[#111827]">3. Price</h2>
              <p>
                Prices are shown as &ldquo;price on request&rdquo; on this website. No price
                should be treated as confirmed until a dated price list issued by the promoter
                / builder is shared with you. Please confirm the current price, payment terms,
                availability and all charges in writing before making any payment or decision.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-bold text-base text-[#111827]">4. Artist&apos;s impressions and project information</h2>
              <p>
                Images, renders, floor plans, layouts, amenities and specifications shown on
                this website are artist&apos;s impressions and indicative only. Areas are
                shown as saleable areas where stated. Amenities, facilities, open-space areas,
                distances and other project information are approximate, subject to promoter
                confirmation and applicable approvals, and may change. Distances are
                approximate and shown for reference only.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-bold text-base text-[#111827]">5. Verification</h2>
              <p>
                Visitors should independently verify the project, approvals, title,
                specifications, price and terms with the promoter, Emerald Promoters Pvt. Ltd.,
                and on www.up-rera.in, and take independent legal and financial advice before
                entering into any agreement or making any payment.
              </p>
            </section>
          </>
        )}

        <div className="pt-4 border-t border-[#E5E7EB] text-[11px] text-[#4B5563] flex justify-between items-center">
          <span>Last updated: 30 December 2026</span>
          <button onClick={() => onNavigate('/')} className="text-[#0E4D92] underline">
            Return to Homepage
          </button>
        </div>
      </div>
    </div>
  );
};
