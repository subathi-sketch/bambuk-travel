export interface NavSubItem {
  title: string;
  href: string;
}

export interface NavItem {
  title: string;
  href: string;
  children?: NavSubItem[];
}

export interface SocialLink {
  title: string;
  href: string;
}

export interface ProjectAward {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProjectTag {
  name: string;
  href: string;
}

export interface FeaturedProject {
  id: string;
  title: string;
  titleHtml?: string;
  href: string;
  desktopImage: string;
  mobileImage: string;
  imageAlt: string;
  awards: ProjectAward[];
  tags: ProjectTag[];
}

export interface SolutionItem {
  id: string;
  title: string;
  href: string;
  videoSrc: string;
  subservices: string[];
}

export interface ClientLogo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface BlogPost {
  title: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
  date: string;
  categories: { name: string; href: string }[];
}

export interface SubjectBudgetConfig {
  name: string;
  budgets: string[];
}

export const HEADER_NAV: NavItem[] = [
  { title: "About us", href: "/about-us" },
  {
    title: "Experiences",
    href: "/solutions",
    children: [
      { title: "Eco Expeditions", href: "/solutions/eco-expeditions" },
      { title: "Cultural Immersion", href: "/solutions/cultural-immersion" },
      { title: "Wellness & Retreats", href: "/solutions/wellness-retreats" },
      { title: "Bespoke Itineraries", href: "/solutions/bespoke-itineraries" },
    ],
  },
  { title: "Destinations", href: "/portfolio" },
  { title: "Ethos", href: "/culture" },
  { title: "Journal", href: "/blog" },
  { title: "Plan your trip", href: "/contacts" },
];

export const FOOTER_EXPLORE: { title: string; href: string }[] = [
  { title: "Homepage", href: "/" },
  { title: "Seasonal Picks", href: "/advent-calendar-2026" },
  { title: "About us", href: "/about-us" },
  { title: "Experiences", href: "/solutions" },
  { title: "Destinations", href: "/portfolio" },
  { title: "Ethos", href: "/culture" },
  { title: "Journal", href: "/blog" },
  { title: "Contacts", href: "/contacts" },
  { title: "Privacy Policy", href: "/privacy-policy" },
  { title: "Terms of Use", href: "/terms-of-use" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { title: "Instagram", href: "https://www.instagram.com/bambuktravel" },
  { title: "Facebook", href: "https://www.facebook.com/bambuktravel" },
  { title: "YouTube", href: "https://www.youtube.com/@bambuktravel" },
  { title: "TripAdvisor", href: "https://www.tripadvisor.com/" },
  { title: "Pinterest", href: "https://www.pinterest.com/" },
  { title: "LinkedIn", href: "https://www.linkedin.com/" },
  { title: "Vimeo", href: "https://vimeo.com/" },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "carpathian-ridge",
    title: "Above the Morning Mist | 7-Day Carpathian Cloud Forest & Alpine Ridge Expedition",
    href: "/projects/carpathian-ridge-expedition",
    desktopImage: "/sites/bambuk/projects/kv_case_ambiq_desktop_001.webp",
    mobileImage: "/sites/bambuk/projects/kv_case_ambiq_tablet_mobile_001.webp",
    imageAlt: "Carpathian alpine expedition key visual floating above sunlit mountain clouds",
    awards: [
      { src: "/sites/bambuk/awards/ava.svg", alt: "Responsible Tourism Distinction badge", width: 140, height: 80 },
      { src: "/sites/bambuk/awards/hermes.svg", alt: "Luxury Eco-Travel Award badge", width: 160, height: 80 },
      { src: "/sites/bambuk/awards/awwwards-01.svg", alt: "Curator's Choice Destination badge", width: 140, height: 80 },
    ],
    tags: [
      { name: "Eco Expeditions", href: "/solutions/eco-expeditions" },
      { name: "Cultural Immersion", href: "/solutions/cultural-immersion" },
      { name: "Wellness & Retreats", href: "/solutions/wellness-retreats" },
    ],
  },
  {
    id: "kyoto-sanctuaries",
    title: "Beyond the Tourist Trail | Hidden Bamboo Groves & Heritage Tea Houses of Kyoto",
    href: "/projects/kyoto-bamboo-sanctuaries",
    desktopImage: "/sites/bambuk/projects/kv_case_ricker_desktop_01.webp",
    mobileImage: "/sites/bambuk/projects/kv_case_ricker_tablet_mobile_01.webp",
    imageAlt: "Kyoto heritage sanctuary visual depicting traditional craftsmanship and peaceful landscapes",
    awards: [
      { src: "/sites/bambuk/awards/awwwards-01.svg", alt: "Best Cultural Itinerary badge", width: 140, height: 80 },
      { src: "/sites/bambuk/awards/kiaf.svg", alt: "International Travel Craft Honor badge", width: 140, height: 80 },
      { src: "/sites/bambuk/awards/adc-ua.webp", alt: "Sustainable Hospitality Selection badge", width: 140, height: 80 },
    ],
    tags: [
      { name: "Eco Expeditions", href: "/solutions/eco-expeditions" },
      { name: "Cultural Immersion", href: "/solutions/cultural-immersion" },
    ],
  },
  {
    id: "patagonia-odyssey",
    title: "Glaciers, Fjords & Starlight | 10-Day Untamed Wilderness Odyssey Through Patagonia",
    href: "/projects/patagonia-fjord-odyssey",
    desktopImage: "/sites/bambuk/projects/kv_case_ev2_desktop_.webp",
    mobileImage: "/sites/bambuk/projects/kv_case_ev2_tablet_mobile_.webp",
    imageAlt: "Patagonia wilderness expedition key visual under dramatic southern skies",
    awards: [
      { src: "/sites/bambuk/awards/awwwards-02.svg", alt: "Top Adventure Expedition badge", width: 140, height: 80 },
      {
        src: "/sites/bambuk/awards/the-very-best-of-logo.svg",
        alt: "Best Guided Wilderness Route badge",
        width: 79,
        height: 40,
      },
    ],
    tags: [
      { name: "Eco Expeditions", href: "/solutions/eco-expeditions" },
      { name: "Bespoke Itineraries", href: "/solutions/bespoke-itineraries" },
    ],
  },
];

export const SOLUTIONS: SolutionItem[] = [
  {
    id: "eco-expeditions",
    title: "Eco Expeditions",
    href: "/solutions/eco-expeditions",
    videoSrc: "/sites/bambuk/videos/web_preview.mp4",
    subservices: [
      "Alpine Treks",
      "Rainforest Trails",
      "Glacier Routes",
      "Eco-Lodge Stays",
      "Guided Safaris",
    ],
  },
  {
    id: "cultural-immersion",
    title: "Cultural Immersion",
    href: "/solutions/cultural-immersion",
    videoSrc: "/sites/bambuk/videos/branding_preview.mp4",
    subservices: [
      "Heritage Walks",
      "Culinary Tours",
      "Artisan Workshops",
      "Local Festivals",
      "Historic Cities",
      "Village Homestays",
    ],
  },
  {
    id: "wellness-retreats",
    title: "Wellness & Retreats",
    href: "/solutions/wellness-retreats",
    videoSrc: "/sites/bambuk/videos/videomotion_preview.mp4",
    subservices: [
      "Forest Bathing",
      "Thermal Springs",
      "Yoga Sanctuaries",
      "Digital Detox",
      "Coastal Escapes",
      "Mindful Slow Travel",
    ],
  },
  {
    id: "bespoke-itineraries",
    title: "Bespoke Itineraries",
    href: "/solutions/bespoke-itineraries",
    videoSrc: "/sites/bambuk/videos/strategy_preview.mp4",
    subservices: [
      "Private Concierge",
      "Honeymoon Journeys",
      "Family Adventures",
      "Photography Trips",
      "Rail & Boat Routes",
      "Group Expeditions",
    ],
  },
];

export const CLIENT_LOGOS: ClientLogo[] = [
  { src: "/sites/bambuk/clients/ambiq.svg", alt: "Alpine Sanctuary Collective partner", width: 432, height: 288 },
  { src: "/sites/bambuk/clients/logoapplied-1.svg", alt: "Carpathian National Reserve partner", width: 480, height: 320 },
  { src: "/sites/bambuk/clients/amazon.svg", alt: "Amazonia Eco-Lodge Network partner", width: 432, height: 288 },
  { src: "/sites/bambuk/clients/logo-spreadtrum.svg", alt: "Kyoto Heritage Guild partner", width: 480, height: 320 },
  { src: "/sites/bambuk/clients/logo-dab.svg", alt: "Dolomites Mountain Huts partner", width: 480, height: 320 },
  { src: "/sites/bambuk/clients/softserve.svg", alt: "Nordic Fjord Voyages partner", width: 432, height: 288 },
  { src: "/sites/bambuk/clients/tefal.svg", alt: "Patagonia Trail Conservancy partner", width: 432, height: 288 },
  { src: "/sites/bambuk/clients/logo-nytro.svg", alt: "Highland Scenic Rail partner", width: 480, height: 320 },
  { src: "/sites/bambuk/clients/logo-metinvest.svg", alt: "Mediterranean Slow Travel Alliance", width: 480, height: 320 },
  { src: "/sites/bambuk/clients/logo-mondelez.svg", alt: "Caucasus Vineyard Retreats partner", width: 480, height: 320 },
  { src: "/sites/bambuk/clients/logo-ricker_lyman.svg", alt: "Atlas Mountain Guides partner", width: 480, height: 320 },
  { src: "/sites/bambuk/clients/logo-credit_agricole.svg", alt: "Eco-Tourism Certification Board", width: 480, height: 320 },
  { src: "/sites/bambuk/clients/logo-gigacloud.svg", alt: "Icelandic Geothermal Stays partner", width: 480, height: 320 },
  { src: "/sites/bambuk/clients/logo-broadway.svg", alt: "Global Boutique Hotels Guild", width: 480, height: 320 },
  { src: "/sites/bambuk/clients/logo-cloudhouse.svg", alt: "Cloud Forest Sanctuaries partner", width: 480, height: 320 },
  { src: "/sites/bambuk/clients/logo-babs.svg", alt: "Responsible Travel Coalition", width: 480, height: 320 },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    title: "Slow travel or classic tour: how to choose the pace your next journey really needs",
    href: "/blog/slow-travel-or-classic-tour-how-to-choose-the-pace-your-journey-needs",
    imageSrc: "/sites/bambuk/images/blog-palace.webp",
    imageAlt: "Historic stone ruins with a small yellow traveler tent pitched in the foreground",
    date: "07 Jan 2026",
    categories: [
      { name: "Slow Travel", href: "/blog?cat=slow-travel" },
      { name: "Destinations", href: "/blog?cat=destinations" },
    ],
  },
  {
    title: "How to turn a holiday into a lifelong memory: Tips from Bambuk Travel’s Lead Curator",
    href: "/blog/how-to-turn-a-holiday-into-a-lifelong-memory-tips-from-bambuk-travel",
    imageSrc: "/sites/bambuk/images/blog-butterfly.webp",
    imageAlt: "Bambuk Travel lead curator with a vibrant butterfly representing nature immersion",
    date: "13 Nov 2025",
    categories: [
      { name: "Eco-Tourism", href: "/blog?cat=eco-tourism" },
      { name: "Culture", href: "/blog?cat=culture" },
      { name: "Wellness", href: "/blog?cat=wellness" },
      { name: "Packing & Tips", href: "/blog?cat=packing-tips" },
    ],
  },
];

export const CONTACT_SUBJECTS: SubjectBudgetConfig[] = [
  {
    name: "Eco Expeditions",
    budgets: ["$2 500 - 4 500", "$4 500 - 7 500", "$7 500 - 12 000", "$12 000+"],
  },
  {
    name: "Cultural Immersion",
    budgets: [
      "$2 000 - 3 500",
      "$3 500 - 5 500",
      "$5 500 - 8 500",
      "$8 500 - 14 000",
      "$14 000+",
    ],
  },
  {
    name: "Wellness & Retreats",
    budgets: ["$1 800 - 3 200", "$3 200 - 5 800", "$5 800 - 9 500", "$9 500+"],
  },
  {
    name: "Bespoke Itineraries",
    budgets: [
      "$3 000 - 5 500",
      "$5 500 - 9 000",
      "$9 000 - 15 000",
      "$15 000 - 25 000",
      "$25 000+",
    ],
  },
];
