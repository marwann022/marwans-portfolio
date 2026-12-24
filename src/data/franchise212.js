// The archive and case study share a client, but have separate URLs and deliverables.
const website = '/212/website/';
const campaign = '/212/marketing/';
const screens = [
  ['home', 'Home', 'home-desktop', 'Cinematic hero introducing 212°F Franchise Egypt and its regional market-building positioning.', false],
  ['catalogue', 'Products', 'catalogue-desktop', 'Five industrial and architectural sectors with a direct route into every product.', false],
  ['marine', 'Marine', 'marine-desktop', 'Floating and underwater marine architecture sector page with turnkey specifications.', false],
  ['robotics', 'Robotics', 'robotics-desktop', 'Industrial robotics and automated factory lines sector view.', false],
  ['about', 'About', 'about-desktop', 'Brand story, mission, and regional presence across Egypt and the Gulf.', false],
  ['enquiry', 'Contact', 'enquiry-desktop', 'Dedicated enquiry view connecting product selection directly to the sales team.', false],
  ['home-mobile', 'Home', 'home-mobile', 'The homepage hero and primary actions adapted cleanly for mobile screens.', true],
  ['catalogue-mobile', 'Products', 'catalogue-mobile', 'Five-sector catalogue laid out for thumb-friendly mobile browsing.', true],
  ['marine-mobile', 'Marine', 'marine-mobile', 'Floating and underwater marine architecture sector page on mobile.', true],
  ['robotics-mobile', 'Robotics', 'robotics-mobile', 'Industrial robotics sector overview adapted for narrow viewports.', true],
  ['about-mobile', 'About', 'about-mobile', 'Brand story and regional footprint formatted for mobile reading.', true],
  ['enquiry-mobile', 'Contact', 'enquiry-mobile', 'Mobile enquiry form carrying selected product context straight to sales.', true],
].map(([id, label, file, caption, mobile]) => ({
  id,
  label,
  image: website + file + '.jpg',
  caption,
  mobile,
}));

export const franchiseWebsite = {
  id: 'franchise212',
  name: '212°F Franchise',
  sortDate: { year: 2026, month: 12 },
  image: '/covers/franchise212-studio.jpg',
  liveUrl: 'https://www.212franchise.com/',
  kind: 'B2B website',
  blurb: 'I designed and built the 212°F Franchise Egypt website, connecting a five-sector catalogue to product enquiries on desktop and mobile.',
  meta: {
    period: 'December 2026',
    roleTitle: 'UI/UX Design & Frontend Development',
    statusShort: 'Live website',
    techStack: 'Next.js · React · TypeScript · GSAP',
    deliverables: 'Responsive homepage, five-sector catalogue, product pages, image galleries and product enquiries.',
  },
  facts: [['5 sectors', 'From industrial robotics to marine architecture'], ['2 routes', 'Browse or open a product directly'], ['1 form', 'Carries the selected product into the enquiry']],
  decisions: [
    {
      title: 'Keep a place in the catalogue',
      problem: 'Visitors comparing products can lose their place after reading a detail page.',
      decision: 'I kept selection in sync across swipe, arrows and direct links, and restored it on Back.',
      tradeoff: 'A carousel needs explicit controls and history handling to remain usable without swiping.',
      result: 'Visitors can inspect a product and return to the same selection.',
    },
    {
      title: 'Carry the product into the enquiry',
      problem: 'A general contact form asks visitors to repeat what they just selected.',
      decision: 'I passed the product into a shared form and kept a separate path for general questions.',
      tradeoff: 'A missing or outdated product link needs a safe general enquiry path.',
      result: 'The team receives the product context with the message.',
    },
  ],
  ownershipBreakdown: {
    collaboratedOn: 'The company supplied the brand identity and sector information.',
    outOfScope: 'Pricing and commercial follow-up belong to the sales team.',
  },
  outcomes: {
    delivered: 'Built the responsive homepage, five-sector catalogue, product detail pages, installation galleries, and enquiry flow in Next.js.',
    validationPlan: 'Check whether a visitor can return to a sector and send an enquiry without re-entering the product.',
  },
};

export const websitePresentation = {
  category: 'websites', type: 'B2B website', role: 'UI/UX + Frontend', stage: 'Live website',
  color: '#e4ebf4', ink: '#253c5f', logo: '/brands/212-egypt.png',
  cardHook: 'Five product categories and one enquiry flow, built with Next.js.',
  tagline: 'From exploring five sectors to asking about a specific product.',
  brief: 'Some visitors know the product they want. Others need to explore what 212°F offers before making contact.',
  solution: 'I paired a visual catalogue with direct product links and carried each selection into the enquiry form.',
  contribution: ['Information architecture & UI/UX', 'Responsive Next.js frontend', 'Catalogue interactions & navigation', 'Form validation & email integration'],
  screens,
};

const artwork = (id, title, titleAr) => ({ image: campaign + id + '.jpg', title, titleAr });

const flagshipPosters = [
  artwork('five-sectors', 'Five Sectors. One Platform. · Brand flagship', 'خمسة قطاعات. منصة واحدة · الملصق الرئيسي'),
  artwork('ideas-real', 'We Make Ideas Real. · Architectural vision', 'نحوّل الأفكار إلى واقع · رؤية معمارية'),
  artwork('build-markets', 'We Build Markets. · Regional expansion', 'نبني الأسواق · التوسع الإقليمي'),
];

const sectorsCarousel = [
  ['sector-01-cover', 'Five Industrial Sectors · Cover', 'خمسة قطاعات صناعية · الغلاف'],
  ['sector-02-solar', '01 · Smart Solar & Off-Grid Power', '01 · الطاقة الشمسية الذكية والشبكات المستقلة'],
  ['sector-03-steel', '02 · Prefabricated Steel Structures', '02 · المباني الحديدية مسبقة التجهيز'],
  ['sector-04-marine', '03 · Floating & Underwater Marine', '03 · العمارة البحرية العائمة وتحت سطح البحر'],
  ['sector-05-robotics', '04 · Industrial Robotics & Production Lines', '04 · الروبوتات الصناعية وخطوط إنتاج المصانع الآلية'],
  ['sector-06-smarthome', '05 · Smart Homes & Appliances', '05 · المنازل والأجهزة الذكية'],
  ['sector-07-cta', 'Turnkey Partnership · Direct CTA', 'شراكة متكاملة · دعوة للتواصل'],
].map(([id, en, ar]) => artwork(id, en, ar));

const stories = [
  artwork('story-01-teaser', 'Five Sectors · Story Teaser', 'القطاعات الخمسة · ستوري تشويقية'),
  artwork('story-02-underwater', 'Underwater Marine · Story Spotlight', 'العمارة تحت سطح البحر · ستوري تسليط الضوء'),
  artwork('story-03-website', 'Explore the Platform · Website Story', 'استكشف المنصة · ستوري الموقع'),
  artwork('story-04-linktree', 'Direct Access · Channels Story', 'وصول مباشر · ستوري القنوات'),
];

export const franchiseMarketing = {
  id: 'marketing212',
  name: '212°F Marketing',
  year: '2026',
  image: '/covers/marketing212-studio.jpg',
  role: 'Marketing Specialist',
  tools: ['Instagram', 'Facebook', 'LinkedIn'],
  summary: 'I led bilingual creative direction and social campaigns for 212°F Franchise Egypt — spanning flagship posters, a seven-slide five-sector carousel, vertical stories, and the published One Coast campaign reel.',
  responsibilities: 'Campaign strategy, Arabic and English copy, art direction, social carousels, stories, and reel production.',
  scope: 'Flagship posters, 7-slide sector carousel, 4 vertical stories, and the published 9:16 One Coast reel across Instagram, Facebook, and LinkedIn.',
  designDirection: 'High-contrast industrial storytelling anchored in 212°F deep navy and crimson red, pairing real turnkey photography with editorial typography and hook-led vertical motion.',
  groups: [
    {
      id: 'posters',
      title: 'Flagship posters',
      layout: 'editorial',
      rows: [{ items: flagshipPosters }],
    },
    {
      id: 'sectors',
      title: '5-Sectors carousel',
      layout: 'carousel',
      rows: [{ items: sectorsCarousel }],
    },
    {
      id: 'stories',
      title: 'Instagram stories',
      layout: 'stories',
      rows: [{ items: stories }],
    },
  ],
  reel: {
    src: campaign + 'one-coast-reel.mp4',
    poster: campaign + 'one-coast-reel-poster.jpg',
    group: 'posters',
  },
  reels: [
    {
      id: 'one-coast-reel',
      src: campaign + 'one-coast-reel.mp4',
      poster: campaign + 'one-coast-reel-poster.jpg',
      titleEn: 'One Coast · Published Campaign Reel (9:16)',
      titleAr: 'ساحل واحد · ريلز الحملة المنشور (9:16)',
      descEn: 'Hook-driven vertical reel opening on a smart solar flower and floating coastal architecture, built to stop scroll and introduce 212°F turnkey sectors.',
      descAr: 'ريلز عمودي يبدأ بهوك بصري قوي على زهرة الطاقة الشمسية والعمارة البحرية العائمة لجذب الانتباه واستعراض قطاعات 212°F المتكاملة.',
      group: 'posters',
    },
  ],
};

export const marketingPresentation = {
  category: 'visual', type: 'Social campaigns', role: franchiseMarketing.role, stage: 'Brand campaigns',
  cardHook: 'Bilingual social campaigns, 5-sector carousel, stories, and published 9:16 reel.',
  color: '#e4ebf4', ink: '#253c5f', cover: '/covers/marketing212-studio.jpg',
};
