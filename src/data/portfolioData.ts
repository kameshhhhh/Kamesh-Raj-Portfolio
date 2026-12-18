export interface CareerRole {
  region: string;
  company: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface SectorCount {
  count: string;
  label: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  shortDesc: string;
  detail: string;
  capabilities: string[];
  tools: string[];
  featuredOutcome: string;
}

export type ProjectCategory =
  | 'All'
  | 'Automotive & Luxury'
  | 'Health & Wellness'
  | 'Fashion & Lifestyle'
  | 'E-commerce & Retail'
  | 'Food & Hospitality'
  | 'Real Estate'
  | 'International Projects';

export interface ProjectCaseStudy {
  id: string;
  name: string;
  location: string;
  category: Exclude<ProjectCategory, 'All'>;
  secondaryCategories?: Exclude<ProjectCategory, 'All'>[];
  scope: string;
  layoutType: 'flagship' | 'editorial-split' | 'gallery' | 'compact';
  yearOrRole: string;
  headline: string;
  summary: string;
  strategy: string[];
  metrics: { label: string; value: string }[];
  images: string[];
  externalUrl?: string;
  platforms: string[];
}

export interface AchievementStat {
  id: string;
  numericTarget: number;
  prefix?: string;
  suffix: string;
  decimals?: number;
  label: string;
  brandContext: string;
  explanation: string;
}

export interface WebsiteShowcaseItem {
  id: string;
  brand: string;
  location: string;
  platform: string;
  category: string;
  url?: string;
  image: string;
  summary: string;
  highlights: string[];
}

export interface CampaignBlueprint {
  id: string;
  title: string;
  channel: string;
  objective: string;
  image: string;
  secondaryImages?: string[];
  description: string;
  mechanics: string[];
  commercialFocus: string;
}

export interface StudioMediaItem {
  id: string;
  title: string;
  brand: string;
  discipline: 'Reels & Short-Form Video' | 'Photography & Art Direction' | 'Graphic Design & Ad Creatives' | 'Brand Content';
  format: string;
  image: string;
  aspect: 'portrait' | 'landscape';
  caption: string;
  tools: string[];
}

export interface ReelVideoItem {
  id: string;
  title: string;
  subtitle: string;
  poster: string;
  videoSrc?: string;
  youtubeId?: string;
  previewMode?: 'autoplay' | 'poster';
  aspect: '9:16' | '16:9';
  viewsLabel?: string;
}

export interface ManagedReelsAccount {
  id: string;
  handle: string;
  brandName: string;
  location: string;
  sector: string;
  roleSummary: string;
  instagramUrl: string;
  websiteUrl: string;
  coverImage: string;
  highlights: string[];
  reels: ReelVideoItem[];
}

export const HERO_METRICS = [
  { value: '7+', label: 'Years Experience' },
  { value: 'AED 2M', label: 'Campaign Revenue' },
  { value: '280K+', label: 'Cagau IG Audience' },
  { value: '113K+', label: 'POF Motors IG Audience' },
  { value: '65%', label: 'Website Traffic Lift' },
];

export const CAREER_TIMELINE: CareerRole[] = [
  {
    region: 'Dubai, UAE',
    company: 'Pupil of Fate Motors',
    role: 'Marketing Specialist',
    period: '2022 – 2025',
    summary:
      'Led multi-channel marketing, showroom content production, luxury listings across Dubizzle & JamesEdition, and high-ROAS lead campaigns for one of Dubai’s premier exotic car dealerships.',
    highlights: [
      'Generated AED 2,000,000 revenue from the “Lease to Own” campaign on an AED 50,000 budget',
      'Scaled Instagram to 113K+ verified followers with 2.5M views on top-performing content',
      'Coordinated @hof_manufaktur partnership launches and supercar club collaborations',
    ],
  },
  {
    region: 'Sri Lanka',
    company: 'Porsche Showroom Sri Lanka',
    role: 'Social Media Marketing Manager',
    period: '2019 – 2022',
    summary:
      'Directed digital brand storytelling, social media ecosystems, and event marketing for Porsche in Sri Lanka across three years of showroom launches and owner community experiences.',
    highlights: [
      'Managed end-to-end social calendars, automotive photography, and launch campaigns',
      'Built cohesive luxury brand aesthetics aligned with global Porsche standards',
      'Drove showroom inquiries and exclusive automotive launch attendance',
    ],
  },
  {
    region: 'Sri Lanka',
    company: 'AIA Insurance Limited',
    role: 'Digital Marketing & Lead Generation Specialist',
    period: '2018 – 2019',
    summary:
      'Built and optimized performance acquisition funnels, search campaigns, and high-intent digital lead capture workflows in the regulated financial and insurance sector.',
    highlights: [
      'Executed Meta and Google Ads lead generation campaigns focused on cost-per-qualified-lead',
      'Structured conversion tracking and landing page optimization for policy inquiries',
    ],
  },
];

export const SECTOR_EXPERIENCE: SectorCount[] = [
  { count: '14+', label: 'Retail & E-commerce' },
  { count: '10+', label: 'Luxury & Lifestyle' },
  { count: '8+', label: 'Food & Beverage' },
  { count: '6+', label: 'Automotive Industry' },
  { count: '3+', label: 'Health & Wellness' },
  { count: '2+', label: 'Real Estate & Architecture' },
  { count: '1+', label: 'Travel & Hospitality' },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Digital Marketing Strategy',
    shortDesc: 'Full-funnel commercial roadmaps built around real revenue outcomes, market positioning, and audience growth.',
    detail:
      'Connecting brand narrative with measurable customer acquisition across Dubai, UK, and international luxury markets—from positioning and launch calendars to analytics instrumentation.',
    capabilities: [
      'Multi-Channel Campaign Architecture',
      'Go-To-Market & Luxury Launch Planning',
      'Competitor & Audience Intelligence',
      'Analytics & Conversion Attribution',
    ],
    tools: ['Google Analytics', 'Google Tag Manager', 'Microsoft Clarity', 'Notion'],
    featuredOutcome: '7+ years spanning automotive, fine jewelry, insurance, and hospitality',
  },
  {
    number: '02',
    title: 'Social Media Management',
    shortDesc: 'Editorial brand building, Reels velocity, luxury network engagement, and verified community growth.',
    detail:
      'Transforming Instagram, TikTok, Facebook, and LinkedIn profiles into high-trust digital flagship channels backed by strategic hashtags, DM lead conversion, and influencer collaborations.',
    capabilities: [
      'Instagram, TikTok, Facebook & LinkedIn Management',
      'Reels & Short-Form Viral Content Loops',
      'Influencer & HNW Network Collaborations',
      'DM Lead Handling & Community Management',
    ],
    tools: ['Instagram', 'TikTok', 'Meta Business Suite', 'LinkedIn'],
    featuredOutcome: '280K+ followers for Cagau & 113K+ verified followers for POF Motors',
  },
  {
    number: '03',
    title: 'Performance Marketing & Paid Advertising',
    shortDesc: 'Precision Meta, Google, LinkedIn, and TikTok campaigns engineered for qualified leads and ROAS.',
    detail:
      'Combining scroll-stopping creative hooks with tight audience segmentation, retargeting sequences, and Klaviyo email automation to turn modest ad budgets into substantial commercial returns.',
    capabilities: [
      'Meta Lead Generation & Carousel Campaigns',
      'Google Search, Display & YouTube Ads',
      'TikTok & LinkedIn Paid Acquisition',
      'Retargeting & Automated Email Funnels',
    ],
    tools: ['Meta Ads Manager', 'Google Ads', 'Klaviyo', 'Mailchimp'],
    featuredOutcome: 'AED 2M revenue generated from an AED 50K “Lease to Own” campaign',
  },
  {
    number: '04',
    title: 'Website Design & Development',
    shortDesc: 'Custom-crafted brand websites, luxury digital flagships, and speed-optimized landing experiences.',
    detail:
      'Designing and shipping responsive websites across custom builds, WordPress, Squarespace, and Wix—grounded in Figma prototyping, mobile UX, and conversion clarity.',
    capabilities: [
      'Custom Website Design & UI Architecture',
      'WordPress, Squarespace & Wix Builds',
      'Mobile-First & Speed Optimization',
      'Dubizzle & JamesEdition Luxury Listings',
    ],
    tools: ['Figma', 'WordPress', 'Squarespace', 'Wix'],
    featuredOutcome: '65% increase in website traffic through UX & search alignment',
  },
  {
    number: '05',
    title: 'E-commerce Development',
    shortDesc: 'High-converting Shopify and WooCommerce storefronts built for fine jewelry, bespoke watches, and lifestyle retail.',
    detail:
      'Structuring product collections, custom watch & jewelry navigation, checkout optimization, and retention flows that increase average order value and online sales.',
    capabilities: [
      'Shopify Custom Storefront Design',
      'WooCommerce Architecture & Setup',
      'Collection Merchandising & Product Pages',
      'Post-Purchase Retention & Klaviyo Flows',
    ],
    tools: ['Shopify', 'WooCommerce', 'Klaviyo', 'Google Analytics'],
    featuredOutcome: '40% growth in online sales across e-commerce initiatives',
  },
  {
    number: '06',
    title: 'SEO & Search Marketing',
    shortDesc: 'On-page architecture, technical crawl health, keyword intent mapping, and sustainable organic discovery.',
    detail:
      'Pairing technical search console hygiene with high-intent keyword targeting and content optimization so luxury and service brands capture demand without relying solely on paid spend.',
    capabilities: [
      'On-Page & Technical SEO Optimization',
      'Off-Page Authority & Discovery Strategy',
      'Keyword Intent Research & Mapping',
      'Search Console & Trends Performance Tracking',
    ],
    tools: ['Google Search Console', 'Google Keyword Planner', 'Google Trends', 'GTM'],
    featuredOutcome: '65% sustained uplift in qualified website traffic',
  },
  {
    number: '07',
    title: 'Content Creation & Creative Production',
    shortDesc: 'Showroom photography, Reels video editing, graphic systems, and luxury visual storytelling.',
    detail:
      'Hands-on creative execution across Adobe Photoshop, Illustrator, CapCut, Canva, and Animaker—producing high-engagement automotive reels, fine jewelry visuals, and ad creatives.',
    capabilities: [
      'Automotive & Luxury Product Photography',
      'Reels & Short-Form Video Editing',
      'Social Media & Paid Ad Graphic Design',
      'Event Coverage & Launch Visuals',
    ],
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'CapCut', 'Canva', 'Animaker'],
    featuredOutcome: '2.5M views on top Reel with multiple posts exceeding 400K+ views',
  },
  {
    number: '08',
    title: 'Lead Generation & Conversion Optimisation',
    shortDesc: 'End-to-end funnel architecture connecting Meta Lead Forms, landing pages, heatmaps, and automated nurturing.',
    detail:
      'Auditing user behavior with Microsoft Clarity, tightening multi-step lead forms, and wiring instant Klaviyo triggers so every click has a frictionless path to revenue.',
    capabilities: [
      'Multi-Step Meta Lead Form Optimization',
      'Landing Page CRO & Heatmap Analysis',
      'Automated Klaviyo Email Sequences',
      'Sales Funnel Diagnostics & Testing',
    ],
    tools: ['Microsoft Clarity', 'Meta Lead Forms', 'Klaviyo', 'Google Tag Manager'],
    featuredOutcome: '40x revenue-to-spend return on targeted automotive lead campaign',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Automotive & Luxury',
  'Fashion & Lifestyle',
  'E-commerce & Retail',
  'Health & Wellness',
  'Food & Hospitality',
  'Real Estate',
  'International Projects',
];

export const CASE_STUDIES: ProjectCaseStudy[] = [
  {
    id: 'pupil-of-fate',
    name: 'Pupil of Fate Motors',
    location: 'Dubai, UAE',
    category: 'Automotive & Luxury',
    scope: 'Full-Time Marketing Specialist · SMM, Paid Ads, Website & Luxury Listings',
    layoutType: 'flagship',
    yearOrRole: '2022 – 2025',
    headline: 'Scaling Dubai’s exotic showroom presence to 113K+ verified followers & AED 2M campaign revenue',
    summary:
      'Directed digital strategy, showroom content production, Meta lead generation, and website development for Pupil of Fate Motors—transforming rare hypercar inventory and “Lease to Own” services into measurable high-ticket sales.',
    strategy: [
      'Launched and scaled the “Lease to Own” Meta & digital campaign, generating AED 2,000,000 in revenue from an AED 50,000 budget.',
      'Produced crisp showroom photography and high-retention Reels featuring hypercars and exclusive @hof_manufaktur builds.',
      'Secured Instagram verification badge, managed Dubizzle & JamesEdition luxury listings, and collaborated with supercar clubs and influencers.',
    ],
    metrics: [
      { label: 'Verified IG Followers', value: '113K+' },
      { label: 'Top Reel Views', value: '2.5M' },
      { label: 'Campaign Revenue', value: 'AED 2M' },
      { label: 'Campaign Budget', value: 'AED 50K' },
    ],
    images: [
      '/assets/portfolio/live/pupil-of-fate.jpg',
      '/assets/portfolio/smm-pof-profile.jpg',
      '/assets/portfolio/smm-pof-grid.jpg',
    ],
    externalUrl: 'https://trading.pupiloffate.ae',
    platforms: ['Instagram', 'Meta Ads', 'Website Dev', 'Dubizzle & JamesEdition'],
  },
  {
    id: 'cagau',
    name: 'Cagau',
    location: 'Gold & Diamond Park, Dubai',
    category: 'Automotive & Luxury',
    secondaryCategories: ['Fashion & Lifestyle', 'E-commerce & Retail'],
    scope: 'Social Media Management & Shopify E-commerce',
    layoutType: 'editorial-split',
    yearOrRole: 'Dubai Luxury Watch & Jewellery',
    headline: 'Growing bespoke timepiece authority to 280K+ followers and global collector demand',
    summary:
      'Elevated Cagau’s digital presence across Instagram and Shopify for bespoke customized Rolex, Audemars Piguet, and Cartier timepieces—combining high-velocity Reels with HNW influencer engagement.',
    strategy: [
      'Grew Instagram audience to 280K+ followers through high-engagement bespoke watch transformation Reels (10K–112K+ views consistently).',
      'Deployed targeted Meta Ads across the UAE to capture high-value watch and jewelry buyers.',
      'Structured Shopify e-commerce collections and professional DM lead management for bespoke inquiries.',
    ],
    metrics: [
      { label: 'Instagram Followers', value: '280K+' },
      { label: 'Reels Reach', value: '10K–112K+' },
      { label: 'Total Posts Managed', value: '2,947' },
    ],
    images: [
      '/assets/portfolio/live/cagau.jpg',
      '/assets/portfolio/smm-cagau-profile.jpg',
      '/assets/portfolio/smm-cagau-grid.jpg',
    ],
    externalUrl: 'https://cagau.com',
    platforms: ['Instagram', 'Shopify', 'Meta Ads', 'Community DM Sales'],
  },
  {
    id: 'porsche-sri-lanka',
    name: 'Porsche Sri Lanka',
    location: 'Colombo, Sri Lanka',
    category: 'Automotive & Luxury',
    secondaryCategories: ['International Projects'],
    scope: 'Social Media Marketing Manager (2019 – 2022)',
    layoutType: 'editorial-split',
    yearOrRole: '2019 – 2022',
    headline: 'Three years stewarding the official showroom digital presence for Porsche in Sri Lanka',
    summary:
      'Managed end-to-end social media strategy, showroom launch campaigns, and automotive visual storytelling for Porsche Showroom Sri Lanka—connecting heritage performance engineering with regional collectors.',
    strategy: [
      'Directed multi-year social content calendars aligned with global Porsche brand guidelines.',
      'Marketed exclusive vehicle unveils, showroom events, and owner community drives.',
      'Coordinated visual production and audience growth across key luxury automotive segments.',
    ],
    metrics: [
      { label: 'Tenure', value: '3 Years' },
      { label: 'Market', value: 'Sri Lanka' },
      { label: 'Role', value: 'SMM Manager' },
    ],
    images: ['/assets/portfolio/live/porsche-sri-lanka.jpg'],
    externalUrl: 'https://www.porsche.com/countries/lk/',
    platforms: ['Social Media Strategy', 'Event Marketing', 'Automotive Content'],
  },
  {
    id: 'sweme',
    name: 'Sweme Fine Jewelry',
    location: 'Dubai, UAE',
    category: 'E-commerce & Retail',
    secondaryCategories: ['Fashion & Lifestyle'],
    scope: 'Shopify Website Development & Meta Paid Ads',
    layoutType: 'gallery',
    yearOrRole: 'Fine Jewelry E-commerce',
    headline: 'Minimalist fine jewelry storefront paired with multi-placement Meta Carousel conversion ads',
    summary:
      'Built an editorial Shopify storefront and ran full-funnel Meta Website Visit & Carousel ad campaigns across Instagram Feed, Explore, Reels, and Facebook Marketplace.',
    strategy: [
      'Designed an atmospheric luxury jewelry Shopify storefront highlighting fine craftsmanship.',
      'Executed Advantage+ creative Meta Ads testing carousel formats and editorial Reels placements.',
    ],
    metrics: [
      { label: 'Platform', value: 'Shopify' },
      { label: 'Ad Format', value: 'Carousel & Reels' },
    ],
    images: ['/assets/portfolio/live/sweme.jpg', '/assets/portfolio/ads-meta-sweme-carousel.jpg'],
    externalUrl: 'https://sweme.com',
    platforms: ['Shopify', 'Meta Ads', 'Instagram Reels'],
  },
  {
    id: 'lazurde',
    name: 'Lazurde',
    location: 'Egypt & MENA',
    category: 'Fashion & Lifestyle',
    secondaryCategories: ['E-commerce & Retail', 'International Projects'],
    scope: 'Social Media & Website Management',
    layoutType: 'gallery',
    yearOrRole: 'Regional Jewelry Brand',
    headline: 'Multi-collection jewelry e-commerce merchandising & regional social management',
    summary:
      'Managed website merchandising and social media campaigns for Lazurde (Egypt), showcasing Gold Jewelry, Diamond Jewelry, Miss L’, and Instyle collections.',
    strategy: [
      'Maintained structured collection landing pages with seasonal promotional offers.',
      'Aligned social media storytelling with key retail drops and regional jewelry campaigns.',
    ],
    metrics: [
      { label: 'Region', value: 'Egypt & MENA' },
      { label: 'Scope', value: 'SMM & Web' },
    ],
    images: ['/assets/portfolio/live/lazurde.jpg', '/assets/portfolio/web-lazurde.jpg'],
    externalUrl: 'https://www.lazurde.com',
    platforms: ['E-commerce Management', 'Social Media'],
  },
  {
    id: 'dubai-jewelry-fashion-week',
    name: 'Dubai Jewelry Fashion Week',
    location: 'Armani Hotel, Dubai',
    category: 'Fashion & Lifestyle',
    scope: 'Website Development & Event Marketing',
    layoutType: 'gallery',
    yearOrRole: 'Luxury Event Flagship',
    headline: 'Event website & digital ticketing experience for Armani Hotel luxury showcase',
    summary:
      'Developed the official Dubai Jewelry Fashion Week web presence for the Armani Hotel Dubai edition—supporting guest registration, event agenda navigation, venue details, and VIP ticket acquisition.',
    strategy: [
      'Crafted an upscale editorial event landing architecture tailored for international jewelry houses and VIP attendees.',
      'Streamlined Guest, Agenda, Venue, and Get Ticket conversion paths.',
    ],
    metrics: [
      { label: 'Venue', value: 'Armani Hotel' },
      { label: 'Deliverable', value: 'Event Web' },
    ],
    images: ['/assets/portfolio/web-djfw.jpg'],
    externalUrl: 'https://goldenwingsawards.org',
    platforms: ['Website Development', 'Event Marketing'],
  },
  {
    id: 'andy-ramage',
    name: 'Andy Ramage',
    location: 'United Kingdom',
    category: 'International Projects',
    scope: 'Website Development',
    layoutType: 'gallery',
    yearOrRole: 'UK High-Performance Coach & Author',
    headline: 'Authority personal brand & course hub for UK performance coach Andy Ramage',
    summary:
      'Designed and developed a clean, conversion-driven personal brand website featuring courses, retreats, podcast, books, documentary, and member login infrastructure.',
    strategy: [
      'Structured high-contrast editorial typography to communicate authority for coaching and corporate leadership audiences.',
      'Integrated course pathways, media showcases, and inquiry funnels.',
    ],
    metrics: [
      { label: 'Market', value: 'United Kingdom' },
      { label: 'Deliverable', value: 'Website Dev' },
    ],
    images: ['/assets/portfolio/live/andy-ramage.jpg', '/assets/portfolio/web-andy-ramage.jpg'],
    externalUrl: 'https://andyramage.com',
    platforms: ['Website Development', 'Member Portal'],
  },
  {
    id: 'the-birth-nurse',
    name: 'The Birth Nurse',
    location: 'United Kingdom & Global',
    category: 'International Projects',
    secondaryCategories: ['Health & Wellness'],
    scope: 'Web Development, Meta Ads & Google Ads',
    layoutType: 'gallery',
    yearOrRole: 'Maternal Wellness & Education',
    headline: 'Full-stack acquisition combining custom web presence with Meta and Google Search Ads',
    summary:
      'Built the digital foundation and dual paid acquisition engine (Meta Ads + Google Ads) for maternal wellness and birth education brand The Birth Nurse.',
    strategy: [
      'Launched responsive educational and workshop-booking web pages.',
      'Paired high-intent Google Search capture with targeted Meta awareness and lead campaigns.',
    ],
    metrics: [
      { label: 'Market', value: 'UK & Global' },
      { label: 'Channels', value: 'Web · Meta · Google' },
    ],
    images: ['/assets/portfolio/live/the-birth-nurse.jpg'],
    externalUrl: 'https://mandyirby.com',
    platforms: ['Web Development', 'Meta Ads', 'Google Ads'],
  },
  {
    id: 'cosmic-doctor',
    name: 'Cosmic Doctor',
    location: 'Dubai, UAE',
    category: 'Health & Wellness',
    scope: 'Social Media Ads & Website Development',
    layoutType: 'gallery',
    yearOrRole: 'Dubai Wellness & Supplements',
    headline: 'Digital brand platform and targeted social advertising in Dubai’s wellness sector',
    summary:
      'Designed and built the brand website alongside targeted social media advertising campaigns engineered to grow supplement sales and wellness clients across Dubai.',
    strategy: [
      'Created cohesive visual branding across Shopify web experiences and paid social creatives.',
      'Optimized audience targeting for natural wellness supplements and consultations.',
    ],
    metrics: [
      { label: 'Location', value: 'Dubai, UAE' },
      { label: 'Scope', value: 'Paid Ads & Web' },
    ],
    images: ['/assets/portfolio/live/cosmic-doctor.jpg'],
    externalUrl: 'https://cosmicdoctor.com',
    platforms: ['Website Development', 'Social Media Ads'],
  },
  {
    id: 'e2-hydration',
    name: 'E2 Hydration',
    location: 'Dubai, UAE',
    category: 'Health & Wellness',
    secondaryCategories: ['E-commerce & Retail'],
    scope: 'Website Development',
    layoutType: 'gallery',
    yearOrRole: 'Electro Elixir UAE',
    headline: 'Product-focused digital storefront engineered for clarity, speed, and retail conversion',
    summary:
      'Developed the E2 Hydration (Electro Elixir) website in Dubai with mobile-first performance, clean product storytelling, and direct Shopify checkout pathways.',
    strategy: [
      'Streamlined flavor selection, supplement science education, and mobile checkout UX.',
      'Applied technical speed optimization and SEO foundations.',
    ],
    metrics: [
      { label: 'Location', value: 'Dubai, UAE' },
      { label: 'Scope', value: 'Website Dev' },
    ],
    images: ['/assets/portfolio/live/e2-hydration.jpg'],
    externalUrl: 'https://e2hydration.com',
    platforms: ['Website Development', 'E-commerce UX'],
  },
  {
    id: 'marshall-luxury-car-rental',
    name: 'Marshall Luxury Car Rental',
    location: 'Dubai, UAE',
    category: 'Automotive & Luxury',
    scope: 'Website Development',
    layoutType: 'gallery',
    yearOrRole: 'Exotic Fleet Showcase',
    headline: 'Luxury fleet digital showroom designed for Dubai’s high-end automotive rental market',
    summary:
      'Developed a bespoke website showcasing supercars and luxury chauffeur vehicles with multi-currency pricing and direct booking inquiry flows tailored to Dubai travelers and residents.',
    strategy: [
      'Highlighted fleet visuals with instant booking inquiry paths.',
      'Built responsive vehicle galleries with AED/USD/EUR selectors optimized for mobile travelers.',
    ],
    metrics: [
      { label: 'Sector', value: 'Luxury Mobility' },
      { label: 'Location', value: 'Dubai, UAE' },
    ],
    images: ['/assets/portfolio/live/marshall-luxury-car-rental.jpg'],
    externalUrl: 'https://marsel-luxurycarrental.com',
    platforms: ['Website Development', 'Booking UX'],
  },
  {
    id: 'caviar-house-prunier',
    name: 'Caviar House & Prunier',
    location: 'Dubai, UAE',
    category: 'Food & Hospitality',
    secondaryCategories: ['E-commerce & Retail'],
    scope: 'Website Development & Social Media Management',
    layoutType: 'gallery',
    yearOrRole: 'Haute Gastronomy',
    headline: 'Refined digital flagship and social storytelling for luxury caviar and seafood',
    summary:
      'Combined website development and curated social media management for Caviar House & Prunier in Dubai, preserving heritage luxury positioning online.',
    strategy: [
      'Crafted an elevated online browsing experience reflecting haute gastronomy.',
      'Curated social editorial visuals aimed at luxury hospitality clientele.',
    ],
    metrics: [
      { label: 'Sector', value: 'Fine Dining & Retail' },
      { label: 'Scope', value: 'Web & SMM' },
    ],
    images: ['/assets/portfolio/live/caviar-house-prunier.jpg'],
    externalUrl: 'https://www.caviarhouse-prunier.com',
    platforms: ['Website Development', 'Social Media Management'],
  },
  {
    id: 'ana-restaurant',
    name: 'ANA Restaurant',
    location: 'The Dubai Mall, Dubai',
    category: 'Food & Hospitality',
    scope: 'Social Media Management & Paid Ads',
    layoutType: 'gallery',
    yearOrRole: 'Contemporary Emirati Dining',
    headline: 'Social storytelling and hyper-local paid campaigns driving table reservations',
    summary:
      'Managed social media content calendars and geo-targeted paid advertising for ANA Restaurant in Dubai Mall to boost dining footfall and reservation volume.',
    strategy: [
      'Produced appetizing social media visuals and seasonal dining highlights.',
      'Executed local Meta ad targeting focused on Dubai diners and tourists.',
    ],
    metrics: [
      { label: 'Location', value: 'Dubai Mall, UAE' },
      { label: 'Scope', value: 'SMM & Paid Ads' },
    ],
    images: ['/assets/portfolio/live/ana-restaurant.jpg'],
    externalUrl: 'https://www.anarestaurant.ae',
    platforms: ['Social Media Management', 'Meta Paid Ads'],
  },
  {
    id: 'lex-estates',
    name: 'Lex Estates',
    location: 'Dubai, UAE',
    category: 'Real Estate',
    scope: 'Social Media Management, Paid Ads & Web Development',
    layoutType: 'gallery',
    yearOrRole: 'Dubai Property Advisory',
    headline: 'Full-funnel property marketing across web, social authority, and qualified buyer ads',
    summary:
      'Delivered integrated website development, social media management, and paid lead generation for Lex Estates in Dubai’s competitive real estate market.',
    strategy: [
      'Built clean property search and featured listing architecture with direct investor lead capture.',
      'Managed targeted Meta real estate lead campaigns and social authority content.',
    ],
    metrics: [
      { label: 'Sector', value: 'Dubai Real Estate' },
      { label: 'Scope', value: 'Web · SMM · Ads' },
    ],
    images: ['/assets/portfolio/live/lex-estates.jpg'],
    externalUrl: 'https://lexestates.ae',
    platforms: ['Website Development', 'Paid Ads', 'Social Media'],
  },
];

export const ACHIEVEMENTS: AchievementStat[] = [
  {
    id: 'cagau-followers',
    numericTarget: 280,
    suffix: 'K+',
    label: 'Instagram Followers',
    brandContext: 'Cagau · Gold & Diamond Park, Dubai',
    explanation:
      'Scaled Cagau’s Instagram presence through bespoke watch Reels (10K–112K+ views), strategic hashtags, HNW network engagement, and targeted UAE ads.',
  },
  {
    id: 'pof-followers',
    numericTarget: 113,
    suffix: 'K+',
    label: 'Verified Instagram Followers',
    brandContext: 'Pupil of Fate Motors · Dubai',
    explanation:
      'Built a verified luxury automotive community from showroom visuals, @hof_manufaktur launch coverage, and supercar club collaborations.',
  },
  {
    id: 'pof-top-views',
    numericTarget: 2.5,
    suffix: 'M',
    decimals: 1,
    label: 'Views on Top-Performing Reel',
    brandContext: 'Pupil of Fate Motors · Viral Content',
    explanation:
      'Achieved 2.5M views on the top-performing post alongside multiple automotive Reels surpassing 400K+ organic views.',
  },
  {
    id: 'lease-to-own-revenue',
    numericTarget: 2,
    prefix: 'AED ',
    suffix: 'M',
    label: 'Revenue from AED 50K Budget',
    brandContext: 'Pupil of Fate Motors · “Lease to Own” Campaign',
    explanation:
      'Generated AED 2,000,000 in closed campaign revenue from a disciplined AED 50,000 ad spend via high-intent lead generation funnels.',
  },
  {
    id: 'traffic-lift',
    numericTarget: 65,
    suffix: '%',
    label: 'Increase in Website Traffic',
    brandContext: 'Multi-Channel SEO & Paid Search',
    explanation:
      'Delivered measurable organic and paid traffic growth by aligning technical SEO, Google Search Ads, and conversion-ready landing pages.',
  },
  {
    id: 'sales-growth',
    numericTarget: 40,
    suffix: '%',
    label: 'Growth in Online Sales',
    brandContext: 'E-commerce & Klaviyo Automation',
    explanation:
      'Accelerated online revenue across Shopify & WooCommerce builds through CRO, Meta retargeting carousels, and automated email sequences.',
  },
];

export const WEBSITE_SHOWCASE: WebsiteShowcaseItem[] = [
  {
    id: 'web-pof',
    brand: 'Pupil of Fate Motors',
    location: 'Dubai, UAE',
    platform: 'Custom Automotive Showroom',
    category: 'Exotic Car Trading',
    url: 'https://trading.pupiloffate.ae',
    image: '/assets/portfolio/live/pupil-of-fate.jpg',
    summary:
      'Luxury exotic car inventory showroom featuring Make/Model/Price search filtering and direct WhatsApp sales conversion.',
    highlights: ['Live Inventory Search UX', 'Showroom Brand Authority', 'Direct Buyer Lead Flows'],
  },
  {
    id: 'web-cagau',
    brand: 'Cagau',
    location: 'Dubai, UAE',
    platform: 'Shopify · E-commerce',
    category: 'Bespoke Watches & Jewellery',
    url: 'https://cagau.com',
    image: '/assets/portfolio/live/cagau.jpg',
    summary:
      'Collection-led luxury e-commerce architecture showcasing bespoke Rolex, Audemars Piguet, and Cartier timepieces.',
    highlights: ['Custom Watch Collection Filtering', 'Mobile-First Luxury Merchandising', 'Inquiry & Direct Sale Flows'],
  },
  {
    id: 'web-sweme',
    brand: 'Sweme Fine Jewelry',
    location: 'Dubai, UAE',
    platform: 'Shopify · E-commerce',
    category: 'Fine Jewelry Storefront',
    url: 'https://sweme.com',
    image: '/assets/portfolio/live/sweme.jpg',
    summary:
      'High-contrast editorial fine jewelry Shopify flagship designed to pair seamlessly with Instagram Reels & Carousel ads.',
    highlights: ['Editorial Hero Storytelling', 'Collection & Product Conversion UX', 'Meta Pixel & Conversion Tracking'],
  },
  {
    id: 'web-e2',
    brand: 'E2 Hydration',
    location: 'Dubai, UAE',
    platform: 'Shopify · E-commerce',
    category: 'Health & Hydration',
    url: 'https://e2hydration.com',
    image: '/assets/portfolio/live/e2-hydration.jpg',
    summary:
      'Clean D2C electrolyte supplement storefront crafted for rapid mobile conversion and regional UAE climate positioning.',
    highlights: ['Product Launch Architecture', 'Mobile-First D2C UX', 'Speed & SEO Optimized'],
  },
  {
    id: 'web-cosmic',
    brand: 'Cosmic Doctor',
    location: 'Dubai, UAE',
    platform: 'Shopify · Wellness',
    category: 'Doctor-Formulated Supplements',
    url: 'https://cosmicdoctor.com',
    image: '/assets/portfolio/live/cosmic-doctor.jpg',
    summary:
      'Doctor-formulated wellness and herbal supplement e-commerce flagship backed by targeted social media acquisition.',
    highlights: ['Supplement Merchandising', 'Subscription & Cart UX', 'Paid Social Alignment'],
  },
  {
    id: 'web-marsel',
    brand: 'Marshall Luxury Car Rental',
    location: 'Dubai, UAE',
    platform: 'Custom Mobility Web',
    category: 'Luxury Car Rental',
    url: 'https://marsel-luxurycarrental.com',
    image: '/assets/portfolio/live/marshall-luxury-car-rental.jpg',
    summary:
      'Dark-mode luxury vehicle rental booking platform with multi-currency switching (AED, USD, EUR) and fleet categories.',
    highlights: ['Multi-Currency Booking UX', 'Fleet Showcase Galleries', 'Instant Rental Inquiry'],
  },
  {
    id: 'web-lex',
    brand: 'Lex Estates',
    location: 'Dubai, UAE',
    platform: 'Custom Real Estate Web',
    category: 'Dubai Real Estate',
    url: 'https://lexestates.ae',
    image: '/assets/portfolio/live/lex-estates.jpg',
    summary:
      'Dubai property advisory website featuring advanced city, property-type, and status filtering for international investors.',
    highlights: ['Property Search Filtering', 'Investor Lead Capture', 'Featured Listings Architecture'],
  },
  {
    id: 'web-ana',
    brand: 'ANA Restaurant',
    location: 'The Dubai Mall, UAE',
    platform: 'Hospitality Web',
    category: 'Contemporary Dining',
    url: 'https://www.anarestaurant.ae',
    image: '/assets/portfolio/live/ana-restaurant.jpg',
    summary:
      'Contemporary Emirati dining web experience showcasing menus, Dubai Mall & Dalma Mall locations, and direct table reservations.',
    highlights: ['Table Reservation Conversion', 'Menu & Location Experience', 'Hospitality Visual Direction'],
  },
  {
    id: 'web-caviar',
    brand: 'Caviar House & Prunier',
    location: 'Dubai & International',
    platform: 'Luxury Retail Web',
    category: 'Haute Gastronomy',
    url: 'https://www.caviarhouse-prunier.com',
    image: '/assets/portfolio/live/caviar-house-prunier.jpg',
    summary:
      'International luxury gastronomy flagship delivering heritage caviar and smoked seafood positioning.',
    highlights: ['Regional Store Routing', 'Heritage Luxury Visuals', 'Catalog Experience'],
  },
  {
    id: 'web-andy',
    brand: 'Andy Ramage',
    location: 'United Kingdom',
    platform: 'Custom Web · Membership',
    category: 'Coaching & Personal Brand',
    url: 'https://andyramage.com',
    image: '/assets/portfolio/live/andy-ramage.jpg',
    summary:
      'High-performance leadership website integrating coaching pathways, retreats, documentary, and challenge signups.',
    highlights: ['Bold Typographic Authority', 'Course & Retreat Funnels', 'Responsive Multi-Page Build'],
  },
  {
    id: 'web-birthnurse',
    brand: 'The Birth Nurse',
    location: 'United Kingdom & Global',
    platform: 'WordPress · Education',
    category: 'Maternal Wellness',
    url: 'https://mandyirby.com',
    image: '/assets/portfolio/live/the-birth-nurse.jpg',
    summary:
      'Educational training and community hub paired with Meta and Google Search acquisition campaigns.',
    highlights: ['Workshop & Training Funnels', 'Course Community Navigation', 'Search & Meta Tracking'],
  },
  {
    id: 'web-lazurde',
    brand: 'Lazurde',
    location: 'Egypt & MENA',
    platform: 'E-commerce Management',
    category: 'Diamond & Gold Jewellery',
    url: 'https://www.lazurde.com',
    image: '/assets/portfolio/live/lazurde.jpg',
    summary:
      'Multi-category e-commerce storefront structuring Gold, Diamond, Miss L’, and Instyle collections for MENA shoppers.',
    highlights: ['Promotional Banner Architecture', 'Category Shop Flows', 'Seasonal Campaign Updates'],
  },
  {
    id: 'web-djfw',
    brand: 'Dubai Jewelry Fashion Week',
    location: 'Armani Hotel, Dubai',
    platform: 'Custom Event Website',
    category: 'Luxury Fashion Event',
    url: 'https://goldenwingsawards.org',
    image: '/assets/portfolio/web-djfw.jpg',
    summary:
      'Atmospheric event platform built for Armani Hotel Dubai showcasing guest lists, agenda, venue, and ticket registration.',
    highlights: ['VIP Ticketing CTA Flow', 'Agenda & Venue Modules', 'Armani Hotel Edition Branding'],
  },
  {
    id: 'web-yuna',
    brand: 'Yuna Marketing',
    location: 'Dubai, UAE',
    platform: 'Squarespace · Agency',
    category: 'Performance Marketing Agency',
    url: 'https://yunamarketing.ae',
    image: '/assets/portfolio/live/yuna-marketing.jpg',
    summary:
      'Sleek agency digital presence highlighting performance marketing, creative strategy, and e-commerce innovation.',
    highlights: ['High-Contrast Agency Layout', 'Service & Blog Publishing', 'Lead Capture CTAs'],
  },
  {
    id: 'web-cbs',
    brand: 'Coach Business School',
    location: 'United Kingdom',
    platform: 'WordPress · EdTech',
    category: 'Accredited Coaching Academy',
    image: '/assets/portfolio/web-coach-business-school.jpg',
    summary:
      'Conversion-oriented training academy platform featuring course navigation, community proof, FAQs, and members login.',
    highlights: ['Structured Course Architecture', 'Trust & Accreditation Framing', 'Members Portal Integration'],
  },
  {
    id: 'web-missgun',
    brand: 'Miss.Gun.Art',
    location: 'International',
    platform: 'Custom Editorial Portfolio',
    category: 'Art & Visionary Portfolio',
    url: 'https://missgun.com',
    image: '/assets/portfolio/web-miss-gun-art.jpg',
    summary:
      'Avant-garde minimalist artist monograph pairing negative space with clean project and event archives.',
    highlights: ['Gallery-Grade Negative Space', 'Editorial Biography Layout', 'Event & Project Showcase'],
  },
];

export const PERFORMANCE_BLUEPRINTS: CampaignBlueprint[] = [
  {
    id: 'meta-lead-gen',
    title: 'Meta Lead Generation Ads',
    channel: 'Facebook & Instagram Advantage+ Placements',
    objective: 'High-Intent Lead Acquisition',
    image: '/assets/portfolio/ads-meta-lead-gen.jpg',
    description:
      'Multi-placement creative testing across Facebook Video Feeds, Instagram Explore, Marketplace, Reels, and Profile Feeds—combining problem-agitation hooks with direct lead capture.',
    mechanics: [
      'Placement-tailored 9:16 Reels and 4:5 feed creatives',
      'Direct problem-solution copywriting for high CTR',
      'Continuous creative iteration inside Meta Ads Manager',
    ],
    commercialFocus: 'Proven framework behind AED 2M revenue on AED 50K automotive ad spend.',
  },
  {
    id: 'sweme-carousel',
    title: 'E-commerce Carousel & Traffic Ads',
    channel: 'Instagram & Facebook Feeds / Reels',
    objective: 'Website Visits & Product Purchases',
    image: '/assets/portfolio/ads-meta-sweme-carousel.jpg',
    description:
      'Product-led carousel and Reels retargeting built for Sweme Fine Jewelry—bridging luxury visual storytelling directly to Shopify product collections.',
    mechanics: [
      'Multi-card carousel showcasing fine jewelry silhouettes',
      'Dynamic retargeting for site visitors and engagers',
      'Unified UTM + Google Tag Manager conversion attribution',
    ],
    commercialFocus: 'Supports sustained 40% growth in e-commerce online sales.',
  },
  {
    id: 'meta-lead-forms',
    title: 'Frictionless Multi-Step Lead Forms',
    channel: 'Native Meta Instant Forms',
    objective: 'Lead Qualification & Cost Control',
    image: '/assets/portfolio/ads-lead-form-1.jpg',
    secondaryImages: [
      '/assets/portfolio/ads-lead-form-1.jpg',
      '/assets/portfolio/ads-lead-form-2.jpg',
      '/assets/portfolio/ads-lead-form-3.jpg',
      '/assets/portfolio/ads-lead-form-4.jpg',
    ],
    description:
      'Structured 4-stage Meta Instant Forms with qualifying service requirement questions, pre-filled contact verification, privacy consent, and branded post-submit handoff.',
    mechanics: [
      'Qualifying requirement checkboxes filter out low-intent clicks',
      'Auto-populated contact fields maximize mobile completion rate',
      'Direct website handoff CTA upon form submission',
    ],
    commercialFocus: 'Reduces sales team friction while capturing verified buyer details.',
  },
  {
    id: 'klaviyo-automation',
    title: 'Automated Meta Leads + Klaviyo Funnels',
    channel: 'Klaviyo Lifecycle & Email Automation',
    objective: 'Instant Lead Nurturing & Conversion',
    image: '/assets/portfolio/ads-klaviyo-funnel.jpg',
    description:
      'Real-time webhook & Klaviyo flow triggered the moment a prospect submits a Meta Lead Ad—delivering Day-0 branded follow-ups, SMS alerts, and segmented nurture sequences.',
    mechanics: [
      'Trigger: “When someone Filled Out Lead Ad” real-time sync',
      'Automated Day-0 welcome email & profile property tagging',
      'Conditional timing delays and list segmentation for sales follow-up',
    ],
    commercialFocus: 'Closes the gap between ad click and booked consultation or checkout.',
  },
];

export const STUDIO_GALLERY: StudioMediaItem[] = [
  {
    id: 'studio-pof-grid',
    title: 'Hypercar Showroom Reels Grid',
    brand: 'Pupil of Fate Motors',
    discipline: 'Reels & Short-Form Video',
    format: '9:16 Vertical Video Series · 2.5M Peak Views',
    image: '/assets/portfolio/smm-pof-grid.jpg',
    aspect: 'portrait',
    caption:
      'Showroom cinematography and kinetic CapCut edits featuring Pagani, Ferrari, Mercedes-AMG, and Lamborghini arrivals—peaking at 2.5M views with multiple 400K+ posts.',
    tools: ['CapCut', 'Showroom Videography', 'Instagram Reels'],
  },
  {
    id: 'studio-cagau-grid',
    title: 'Bespoke Timepiece Visual Feed',
    brand: 'Cagau Dubai',
    discipline: 'Photography & Art Direction',
    format: 'Macro Wrist-Roll & Bespoke Craft Reels',
    image: '/assets/portfolio/smm-cagau-grid.jpg',
    aspect: 'portrait',
    caption:
      'High-detail macro watch photography and crisp short-form transformations driving 10K–112K+ organic views per reel across custom Cartier, AP, and Rolex pieces.',
    tools: ['Adobe Photoshop', 'CapCut', 'Macro Watch Visuals'],
  },
  {
    id: 'studio-sweme-editorial',
    title: 'Sweme Fine Jewelry Campaign Visuals',
    brand: 'Sweme Jewelry',
    discipline: 'Brand Content',
    format: 'Editorial Hero & Multi-Placement Ad Suite',
    image: '/assets/portfolio/web-sweme.jpg',
    aspect: 'landscape',
    caption:
      'Moody reflection art direction and luxury typography translated seamlessly across Shopify hero banners and Meta carousel placements.',
    tools: ['Adobe Photoshop', 'Illustrator', 'Canva'],
  },
  {
    id: 'studio-pof-profile',
    title: 'Verified Brand Identity & Highlights Architecture',
    brand: 'Pupil of Fate Motors',
    discipline: 'Graphic Design & Ad Creatives',
    format: 'Highlight Covers & Social System',
    image: '/assets/portfolio/smm-pof-profile.jpg',
    aspect: 'portrait',
    caption:
      'Cohesive brand iconography for Eccentrica, HOF x POF, Mercedes-Benz, Lamborghini, and Porsche story highlights supporting verified brand credibility.',
    tools: ['Adobe Illustrator', 'Canva', 'Brand Systems'],
  },
  {
    id: 'studio-cagau-profile',
    title: 'Luxury Collector Profile Architecture',
    brand: 'Cagau Dubai',
    discipline: 'Graphic Design & Ad Creatives',
    format: 'Minimalist Iconography & Bio Funnel',
    image: '/assets/portfolio/smm-cagau-profile.jpg',
    aspect: 'portrait',
    caption:
      'Custom highlight icon suite (Clients, Transformations, Showroom, Jewellery, Watches) paired with clear collector positioning in Dubai’s Gold & Diamond Park.',
    tools: ['Illustrator', 'Photoshop', 'Social Architecture'],
  },
  {
    id: 'studio-djfw-visual',
    title: 'Dubai Jewelry Fashion Week Key Visual',
    brand: 'DJFW · Armani Hotel',
    discipline: 'Brand Content',
    format: 'Digital Event Identity',
    image: '/assets/portfolio/web-djfw.jpg',
    aspect: 'landscape',
    caption:
      'Atmospheric lighting and editorial serif lockups crafted for the Armani Hotel Dubai edition.',
    tools: ['Figma', 'Photoshop', 'Creative Direction'],
  },
];

export const MANAGED_REELS_ACCOUNTS: ManagedReelsAccount[] = [
  {
    id: 'reels-zen-dxb',
    handle: '@zen_dxb',
    brandName: 'Zen Medical Clinic Dubai',
    location: 'JLT · Dubai, UAE',
    sector: 'Wellness, IV Therapy & Longevity',
    roleSummary: 'Account Managed · Videos Created & Edited by Kamesh Raj',
    instagramUrl: 'https://www.instagram.com/zen_dxb',
    websiteUrl: 'https://zendxb.com',
    coverImage: '/assets/portfolio/reels/zen_team_girl_1.jpg',
    highlights: [
      'Personally managed Instagram account, content strategy & Reels production',
      'Created & edited team-led clinic walkthroughs, IV therapy & Hydr02 facial videos',
      'Built human-centered medical luxury storytelling tailored to Dubai clientele',
    ],
    reels: [
      {
        id: 'zen-team-clinic',
        title: 'ZenDXB Team & Clinic Experience',
        subtitle: 'Filmed & Edited by Kamesh Raj',
        poster: '/assets/portfolio/reels/zen_team_girl_1.jpg',
        videoSrc: '/assets/portfolio/reels/zen_vid_1.mp4',
        previewMode: 'poster',
        aspect: '9:16',
        viewsLabel: 'Clinic & Team Reel',
      },
      {
        id: 'zen-iv-clients',
        title: 'IV Therapy & Client Experience Reels',
        subtitle: 'Created & Edited by Kamesh Raj',
        poster: '/assets/portfolio/reels/zen_team_girl_2.jpg',
        videoSrc: '/assets/portfolio/reels/zen_vid_2.mp4',
        previewMode: 'poster',
        aspect: '9:16',
        viewsLabel: 'Client & IV Reel',
      },
      {
        id: 'zen-nurse-maya',
        title: 'Clinical Longevity & Treatment Care',
        subtitle: 'Account Managed & Edited by Kamesh Raj',
        poster: '/assets/portfolio/reels/zen_maya.jpg',
        videoSrc: '/assets/portfolio/reels/zen_vid_3.mp4',
        previewMode: 'poster',
        aspect: '9:16',
        viewsLabel: 'Clinic Insights',
      },
    ],
  },
  {
    id: 'reels-pof-motors',
    handle: '@pof_motors',
    brandName: 'Pupil of Fate Motors',
    location: 'Sheikh Zayed Road · Dubai, UAE',
    sector: 'Ultra-Luxury Supercar Showroom',
    roleSummary: 'Account Managed · Videos Shot & Edited by Kamesh Raj',
    instagramUrl: 'https://www.instagram.com/pof_motors',
    websiteUrl: 'https://trading.pupiloffate.ae',
    coverImage: '/assets/portfolio/smm-pof-grid.jpg',
    highlights: [
      '113K+ verified followers built through consistent showroom Reels',
      '2.5M views on top-performing hypercar Reel & multiple 400K+ posts',
      'Filmed & edited kinetic CapCut reveals for Ferrari, Bugatti & HOF arrivals',
    ],
    reels: [
      {
        id: 'pof-sf90',
        title: 'Ferrari SF90 XX Showroom Reveal',
        subtitle: 'Filmed & Edited by Kamesh Raj',
        poster: '/assets/portfolio/reels/pof_G92MsWTRyRM.jpg',
        youtubeId: 'G92MsWTRyRM',
        aspect: '9:16',
        viewsLabel: 'Showroom Reel',
      },
      {
        id: 'pof-laferrari',
        title: 'Ferrari LaFerrari Doors Open Showcase',
        subtitle: 'Filmed & Edited by Kamesh Raj',
        poster: '/assets/portfolio/reels/pof_kWq2Ec9ELkk.jpg',
        youtubeId: 'kWq2Ec9ELkk',
        aspect: '9:16',
        viewsLabel: 'Showroom Reel',
      },
      {
        id: 'pof-chiron',
        title: 'Bugatti Chiron Detail & Walkaround',
        subtitle: 'Filmed & Edited by Kamesh Raj',
        poster: '/assets/portfolio/reels/pof_qPB5ZJ-VfB4.jpg',
        youtubeId: 'qPB5ZJ-VfB4',
        aspect: '9:16',
        viewsLabel: 'Showroom Reel',
      },
    ],
  },
  {
    id: 'reels-thewatchmeister',
    handle: '@thewatchmeister_',
    brandName: 'The Watch Meister',
    location: 'City Walk · Dubai, UAE',
    sector: 'Ultra-Luxury Watches & Rare Hermès',
    roleSummary: 'Account Managed · Videos Created & Edited by Kamesh Raj',
    instagramUrl: 'https://www.instagram.com/thewatchmeister_',
    websiteUrl: 'https://thewatchmeister.com',
    coverImage: '/assets/portfolio/reels/web-thewatchmeister.jpg',
    highlights: [
      'Personally managed social content calendar & luxury horology positioning',
      'Created & edited boutique walkthroughs and macro timepiece movement reels',
      'Showcased Richard Mille, Patek Philippe, Rolex & Audemars Piguet pieces',
    ],
    reels: [
      {
        id: 'wm-boutique',
        title: 'City Walk Boutique Walkthrough Reel',
        subtitle: 'Created & Edited by Kamesh Raj',
        poster: '/assets/portfolio/reels/watchmeister_2_poster.jpg',
        videoSrc: '/assets/portfolio/reels/watchmeister_2.mp4',
        aspect: '9:16',
        viewsLabel: 'Boutique Reel',
      },
      {
        id: 'wm-macro',
        title: 'Richard Mille Skeleton Movement Macro',
        subtitle: 'Created & Edited by Kamesh Raj',
        poster: '/assets/portfolio/reels/watchmeister_1_poster.jpg',
        videoSrc: '/assets/portfolio/reels/watchmeister_1.mp4',
        aspect: '16:9',
        viewsLabel: 'Timepiece Film',
      },
    ],
  },
];

export const TOOLKIT_NAMES = [
  'Google Analytics',
  'Google Tag Manager',
  'Google Search Console',
  'Google Keyword Planner',
  'Google Trends',
  'Meta Ads Manager',
  'Shopify',
  'WordPress',
  'WooCommerce',
  'Klaviyo',
  'Mailchimp',
  'Figma',
  'Microsoft Clarity',
  'Adobe Photoshop',
  'Adobe Illustrator',
  'CapCut',
  'Canva',
  'Animaker',
  'Notion',
];
