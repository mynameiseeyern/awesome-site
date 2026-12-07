// Every project on the site. Edit copy here; the grid and the peek panel both read from this file.
// Thumbnails follow the "portfolio-sketch-cards" conventions: viewBox 380x170, no stroke/fill
// attributes on shapes (CSS sets them), class="fill" only on paper surfaces.

export type Project = {
  slug: string;
  title: string;
  blurb: string; // one sentence on the card
  notes: [string, string, string]; // tasting notes, three words or short phrases
  company: string;
  years: string;
  role: string;
  lead: string; // two or three sentences in the peek panel
  did: string[]; // three or four lines
  tint: "sky" | "lavender" | "mint" | "rose" | "yellow" | "peach";
  href?: string; // set when a full case-study page exists; otherwise the card opens the peek panel
  Sketch: () => React.JSX.Element;
};

export const projects: Project[] = [
  {
    slug: "dibby",
    title: "Dibby",
    blurb: "My own social app for group plans that actually happen, taken from idea to App Store on my own.",
    notes: ["No app to join", "0 to 1", "Web and iOS"],
    company: "Personal project",
    years: "2026",
    role: "Founder, designer and engineer",
    lead:
      "A group-planning app for uni students and Gen Z. Make a plan, drop one link in the group chat, and your mates vote and say they're in with no app or account. I did the research, product calls, design system, brand, code and launch.",
    did: [
      "What to build, what to leave out, and the launch",
      "Every screen on the web and iPhone, plus the shared colours and parts",
      "Brand, Dibby the character and the launch film",
      "The website and the iPhone and Android app, in code",
    ],
    tint: "yellow",
    href: "/work/dibby",
    Sketch: () => (
      <svg viewBox="0 0 380 170" aria-hidden="true">
        <rect className="fill" x="146" y="18" width="88" height="134" rx="12" />
        <path d="M160 46h44M160 60h58M160 74h30" />
        <rect className="fill" x="160" y="122" width="60" height="16" rx="5" />
        <rect className="fill" x="52" y="44" width="70" height="26" rx="8" />
        <rect className="fill" x="258" y="80" width="70" height="26" rx="8" />
        <path d="M62 57h40M268 93h34" />
        <circle cx="300" cy="44" r="7" />
      </svg>
    ),
  },
  {
    slug: "clarion",
    title: "Clarion",
    blurb: "A desktop app that tells call-centre agents if they're ready for calls, and a dashboard for IT.",
    notes: ["Plain-language states","See every computer","Built in React"],
    company: "Integrated Research",
    years: "2026",
    role: "Sole product designer, design engineering",
    lead:
      "A new cloud product from IR for call centres. A small app on each agent's computer says whether they're ready for calls, and a dashboard shows IT which computers need help. I designed it and built it in React.",
    did: [
      "Every state of the desktop app, including reconnecting and waiting for data",
      "Managing users, including deactivating and deleting them",
      "The words and error messages for installing the app",
      "Built in React and Next.js on Picasso",
    ],
    tint: "sky",
    href: "/work/clarion",
    Sketch: () => (
      <svg viewBox="0 0 380 170" aria-hidden="true">
        <rect className="fill" x="40" y="30" width="180" height="110" rx="5" />
        <path d="M40 50h180M58 70h56M58 84h76M58 98h46" />
        <rect className="fill" x="240" y="58" width="100" height="62" rx="5" />
        <path d="M250 94l16-14 14 9 20-20 18 12" />
        <circle cx="150" cy="118" r="7" />
      </svg>
    ),
  },
  {
    slug: "picasso",
    title: "Picasso design system",
    blurb: "IR's first design system: shared colours, ready-made parts and room for more than one brand.",
    notes: ["One set of colours","More than one brand","Made with engineers"],
    company: "Integrated Research",
    years: "2026",
    role: "Only designer, wrote the colours, parts and docs",
    lead:
      "IR's first design system, built from nothing. Every product uses the same colours and ready-made parts, so they look like one company, and adding another brand takes a few choices rather than a rebuild.",
    did: [
      "A colour system that keeps text readable in every brand",
      "A library of parts that matches between Figma and code",
      "A shared way of handing designs over to engineering",
      "Keeping Clarion, the provisioning portal and future products in step",
    ],
    tint: "lavender",
    href: "/work/picasso",
    Sketch: () => (
      <svg viewBox="0 0 380 170" aria-hidden="true">
        <rect className="fill" x="52" y="36" width="52" height="52" rx="8" />
        <rect className="fill" x="126" y="36" width="52" height="52" rx="8" />
        <rect className="fill" x="200" y="36" width="52" height="52" rx="8" />
        <rect className="fill" x="274" y="36" width="52" height="52" rx="8" />
        <path d="M52 112h74M52 126h46M150 112h74M150 126h38M248 112h70M248 126h50" />
      </svg>
    ),
  },
  {
    slug: "provisioning-portal",
    title: "Provisioning portal",
    blurb: "Two consoles for the Iris platform: IR provisions a customer, then the customer runs their own access.",
    notes: ["Customer setup","One place for every product","Access by group"],
    company: "Integrated Research",
    years: "2026",
    role: "Product designer, working directly with DevSecOps",
    lead:
      "The tool IR's DevSecOps team uses to set up and look after customers, plus the admin console customers use themselves. It's shared across all of IR's cloud products, so each team doesn't have to build its own.",
    did: [
      "Setting customers up and looking after them, start to finish",
      "Subscription expiry states and labels",
      "Admin permissions and an audit log",
    ],
    tint: "mint",
    href: "/work/provisioning-portal",
    Sketch: () => (
      <svg viewBox="0 0 380 170" aria-hidden="true">
        <rect className="fill" x="40" y="34" width="300" height="104" rx="5" />
        <path d="M40 56h300M58 74h84M58 90h60M58 106h72M58 122h48" />
        <rect className="fill" x="222" y="72" width="96" height="24" rx="5" />
        <path d="M234 84h48" />
        <circle cx="302" cy="84" r="5" />
      </svg>
    ),
  },
  {
    slug: "iris",
    title: "Iris AI chat",
    blurb: "Why operators couldn't trust IR's AI chat, four questions to fix it, and a prototype of what better looks like.",
    notes: ["Trust in AI", "Evidence first", "Prototype"],
    company: "Integrated Research",
    years: "2026",
    role: "Product designer: testing, workshop and prototype",
    lead:
      "An open-ended look at Iris, the AI chat inside Prognosis. I tested it like an operator, checked every answer against the page, and found the real problem was trust, not missing features. The product managers ranked four themes, and I built a clickable prototype of the fixes.",
    did: [
      "Operator-style testing, re-tested to rule out demo data",
      "Four themes written as operators' questions",
      "Ranking workshop for product managers",
      "Clickable prototype and a shared failure checklist",
    ],
    tint: "rose",
    href: "/work/iris",
    Sketch: () => (
      <svg viewBox="0 0 380 170" aria-hidden="true">
        <rect className="fill" x="40" y="30" width="190" height="110" rx="5" />
        <path d="M40 50h190M58 70h80M58 86h110M58 102h64" />
        <rect className="fill" x="248" y="30" width="92" height="110" rx="5" />
        <rect className="fill" x="276" y="44" width="54" height="16" rx="8" />
        <rect className="fill" x="258" y="70" width="72" height="40" rx="5" />
        <path d="M266 82h48M266 94h30" />
        <circle cx="266" cy="124" r="5" />
      </svg>
    ),
  },
  {
    slug: "westpac-health-claiming",
    title: "Westpac Health: Claim Now",
    blurb: "A brand new health claiming app on Westpac's payment terminals, built to compete with HICAPS.",
    notes: ["Brand new product","Research","Designed for failure"],
    company: "mx51",
    years: "2023 - 2025",
    role: "Lead product designer",
    lead:
      "Westpac's health claiming app for the front desk, designed end to end. I started with research and workshops, designed every claiming flow, and worked with engineering through to the first release, keeping it compliant and accessible without making it slower to use.",
    did: [
      "Interviews and workshops with clinics and health funds",
      "Every claiming and settlement flow on the terminal",
      "Usability testing and watching recordings of real sessions",
      "Working with engineering through to release",
    ],
    tint: "rose",
    href: "/work/westpac-health-claiming",
    Sketch: () => (
      <svg viewBox="0 0 380 170" aria-hidden="true">
        <rect className="fill" x="146" y="18" width="88" height="140" rx="12" />
        <path d="M164 48h52M164 64h36M164 84h52M164 100h44" />
        <rect className="fill" x="164" y="120" width="52" height="16" rx="5" />
        <path d="M60 78c12-16 36-16 48 0M272 78c12-16 36-16 48 0" strokeDasharray="3 6" />
      </svg>
    ),
  },
  {
    slug: "chameleon",
    title: "Chameleon design system",
    blurb: "One design system that let CBA, Westpac and Till Payments each keep their own brand.",
    notes: ["Consistency","Half-day setup","Accessible by default"],
    company: "mx51",
    years: "2022 - 2026",
    role: "Built and looked after across two teams",
    lead:
      "mx51's design system, shared by CBA, Westpac and Till Payments. One set of colours, parts and guidelines meant three brands could share the same code without looking alike.",
    did: ["Multi-brand token model and theming", "Component and pattern library", "Contribution guidelines for other teams"],
    tint: "yellow",
    href: "/work/chameleon",
    Sketch: () => (
      <svg viewBox="0 0 380 170" aria-hidden="true">
        <rect className="fill" x="44" y="36" width="88" height="98" rx="8" />
        <rect className="fill" x="146" y="36" width="88" height="98" rx="8" />
        <rect className="fill" x="248" y="36" width="88" height="98" rx="8" />
        <path d="M60 58h54M60 74h36M162 58h54M162 74h36M264 58h54M264 74h36" />
        <rect x="60" y="104" width="30" height="14" rx="4" />
        <rect x="162" y="104" width="30" height="14" rx="4" />
        <rect x="264" y="104" width="30" height="14" rx="4" />
      </svg>
    ),
  },
  {
    slug: "merchant-experience-app",
    title: "Merchant experience app",
    blurb: "Tipping, receipts and offline payments on the terminal. About 60% more use and 30% fewer support tickets.",
    notes: ["Tipping","Receipts","Fewer tickets"],
    company: "mx51",
    years: "2022 - 2025",
    role: "Lead designer across two teams",
    lead:
      "Work on the Android app businesses use on their payment terminals: tipping and tip limits, receipt settings, offline payments and the words around them. The features we shipped were used about 60% more, and related support tickets fell by about 30%.",
    did: [
      "Tipping and tip limits",
      "Receipt settings and offline payments",
      "Clearer wording across the terminal",
      "About 60% more use, 30% fewer related support tickets",
    ],
    tint: "peach",
    href: "/work/merchant-experience-app",
    Sketch: () => (
      <svg viewBox="0 0 380 170" aria-hidden="true">
        <rect className="fill" x="130" y="18" width="120" height="136" rx="10" />
        <path d="M148 46h84M148 62h48" />
        <rect className="fill" x="148" y="82" width="84" height="22" rx="5" />
        <path d="M158 93h36" />
        <rect className="fill" x="148" y="114" width="84" height="22" rx="5" />
        <path d="M158 125h54" />
        <path d="M282 62l18 5-5 18M98 62l-18 5 5 18" />
      </svg>
    ),
  },
  {
    slug: "xoda",
    title: "XODA",
    blurb: "Rebranding Zenbly as XODA and simplifying a health-business platform, as its first designer.",
    notes: ["Simplicity","Faster setup","Deals closed"],
    company: "Zenbly / XODA",
    years: "2022",
    role: "Lead designer, first and only designer",
    lead:
      "XODA puts bookings, money, marketing and staff for health businesses in one place. I led the rename from Zenbly, simplified the product, built the design system and made the prototypes sales used to close deals.",
    did: ["Simplified navigation and single-job screens, onboarding about 80% faster", "Website booking integration prototype, built in two days", "Design system on Tailwind tints, Roobert and Nunito", "Weekly design digest for the whole company"],
    tint: "mint",
    href: "/work/xoda",
    Sketch: () => (
      <svg viewBox="0 0 380 170" aria-hidden="true">
        <rect className="fill" x="40" y="26" width="300" height="118" rx="5" />
        <path d="M40 48h300M56 66h40M56 80h40M56 94h40M56 108h40" />
        <path d="M110 48v96" />
        <rect className="fill" x="126" y="64" width="92" height="30" rx="5" />
        <rect className="fill" x="232" y="64" width="92" height="30" rx="5" />
        <path d="M138 79h50M244 79h60M126 110h198M126 124h140" />
        <circle cx="308" cy="79" r="5" />
      </svg>
    ),
  },
];
