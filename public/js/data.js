/* ==========================================================================
   NIRVAT KRANTI FOUNDATION — STRUCTURED DOMAIN DATA & TELEMETRY
   ========================================================================== */

export const FOUNDATION_META = {
  brand: "Niryat Kranti",
  legalName: "Niryat Kranti Foundation",
  entityType: "Section 8 Company (Not-for-Profit)",
  cin: "U94990MR2026NPL479212",
  darpanId: "MH/2026/1165187",
  tagline: "Building People. Empowering Businesses. Enabling Global Opportunities.",
  vision:
    "To contribute to the development of a capable, collaborative and globally connected business ecosystem that empowers people, strengthens enterprises and supports India's economic growth.",
  mission:
    "To connect individuals, entrepreneurs, businesses, professionals and institutions through opportunities for skill development, entrepreneurship, professional collaboration, business development and international trade.",
  address: "Virgaon, Baglan, Satana, Nashik, Maharashtra – 423301, India",
  email: "niryatkranti@gmail.com",
  phones: ["+91 9834555320", "+91 8880466104"],
  whatsappUrl: "https://wa.me/919834555320",
  hours: "Monday – Saturday, 10:00 AM – 6:00 PM",
  linkedin: "https://www.linkedin.com/company/niryat-kranti",
  instagram: "https://www.instagram.com/niryatkranti"
};

export const HERO_LENSES = [
  {
    id: "corridors",
    num: "01",
    eyebrow: "SECTION 8 COMPANY · GLOBAL TRADE CORRIDORS",
    titleStart: "Building People.",
    titleAccent: "Enabling Global",
    titleEnd: "Opportunities.",
    subtitle:
      "An interactive collaborative ecosystem connecting individuals, MSMEs, farmers, exporters, and institutions across India with sustainable domestic and international market corridors.",
    mode: "corridors"
  },
  {
    id: "ecosystem",
    num: "02",
    eyebrow: "FIVE STAKEHOLDERS · ONE CONNECTED NETWORK",
    titleStart: "Five Stakeholders.",
    titleAccent: "One Synchronized",
    titleEnd: "Ecosystem.",
    subtitle:
      "Leaders, Interns, Partners, Members, and Institutional Collaborators operating as orbital capabilities around one shared national enterprise development platform.",
    mode: "ecosystem"
  },
  {
    id: "segments",
    num: "03",
    eyebrow: "SIX INDUSTRY CLUSTERS · DOMESTIC TO GLOBAL",
    titleStart: "Connecting",
    titleAccent: "Indian Enterprises",
    titleEnd: "Across Markets.",
    subtitle:
      "From Nashik FPOs and agricultural producers to precision MSME manufacturers, distributors, startups, and global export corridors.",
    mode: "maritime"
  }
];

/* 12 Global Trade Hubs radiating from Nashik / Mumbai Origin Hub */
export const INDIA_ORIGIN = {
  id: "nashik-mumbai",
  name: "Nashik · Mumbai Trade Hub",
  country: "India",
  lat: 19.9975,
  lon: 73.7898,
  region: "origin",
  mode: "Origin Hub",
  commodities: ["Horticulture & FPOs", "Precision Engineering", "MSME Clusters", "IT & Advisory"],
  note: "Registered Headquarters in Nashik (Baglan, Maharashtra) paired with West Coast Maritime & Air Cargo Gateways."
};

export const GLOBAL_CORRIDORS = [
  {
    id: "dubai",
    name: "Dubai / Jebel Ali",
    country: "UAE",
    region: "middle-east",
    lat: 25.0112,
    lon: 55.0612,
    mode: "Maritime & Air · 4–6 Days",
    commodities: ["Fresh Grapes & Agro", "Processed Foods", "Building Materials"],
    note: "Primary GCC re-export gateway for Maharashtra horticulture, FPO collectives, and Indian consumer brands."
  },
  {
    id: "jeddah",
    name: "Jeddah Islamic Port",
    country: "Saudi Arabia",
    region: "middle-east",
    lat: 21.4858,
    lon: 39.1925,
    mode: "Red Sea Maritime · 7–9 Days",
    commodities: ["Spices & Grains", "Industrial Valves", "Textiles"],
    note: "High-demand Vision 2030 infrastructure and food-security corridor for Indian MSME suppliers."
  },
  {
    id: "rotterdam",
    name: "Port of Rotterdam",
    country: "Netherlands",
    region: "europe",
    lat: 51.9244,
    lon: 4.4777,
    mode: "Container Maritime · 18–22 Days",
    commodities: ["EU-Certified Produce", "Auto Components", "Specialty Chemicals"],
    note: "Continental European distribution hub prioritizing GlobalG.A.P., phytosanitary, and ESG compliance."
  },
  {
    id: "london",
    name: "London Gateway",
    country: "United Kingdom",
    region: "europe",
    lat: 51.5072,
    lon: -0.1276,
    mode: "Air & Sea · 2–20 Days",
    commodities: ["D2C Apparel", "Digital Services", "Ayurveda & Botanicals"],
    note: "High-value services, artisan crafts, and UK retail supply chains backed by advisory compliance."
  },
  {
    id: "frankfurt",
    name: "Frankfurt Cargo Hub",
    country: "Germany",
    region: "europe",
    lat: 50.1109,
    lon: 8.6821,
    mode: "Air Cargo & Rail · 2–3 Days",
    commodities: ["Precision Tooling", "Pharma APIs", "Industrial SaaS"],
    note: "Mittelstand B2B sourcing corridor connecting Indian Tier-2 engineering units with European OEMs."
  },
  {
    id: "singapore",
    name: "Port of Singapore",
    country: "Singapore",
    region: "asean",
    lat: 1.3521,
    lon: 103.8198,
    mode: "Malacca Maritime · 8–10 Days",
    commodities: ["Electronics Sub-Assemblies", "Marine Goods", "FinTech Services"],
    note: "ASEAN transshipment nerve center bridging Indian exporters into East Asia & Pacific markets."
  },
  {
    id: "tokyo",
    name: "Tokyo / Yokohama",
    country: "Japan",
    region: "asean",
    lat: 35.6762,
    lon: 139.6503,
    mode: "Maritime & Air · 14 Days",
    commodities: ["Organic Extracts", "IT Engineering", "Precision Castings"],
    note: "Zero-defect quality corridor ideal for capacity-upgraded MSMEs and specialized agri-processors."
  },
  {
    id: "hcmc",
    name: "Ho Chi Minh City",
    country: "Vietnam",
    region: "asean",
    lat: 10.8231,
    lon: 106.6297,
    mode: "Regional Sea · 10 Days",
    commodities: ["Cotton Yarn", "Agro Inputs", "Industrial Machinery"],
    note: "Fast-growing manufacturing complement under India-ASEAN trade partnerships."
  },
  {
    id: "nairobi",
    name: "Nairobi · Mombasa",
    country: "Kenya",
    region: "africa",
    lat: -1.2921,
    lon: 36.8219,
    mode: "Indian Ocean · 9–12 Days",
    commodities: ["Agri-Tech Equipment", "Pharmaceuticals", "Solar Hardware"],
    note: "East African growth gateway for practical Indian SME machinery, health, and agri-value products."
  },
  {
    id: "new-york",
    name: "Port of NY / Newark",
    country: "United States",
    region: "americas",
    lat: 40.7128,
    lon: -74.006,
    mode: "Trans-Atlantic · 24–28 Days",
    commodities: ["Home Textiles", "Enterprise Software", "Specialty Foods"],
    note: "North American retail & B2B service corridor requiring FDA/US Customs readiness."
  },
  {
    id: "sao-paulo",
    name: "Santos · São Paulo",
    country: "Brazil",
    region: "americas",
    lat: -23.5505,
    lon: -46.6333,
    mode: "South Atlantic · 26 Days",
    commodities: ["Agro-Chemicals", "Two-Wheeler Parts", "Specialty Chemicals"],
    note: "Mercosur trade anchor for emerging South-South industrial partnerships."
  },
  {
    id: "sydney",
    name: "Port Botany · Sydney",
    country: "Australia",
    region: "asean",
    lat: -33.8688,
    lon: 151.2093,
    mode: "Ocean Freight · 16–19 Days",
    commodities: ["Processed Foods", "IT Consulting", "Apparel & Leather"],
    note: "ECTA-advantaged tariff corridor accelerating market access for certified Indian exporters."
  }
];

export const APPROACH_STEPS = [
  {
    num: "01",
    title: "Connect",
    desc: "Bring together individuals, businesses, professionals, and institutions on one verified collaborative network."
  },
  {
    num: "02",
    title: "Develop",
    desc: "Strengthen practical skills, industry knowledge, leadership capabilities, and entrepreneurial thinking."
  },
  {
    num: "03",
    title: "Enable",
    desc: "Facilitate access to specialized expertise, export resources, compliance clarity, and market intelligence."
  },
  {
    num: "04",
    title: "Collaborate",
    desc: "Encourage cross-sector partnerships, institutional alliances, and coordinated field initiatives."
  },
  {
    num: "05",
    title: "Grow",
    desc: "Promote sustainable economic progress through continuous learning, active participation, and global trade expansion."
  }
];

export const FOCUS_AREAS = [
  {
    num: "01",
    title: "People Development",
    desc: "Practical capability building through live project internships, communication mastery, research discipline, and applied teamwork.",
    target: "#programs",
    icon: "users"
  },
  {
    num: "02",
    title: "Entrepreneurship Development",
    desc: "Cultivating venture ownership, structured problem-solving, and leadership maturity to launch and scale resilient enterprises.",
    target: "#programs",
    icon: "spark"
  },
  {
    num: "03",
    title: "Business Development",
    desc: "Operational diagnostics, product positioning, channel expansion, and value-chain coordination across six enterprise segments.",
    target: "#segments",
    icon: "layers"
  },
  {
    num: "04",
    title: "Trade & Export Development",
    desc: "Connecting regional producers and MSMEs with documentation guidance, international buyer corridors, and global trade readiness.",
    target: "#services",
    icon: "globe"
  },
  {
    num: "05",
    title: "Professional Services & Solutions",
    desc: "Enabling access to curated domain specialists across brand architecture, digital systems, research, and management advisory.",
    target: "#services",
    icon: "cpu"
  },
  {
    num: "06",
    title: "Institutional Collaboration",
    desc: "Co-designing academic programs, industry roundtables, skill labs, and research initiatives with colleges and development bodies.",
    target: "#ecosystem",
    icon: "building"
  }
];

export const STAKEHOLDERS = [
  {
    id: "leaders",
    num: "01",
    name: "Leaders",
    short: "Venture & Dept Heads",
    motto: "BUILD. LEAD. TAKE OWNERSHIP.",
    desc: "Entrepreneurial catalysts who establish verticals, guide project teams, and drive real-world outcomes across Niryat Kranti initiatives.",
    bullets: [
      "Build and manage dedicated operational departments or regional initiatives",
      "Mentor intern cohorts and supervise execution across live business tasks",
      "Take end-to-end ownership of stakeholder impact and quality standards",
      "Translate strategy into measurable enterprise and trade development"
    ],
    cta: "Become a Leader",
    enquiryCategory: "Leadership & Venture Ownership"
  },
  {
    id: "interns",
    num: "02",
    name: "Interns",
    short: "4-Month Project Cycle",
    motto: "LEARN THROUGH REAL WORK. DEVELOP THROUGH EXPERIENCE.",
    desc: "Students and emerging professionals executing structured 4-month real-world project cycles—with top contributors stepping into Intern Team Leadership.",
    bullets: [
      "Structured four-month project cycle built around live business deliverables",
      "Cross-functional department exposure across research, trade, and digital",
      "Opportunity to serve as Intern Team Lead guiding peer coordination",
      "Build an authentic execution portfolio backed by institutional mentorship"
    ],
    cta: "Join as an Intern",
    enquiryCategory: "Internship Program (4-Month Cycle)"
  },
  {
    id: "partners",
    num: "03",
    name: "Partners",
    short: "Service & Tech Enablers",
    motto: "COLLABORATE. DELIVER. GROW TOGETHER.",
    desc: "Specialized consultants, technology firms, logistics advisors, and domain agencies delivering high-value capabilities to ecosystem members.",
    bullets: [
      "Contribute specialized services, technology platforms, or EXIM expertise",
      "Co-deliver enterprise transformation and export-readiness engagements",
      "Receive structured referrals and collaborative project opportunities",
      "Co-author sector frameworks and industry intelligence briefs"
    ],
    cta: "Become a Partner",
    enquiryCategory: "Partner / Service Provider"
  },
  {
    id: "members",
    num: "04",
    name: "Members",
    short: "MSMEs, FPOs & Exporters",
    motto: "CONNECT WITH EXPERTISE. ACCESS OPPORTUNITIES. GROW YOUR BUSINESS.",
    desc: "Enterprises across agriculture, manufacturing, distribution, exports, startups, and services seeking structured growth and market access.",
    bullets: [
      "Tap into multidisciplinary advisory, market intelligence, and digital solutions",
      "Connect across complementary Indian supply chains and export networks",
      "Identify new domestic and international trade corridor opportunities",
      "Participate in capacity-building clinics and showcase initiatives"
    ],
    cta: "Become a Member",
    enquiryCategory: "Enterprise Membership"
  },
  {
    id: "collaborators",
    num: "05",
    name: "Collaborators",
    short: "Institutions & Academia",
    motto: "INSTITUTIONAL PARTNERSHIPS FOR SHARED PROGRESS.",
    desc: "Universities, industry associations, incubation centers, and civic institutions co-creating research, talent pipelines, and regional impact.",
    bullets: [
      "Joint skill-development and experiential internship pathways for students",
      "Co-hosted entrepreneurship bootcamps, workshops, and trade symposiums",
      "Applied research and regional cluster intelligence collaborations",
      "Shared institutional outreach empowering rural and urban enterprises"
    ],
    cta: "Collaborate With Us",
    enquiryCategory: "Institutional Collaboration"
  }
];

export const BUSINESS_SEGMENTS = [
  {
    id: "agro",
    num: "01",
    title: "Agricultural & Primary Producers",
    badge: "FPOs · Horticulture · Allied",
    summary: "Farmers, FPOs, cooperatives, horticulture, livestock, dairy, fisheries, and allied enterprises.",
    deepDive:
      "Focusing on value-addition beyond raw commodity sales—strengthening farmer producer organizations in Nashik and across India with grading standards, cold-chain linkages, export packaging, and direct domestic/GCC buyer readiness.",
    keyNeeds: ["FPO Governance & Aggregation", "Phytosanitary & GlobalG.A.P.", "Value-Added Processing", "Direct Export Corridors"],
    image: "assets/images/segment-agro.jpg",
    svgTheme: "agro"
  },
  {
    id: "manufacturing",
    num: "02",
    title: "Manufacturers & Processors",
    badge: "MSMEs · Food · Engineering",
    summary: "Small & mid-sized industrial units across food processing, textiles, engineering components, pharma, and consumer goods.",
    deepDive:
      "Helping Indian manufacturing units transition from regional job-work to branded, compliance-certified OEM suppliers and international exporters with clear costing, digital catalogs, and B2B buyer outreach.",
    keyNeeds: ["Quality & Compliance Audits", "B2B Export Catalogs", "Supplier Discovery", "Operational Productivity"],
    image: "assets/images/segment-manufacturing.jpg",
    svgTheme: "manufacturing"
  },
  {
    id: "traders",
    num: "03",
    title: "Traders & Distributors",
    badge: "Wholesale · Supply Chains",
    summary: "Domestic wholesalers, stockists, and regional distribution networks modernizing channel reach.",
    deepDive:
      "Equipping traditional trading enterprises with structured inventory intelligence, digital B2B discovery, credit-risk discipline, and upward integration into organized export trade.",
    keyNeeds: ["Channel Expansion", "Digital Trade Presence", "Vendor Sourcing", "Supply Chain Visibility"],
    image: "assets/images/segment-trade.jpg",
    svgTheme: "trade"
  },
  {
    id: "exporters",
    num: "04",
    title: "Exporters & Global Traders",
    badge: "EXIM · Port Corridors",
    summary: "Active and emerging international merchants expanding into new countries, ports, and product verticals.",
    deepDive:
      "Supporting merchant and manufacturer exporters with HS-code target market intelligence, buyer verification frameworks, customs & documentation coordination, and multi-corridor diversification.",
    keyNeeds: ["Target Country Intelligence", "EXIM Documentation", "Trade Finance Orientation", "Global Buyer Channels"],
    image: "assets/images/segment-exports.jpg",
    svgTheme: "exports"
  },
  {
    id: "startups",
    num: "05",
    title: "Entrepreneurs & Startups",
    badge: "Ventures · D2C · Tech",
    summary: "Early-stage founders and innovation-driven ventures building scalable products and cross-border models.",
    deepDive:
      "Bridging the validation-to-market gap for founders through GTM research, lean MVP digital architecture, brand storytelling, and curated connections to early B2B enterprise adopters.",
    keyNeeds: ["Market Validation Research", "Brand & Digital Launch", "Pilot Partnerships", "Founder Mentorship"],
    image: "assets/images/segment-startups.jpg",
    svgTheme: "startups"
  },
  {
    id: "professional",
    num: "06",
    title: "Professional & Service Enterprises",
    badge: "Advisory · Tech · B2B",
    summary: "Consultancies, chartered/legal practices, digital studios, logistics advisors, and specialized service providers.",
    deepDive:
      "Integrating verified service enterprises into the Niryat Kranti partner grid so they can co-deliver high-trust solutions while expanding into national and cross-border service exports.",
    keyNeeds: ["Partner Network Access", "Joint Enterprise Bids", "Cross-Border Delivery", "Thought Leadership"],
    image: "assets/images/segment-services.jpg",
    svgTheme: "services"
  }
];

export const PROGRAMS = [
  {
    phase: "01 · LEARN",
    title: "Internship Program",
    desc: "Experiential 4-month cycle equipping students with live business research, communication, and execution discipline.",
    tags: ["Project Experience", "Communication", "Research", "Teamwork"],
    duration: "4-Month Structured Cycle"
  },
  {
    phase: "02 · GUIDE",
    title: "Intern Team Leadership",
    desc: "A specialized internal leadership track within the Internship Program where high-performing interns coordinate pods.",
    tags: ["Mentoring", "Pod Coordination", "Departmental Support"],
    duration: "Sub-role within Internship"
  },
  {
    phase: "03 · LEAD",
    title: "Entrepreneurship & Leadership",
    desc: "Cultivating venture-ready thinking, structured decision-making, and ownership across real ecosystem challenges.",
    tags: ["Entrepreneurial Thinking", "Leadership", "Enterprise Creation"],
    duration: "Cohort & Venture Track"
  },
  {
    phase: "04 · GROW",
    title: "Business & Trade Initiatives",
    desc: "Industry dialogues, export awareness clinics, and corridor exploration linking regional enterprises to wider markets.",
    tags: ["Business Awareness", "Market Exploration", "Connections"],
    duration: "Ongoing Ecosystem Clinics"
  }
];

export const INTERNSHIP_CYCLE = [
  {
    month: "Month 01",
    title: "Foundation & Sector Discovery",
    focus: "Ecosystem onboarding, trade & business research methodologies, tool fluency, and assigned department briefing.",
    deliverable: "Sector Diagnostic Brief & Personal Capability Baseline"
  },
  {
    month: "Month 02",
    title: "Live Enterprise Execution",
    focus: "Hands-on contribution to market intelligence, enterprise outreach, content/digital architecture, or operational workflows.",
    deliverable: "Verified Field / Market Research Dossier"
  },
  {
    month: "Month 03",
    title: "Leadership & Pod Coordination",
    focus: "High-initiative contributors step into Intern Team Lead duties—coordinating sprints, peer reviews, and department milestones.",
    deliverable: "Cross-Functional Initiative Execution Report"
  },
  {
    month: "Month 04",
    title: "Impact Synthesis & Portfolio",
    focus: "Final presentation to Foundation leaders and partner mentors, converting four months of applied work into career credentials.",
    deliverable: "Verified Execution Portfolio & Completion Credential"
  }
];

export const SERVICES = [
  {
    num: "01",
    title: "Business Development & Management",
    desc: "Operational structure, channel strategy, enterprise growth roadmaps, and performance alignment.",
    icon: "compass"
  },
  {
    num: "02",
    title: "Research & Market Intelligence",
    desc: "Demand mapping, HS-code competitor benchmarking, buyer profiling, and sector feasibility studies.",
    icon: "radar"
  },
  {
    num: "03",
    title: "Trade & Export Development",
    desc: "Export readiness diagnostics, documentation guidance, target corridor selection, and buyer outreach frameworks.",
    icon: "ship"
  },
  {
    num: "04",
    title: "Marketing & Brand Development",
    desc: "B2B positioning, export-grade visual identity, digital catalogs, and institutional trust messaging.",
    icon: "sparkles"
  },
  {
    num: "05",
    title: "Technology & Digital Solutions",
    desc: "Modern web platforms, workflow automation, CRM pipelines, and data-backed digital infrastructure.",
    icon: "code"
  },
  {
    num: "06",
    title: "Professional & Operational Support",
    desc: "Coordinated access to compliance, legal, financial orientation, and specialized execution partners.",
    icon: "shield"
  }
];

export const OBJECTIVES_SEVEN = [
  "Develop capable, industry-ready talent through practical, project-based learning and real-world exposure.",
  "Encourage entrepreneurial thinking, ethical leadership, and venture ownership among youth and professionals.",
  "Strengthen MSMEs, farmers, FPOs, and local enterprises with structured business development and advisory access.",
  "Facilitate domestic market integration and expand India's participation in global trade and exports.",
  "Foster high-trust collaboration between service providers, domain experts, and growing enterprises.",
  "Build institutional partnerships with academic bodies, associations, and ecosystem organizations.",
  "Promote inclusive, transparent, not-for-profit Section 8 governance creating lasting economic resilience."
];

export const PATHWAY_PROFILES = {
  farmer: {
    label: "Farmer / FPO / Agro Enterprise",
    headline: "From Farm-Gate Aggregation to Export-Ready Corridor Access",
    steps: [
      { step: "01 · Assess", detail: "Baseline product quality, seasonal volume, and grading gaps with NK advisors." },
      { step: "02 · Standardize", detail: "Align packaging, traceability, and phytosanitary / GlobalG.A.P. readiness." },
      { step: "03 · Connect", detail: "Match with vetted cold-chain, processing, and EXIM compliance partners." },
      { step: "04 · Trade", detail: "Explore domestic B2B institutional buyers & GCC / EU horticulture corridors." }
    ],
    category: "Enterprise Membership"
  },
  msme: {
    label: "MSME / Manufacturer / Exporter",
    headline: "Scaling Regional Manufacturing Capacity into Global Supply Chains",
    steps: [
      { step: "01 · Benchmark", detail: "Evaluate HS-code demand, tariff advantages, and competitor positioning." },
      { step: "02 · Upgrade", detail: "Build export-grade digital catalogs, compliance readiness, and brand credibility." },
      { step: "03 · Partner", detail: "Access specialized freight, testing, legal, and trade intelligence support." },
      { step: "04 · Expand", detail: "Target priority trade corridors across Middle East, Europe, ASEAN, and Africa." }
    ],
    category: "Trade & Export Enquiry"
  },
  student: {
    label: "Student / Aspiring Intern",
    headline: "4-Month Applied Execution Cycle & Leadership Progression",
    steps: [
      { step: "01 · Apply", detail: "Select your primary track: Research, Business Dev, Trade, Tech, or Brand." },
      { step: "02 · Train", detail: "Month 1 structured onboarding onto live enterprise & foundation briefs." },
      { step: "03 · Lead", detail: "Contribute measurable deliverables and step up as an Intern Team Lead." },
      { step: "04 · Graduate", detail: "Showcase an authentic execution portfolio backed by Section 8 credentials." }
    ],
    category: "Internship Program (4-Month Cycle)"
  },
  partner: {
    label: "Service Provider / Institution",
    headline: "Co-Delivering Capabilities Across a National Not-for-Profit Grid",
    steps: [
      { step: "01 · Align", detail: "Define domain expertise—EXIM, compliance, tech, research, or academia." },
      { step: "02 · Integrate", detail: "Join Niryat Kranti's curated Partner or Institutional Collaborator roster." },
      { step: "03 · Co-Create", detail: "Launch joint clinics, student project cohorts, or enterprise engagements." },
      { step: "04 · Scale", detail: "Expand impact across Maharashtra clusters and national trade ecosystems." }
    ],
    category: "Partner / Service Provider"
  }
};

export const RESOURCE_BRIEFS = [
  {
    id: "brief-exim",
    category: "Trade & Export",
    tag: "Starter Framework Brief",
    title: "Export Readiness Diagnostic for First-Time Indian MSMEs",
    readTime: "6 min brief",
    summary:
      "A structured starter checklist covering IEC registration, HS-code mapping, Incoterms® clarity, sample dispatch discipline, and buyer due diligence before committing export capital.",
    highlights: [
      "Verify 8-digit ITC-HS classification and check target-country preferential tariff schedules (e.g., India-UAE CEPA, India-Australia ECTA).",
      "Prepare an export-ready digital dossier: specification sheets, MOQs, packaging tolerances, and lead-time SLAs.",
      "Establish ECGC / payment-term risk safeguards (LC vs advance vs DP) prior to commercial shipment."
    ]
  },
  {
    id: "brief-fpo",
    category: "Agro & FPOs",
    tag: "Sector Playbook",
    title: "Horticulture & FPO Value-Chain Aggregation Model (Nashik Focus)",
    readTime: "5 min brief",
    summary:
      "Framework for Farmer Producer Organizations transitioning from local mandi auctions to consistent B2B institutional supply and GCC export corridors.",
    highlights: [
      "Standardize post-harvest sorting, Brix/size grading, and pre-cooling protocols at cluster level.",
      "Maintain residue-test logs and batch traceability aligned with export pack-house norms.",
      "Bundle seasonal produce calendars across member growers for reliable buyer commitments."
    ]
  },
  {
    id: "brief-intern",
    category: "Programs & Talent",
    tag: "Curriculum Guide",
    title: "Inside the 4-Month Niryat Kranti Project Internship Blueprint",
    readTime: "4 min brief",
    summary:
      "How student cohorts move from exploratory research in Month 1 to enterprise deliverables and Intern Team Lead ownership by Month 4.",
    highlights: [
      "Weekly structured sprints paired with documented review checkpoints rather than passive shadowing.",
      "Cross-exposure across market research, partner coordination, digital execution, and trade analysis.",
      "Merit-based elevation to Intern Team Lead for standout communicators and coordinators."
    ]
  },
  {
    id: "brief-market",
    category: "Market Intelligence",
    tag: "Corridor Note",
    title: "Middle East & European Corridor Diversification for Mid-Sized Producers",
    readTime: "7 min brief",
    summary:
      "Comparative snapshot of logistics lead times, certification barriers, and category demand across Jebel Ali, Jeddah, Rotterdam, and Frankfurt.",
    highlights: [
      "GCC corridors reward rapid perishable replenishment (4–6 days maritime) and halal/GCC standardization.",
      "EU entry commands stricter ESG documentation, packaging recyclability, and MRL residue compliance.",
      "Dual-corridor strategy protects MSMEs against single-market seasonal volatility."
    ]
  },
  {
    id: "brief-digital",
    category: "Digital & Brand",
    tag: "Execution Checklist",
    title: "Building High-Trust B2B Digital Presence for Global Buyer Verification",
    readTime: "5 min brief",
    summary:
      "Why international procurement teams evaluate Indian suppliers online first—and the essential trust signals every manufacturer needs.",
    highlights: [
      "Display verified plant capacity, ISO/industry certifications, and clear product matrices prominently.",
      "Eliminate broken links or informal-only communication loops; offer structured RFQ/enquiry capture.",
      "Pair photography of real facilities and quality inspection rigs with concise technical spec downloads."
    ]
  },
  {
    id: "brief-inst",
    category: "Institutional",
    tag: "Governance Note",
    title: "Section 8 Not-for-Profit Collaborative Framework for Academic Partners",
    readTime: "4 min brief",
    summary:
      "How universities, training bodies, and regional associations co-design live credit-aligned industry engagement with Niryat Kranti Foundation.",
    highlights: [
      "Transparent Section 8 non-profit alignment (CIN U94990MR2026NPL479212 | Darpan MH/2026/1165187).",
      "Structured campus-to-enterprise project cohorts connecting students with real regional businesses.",
      "Shared regional trade literacy workshops bridging rural and urban knowledge divides."
    ]
  }
];
