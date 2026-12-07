// Tourism catalog, editorial content, and locally cached visual assets for Bambuk Travel.
export interface TextBlock {
  tag: string;
  text: string;
}

export interface PageSectionData {
  cls: string;
  blocks: TextBlock[];
  images: string[];
}

export interface PortfolioItem {
  slug: string;
  title: string;
  alt: string;
  image: string;
  terms: string[];
}

export interface BlogListItem {
  slug: string;
  title: string;
  date: string;
  alt: string;
  image: string;
  categories: { slug: string; name: string }[];
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    slug: "carpathian-ridge-expedition",
    title: "Carpathian Cloud Forest & Alpine Ridge",
    alt: "Carpathian alpine expedition key visual floating above sunlit mountain clouds",
    image: "/sites/bambuk/projects/kv_case_ambiq_desktop_001.webp",
    terms: ["Eco Expeditions", "Alpine & Mountains"],
  },
  {
    slug: "kyoto-bamboo-sanctuaries",
    title: "Kyoto Bamboo Groves & Tea Sanctuaries",
    alt: "Kyoto heritage sanctuary visual depicting traditional craftsmanship and serene bamboo groves",
    image: "/sites/bambuk/pages/ricker-lyman-robotics-website-expertise-screen.webp",
    terms: ["Cultural Immersion", "Heritage Trails"],
  },
  {
    slug: "patagonia-fjord-odyssey",
    title: "Patagonia Glaciers & Southern Fjords",
    alt: "Patagonia wilderness expedition key visual under dramatic southern skies",
    image: "/sites/bambuk/projects/kv_case_ev2_desktop_.webp",
    terms: ["Eco Expeditions", "Bespoke Itineraries"],
  },
  {
    slug: "dolomites-alta-via-huts",
    title: "Dolomites Hut-to-Hut Panorama Trek",
    alt: "Dolomites alpine ridge and mountain refuge trail showcase",
    image: "/sites/bambuk/pages/2.ambiq_recruitment_1_small.webp",
    terms: ["Eco Expeditions", "Wellness & Retreats"],
  },
  {
    slug: "iceland-geothermal-highlands",
    title: "Icelandic Geothermal Highlands & Aurora",
    alt: "Iceland volcanic highlands and geothermal lagoon retreat itinerary",
    image: "/sites/bambuk/pages/ambiq-website-and-branding-card.webp",
    terms: ["Wellness & Retreats", "Nature & Wildlife"],
  },
  {
    slug: "atlas-mountains-marrakech",
    title: "Marrakech Riads & High Atlas Villages",
    alt: "High Atlas mountain pass and Moroccan courtyard riad cultural tour",
    image: "/sites/bambuk/pages/babslabs-corporate-website-hero-headline-diversity.webp",
    terms: ["Cultural Immersion", "Bespoke Itineraries"],
  },
  {
    slug: "lofoten-arctic-sailing",
    title: "Lofoten Islands Arctic Fjord Sailing",
    alt: "Lofoten Islands coastal peaks and arctic sea kayaking expedition",
    image: "/sites/bambuk/pages/spreadtrum-project-cover-logo-layered-teal.webp",
    terms: ["Eco Expeditions", "Coastal Escapes"],
  },
  {
    slug: "amalfi-lemon-grove-trails",
    title: "Amalfi Coast Path of the Gods Walk",
    alt: "Amalfi coastal cliffside trail overlooking Mediterranean waters",
    image: "/sites/bambuk/pages/banner-scaled-1.webp",
    terms: ["Cultural Immersion", "Wellness & Retreats"],
  },
  {
    slug: "costa-rica-cloud-canopy",
    title: "Costa Rica Cloud Forest & Pacific Sanctuaries",
    alt: "Costa Rica tropical canopy bridge and eco-lodge sanctuary",
    image: "/sites/bambuk/pages/gigacloud-corporate-website-hero-glass-cube.webp",
    terms: ["Eco Expeditions", "Nature & Wildlife"],
  },
  {
    slug: "swiss-alps-scenic-rail",
    title: "Swiss Alpine Glacier Rail & Chalet Escape",
    alt: "Panoramic alpine rail route across high mountain viaducts",
    image: "/sites/bambuk/pages/dab-website-home-screen-white-deer.webp",
    terms: ["Bespoke Itineraries", "Wellness & Retreats"],
  },
  {
    slug: "georgia-kakheti-wine-route",
    title: "Caucasus Peaks & Kakheti Wine Heritage",
    alt: "Georgian Caucasus valley and traditional clay amphora vineyard tour",
    image: "/sites/bambuk/pages/metinvest_web_cover.webp",
    terms: ["Cultural Immersion", "Culinary Tours"],
  },
  {
    slug: "sri-lanka-tea-highlands",
    title: "Sri Lanka Misty Tea Hills & Leopard Reserve",
    alt: "Lush emerald tea terraces and wildlife reserve in central Sri Lanka",
    image: "/sites/bambuk/pages/oklif-orange-product-pouches-green-leaf.webp",
    terms: ["Eco Expeditions", "Cultural Immersion"],
  },
  {
    slug: "madeira-levada-botanical-walk",
    title: "Madeira Laurissilva Forest & Levada Walks",
    alt: "Madeira emerald laurel forest trails and ocean cliff viewpoints",
    image: "/sites/bambuk/pages/dab_cover_1-1.webp",
    terms: ["Eco Expeditions", "Wellness & Retreats"],
  },
  {
    slug: "slovenia-emerald-soca-valley",
    title: "Slovenian Alps & Emerald Soca Valley",
    alt: "Turquoise glacial river and alpine meadows in Slovenia",
    image: "/sites/bambuk/pages/dab-analytics-logo-colourful-translucent-glass.webp",
    terms: ["Wellness & Retreats", "Eco Expeditions"],
  },
  {
    slug: "ukrainian-polissya-meadows",
    title: "Polissya Wildflower Meadows & Artisan Villages",
    alt: "Floral traditional meadow and rural cultural heritage experience",
    image: "/sites/bambuk/pages/zernovyta-board.webp",
    terms: ["Cultural Immersion", "Bespoke Itineraries"],
  },
  {
    slug: "peru-sacred-valley-lodge",
    title: "Andes Sacred Valley & Cloud Forest Lodges",
    alt: "Andean mountain pass and boutique eco-lodge retreat",
    image: "/sites/bambuk/pages/design-services-creative-studio.webp",
    terms: ["Bespoke Itineraries", "Cultural Immersion"],
  },
];

export const BLOG_LIST_ITEMS: BlogListItem[] = [
  {
    slug: "slow-travel-or-classic-tour-how-to-choose-the-pace-your-journey-needs",
    title: "Slow travel or classic tour: how to choose the pace your next journey really needs",
    date: "07 Jan 2026",
    alt: "Historic stone ruins with a small yellow traveler tent pitched in the foreground",
    image: "/sites/bambuk/images/blog-palace.webp",
    categories: [
      { slug: "slow-travel", name: "Slow Travel" },
      { slug: "destinations", name: "Destinations" },
    ],
  },
  {
    slug: "how-to-turn-a-holiday-into-a-lifelong-memory-tips-from-bambuk-travel",
    title: "How to turn a holiday into a lifelong memory: Tips from Bambuk Travel’s Lead Curator",
    date: "13 Nov 2025",
    alt: "Bambuk Travel lead curator with a vibrant butterfly representing nature immersion",
    image: "/sites/bambuk/images/blog-butterfly.webp",
    categories: [
      { slug: "eco-tourism", name: "Eco-Tourism" },
      { slug: "culture", name: "Culture" },
      { slug: "wellness", name: "Wellness" },
      { slug: "packing-tips", name: "Packing & Tips" },
    ],
  },
  {
    slug: "carpathian-seasons-when-to-hike-the-misty-ridges",
    title: "Carpathian seasons: when to hike the misty ridges and stay in timber eco-lodges",
    date: "22 Oct 2025",
    alt: "Misty Carpathian mountain forest at sunrise",
    image: "/sites/bambuk/images/blog-palace.webp",
    categories: [
      { slug: "destinations", name: "Destinations" },
      { slug: "eco-tourism", name: "Eco-Tourism" },
    ],
  },
  {
    slug: "packing-light-for-alpine-and-coastal-escapes",
    title: "Packing light for mountain-to-coast expeditions without sacrificing comfort",
    date: "04 Oct 2025",
    alt: "Minimalist expedition packing gear for multi-climate travel",
    image: "/sites/bambuk/images/blog-palace.webp",
    categories: [{ slug: "packing-tips", name: "Packing & Tips" }],
  },
  {
    slug: "community-led-tourism-supporting-local-artisans-and-homestays",
    title: "Community-led tourism: how local homestays preserve craft and culture",
    date: "19 Sep 2025",
    alt: "Artisan village workshop and hospitality experience",
    image: "/sites/bambuk/images/blog-palace.webp",
    categories: [
      { slug: "culture", name: "Culture" },
      { slug: "eco-tourism", name: "Eco-Tourism" },
    ],
  },
  {
    slug: "forest-bathing-and-digital-detox-retreats-for-burnt-out-minds",
    title: "Forest bathing and digital detox retreats: why silence is the ultimate luxury",
    date: "02 Sep 2025",
    alt: "Serene pine forest trail for mindful slow travel",
    image: "/sites/bambuk/images/blog-palace.webp",
    categories: [
      { slug: "wellness", name: "Wellness" },
      { slug: "slow-travel", name: "Slow Travel" },
    ],
  },
  {
    slug: "scenic-rail-journeys-that-beat-short-haul-flights",
    title: "Five scenic mountain rail routes that turn transit into the highlight of your trip",
    date: "14 Aug 2025",
    alt: "Mountain railway curving through alpine valleys",
    image: "/sites/bambuk/images/blog-palace.webp",
    categories: [
      { slug: "slow-travel", name: "Slow Travel" },
      { slug: "destinations", name: "Destinations" },
    ],
  },
  {
    slug: "culinary-foraging-and-farm-to-table-trails-across-europe",
    title: "Culinary foraging and farm-to-table trails: tasting a region through its harvest",
    date: "28 Jul 2025",
    alt: "Local seasonal harvest meal in a mountain village",
    image: "/sites/bambuk/images/blog-palace.webp",
    categories: [{ slug: "culture", name: "Culture" }],
  },
];

export const PRIVACY_ITEMS: TextBlock[] = [
  { tag: "h1", text: "Privacy Policy" },
  { tag: "h2", text: "Last Updated: October 2026" },
  {
    tag: "p",
    text: "This Privacy Policy explains how PE “Bambuk Travel” (“Bambuk Travel”, “we”, “us”) collects and uses personal data when you visit bambuktravel.com (the “Website”), request a custom itinerary, or book a guided expedition.",
  },
  { tag: "p", text: "1. Who we are" },
  {
    tag: "p",
    text: "The data controller is PE “Bambuk Travel”, registered at 5/27 Schurata Street, Lviv, 79059, Ukraine. For any privacy question, write to welcome@bambuktravel.com.",
  },
  { tag: "p", text: "2. What data we collect" },
  {
    tag: "li",
    text: "Traveler inquiry & booking details: your name, email, phone, preferred travel dates, dietary or accessibility notes, and group size shared via our forms or by email.",
  },
  {
    tag: "li",
    text: "Data collected automatically: IP address, browser and device type, pages visited, referral source, and time on site collected through essential and analytics cookies.",
  },
  {
    tag: "p",
    text: "Cookies. When you first visit the Website, a banner informs you that we use necessary cookies to keep trip planning features working and optional analytics cookies to improve destination guides. You can disable cookies at any time in your browser settings.",
  },
  { tag: "p", text: "3. Why we use it and on what legal basis" },
  {
    tag: "li",
    text: "Preparing tailored travel itineraries and responding to trip inquiries — pre-contractual steps at your request.",
  },
  {
    tag: "li",
    text: "Coordinating accommodations, local guides, permits, and transfers under a confirmed booking — performance of a travel contract.",
  },
  {
    tag: "li",
    text: "Improving our destination guides and site experience — our legitimate interest.",
  },
  {
    tag: "li",
    text: "Meeting tourism, tax, and safety record obligations — legal compliance.",
  },
  {
    tag: "p",
    text: "We never sell your personal information to third-party brokers or marketing lists.",
  },
  { tag: "p", text: "4. Who we share it with" },
  {
    tag: "p",
    text: "We share relevant booking details only with vetted eco-lodges, certified mountain guides, transport partners, and park authorities needed to deliver your itinerary safely.",
  },
  { tag: "p", text: "5. International transfers" },
  {
    tag: "p",
    text: "When your itinerary takes place outside Ukraine or the EEA, necessary reservation details are transferred solely to the local hospitality partners fulfilling your stay under appropriate safeguards.",
  },
  { tag: "p", text: "6. How long we keep it" },
  {
    tag: "li",
    text: "Trip inquiries that do not lead to a booking: up to 2 years after our last correspondence.",
  },
  {
    tag: "li",
    text: "Confirmed expedition records: for the duration of the trip plus statutory tax and travel compliance retention periods.",
  },
  { tag: "p", text: "7. Your rights" },
  {
    tag: "p",
    text: "You may request access, correction, deletion, or export of your personal data at any time by writing to welcome@bambuktravel.com. We respond within 30 days.",
  },
  { tag: "p", text: "8. Contact" },
  {
    tag: "p",
    text: "PE “Bambuk Travel”, 5/27 Schurata Street, Lviv, 79059, Ukraine, welcome@bambuktravel.com.",
  },
];

export const TERMS_ITEMS: TextBlock[] = [
  { tag: "h1", text: "Terms of Use" },
  { tag: "p", text: "Effective date: October 2026" },
  {
    tag: "p",
    text: "These Terms govern your use of bambuktravel.com (the “Website”), operated by PE “Bambuk Travel”, 5/27 Schurata Street, Lviv, 79059, Ukraine (“Bambuk Travel”, “we”). By browsing the Website, you agree to these Terms.",
  },
  { tag: "p", text: "1. About the Website" },
  {
    tag: "p",
    text: "The Website showcases Bambuk Travel’s curated itineraries, eco-tourism experiences, and travel journal. Confirmed expeditions, transfers, and accommodation bookings are governed by a separate written booking confirmation and travel agreement.",
  },
  { tag: "p", text: "2. Intellectual property" },
  {
    tag: "p",
    text: "All itineraries, photography, route maps, editorial guides, and the Bambuk Travel brand belong to Bambuk Travel or our hospitality partners and may not be reproduced commercially without written permission.",
  },
  { tag: "p", text: "3. Trip estimates & availability" },
  {
    tag: "p",
    text: "Sample durations, seasonal windows, and budget ranges shown on the Website are indicative only. Final pricing and lodge availability are confirmed in writing once your custom itinerary is finalized.",
  },
  { tag: "p", text: "4. Responsible travel & safety" },
  {
    tag: "p",
    text: "Travelers joining alpine treks, coastal crossings, or wildlife reserves agree to follow certified guide instructions, local park regulations, and Leave No Trace environmental standards.",
  },
  { tag: "p", text: "5. Limitation of liability" },
  {
    tag: "p",
    text: "To the extent permitted by law, Bambuk Travel is not liable for indirect losses arising from Website use or weather-related itinerary adjustments required for traveler safety.",
  },
  { tag: "p", text: "6. Contact" },
  {
    tag: "p",
    text: "PE “Bambuk Travel”, 5/27 Schurata Street, Lviv, 79059, Ukraine, welcome@bambuktravel.com.",
  },
];

export const ABOUT_SECTIONS: PageSectionData[] = [
  {
    cls: "intro",
    blocks: [
      { tag: "h1", text: "Journey Curators" },
      {
        tag: "p",
        text: "Explorers, local guides, and hospitality crafters turning open maps into deeply restorative travel.",
      },
    ],
    images: [],
  },
  {
    cls: "ideas",
    blocks: [
      { tag: "p", text: "Different landscapes with one travel philosophy." },
      {
        tag: "h2",
        text: "Bambuk Travel brings together five specialist expedition teams to craft seamless, sustainable journeys.",
      },
    ],
    images: [
      "/sites/bambuk/pages/abous-us-1.webp",
      "/sites/bambuk/pages/abous-us-1-300x213.webp",
      "/sites/bambuk/pages/abous-us-1-768x544.webp",
    ],
  },
  {
    cls: "responsibility",
    blocks: [{ tag: "h2", text: "Conservation & Community" }],
    images: [
      "/sites/bambuk/pages/social_responsibility_cover_46.webp",
      "/sites/bambuk/pages/social_responsibility_cover_46-300x200.webp",
      "/sites/bambuk/pages/social_responsibility_cover_46-480x320.webp",
    ],
  },
  {
    cls: "team",
    blocks: [{ tag: "h2", text: "Curators of memorable expeditions" }],
    images: [
      "/sites/bambuk/pages/team-oles-kucherenko.webp",
      "/sites/bambuk/pages/team-oles-kucherenko-300x300.webp",
      "/sites/bambuk/pages/team-oles-kucherenko-photo.webp",
    ],
  },
];

export const CULTURE_SECTIONS: PageSectionData[] = [
  {
    cls: "intro",
    blocks: [{ tag: "h1", text: "Wonder is the first condition for meaningful travel" }],
    images: [],
  },
  {
    cls: "platform",
    blocks: [{ tag: "h2", text: "Great journeys belong in harmony with nature" }],
    images: [],
  },
  {
    cls: "convenience",
    blocks: [{ tag: "h2", text: "We keep exploring, while care for every guest stays constant" }],
    images: [
      "/sites/bambuk/pages/culture-main-1.webp",
      "/sites/bambuk/pages/culture-main-1-300x203.webp",
      "/sites/bambuk/pages/culture-main-1-1024x691.webp",
    ],
  },
  {
    cls: "vacancies",
    blocks: [{ tag: "h2", text: "Local guides & route storytellers" }],
    images: ["/sites/bambuk/pages/office-glass.webp"],
  },
  {
    cls: "approach",
    blocks: [{ tag: "h2", text: "Unhurried pacing helps us see places as they truly are" }],
    images: [
      "/sites/bambuk/pages/approach-culture.webp",
      "/sites/bambuk/pages/approach-culture-300x138.webp",
      "/sites/bambuk/pages/approach-culture-1024x470.webp",
    ],
  },
  {
    cls: "ideas",
    blocks: [{ tag: "h2", text: "First we traveled this way. Then we called it our ethos." }],
    images: [],
  },
  {
    cls: "vision",
    blocks: [{ tag: "p", text: "Field Academy & Responsible Guiding" }],
    images: [
      "/sites/bambuk/pages/culture-main-3.webp",
      "/sites/bambuk/pages/culture-main-3-300x200.webp",
      "/sites/bambuk/pages/culture-main-3-1024x683.webp",
    ],
  },
];

export const ADVENT_SECTIONS: PageSectionData[] = [
  {
    cls: "advent-hero",
    blocks: [{ tag: "h1", text: "Unwrap a little wonder and fresh ideas for your next escape" }],
    images: [],
  },
];

export const SOLUTIONS_OVERVIEW: PageSectionData[] = [
  {
    cls: "services",
    blocks: [{ tag: "h1", text: "Curated travel experiences designed around wonder, nature, and culture" }],
    images: [],
  },
];

export const SOLUTION_DETAILS: Record<string, PageSectionData[]> = {
  "eco-expeditions": [
    {
      cls: "single-service",
      blocks: [
        { tag: "h1", text: "Eco Expeditions" },
        {
          tag: "p",
          text: "With nearly 20 years of trail scouting and eco-hospitality partnerships, we lead small-group and private expeditions into mountains, rainforests, and glacial valleys with light environmental footprints.",
        },
      ],
      images: ["/sites/bambuk/pages/ambiq-website-and-branding-card.webp"],
    },
    {
      cls: "subservices",
      blocks: [{ tag: "h2", text: "Wilderness routes crafted with care and local guides" }],
      images: [],
    },
    {
      cls: "faq",
      blocks: [
        { tag: "h3", text: "How far in advance should we book an eco expedition?" },
        { tag: "h3", text: "What fitness level is required for mountain and rainforest treks?" },
        { tag: "h3", text: "Can routes be customized step-by-step for private groups?" },
        { tag: "h3", text: "Are certified guides, permits, and eco-lodges included?" },
      ],
      images: [],
    },
  ],
  "cultural-immersion": [
    {
      cls: "single-service",
      blocks: [
        { tag: "h1", text: "Cultural Immersion" },
        {
          tag: "p",
          text: "Step beyond postcard landmarks into family-run kitchens, artisan workshops, and living heritage districts—guided by historians, chefs, and neighborhood storytellers.",
        },
      ],
      images: ["/sites/bambuk/pages/ricker-lyman-robotics-website-expertise-screen.webp"],
    },
    {
      cls: "subservices",
      blocks: [{ tag: "h2", text: "Authentic encounters rooted in local respect" }],
      images: [],
    },
    {
      cls: "faq",
      blocks: [
        { tag: "h3", text: "What makes a Bambuk cultural journey different from group sightseeing?" },
        { tag: "h3", text: "What are the typical trip timelines for cultural immersion?" },
        { tag: "h3", text: "Can dietary needs or accessibility preferences be accommodated?" },
      ],
      images: [],
    },
  ],
  "wellness-retreats": [
    {
      cls: "single-service",
      blocks: [
        { tag: "h1", text: "Wellness & Retreats" },
        {
          tag: "p",
          text: "Restore balance in geothermal springs, cedar forest sanctuaries, and quiet coastal hideaways designed around unhurried mornings, movement, and deep rest.",
        },
      ],
      images: ["/sites/bambuk/pages/dab-analytics-logo-colourful-translucent-glass.webp"],
    },
    {
      cls: "subservices",
      blocks: [{ tag: "h2", text: "Restorative escapes built around nature and stillness" }],
      images: [],
    },
    {
      cls: "faq",
      blocks: [
        { tag: "h3", text: "Are wellness retreats suitable for solo travelers as well as couples?" },
        { tag: "h3", text: "What are the estimated timelines for a digital detox retreat?" },
        { tag: "h3", text: "Is on-trip concierge support available throughout the stay?" },
      ],
      images: [],
    },
  ],
  "bespoke-itineraries": [
    {
      cls: "single-service",
      blocks: [
        { tag: "h1", text: "Bespoke Itineraries" },
        {
          tag: "p",
          text: "Every traveler moves at a different rhythm. We design custom multi-region journeys combining scenic rail, boutique stays, private transfers, and insider experiences.",
        },
      ],
      images: ["/sites/bambuk/pages/zernovyta-board.webp"],
    },
    {
      cls: "subservices",
      blocks: [{ tag: "h2", text: "Tailor-made travel built around your curiosity" }],
      images: [],
    },
    {
      cls: "faq",
      blocks: [
        { tag: "h3", text: "How does your bespoke itinerary planning process work?" },
        { tag: "h3", text: "Can our trip progress step-by-step from rough ideas to bookings?" },
        { tag: "h3", text: "What are the typical lead times for custom multi-country journeys?" },
      ],
      images: [],
    },
  ],
};

export const PROJECT_DETAILS: Record<string, PageSectionData[]> = {
  "carpathian-ridge-expedition": [
    {
      cls: "single-project",
      blocks: [
        { tag: "p", text: "Season: May – October · 7 Days" },
        { tag: "h1", text: "Carpathian Cloud Forest & Alpine Ridge Expedition" },
        {
          tag: "p",
          text: "A seven-day guided traverse across ancient beech forests, high Carpathian meadows, and family-run timber eco-lodges—pairing gentle ridge hikes with wood-fired thermal baths and shepherd cheese tastings.",
        },
      ],
      images: [],
    },
    {
      cls: "builder",
      blocks: [
        { tag: "h2", text: "Where ancient forests meet high mountain silence" },
        {
          tag: "p",
          text: "Beginning in historic Lviv before ascending into the Chornohora and Gorgany ranges, this itinerary avoids overcrowded viewpoints in favor of quiet sunrise ridgelines, mountain-botany walks, and warm Hutsul hospitality.",
        },
        {
          tag: "p",
          text: "Evenings unfold in carbon-neutral timber cabins overlooking misty valleys, with seasonal farm-to-table dinners and curated stargazing led by our regional naturalist guides.",
        },
      ],
      images: [
        "/sites/bambuk/pages/abous-us-1.webp",
        "/sites/bambuk/pages/culture-main-1.webp",
      ],
    },
  ],
  "kyoto-bamboo-sanctuaries": [
    {
      cls: "single-project",
      blocks: [
        { tag: "p", text: "Season: March – November · 8 Days" },
        { tag: "h1", text: "Kyoto Hidden Bamboo Groves & Heritage Tea Houses" },
        {
          tag: "p",
          text: "Designed for travelers seeking quiet beauty beyond the main temple crowds: dawn walks in cedar moss gardens, private tea ceremonies in Arashiyama, and stays in restored wooden machiya townhouses.",
        },
      ],
      images: [],
    },
    {
      cls: "builder",
      blocks: [
        { tag: "h2", text: "Craftsmanship, stillness, and seasonal gastronomy" },
        {
          tag: "p",
          text: "Guests travel by scenic local railway into rural Kameoka and Ohara, meeting ceramicists, bamboo weavers, and multi-generational tea farmers before returning to candlelit ryokan courtyards.",
        },
        {
          tag: "p",
          text: "Every transition is paced to honor local etiquette and quiet morning hours, creating space for genuine cultural connection.",
        },
      ],
      images: [
        "/sites/bambuk/pages/ricker-lyman-robotics-website-expertise-screen.webp",
        "/sites/bambuk/pages/culture-main-3.webp",
      ],
    },
  ],
  "patagonia-fjord-odyssey": [
    {
      cls: "single-project",
      blocks: [
        { tag: "p", text: "Season: November – March · 10 Days" },
        { tag: "h1", text: "Glaciers, Fjords & Starlight: Patagonia Wilderness Odyssey" },
        {
          tag: "p",
          text: "Duration: 10 days · Small-group & private departures",
        },
        { tag: "h2", text: "Across Granite Towers & Southern Ice Fields" },
        {
          tag: "p",
          text: "From wind-carved granite spires in Torres del Paine to quiet kayak crossings along remote southern fjords, this expedition blends rugged backcountry trails with warm architect-designed eco-estancias.",
        },
        {
          tag: "p",
          text: "Our local Patagonian mountain guides adapt daily routes around shifting southern weather windows so travelers experience golden alpine light, condor sightings, and glacier calvings without rush.",
        },
      ],
      images: [
        "/sites/bambuk/pages/ev2_case_block_01_universe_intro-1024x512.webp",
        "/sites/bambuk/pages/approach-culture.webp",
      ],
    },
  ],
};

export const BLOG_DETAILS: Record<string, PageSectionData[]> = {
  "slow-travel-or-classic-tour-how-to-choose-the-pace-your-journey-needs": [
    {
      cls: "single-article",
      blocks: [
        { tag: "p", text: "07 Jan 2026 · Reading time 3 min" },
        {
          tag: "h1",
          text: "Slow travel or classic tour: how to choose the pace your next journey really needs",
        },
        {
          tag: "p",
          text: "Choosing between a fast-paced highlight tour and an unhurried slow-travel escape isn’t just about how many stamps land in your passport. It’s about how you want to feel when you return home.",
        },
        {
          tag: "p",
          text: "If a quick city break is a postcard snapshot, slow travel is a conversation around a local kitchen table. You spend three or four nights in one mountain valley, learn the baker’s morning routine, and notice how the light shifts across the ridge.",
        },
        {
          tag: "h2",
          text: "When a multi-stop highlights route works best",
        },
        {
          tag: "p",
          text: "First-time visits to vast regions like Patagonia or Japan often benefit from a structured multi-stop rail or lodge route—especially when distances are long and seasonal weather windows matter.",
        },
        {
          tag: "h2",
          text: "When slow travel transforms the entire trip",
        },
        {
          tag: "p",
          text: "When your goal is deep rest, nature immersion, or cultural curiosity, fewer transfers mean deeper presence. Choosing two carefully selected sanctuaries beats checking off six hotels in seven nights.",
        },
      ],
      images: [],
    },
  ],
  "how-to-turn-a-holiday-into-a-lifelong-memory-tips-from-bambuk-travel": [
    {
      cls: "single-article",
      blocks: [
        { tag: "p", text: "13 Nov 2025 · Reading time 6 min" },
        {
          tag: "h1",
          text: "How to turn a holiday into a lifelong memory: Tips from Bambuk Travel’s Lead Curator",
        },
        {
          tag: "p",
          text: "After nearly two decades scouting trails across the Carpathians, the Alps, Japan, and South America, our lead curator Oles Kucherenko has learned that the finest moments on any trip rarely appear in top-ten checklists.",
        },
        {
          tag: "h2",
          text: "Leave room for unscripted mornings",
        },
        {
          tag: "p",
          text: "Over-scheduled itineraries turn wonder into a checklist. Always keep half a day unbooked in every region so a local market, sudden snowfall, or lakeside tea invitation can become the highlight of your week.",
        },
        {
          tag: "h2",
          text: "Choose hosts who belong to the landscape",
        },
        {
          tag: "p",
          text: "Family-run eco-lodges, mountain refuges, and small boutique stays connect you directly with regional food, craft, and conservation stories that no chain resort can replicate.",
        },
        {
          tag: "h2",
          text: "Travel lightly—both in luggage and footprint",
        },
        {
          tag: "p",
          text: "Packing versatile layers and choosing rail or human-powered trails whenever possible keeps every transition effortless and preserves the fragile ecosystems we love exploring.",
        },
      ],
      images: [],
    },
  ],
};
