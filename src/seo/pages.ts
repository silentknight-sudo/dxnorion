// Per-route SEO metadata + crawlable fallback content.
// Shared by server.ts (injects into raw HTML for search/AI crawlers) and App.tsx (updates tags on client navigation).

export const SITE_URL = 'https://www.dxn-orion.com';
export const SITE_NAME = 'DXN Orion Yamuna Expressway';
export const DEFAULT_OG_IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuD5pTukeE2hQkmXut-7c8iJ0yI61f-uCHv8VYP7ZWazC1nbxF-o6pZvc6bFD3qPLWuYYhW71XwY4fTfHHwN1OAV-ys3BryEpwm_4AYB9zjJIhanugWiuBmzXz-WNtiCeUe6JUKF21nViuaD5Uwoz001Z1sooeyVwR4Dj4g2gtzSFZZ49Rn8E8ypv6H5ci2hAfbohZCltgRHA0jBdnC5NS4fCMwyvXMc1bhWpY6IKdHJeF8ZetQ9hb3d';

export interface PageSeo {
  title: string;        // 50-60 chars
  description: string;  // 120-160 chars
  breadcrumb?: string;
  noindex?: boolean;
  bodyHtml?: string;    // static crawlable content placed inside #root
}

const OPERATOR_LINE = `Marketing website by Elite Capital Advisors, UP RERA Agent Reg. No. [to be supplied]. Not the official project website. Official project website: <a href="https://dxnorion.com/">dxnorion.com</a>`;
const RERA_LINE = `Promoter: Emerald Promoters Pvt. Ltd. UP RERA Reg. No. UPRERAPRJ880689/10/2026, dated 08-10-2026, <a href="https://www.up-rera.in/">www.up-rera.in</a>.`;
const PROJECT_ADDRESS = 'Plot No. GH-01/TS-06, Greenbay Golf Village, Sector 22D, Yamuna Expressway, Greater Noida, Uttar Pradesh, India';

const nav = `<nav aria-label="Main">
  <a href="/">DXN Orion Sector 22D home</a> · <a href="/price-list">DXN Orion price list</a> · <a href="/floor-plans">DXN Orion floor plans</a> ·
  <a href="/amenities">DXN Orion amenities</a> · <a href="/location">Sector 22D location map</a> ·
  <a href="/blog">Yamuna Expressway property blog</a> · <a href="/faq">DXN Orion FAQs</a> · <a href="/contact">Contact Elite Capital Advisors</a>
</nav>`;

const footer = `<footer><p>${OPERATOR_LINE}</p><p>${RERA_LINE}</p><address>DXN Orion, ${PROJECT_ADDRESS} · Phone: <a href="tel:+917217227777">+91 72172 27777</a> · Email: <a href="mailto:sales@dxn-orion.com">sales@dxn-orion.com</a></address><p>© 2026 Elite Capital Advisors</p></footer>`;

export function wrapBody(main: string): string {
  return `<header><a href="/"><img src="/logo.png" alt="DXN Orion Yamuna Expressway logo" width="178" height="63" /></a><p>${OPERATOR_LINE}</p>${nav}</header><main>${main}</main>${footer}`;
}

export const PAGE_SEO: Record<string, PageSeo> = {
  '/': {
    title: 'DXN Orion Sector 22D Yamuna Expressway | 3 & 4 BHK Flats',
    description: 'DXN Orion, Sector 22D Yamuna Expressway: RERA-registered 3, 3.5, 4 & 4.5 BHK residences, 2,160-3,415 sq ft saleable area. Price on request.',
    bodyHtml: wrapBody(`<h1>DXN Orion Sector 22D Yamuna Expressway: 3, 3.5, 4 &amp; 4.5 BHK Residences</h1>
<p>DXN Orion is a RERA-registered residential project at ${PROJECT_ADDRESS}. ${RERA_LINE}</p>
<p>${OPERATOR_LINE}</p>
<p>The project is planned on approx. 10.5 acres with 7 Art Deco-inspired towers, approx. 80% planned open space, and a clubhouse and recreation area of approx. 50,000 sq ft. Residences range from 2,160 to 3,415 sq ft saleable area. Noida International Airport is approx. 33 km away and Pari Chowk, Greater Noida is approx. 13 km away. Price on request.</p>
<h2>Configurations and Saleable Areas</h2>
<ul>
<li><strong>3 BHK</strong> – 2,160 / 2,230 / 2,250 / 2,300 sq ft saleable area – price on request</li>
<li><strong>3 BHK with servant room</strong> – 2,740 / 2,865 sq ft saleable area – price on request</li>
<li><strong>4 BHK</strong> – 3,415 sq ft saleable area – price on request</li>
</ul>
<p>No advances are accepted on this website. Please verify all details on the UP RERA portal at <a href="https://www.up-rera.in/">www.up-rera.in</a> before making any decision.</p>`)
  },
  '/floor-plans': {
    title: 'DXN Orion Floor Plans | 3 & 4 BHK Sizes, Sector 22D',
    description: 'DXN Orion floor plans by tower: 3 BHK 2,160-2,300 sq ft, 3 BHK with servant 2,740-2,865 sq ft and 4 BHK 3,415 sq ft saleable area. Price on request.',
    breadcrumb: 'Floor Plans',
    bodyHtml: wrapBody(`<h1>DXN Orion Floor Plans – 11 Plans Grouped by Tower, Sector 22D</h1>
<p>DXN Orion offers 3, 3.5, 4 and 4.5 BHK residences in 7 Art Deco-inspired towers on approx. 10.5 acres in Sector 22D, Yamuna Expressway. Sizes below are saleable areas. ${RERA_LINE} Price on request.</p>
<h2>Prestige &amp; Monarch (Blocks A &amp; B) – 3 BHK</h2>
<ul>
<li>3 BHK – 2,160 sq ft saleable area</li>
<li>3 BHK – 2,230 sq ft saleable area</li>
<li>3 BHK – 2,250 sq ft saleable area</li>
<li>3 BHK – 2,300 sq ft saleable area</li>
</ul>
<h2>Elegant &amp; Regal (Blocks C &amp; D) – 3 BHK</h2>
<ul>
<li>3 BHK – 2,160 sq ft saleable area</li>
<li>3 BHK – 2,230 sq ft saleable area</li>
<li>3 BHK – 2,250 sq ft saleable area</li>
<li>3 BHK – 2,300 sq ft saleable area</li>
</ul>
<h2>Majestic (Block E) – 4 BHK</h2>
<ul>
<li>4 BHK – 3,415 sq ft saleable area</li>
</ul>
<h2>Princely &amp; Imperial (Blocks F &amp; G) – 3 BHK with Servant Room</h2>
<ul>
<li>3 BHK with servant room – 2,740 sq ft saleable area</li>
<li>3 BHK with servant room – 2,865 sq ft saleable area</li>
</ul>
<p>These are the 11 plans grouped by tower. Floor plans are artist's impressions; please confirm the exact plan, dimensions and specifications with Elite Capital Advisors and from the promoter / UP RERA project documents. Call <a href="tel:+917217227777">+91 72172 27777</a>. Price on request.</p>`)
  },
  '/amenities': {
    title: 'DXN Orion Amenities | Clubhouse & Recreation, Sector 22D',
    description: 'DXN Orion amenities, Sector 22D Yamuna Expressway: approx. 50,000 sq ft clubhouse and recreation, approx. 80% planned open space, 7 Art Deco-inspired towers.',
    breadcrumb: 'Amenities',
    bodyHtml: wrapBody(`<h1>DXN Orion Amenities – Clubhouse, Recreation and Open Space</h1>
<p>DXN Orion, Sector 22D, Yamuna Expressway is planned on approx. 10.5 acres with 7 Art Deco-inspired towers and approx. 80% planned open space. ${RERA_LINE}</p>
<h2>Clubhouse and Recreation</h2>
<p>The clubhouse and recreation area is approx. 50,000 sq ft in total, providing indoor community, recreation and leisure spaces for residents.</p>
<h2>Open Spaces</h2>
<ul>
<li>Approx. 80% planned open space across the approx. 10.5-acre site</li>
<li>Landscaped greens and outdoor recreation areas</li>
<li>Community spaces within the residential development</li>
</ul>
<h2>Please Confirm the Detailed List</h2>
<p>Only the confirmed generic amenities above are listed here. For the complete, confirmed amenity list, specifications and any conditions of use or charges, please refer to the promoter, Emerald Promoters Pvt. Ltd., the official project website <a href="https://dxnorion.com/">dxnorion.com</a> and the UP RERA project documents at <a href="https://www.up-rera.in/">www.up-rera.in</a>, or contact Elite Capital Advisors on <a href="tel:+917217227777">+91 72172 27777</a>.</p>`)
  },
  '/location': {
    title: 'DXN Orion Location | Sector 22D, Yamuna Expressway',
    description: 'DXN Orion location: Plot GH-01/TS-06, Greenbay Golf Village, Sector 22D Yamuna Expressway. Noida International Airport 33 km, Pari Chowk 13 km.',
    breadcrumb: 'Location',
    bodyHtml: wrapBody(`<h1>DXN Orion Location – Sector 22D, Yamuna Expressway</h1>
<p>DXN Orion is located at ${PROJECT_ADDRESS}. ${RERA_LINE}</p>
<h2>Distances from DXN Orion</h2>
<table>
<thead><tr><th>Place</th><th>Distance</th></tr></thead>
<tbody>
<tr><td>Yamuna Expressway</td><td>Direct access</td></tr>
<tr><td>Galgotias University</td><td>4 km</td></tr>
<tr><td>Drona Hospital</td><td>5 km</td></tr>
<tr><td>Gautam Buddha University</td><td>6 km</td></tr>
<tr><td>Noida International University</td><td>7 km</td></tr>
<tr><td>Pari Chowk, Greater Noida</td><td>13 km</td></tr>
<tr><td>Noida Expressway</td><td>13 km</td></tr>
<tr><td>Yatharth Hospital</td><td>18 km</td></tr>
<tr><td>Kailash Hospital</td><td>18 km</td></tr>
<tr><td>Sharda Care Healthcity</td><td>20 km</td></tr>
<tr><td>Noida International Airport</td><td>33 km</td></tr>
<tr><td>Amity University</td><td>35 km</td></tr>
<tr><td>DND Flyway</td><td>40 km</td></tr>
<tr><td>IGI Airport, Delhi</td><td>61 km</td></tr>
</tbody>
</table>
<p>Distances are approximate and as stated for the project; please verify routes and travel conditions independently.</p>`)
  },
  '/contact': {
    title: 'Contact Elite Capital Advisors | DXN Orion, Sector 22D',
    description: 'Contact Elite Capital Advisors, operator of this DXN Orion marketing website, on +91 72172 27777 for price on request, floor plans and site visits.',
    breadcrumb: 'Contact',
    bodyHtml: wrapBody(`<h1>Contact Elite Capital Advisors – DXN Orion, Sector 22D</h1>
<p>${OPERATOR_LINE}</p>
<p>${RERA_LINE}</p>
<h2>Elite Capital Advisors Sales Desk</h2>
<ul>
<li>Phone / WhatsApp: <a href="tel:+917217227777">+91 72172 27777</a></li>
<li>Email: <a href="mailto:sales@dxn-orion.com">sales@dxn-orion.com</a></li>
<li>UP RERA Agent Reg. No.: [to be supplied]</li>
</ul>
<p>Contact the Elite Capital Advisors sales desk for the current price list (price on request), floor plans, the promoter's dated payment plan and site-visit coordination. No advances are accepted on this website.</p>
<h2>Project Address</h2>
<p>${PROJECT_ADDRESS}.</p>
<p>For the official project website, please visit <a href="https://dxnorion.com/">dxnorion.com</a>. Project details can also be verified on the UP RERA portal at <a href="https://www.up-rera.in/">www.up-rera.in</a> under Reg. No. UPRERAPRJ880689/10/2026.</p>`)
  },
  '/blog': {
    title: 'Yamuna Expressway Property Blog | DXN Orion Insights',
    description: 'Guides on Yamuna Expressway real estate, Sector 22D, Noida International Airport, YEIDA projects and UP RERA checks, by Elite Capital Advisors.',
    breadcrumb: 'Blog'
  },
  '/privacy-policy': {
    title: 'Privacy Policy | DXN Orion Yamuna Expressway',
    description: 'Privacy policy of this DXN Orion marketing website by Elite Capital Advisors: how enquiry details are collected, used and protected.',
    breadcrumb: 'Privacy Policy',
    bodyHtml: wrapBody(`<h1>Privacy Policy &amp; Data Protection</h1>
<p>Last updated: 30 December 2026.</p>
<p>${OPERATOR_LINE}</p>
<p>${RERA_LINE}</p>
<h2>1. Commitment to Privacy</h2>
<p>Elite Capital Advisors, the operator of this marketing website for DXN Orion (Sector 22D, Yamuna Expressway), respects your privacy and is committed to safeguarding personal information collected through this website.</p>
<h2>2. Information We Collect</h2>
<p>When you enquire about DXN Orion, we may collect your name, contact phone number, email address, preferred apartment configuration, and marketing referral data (such as UTM attribution parameters), along with any message you choose to send us.</p>
<h2>3. Purpose of Data Processing</h2>
<p>Your contact details are used to respond to your enquiry, share the current price list (price on request), floor plans and project information supplied by the promoter, coordinate site visits, and share project updates relevant to your enquiry.</p>
<h2>4. Sharing of Information</h2>
<p>We do not sell, rent or lease your personal information to third-party telemarketers or advertisers. Your enquiry details may be shared with the promoter, Emerald Promoters Pvt. Ltd., and with service providers who help us operate this website and respond to enquiries, only as needed for those purposes.</p>
<h2>5. Communications</h2>
<p>By submitting an enquiry, you agree that Elite Capital Advisors may contact you by phone, WhatsApp, SMS or email about DXN Orion. You may ask us to stop marketing communications at any time by contacting us on <a href="tel:+917217227777">+91 72172 27777</a> or <a href="mailto:sales@dxn-orion.com">sales@dxn-orion.com</a>.</p>
<h2>6. Data Security and Retention</h2>
<p>We take reasonable measures to protect the information we hold and retain enquiry records only for as long as needed for the purposes above or as required by law.</p>
<h2>7. Your Rights and Contact</h2>
<p>You may request access to, correction of, or deletion of your personal information held by us, subject to applicable law, by writing to <a href="mailto:sales@dxn-orion.com">sales@dxn-orion.com</a> or calling <a href="tel:+917217227777">+91 72172 27777</a>.</p>
<h2>8. Changes to This Policy</h2>
<p>We may update this privacy policy from time to time. The version published on this page, with its last-updated date, is the current version.</p>`)
  },
  '/disclaimer': {
    title: 'Disclaimer & RERA Notice | DXN Orion Sector 22D',
    description: 'Disclaimer and UP RERA notice for DXN Orion, Sector 22D: operator Elite Capital Advisors, promoter Emerald Promoters Pvt. Ltd., Reg. No. UPRERAPRJ880689/10/2026.',
    breadcrumb: 'Disclaimer',
    bodyHtml: wrapBody(`<h1>Statutory Disclaimer &amp; Compliance</h1>
<p>Last updated: 30 December 2026.</p>
<h2>1. Marketing Website Notice</h2>
<p>${OPERATOR_LINE} This website is a marketing website operated by Elite Capital Advisors for informational purposes. It is not the official project website; the official project website is <a href="https://dxnorion.com/">dxnorion.com</a>. Nothing on this website constitutes a booking offer, contract or guarantee of allotment.</p>
<h2>2. UP RERA Registration</h2>
<p>DXN Orion, at ${PROJECT_ADDRESS}, is a RERA-registered project. UP RERA Reg. No. UPRERAPRJ880689/10/2026, dated 08-10-2026. Promoter: Emerald Promoters Pvt. Ltd. Project details are available on the UP RERA portal at <a href="https://www.up-rera.in/">www.up-rera.in</a>; please verify all details there, including the registration certificate, sanctioned plans, specifications, price and payment plan, before making any decision.</p>
<h2>3. Price and Payment Plan</h2>
<p>Price is on request. No price, payment plan or offer is stated on this website unless it is part of a current, dated price list or payment plan supplied by the promoter. Please ask Elite Capital Advisors for the promoter's current dated documents.</p>
<h2>4. No Advances Accepted on This Website</h2>
<p>No advances, booking amounts or allotments are accepted on this website. Submitting an enquiry form only registers your interest in receiving information and does not reserve or allot any unit.</p>
<h2>5. Artist's Impressions and Specifications</h2>
<p>All images, renders, elevation drawings, floor plans, amenity descriptions and landscape layouts shown are artist's impressions and are indicative only. Areas stated are saleable areas as stated for the project. Configurations, dimensions, amenities and specifications are subject to the promoter's final documents and statutory approvals as recorded on the UP RERA portal.</p>
<h2>6. Distances</h2>
<p>Distances shown on this website, including Noida International Airport approx. 33 km and Pari Chowk approx. 13 km, are approximate and should be verified independently.</p>
<h2>7. Contact</h2>
<p>Elite Capital Advisors, UP RERA Agent Reg. No. [to be supplied] · Phone: <a href="tel:+917217227777">+91 72172 27777</a> · Email: <a href="mailto:sales@dxn-orion.com">sales@dxn-orion.com</a>.</p>`)
  },
  '/thank-you': {
    title: 'Thank You | DXN Orion',
    description: 'Thank you for your interest in DXN Orion, Sector 22D, Yamuna Expressway. Elite Capital Advisors will contact you shortly.',
    noindex: true
  }
};

// ---- Keyword landing pages (rendered by server for crawlers and by LandingPage.tsx for users) ----
export interface FaqItem { question: string; answer: string }

export const FAQ_ITEMS: FaqItem[] = [
  { question: 'What is DXN Orion (Orion DXN)?', answer: 'DXN Orion, also searched as Orion DXN or Orion Yamuna Expressway, is a RERA-registered residential project of 3, 3.5, 4 and 4.5 BHK residences in 7 Art Deco-inspired towers in Sector 22D, Yamuna Expressway, Greater Noida. The promoter is Emerald Promoters Pvt. Ltd. This marketing website is operated by Elite Capital Advisors and is not the official project website; the official project website is dxnorion.com.' },
  { question: 'Is DXN Orion RERA registered?', answer: 'Yes. DXN Orion is registered with UP RERA, Reg. No. UPRERAPRJ880689/10/2026, dated 08-10-2026. Details are available at www.up-rera.in. The promoter is Emerald Promoters Pvt. Ltd.' },
  { question: 'Where exactly is DXN Orion located?', answer: 'DXN Orion is at Plot No. GH-01/TS-06, Greenbay Golf Village, Sector 22D, Yamuna Expressway, Greater Noida, Uttar Pradesh, with direct access to the Yamuna Expressway. Pari Chowk, Greater Noida is approx. 13 km away.' },
  { question: 'What apartment sizes are available at DXN Orion?', answer: 'Saleable areas are: 3 BHK 2,160, 2,230, 2,250 and 2,300 sq ft (Prestige & Monarch, Blocks A & B, and Elegant & Regal, Blocks C & D); 3 BHK with servant room 2,740 and 2,865 sq ft (Princely & Imperial, Blocks F & G); and 4 BHK 3,415 sq ft (Majestic, Block E) - 11 plans grouped by tower.' },
  { question: 'What is the DXN Orion price list?', answer: 'Price is on request. Please contact Elite Capital Advisors on +91 72172 27777 for the current price list supplied by the promoter, Emerald Promoters Pvt. Ltd.' },
  { question: 'What payment plans are available?', answer: 'Please ask Elite Capital Advisors for the payment plan in the promoter\'s current dated price list / payment-plan document. No payment-plan terms are stated on this website until that dated document is supplied, and no advances are accepted on this website.' },
  { question: 'How big is the DXN Orion project?', answer: 'The project is planned on approx. 10.5 acres with 7 Art Deco-inspired towers, approx. 80% planned open space, and a clubhouse and recreation area of approx. 50,000 sq ft.' },
  { question: 'How far is DXN Orion from Noida International Airport?', answer: 'Noida International Airport is approx. 33 km from DXN Orion, Sector 22D, Yamuna Expressway. IGI Airport, Delhi is approx. 61 km away and the DND Flyway approx. 40 km.' },
  { question: 'How do I get the DXN Orion brochure and floor plans?', answer: 'Contact Elite Capital Advisors, the operator of this marketing website, on +91 72172 27777 or sales@dxn-orion.com. UP RERA Agent Reg. No. [to be supplied]. The official project website is dxnorion.com.' }
];

const faqHtml = FAQ_ITEMS.map(f => `<h3>${f.question}</h3>\n<p>${f.answer}</p>`).join('\n');

export interface LandingPage extends PageSeo {
  h1: string;
  mainHtml: string; // inner content (no H1)
  faq?: FaqItem[];
}

export const LANDING_PAGES: Record<string, LandingPage> = {
  '/price-list': {
    title: 'DXN Orion Price List | Price on Request, Sector 22D',
    description: 'DXN Orion price list: price on request for 3 BHK 2,160-2,300 sq ft, 3 BHK with servant 2,740-2,865 sq ft and 4 BHK 3,415 sq ft, Sector 22D Yamuna Expressway.',
    breadcrumb: 'Price List',
    h1: 'DXN Orion Price List – Price on Request, Sector 22D, Yamuna Expressway',
    faq: FAQ_ITEMS.filter((_, i) => [4, 5, 3, 8].includes(i)),
    mainHtml: `<p><strong>Price on request.</strong> DXN Orion is a RERA-registered project in Sector 22D, Yamuna Expressway, Greater Noida. ${RERA_LINE} ${OPERATOR_LINE}</p>
<h2>Configurations, Saleable Areas and Price</h2>
<table>
<thead><tr><th>Configuration</th><th>Towers / Blocks</th><th>Saleable Area</th><th>Price</th></tr></thead>
<tbody>
<tr><td>3 BHK</td><td>Prestige &amp; Monarch (A &amp; B); Elegant &amp; Regal (C &amp; D)</td><td>2,160 / 2,230 / 2,250 / 2,300 sq ft</td><td>Price on request</td></tr>
<tr><td>3 BHK with servant room</td><td>Princely &amp; Imperial (F &amp; G)</td><td>2,740 / 2,865 sq ft</td><td>Price on request</td></tr>
<tr><td>4 BHK</td><td>Majestic (E)</td><td>3,415 sq ft</td><td>Price on request</td></tr>
</tbody>
</table>
<p>The project also offers 3.5 and 4.5 BHK configurations; please ask Elite Capital Advisors for the corresponding plans and current pricing.</p>
<h2>Payment Plan</h2>
<p>Please ask Elite Capital Advisors for the payment plan in the promoter's current dated price list / payment-plan document. No payment-plan terms are stated on this page until that dated document is supplied. No advances are accepted on this website.</p>
<p>Call <a href="tel:+917217227777">+91 72172 27777</a> or email <a href="mailto:sales@dxn-orion.com">sales@dxn-orion.com</a> to request the current DXN Orion price list and floor plans.</p>`
  },
  '/faq': {
    title: 'DXN Orion FAQs | Orion DXN Sector 22D Questions Answered',
    description: 'Answers about DXN Orion, Sector 22D Yamuna Expressway: RERA registration, sizes, price on request, payment plan, project size and airport distance.',
    breadcrumb: 'FAQs',
    h1: 'DXN Orion FAQs – Everything About Orion DXN, Sector 22D',
    faq: FAQ_ITEMS,
    mainHtml: `<p>Common questions about DXN Orion, the RERA-registered 3, 3.5, 4 and 4.5 BHK project in Sector 22D, Yamuna Expressway. ${RERA_LINE}</p>\n<h2>DXN Orion Frequently Asked Questions</h2>\n${faqHtml}`
  }
};

for (const [path, page] of Object.entries(LANDING_PAGES)) {
  PAGE_SEO[path] = { ...page, bodyHtml: wrapBody(`<h1>${page.h1}</h1>\n${page.mainHtml}`) };
}

export const NOT_FOUND_SEO: PageSeo = {
  title: 'Page Not Found | DXN Orion',
  description: 'The page you are looking for does not exist. Explore DXN Orion 3, 3.5, 4 and 4.5 BHK residences in Sector 22D, Yamuna Expressway.',
  noindex: true
};

export function categorySeo(name: string, description: string): PageSeo {
  return {
    title: `${name} | Yamuna Expressway Blog – DXN Orion`.slice(0, 65),
    description: `${description} Articles from Elite Capital Advisors on DXN Orion, Sector 22D, Yamuna Expressway.`.slice(0, 160),
    breadcrumb: name
  };
}

export function clampDescription(text: string, max = 160): string {
  const t = text.replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  return t.slice(0, max - 1).replace(/\s+\S*$/, '') + '…';
}
