import { ChargerType } from '../data/stations';

export type Lang = 'en' | 'km';

export interface SiteContent {
  nav: {
    links: { label: string; href: string }[];
    cta: string;
  };
  hero: {
    tag: string;
    titleLine1: string;
    titleAccent: string;
    titleLine3: string;
    sub: string;
    secondaryLine: string;
    ctaPrimary: string;
    ctaSecondary: string;
    phoneSearch: string;
    phoneNavigate: string;
  };
  stats: {
    stationsLabel: string;
    provincesLabel: string;
    languagesLabel: string;
    freeLabel: string;
  };
  about: {
    tag: string;
    titleLine1: string;
    titleLine2: string;
    lead: string;
    missionTag: string;
    missionTitle: string;
    missionBody: string;
    visionTag: string;
    visionTitle: string;
    visionBody: string;
    pillars: { label: string; value: string }[];
  };
  founder: {
    tag: string;
    title: string;
    initials: string;
    name: string;
    role: string;
    location: string;
    quote: string;
    bio: string;
    focusAreas: string[];
  };
  whyUs: {
    tag: string;
    titleLine1: string;
    titleLine2: string;
    sub: string;
    items: { num: string; icon: string; title: string; text: string }[];
  };
  finder: {
    tag: string;
    liveBadge: string;
    titleLine1: string;
    titleLine2: string;
    sub: string;
    searchPlaceholder: string;
    chargerTypeLabel: string;
    regionLabel: string;
    activeSuffix: string;
    allProvinces: string;
    allShort: string;
    distanceLabel: string;
    allCambodia: string;
    loading: string;
    stationSingular: string;
    stationPlural: string;
    foundSuffix: string;
    noResultsLine1: string;
    noResultsLine2: string;
    verified: string;
    staffOnSite: string;
    networkMapTitle: string;
    popupPower: string;
    popupPrice: string;
    popupHours: string;
    popupFromPP: string;
    navigate: string;
    openApp: string;
    typeFilters: { value: ChargerType | 'all'; label: string }[];
  };
  features: {
    tag: string;
    titleLine1: string;
    titleLine2: string;
    sub: string;
    items: { icon: string; title: string; text: string; tags: string[] }[];
  };
  chargers: {
    tag: string;
    titleLine1: string;
    titleLine2: string;
    sub: string;
    kwLabel: string;
    items: { cls: string; title: string; kw: string; text: string }[];
  };
  how: {
    tag: string;
    titleLine1: string;
    titleLine2: string;
    steps: { title: string; text: string }[];
  };
  regions: {
    tag: string;
    titleLine1: string;
    titleLine2: string;
    sub: string;
  };
  privacy: {
    tag: string;
    titleLine1: string;
    titleLine2: string;
    items: { icon: string; title: string; text: string }[];
    visualTitleLine1: string;
    visualTitleLine2: string;
    visualBody: string;
  };
  platforms: {
    tag: string;
    titleLine1: string;
    titleLine2: string;
    items: { icon: string; name: string; badge: string; lines: [string, string] }[];
  };
  corporate: {
    tag: string;
    title: string;
    sub: string;
    tracks: { icon: string; title: string; text: string }[];
    directLabel: string;
    location: string;
    formTitle: string;
    formSub: string;
    nameLabel: string;
    namePlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    emailLabel: string;
    phoneLabel: string;
    typeLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    errorRequired: string;
    errorEmail: string;
    successTitle: string;
    successBodyPrefix: string;
    successBodyMid: string;
    openEmailBtn: string;
    sendAnotherBtn: string;
    inquiryTypes: string[];
  };
  download: {
    title: string;
    sub: string;
    items: { icon: string; small: string; store: string; href: string }[];
  };
  footer: {
    links: { label: string; href: string }[];
    rights: string;
  };
}

export const TRANSLATIONS: Record<Lang, SiteContent> = {
  en: {
    nav: {
      links: [
        { label: 'About', href: '#about' },
        { label: 'Why Us', href: '#why-us' },
        { label: 'Find Station', href: '#finder' },
        { label: 'Coverage', href: '#regions' },
        { label: 'Partners', href: '#corporate' },
      ],
      cta: 'Download App',
    },
    hero: {
      tag: 'Available in 🇰🇭 Cambodia',
      titleLine1: 'Find Your',
      titleAccent: 'Charge.',
      titleLine3: 'Drive Further.',
      sub: 'EVPin connects electric vehicle drivers across Cambodia to every charging station — fast, reliable, and in your language.',
      secondaryLine: 'រកឃើញស្ថានីយ៍សាកថ្មអគ្គិសនីគ្រប់ទីកន្លែង',
      ctaPrimary: '⬇ Get the App',
      ctaSecondary: 'Explore Features →',
      phoneSearch: '🔍 Search stations near you...',
      phoneNavigate: 'Navigate →',
    },
    stats: {
      stationsLabel: 'Charging stations mapped',
      provincesLabel: 'Provinces covered',
      languagesLabel: 'Languages (EN / ខ្មែរ)',
      freeLabel: 'Free for EV drivers',
    },
    about: {
      tag: 'About EVPin',
      titleLine1: "Powering Cambodia's",
      titleLine2: 'electric future.',
      lead: 'EVPin is a Cambodian electric mobility technology platform unifying charging infrastructure data across every province — empowering drivers, fleet operators, and charging networks with reliable, real-time station intelligence.',
      missionTag: 'Our Mission',
      missionTitle: 'Make EV charging effortless across every kilometer of Cambodia.',
      missionBody:
        'We remove range anxiety by giving every electric vehicle driver accurate, verified station details — connector compatibility, power output, transparent KHR/USD pricing, and bilingual Khmer/English navigation — completely free.',
      visionTag: 'Our Vision',
      visionTitle: 'The trusted digital backbone of Southeast Asia’s clean mobility shift.',
      visionBody:
        'We envision a connected Cambodia where driving electric from Phnom Penh to Siem Reap, Kampot, Sihanoukville, or Mondulkiri is as predictable and confident as any highway journey in the world.',
      pillars: [
        { label: 'Founded', value: 'Phnom Penh, Cambodia' },
        { label: 'Focus', value: 'EV Charging Intelligence & Mobility' },
        { label: 'Network Model', value: 'Operator-Neutral Open Directory' },
      ],
    },
    founder: {
      tag: 'Leadership',
      title: 'Meet the founder.',
      initials: 'H',
      name: 'Heng LOEM — Founder & CEO',
      role: 'Founder & Chief Executive Officer, EVPin',
      location: 'Phnom Penh, Cambodia',
      quote:
        '“Cambodia’s EV adoption is accelerating faster than anyone expected. Our job is to make sure the digital infrastructure keeps pace — open, accurate, bilingual, and built for local drivers first.”',
      bio: 'Built out of firsthand experience driving electric vehicles across Cambodia, EVPin started with a simple frustration: finding accurate connector types, real charging speeds, and open hours shouldn’t require five different apps or guesswork on inter-provincial roads.',
      focusAreas: [
        'EV Infrastructure Data',
        'Cambodia Mobility Ecosystem',
        'Privacy-First Product Engineering',
        'Operator & Fleet Partnerships',
      ],
    },
    whyUs: {
      tag: 'Why EVPin',
      titleLine1: "Built for Cambodia's roads,",
      titleLine2: 'not retrofitted.',
      sub: "Global EV apps miss local stations, Khmer naming, and Cambodia's connector mix. EVPin is engineered specifically for this market.",
      items: [
        {
          num: '01',
          icon: '🇰🇭',
          title: 'Built for Cambodia, Not Retrofitted',
          text: 'Purpose-built for local roads, KHR/USD tariffs, and the exact connector mix driven here — CCS2, GB/T, CHAdeMO, and Type 2.',
        },
        {
          num: '02',
          icon: '🔌',
          title: 'Operator-Neutral Directory',
          text: 'We unify GoEV, PTT, TotalEnergies, Charge+, hotel destinations, and independent hubs into one clean, unbiased map.',
        },
        {
          num: '03',
          icon: '🗣️',
          title: 'Native Bilingual (EN / ខ្មែរ)',
          text: 'Designed from day one in both Khmer and English so local commuters, commercial drivers, and international visitors share the same clarity.',
        },
        {
          num: '04',
          icon: '✅',
          title: 'Continuously Verified Data',
          text: 'Backed by our dedicated admin verification pipeline, community driver reports, and automated station sync.',
        },
        {
          num: '05',
          icon: '🛡️',
          title: 'Privacy by Design',
          text: 'Zero third-party ad trackers, no stored GPS history, and Row Level Security protecting every driver’s session data.',
        },
        {
          num: '06',
          icon: '🤝',
          title: 'Enterprise & Partner Ready',
          text: 'From fleet route planning to commercial property listing and CPO analytics, EVPin scales with Cambodia’s EV industry.',
        },
      ],
    },
    finder: {
      tag: 'Live Station Finder',
      liveBadge: '● Live DB',
      titleLine1: 'Find a station',
      titleLine2: 'near you.',
      sub: "Search by province, operator, or station name — powered directly by EVPin's live Cambodia charging station directory.",
      searchPlaceholder: 'Search city, operator, or station…',
      chargerTypeLabel: 'Charger Type',
      regionLabel: 'Province / Region',
      activeSuffix: 'active',
      allProvinces: 'All Provinces',
      allShort: 'All',
      distanceLabel: 'Distance from Phnom Penh',
      allCambodia: 'All Cambodia',
      loading: 'Loading live stations…',
      stationSingular: 'station',
      stationPlural: 'stations',
      foundSuffix: 'found',
      noResultsLine1: 'No stations match your filters.',
      noResultsLine2: 'Try adjusting your search.',
      verified: '✓ Verified',
      staffOnSite: 'Staff on-site',
      networkMapTitle: 'Cambodia Network Map',
      popupPower: 'Power',
      popupPrice: 'Price',
      popupHours: 'Hours',
      popupFromPP: 'From PP',
      navigate: '🧭 Navigate',
      openApp: 'Open App',
      typeFilters: [
        { value: 'all', label: 'All Types' },
        { value: 'ultra', label: '⚡ Ultra-Fast 120kW+' },
        { value: 'fast', label: '🔵 Fast DC 60kW+' },
        { value: 'standard', label: '🟢 Standard DC' },
        { value: 'ac', label: '🟣 AC Slow' },
      ],
    },
    features: {
      tag: 'Capabilities',
      titleLine1: 'Everything you need',
      titleLine2: 'on the road.',
      sub: 'From finding the nearest station to tracking your full charging history — EVPin has it covered.',
      items: [
        {
          icon: '🗺️',
          title: 'Station Discovery',
          text: 'Browse all EV charging stations across Cambodia. Filter by charger type, sort by distance or price, and adjust your search radius.',
          tags: ['DC Fast', 'AC Slow', 'Distance sort', 'Price sort'],
        },
        {
          icon: '📍',
          title: 'Station Details',
          text: 'View max power output, connector types, pricing per kWh, operating hours, and whether a dedicated app is needed.',
          tags: ['kW rating', 'Price/kWh', 'Hours', 'Favorites'],
        },
        {
          icon: '🧭',
          title: 'Navigation',
          text: 'Get turn-by-turn directions to any station. Color-coded map markers make spotting the right charger instant.',
          tags: ['Turn-by-turn', 'Color markers', 'km / m'],
        },
        {
          icon: '⚡',
          title: 'Charging Sessions',
          text: 'Track live sessions in real time. Monitor energy delivered, cost, and duration. Stop sessions remotely and review full history.',
          tags: ['Real-time', 'kWh tracking', 'History'],
        },
        {
          icon: '💬',
          title: 'Community',
          text: 'Read and write station reviews, join driver discussions, share tips, and mark reviews as helpful.',
          tags: ['Reviews', 'Discussions', 'Tips'],
        },
        {
          icon: '🆘',
          title: 'Emergency Assist',
          text: 'One-tap emergency calling, roadside assistance requests, and access to FAQs for urgent and non-urgent situations.',
          tags: ['Emergency call', 'Roadside', 'FAQ'],
        },
      ],
    },
    chargers: {
      tag: 'Charger Types',
      titleLine1: 'Color-coded for',
      titleLine2: 'instant clarity.',
      sub: "EVPin's map uses intuitive color markers so you always know what speed charger you're looking at.",
      kwLabel: 'kW output',
      items: [
        { cls: 'ultra', title: 'Ultra-Fast', kw: '120+', text: 'High-power DC charging for minimal stops. Ideal for long journeys between major cities.' },
        { cls: 'fast', title: 'Fast DC', kw: '60+', text: 'Widely available DC fast chargers at commercial locations and service areas.' },
        { cls: 'standard', title: 'Standard DC', kw: '22+', text: 'Standard speed chargers suitable for longer parking stops at malls and hotels.' },
        { cls: 'ac', title: 'AC Slow', kw: '3–7', text: 'Overnight charging at homes, apartments, and destinations where time is available.' },
      ],
    },
    how: {
      tag: 'Getting Started',
      titleLine1: 'Up and running',
      titleLine2: 'in minutes.',
      steps: [
        { title: 'Download EVPin', text: 'Available free on iOS, Android, and as a web app for all platforms.' },
        { title: 'Create Account', text: 'Register with your email. Secure auth powered by Supabase with Row Level Security.' },
        { title: 'Find a Station', text: 'Browse the map or list view, filter by charger type, and sort by distance or price.' },
        { title: 'Start Charging', text: 'Navigate, plug in, and track your session live. View history and CO₂ savings in your profile.' },
      ],
    },
    regions: {
      tag: 'Live Coverage',
      titleLine1: 'All across',
      titleLine2: 'Cambodia.',
      sub: 'Regions are extracted directly from our live charging station database. Select any province to explore stations in the finder.',
    },
    privacy: {
      tag: 'Privacy',
      titleLine1: 'Your data stays',
      titleLine2: 'yours.',
      items: [
        { icon: '📍', title: 'Location — never stored', text: 'Your location is used only to find nearby stations and is never stored on EVPin servers.' },
        { icon: '🔒', title: 'Secure authentication', text: 'Name, email, and phone stored securely via Supabase Auth with Row Level Security on all tables.' },
        { icon: '👁️', title: 'Session data is private', text: 'Charging session records are visible only to the account owner — no one else can see your history.' },
        { icon: '🚫', title: 'Zero third-party tracking', text: 'No analytics SDKs, no ad trackers. Location sharing can be disabled in Settings at any time.' },
      ],
      visualTitleLine1: 'Built private',
      visualTitleLine2: 'by design.',
      visualBody: 'EVPin is designed from the ground up with user privacy as a core principle, not an afterthought.',
    },
    platforms: {
      tag: 'Platforms',
      titleLine1: 'Works everywhere',
      titleLine2: 'you drive.',
      items: [
        { icon: '📱', name: 'iOS', badge: 'Full Support', lines: ['Native maps &', 'full feature set'] },
        { icon: '🤖', name: 'Android', badge: 'Full Support', lines: ['Native maps &', 'full feature set'] },
        { icon: '🌐', name: 'Web', badge: 'Full Support', lines: ['List view &', 'all core features'] },
      ],
    },
    corporate: {
      tag: 'Corporate & Partnerships',
      title: 'Partner with EVPin.',
      sub: "Whether you operate charging infrastructure, manage an electric fleet, or host destination chargers — let's build Cambodia's EV ecosystem together.",
      tracks: [
        { icon: '⚡', title: 'Charging Network Operators (CPOs)', text: 'List, verify, and keep your charging stations updated in real time across iOS, Android, and Web.' },
        { icon: '🚐', title: 'Commercial Fleets & Logistics', text: 'Corridor coverage insights, route planning support, and charging network data for electric fleets.' },
        { icon: '🏨', title: 'Malls, Hotels & Real Estate', text: 'Attract EV drivers to your venue by featuring destination chargers with verified hours, amenities, and pricing.' },
        { icon: '🏛️', title: 'Government, NGOs & Investors', text: 'Collaborate on nationwide EV readiness data, clean-energy initiatives, and strategic partnerships.' },
      ],
      directLabel: 'Direct Corporate Desk',
      location: 'Phnom Penh, Cambodia',
      formTitle: 'Corporate Inquiry Form',
      formSub: 'Tell us about your organization and how we can collaborate.',
      nameLabel: 'Full Name *',
      namePlaceholder: 'Sokha Chan',
      companyLabel: 'Company / Organization *',
      companyPlaceholder: 'Acme EV Network',
      emailLabel: 'Work Email *',
      phoneLabel: 'Phone / Telegram',
      typeLabel: 'Inquiry Type',
      messageLabel: 'Message *',
      messagePlaceholder: 'Share details about your stations, fleet size, or partnership goals…',
      submitBtn: 'Submit Corporate Inquiry →',
      errorRequired: 'Please fill in your name, company, work email, and message.',
      errorEmail: 'Please enter a valid work email address.',
      successTitle: 'Inquiry Prepared',
      successBodyPrefix: 'Thank you,',
      successBodyMid: 'Your corporate inquiry has been formatted for our partnerships team at',
      openEmailBtn: 'Open in Email Client →',
      sendAnotherBtn: 'Send Another',
      inquiryTypes: [
        'Charging Operator / Station Listing',
        'Commercial Fleet & Enterprise',
        'Property / Hospitality Host',
        'Investment & Strategic Partnership',
        'Media & Press',
        'Other Corporate Inquiry',
      ],
    },
    download: {
      title: 'Ready to plug in?',
      sub: 'Download EVPin free and find your nearest charge today.',
      items: [
        { icon: '🍎', small: 'Download on the', store: 'App Store', href: '#' },
        { icon: '▶️', small: 'Get it on', store: 'Google Play', href: '#' },
        { icon: '🌐', small: 'Open in', store: 'Browser', href: '#' },
      ],
    },
    footer: {
      links: [
        { label: 'About', href: '#about' },
        { label: 'Founder', href: '#founder' },
        { label: 'Why Us', href: '#why-us' },
        { label: 'Find Station', href: '#finder' },
        { label: 'Coverage', href: '#regions' },
        { label: 'Corporate Inquiries', href: '#corporate' },
        { label: 'Privacy', href: '#privacy' },
      ],
      rights: 'EVPin. All rights reserved.',
    },
  },

  km: {
    nav: {
      links: [
        { label: 'អំពីយើង', href: '#about' },
        { label: 'ហេតុអ្វី EVPin', href: '#why-us' },
        { label: 'ស្វែងរកស្ថានីយ៍', href: '#finder' },
        { label: 'តំបន់គ្របដណ្តប់', href: '#regions' },
        { label: 'ដៃគូសហការ', href: '#corporate' },
      ],
      cta: 'ទាញយកកម្មវិធី',
    },
    hero: {
      tag: 'មានប្រើប្រាស់នៅ 🇰🇭 កម្ពុជា',
      titleLine1: 'ស្វែងរកកន្លែង',
      titleAccent: 'សាកថ្ម',
      titleLine3: 'បើកបរកាន់តែឆ្ងាយ។',
      sub: 'EVPin ភ្ជាប់អ្នកបើកបររថយន្តអគ្គិសនីទូទាំងប្រទេសកម្ពុជាទៅកាន់គ្រប់ស្ថានីយ៍សាកថ្ម — រហ័ស ជឿទុកចិត្តបាន និងជាភាសាខ្មែរ។',
      secondaryLine: 'Find Your Charge. Drive Further Across Cambodia.',
      ctaPrimary: '⬇ ទាញយកកម្មវិធី',
      ctaSecondary: 'មើលមុខងារ →',
      phoneSearch: '🔍 ស្វែងរកស្ថានីយ៍ជិតអ្នក...',
      phoneNavigate: 'នាំផ្លូវ →',
    },
    stats: {
      stationsLabel: 'ស្ថានីយ៍សាកថ្មទូទាំងប្រទេស',
      provincesLabel: 'រាជធានី-ខេត្តគ្របដណ្តប់',
      languagesLabel: 'ភាសា (ខ្មែរ / EN)',
      freeLabel: 'ឥតគិតថ្លៃសម្រាប់អ្នកបើកបរ',
    },
    about: {
      tag: 'អំពី EVPin',
      titleLine1: 'ជំរុញអនាគតយានយន្ត',
      titleLine2: 'អគ្គិសនីនៅកម្ពុជា។',
      lead: 'EVPin គឺជាវេទិកាបច្ចេកវិទ្យាចល័តអគ្គិសនីរបស់កម្ពុជា ដែលប្រមូលផ្តុំទិន្នន័យស្ថានីយ៍សាកថ្មទូទាំងខេត្ត-ក្រុង — ជួយអ្នកបើកបរ ក្រុមហ៊ុនដឹកជញ្ជូន និងប្រតិបត្តិករស្ថានីយ៍ទទួលបានព័ត៌មានច្បាស់លាស់ និងទាន់ពេលវេលា។',
      missionTag: 'បេសកកម្មរបស់យើង',
      missionTitle: 'ធ្វើឱ្យការសាកថ្មរថយន្តអគ្គិសនីក្លាយជារឿងងាយស្រួលគ្រប់គីឡូម៉ែត្រនៅកម្ពុជា។',
      missionBody:
        'យើងលុបបំបាត់ការព្រួយបារម្ភរឿងអស់ថ្ម ដោយផ្តល់ជូនអ្នកបើកបរនូវព័ត៌មានស្ថានីយ៍ត្រឹមត្រូវ ប្រភេទក្បាលសាក កម្លាំងភ្លើង តម្លៃជារៀល/ដុល្លារ និងការនាំផ្លូវជាភាសាខ្មែរ និងអង់គ្លេស ដោយឥតគិតថ្លៃ។',
      visionTag: 'ចក្ខុវិស័យរបស់យើង',
      visionTitle: 'ក្លាយជាប្រព័ន្ធឌីជីថលដ៏គួរឱ្យទុកចិត្តបំផុតសម្រាប់ការដឹកជញ្ជូនបៃតងនៅអាស៊ីអាគ្នេយ៍។',
      visionBody:
        'យើងស្រមៃឃើញប្រទេសកម្ពុជាដែលការបើកបររថយន្តអគ្គិសនីពីភ្នំពេញទៅសៀមរាប កំពត ព្រះសីហនុ ឬមណ្ឌលគិរី មានភាពងាយស្រួល និងទំនុកចិត្តខ្ពស់គ្រប់ពេលវេលា។',
      pillars: [
        { label: 'បង្កើតឡើងនៅ', value: 'ភ្នំពេញ ប្រទេសកម្ពុជា' },
        { label: 'ជំនាញស្នូល', value: 'ទិន្នន័យស្ថានីយ៍សាកថ្ម EV' },
        { label: 'គំរូបណ្តាញ', value: 'បញ្ជីស្ថានីយ៍បើកចំហគ្រប់ប្រតិបត្តិករ' },
      ],
    },
    founder: {
      tag: 'ភាពជាអ្នកដឹកនាំ',
      title: 'ជួបជាមួយស្ថាបនិក។',
      initials: 'H',
      name: 'Heng LOEM — ស្ថាបនិក និងនាយកប្រតិបត្តិ',
      role: 'ស្ថាបនិក និងនាយកប្រតិបត្តិ EVPin',
      location: 'ភ្នំពេញ ប្រទេសកម្ពុជា',
      quote:
        '«ការប្រើប្រាស់រថយន្តអគ្គិសនីនៅកម្ពុជាកំពុងកើនឡើងយ៉ាងឆាប់រហ័ស។ ភារកិច្ចរបស់យើងគឺធានាថាប្រព័ន្ធព័ត៌មានឌីជីថលដើរទន្ទឹមគ្នា — បើកចំហ ត្រឹមត្រូវ មានពីរភាសា និងបង្កើតឡើងសម្រាប់អ្នកបើកបរក្នុងស្រុកជាអាទិភាព។»',
      bio: 'កើតចេញពីបទពិសោធន៍ផ្ទាល់ក្នុងការបើកបររថយន្តអគ្គិសនីនៅកម្ពុជា EVPin ត្រូវបានបង្កើតឡើងដើម្បីដោះស្រាយបញ្ហាសាមញ្ញមួយ៖ ការស្វែងរកប្រភេទក្បាលសាក កម្លាំងសាកពិតប្រាកដ និងម៉ោងបើកដំណើរការ មិនគួរតម្រូវឱ្យប្រើកម្មវិធីច្រើន ឬស្មានទុកមុនពេលធ្វើដំណើរតាមខេត្តនោះទេ។',
      focusAreas: [
        'ទិន្នន័យហេដ្ឋារចនាសម្ព័ន្ធ EV',
        'ប្រព័ន្ធអេកូឡូស៊ី EV កម្ពុជា',
        'វិស្វកម្មឯកជនភាពជាអាទិភាព',
        'ភាពជាដៃគូប្រតិបត្តិករ និងក្រុមហ៊ុន',
      ],
    },
    whyUs: {
      tag: 'ហេតុអ្វី EVPin',
      titleLine1: 'បង្កើតឡើងសម្រាប់ផ្លូវនៅកម្ពុជា',
      titleLine2: 'មិនមែនកែសម្រួលពីបរទេសទេ។',
      sub: 'កម្មវិធី EV អន្តរជាតិភាគច្រើនខ្វះស្ថានីយ៍ក្នុងស្រុក ឈ្មោះជាភាសាខ្មែរ និងប្រភេទក្បាលសាកនៅកម្ពុជា។ EVPin ត្រូវបានរចនាឡើងជាពិសេសសម្រាប់ទីផ្សារនេះ។',
      items: [
        {
          num: '01',
          icon: '🇰🇭',
          title: 'រចនាសម្រាប់កម្ពុជាផ្ទាល់',
          text: 'បង្កើតឡើងសម្រាប់ស្ថានភាពផ្លូវក្នុងស្រុក តម្លៃជារៀល/ដុល្លារ និងប្រភេទក្បាលសាកពិតប្រាកដដូចជា CCS2, GB/T, CHAdeMO និង Type 2។',
        },
        {
          num: '02',
          icon: '🔌',
          title: 'ប្រមូលផ្តុំគ្រប់ប្រតិបត្តិករ',
          text: 'យើងរួមបញ្ចូល GoEV, PTT, TotalEnergies, Charge+, សណ្ឋាគារ និងស្ថានីយ៍ឯករាជ្យ ក្នុងផែនទីតែមួយដែលច្បាស់លាស់។',
        },
        {
          num: '03',
          icon: '🗣️',
          title: 'ពីរភាសាពេញលេញ (ខ្មែរ / EN)',
          text: 'រចនាតាំងពីដំបូងជាភាសាខ្មែរ និងអង់គ្លេស ដើម្បីឱ្យអ្នកបើកបរក្នុងស្រុក និងភ្ញៀវអន្តរជាតិប្រើប្រាស់បានយ៉ាងងាយស្រួល។',
        },
        {
          num: '04',
          icon: '✅',
          title: 'ទិន្នន័យផ្ទៀងផ្ទាត់ជាប្រចាំ',
          text: 'គាំទ្រដោយប្រព័ន្ធផ្ទៀងផ្ទាត់ស្ថានីយ៍ផ្ទាល់ ការរាយការណ៍ពីសហគមន៍អ្នកបើកបរ និងការធ្វើបច្ចុប្បន្នភាពដោយស្វ័យប្រវត្តិ។',
        },
        {
          num: '05',
          icon: '🛡️',
          title: 'ឯកជនភាពជាគោលការណ៍ស្នូល',
          text: 'គ្មានកម្មវិធីតាមដានផ្សាយពាណិជ្ជកម្ម គ្មានការរក្សាទុកប្រវត្តិទីតាំង GPS និងការពារទិន្នន័យដោយ Row Level Security។',
        },
        {
          num: '06',
          icon: '🤝',
          title: 'ត្រៀមរួចជាស្រេចសម្រាប់ដៃគូអាជីវកម្ម',
          text: 'ពីការរៀបចំផ្លូវសម្រាប់ក្រុមរថយន្តដឹកជញ្ជូន រហូតដល់ការចុះបញ្ជីស្ថានីយ៍ពាណិជ្ជកម្ម និងទិន្នន័យវិភាគសម្រាប់ប្រតិបត្តិករ។',
        },
      ],
    },
    finder: {
      tag: 'ស្វែងរកស្ថានីយ៍ផ្ទាល់',
      liveBadge: '● ទិន្នន័យផ្ទាល់',
      titleLine1: 'ស្វែងរកស្ថានីយ៍',
      titleLine2: 'នៅជិតអ្នក។',
      sub: 'ស្វែងរកតាមរាជធានី-ខេត្ត ប្រតិបត្តិករ ឬឈ្មោះស្ថានីយ៍ — ភ្ជាប់ផ្ទាល់ពីមូលដ្ឋានទិន្នន័យស្ថានីយ៍សាកថ្ម EVPin។',
      searchPlaceholder: 'ស្វែងរកខេត្ត ប្រតិបត្តិករ ឬឈ្មោះស្ថានីយ៍…',
      chargerTypeLabel: 'ប្រភេទឆ្នាំងសាក',
      regionLabel: 'រាជធានី / ខេត្ត',
      activeSuffix: 'កំពុងដំណើរការ',
      allProvinces: 'គ្រប់រាជធានី-ខេត្ត',
      allShort: 'ទាំងអស់',
      distanceLabel: 'ចម្ងាយពីភ្នំពេញ',
      allCambodia: 'ទូទាំងកម្ពុជា',
      loading: 'កំពុងទាញយកទិន្នន័យស្ថានីយ៍…',
      stationSingular: 'ស្ថានីយ៍',
      stationPlural: 'ស្ថានីយ៍',
      foundSuffix: 'ត្រូវបានរកឃើញ',
      noResultsLine1: 'មិនមានស្ថានីយ៍ត្រូវនឹងការស្វែងរកទេ។',
      noResultsLine2: 'សូមសាកល្បងកែសម្រួលតម្រងរបស់អ្នក។',
      verified: '✓ បានផ្ទៀងផ្ទាត់',
      staffOnSite: 'មានបុគ្គលិកប្រចាំការ',
      networkMapTitle: 'ផែនទីបណ្តាញស្ថានីយ៍កម្ពុជា',
      popupPower: 'កម្លាំងភ្លើង',
      popupPrice: 'តម្លៃ',
      popupHours: 'ម៉ោងបើក',
      popupFromPP: 'ពីភ្នំពេញ',
      navigate: '🧭 នាំផ្លូវ',
      openApp: 'បើកកម្មវិធី',
      typeFilters: [
        { value: 'all', label: 'គ្រប់ប្រភេទ' },
        { value: 'ultra', label: '⚡ លឿនបំផុត 120kW+' },
        { value: 'fast', label: '🔵 លឿន DC 60kW+' },
        { value: 'standard', label: '🟢 ធម្មតា DC' },
        { value: 'ac', label: '🟣 សាកយឺត AC' },
      ],
    },
    features: {
      tag: 'មុខងារសំខាន់ៗ',
      titleLine1: 'អ្វីៗគ្រប់យ៉ាងដែលអ្នកត្រូវការ',
      titleLine2: 'នៅតាមដងផ្លូវ។',
      sub: 'ចាប់ពីការស្វែងរកស្ថានីយ៍ជិតបំផុត រហូតដល់ការតាមដានប្រវត្តិសាកថ្ម — EVPin មានគ្រប់យ៉ាង។',
      items: [
        {
          icon: '🗺️',
          title: 'ស្វែងរកស្ថានីយ៍',
          text: 'មើលស្ថានីយ៍សាកថ្ម EV ទាំងអស់ទូទាំងកម្ពុជា។ ត្រងតាមប្រភេទឆ្នាំងសាក តម្រៀបតាមចម្ងាយ ឬតម្លៃ។',
          tags: ['DC លឿន', 'AC យឺត', 'តម្រៀបចម្ងាយ', 'តម្រៀបតម្លៃ'],
        },
        {
          icon: '📍',
          title: 'ព័ត៌មានលម្អិតស្ថានីយ៍',
          text: 'មើលកម្លាំងភ្លើងអតិបរមា ប្រភេទក្បាលសាក តម្លៃក្នុង ១ kWh ម៉ោងដំណើរការ និងកម្មវិធីត្រូវការ។',
          tags: ['កម្លាំង kW', 'តម្លៃ/kWh', 'ម៉ោងបើក', 'រក្សាទុក'],
        },
        {
          icon: '🧭',
          title: 'ការនាំផ្លូវ',
          text: 'ទទួលបានការនាំផ្លូវច្បាស់លាស់ទៅកាន់គ្រប់ស្ថានីយ៍ ជាមួយសញ្ញាពណ៌ងាយស្រួលចំណាំកម្លាំងសាក។',
          tags: ['នាំផ្លូវផ្ទាល់', 'សញ្ញាពណ៌', 'គម / ម'],
        },
        {
          icon: '⚡',
          title: 'តាមដានការសាកថ្ម',
          text: 'តាមដានការសាកថ្មផ្ទាល់ មើលថាមពលប្រើប្រាស់ តម្លៃ និងរយៈពេល ព្រមទាំងប្រវត្តិសាកថ្ម។',
          tags: ['ផ្ទាល់', 'តាមដាន kWh', 'ប្រវត្តិ'],
        },
        {
          icon: '💬',
          title: 'សហគមន៍អ្នកបើកបរ',
          text: 'អាន និងសរសេរការវាយតម្លៃស្ថានីយ៍ ចូលរួមពិភាក្សា និងចែករំលែកគន្លឹះប្រើប្រាស់ EV។',
          tags: ['វាយតម្លៃ', 'ពិភាក្សា', 'គន្លឹះ'],
        },
        {
          icon: '🆘',
          title: 'ជំនួយបន្ទាន់',
          text: 'ហៅជំនួយបន្ទាន់ដោយចុចតែម្តង ស្នើសុំសេវាជួយតាមផ្លូវ និងសំណួរញឹកញាប់សម្រាប់ករណីបន្ទាន់។',
          tags: ['ហៅបន្ទាន់', 'ជំនួយតាមផ្លូវ', 'សំណួរញឹកញាប់'],
        },
      ],
    },
    chargers: {
      tag: 'ប្រភេទឆ្នាំងសាក',
      titleLine1: 'បែងចែកពណ៌ច្បាស់លាស់',
      titleLine2: 'មើលភ្លាមដឹងភ្លែត។',
      sub: 'ផែនទី EVPin ប្រើពណ៌សម្គាល់ដើម្បីឱ្យអ្នកដឹងល្បឿនសាកភ្លាមៗមុនពេលចូលសាក។',
      kwLabel: 'កម្លាំង kW',
      items: [
        { cls: 'ultra', title: 'លឿនបំផុត (Ultra-Fast)', kw: '120+', text: 'សាក DC កម្លាំងខ្លាំង សន្សំពេលវេលា ស័ក្តិសមសម្រាប់ដំណើរឆ្ងាយតាមខេត្ត។' },
        { cls: 'fast', title: 'លឿន (Fast DC)', kw: '60+', text: 'មានច្រើននៅតាមទីតាំងពាណិជ្ជកម្ម ស្ថានីយ៍ប្រេង និងតំបន់សេវាកម្ម។' },
        { cls: 'standard', title: 'ធម្មតា (Standard DC)', kw: '22+', text: 'ស័ក្តិសមសម្រាប់ការចតរយៈពេលមធ្យមនៅផ្សារទំនើប និងសណ្ឋាគារ។' },
        { cls: 'ac', title: 'សាកយឺត (AC Slow)', kw: '3–7', text: 'ស័ក្តិសមសម្រាប់ការសាកពេញមួយយប់នៅផ្ទះ ខុនដូ ឬគោលដៅស្នាក់នៅ។' },
      ],
    },
    how: {
      tag: 'របៀបចាប់ផ្តើម',
      titleLine1: 'ចាប់ផ្តើមប្រើប្រាស់',
      titleLine2: 'ក្នុងពេលប៉ុន្មាននាទី។',
      steps: [
        { title: 'ទាញយក EVPin', text: 'ប្រើបានដោយឥតគិតថ្លៃលើ iOS, Android និងគេហទំព័រ។' },
        { title: 'បង្កើតគណនី', text: 'ចុះឈ្មោះដោយប្រើអ៊ីមែល ជាមួយប្រព័ន្ធសុវត្ថិភាព Supabase Auth។' },
        { title: 'ស្វែងរកស្ថានីយ៍', text: 'មើលលើផែនទី ឬបញ្ជី ត្រងតាមប្រភេទឆ្នាំងសាក និងតម្រៀបតាមចម្ងាយ។' },
        { title: 'ចាប់ផ្តើមសាកថ្ម', text: 'នាំផ្លូវ ដោតសាក និងតាមដានផ្ទាល់ ព្រមទាំងមើលប្រវត្តិសន្សំ CO₂។' },
      ],
    },
    regions: {
      tag: 'តំបន់គ្របដណ្តប់ផ្ទាល់',
      titleLine1: 'គ្របដណ្តប់ទូទាំង',
      titleLine2: 'ប្រទេសកម្ពុជា។',
      sub: 'បញ្ជីរាជធានី-ខេត្តត្រូវបានទាញយកផ្ទាល់ពីមូលដ្ឋានទិន្នន័យស្ថានីយ៍សាកថ្ម។ ចុចលើខេត្តណាមួយដើម្បីមើលស្ថានីយ៍។',
    },
    privacy: {
      tag: 'ឯកជនភាព',
      titleLine1: 'ទិន្នន័យរបស់អ្នក',
      titleLine2: 'ជារបស់អ្នក។',
      items: [
        { icon: '📍', title: 'ទីតាំង — មិនត្រូវបានរក្សាទុក', text: 'ទីតាំងរបស់អ្នកប្រើសម្រាប់ស្វែងរកស្ថានីយ៍ជិតៗប៉ុណ្ណោះ ហើយមិនត្រូវបានរក្សាទុកលើម៉ាស៊ីនមេទេ។' },
        { icon: '🔒', title: 'ការចូលប្រើប្រកបដោយសុវត្ថិភាព', text: 'ឈ្មោះ អ៊ីមែល និងទូរសព្ទត្រូវបានការពារដោយ Supabase Auth និង Row Level Security។' },
        { icon: '👁️', title: 'ទិន្នន័យសាកថ្មជាឯកជន', text: 'កំណត់ត្រាការសាកថ្មអាចមើលឃើញតែម្ចាស់គណនីប៉ុណ្ណោះ គ្មានអ្នកផ្សេងអាចមើលបានទេ។' },
        { icon: '🚫', title: 'គ្មានការតាមដានពីភាគីទីបី', text: 'គ្មានកម្មវិធីតាមដានផ្សាយពាណិជ្ជកម្ម។ អ្នកអាចបិទការចែករំលែកទីតាំងបានគ្រប់ពេល។' },
      ],
      visualTitleLine1: 'រចនាដោយគិតគូរ',
      visualTitleLine2: 'ឯកជនភាពជាចម្បង។',
      visualBody: 'EVPin ត្រូវបានបង្កើតឡើងដោយយកឯកជនភាពអ្នកប្រើប្រាស់ជាគោលការណ៍ស្នូលតាំងពីដំបូង។',
    },
    platforms: {
      tag: 'វេទិកាគាំទ្រ',
      titleLine1: 'ដំណើរការគ្រប់ទីកន្លែង',
      titleLine2: 'ដែលអ្នកបើកបរ។',
      items: [
        { icon: '📱', name: 'iOS', badge: 'គាំទ្រពេញលេញ', lines: ['ផែនទីដើម និង', 'មុខងារពេញលេញ'] },
        { icon: '🤖', name: 'Android', badge: 'គាំទ្រពេញលេញ', lines: ['ផែនទីដើម និង', 'មុខងារពេញលេញ'] },
        { icon: '🌐', name: 'Web', badge: 'គាំទ្រពេញលេញ', lines: ['បញ្ជីស្ថានីយ៍ និង', 'មុខងារសំខាន់ៗ'] },
      ],
    },
    corporate: {
      tag: 'ដៃគូសហការ និងអាជីវកម្ម',
      title: 'សហការជាមួយ EVPin។',
      sub: 'មិនថាអ្នកជាប្រតិបត្តិករស្ថានីយ៍សាកថ្ម គ្រប់គ្រងក្រុមរថយន្តអគ្គិសនី ឬជាម្ចាស់ទីតាំងពាណិជ្ជកម្ម — សូមរួមគ្នាអភិវឌ្ឍប្រព័ន្ធ EV នៅកម្ពុជា។',
      tracks: [
        { icon: '⚡', title: 'ប្រតិបត្តិករស្ថានីយ៍សាកថ្ម (CPOs)', text: 'ចុះបញ្ជី ផ្ទៀងផ្ទាត់ និងធ្វើបច្ចុប្បន្នភាពស្ថានីយ៍របស់អ្នកផ្ទាល់លើ iOS, Android និង Web។' },
        { icon: '🚐', title: 'ក្រុមរថយន្តដឹកជញ្ជូន និងសហគ្រាស', text: 'ទិន្នន័យគ្របដណ្តប់តាមផ្លូវ ការរៀបចំផែនការសាកថ្ម និងការគាំទ្រសម្រាប់ក្រុមរថយន្តអគ្គិសនី។' },
        { icon: '🏨', title: 'ផ្សារទំនើប សណ្ឋាគារ និងអចលនទ្រព្យ', text: 'ទាក់ទាញអតិថិជន EV មកកាន់ទីតាំងរបស់អ្នក ដោយបង្ហាញស្ថានីយ៍សាកថ្ម និងម៉ោងសេវាកម្មច្បាស់លាស់។' },
        { icon: '🏛️', title: 'ស្ថាប័នរដ្ឋ អង្គការ និងវិនិយោគិន', text: 'សហការលើទិន្នន័យហេដ្ឋារចនាសម្ព័ន្ធ EV ថាមពលស្អាត និងភាពជាដៃគូយុទ្ធសាស្ត្រ។' },
      ],
      directLabel: 'ទំនាក់ទំនងផ្នែកដៃគូផ្ទាល់',
      location: 'ភ្នំពេញ ប្រទេសកម្ពុជា',
      formTitle: 'ទម្រង់ទំនាក់ទំនងសហគ្រាស',
      formSub: 'ប្រាប់យើងអំពីស្ថាប័នរបស់អ្នក និងរបៀបដែលយើងអាចសហការគ្នា។',
      nameLabel: 'ឈ្មោះពេញ *',
      namePlaceholder: 'សុខា ចាន់',
      companyLabel: 'ក្រុមហ៊ុន / ស្ថាប័ន *',
      companyPlaceholder: 'ឈ្មោះក្រុមហ៊ុន',
      emailLabel: 'អ៊ីមែលការងារ *',
      phoneLabel: 'ទូរសព្ទ / Telegram',
      typeLabel: 'ប្រភេទសំណើ',
      messageLabel: 'សាររបស់អ្នក *',
      messagePlaceholder: 'សូមចែករំលែកព័ត៌មានអំពីស្ថានីយ៍ ក្រុមរថយន្ត ឬគោលបំណងសហការ…',
      submitBtn: 'ផ្ញើសំណើសហការ →',
      errorRequired: 'សូមបំពេញឈ្មោះ ក្រុមហ៊ុន អ៊ីមែលការងារ និងសាររបស់អ្នក។',
      errorEmail: 'សូមបញ្ចូលអាសយដ្ឋានអ៊ីមែលដែលត្រឹមត្រូវ។',
      successTitle: 'សំណើត្រូវបានរៀបចំរួចរាល់',
      successBodyPrefix: 'សូមអរគុណ',
      successBodyMid: 'សំណើសហការរបស់អ្នកត្រូវបានរៀបចំសម្រាប់ក្រុមការងារដៃគូរបស់យើងតាមរយៈ',
      openEmailBtn: 'បើកកម្មវិធីអ៊ីមែល →',
      sendAnotherBtn: 'ផ្ញើសំណើផ្សេងទៀត',
      inquiryTypes: [
        'ប្រតិបត្តិករស្ថានីយ៍ / ចុះបញ្ជីស្ថានីយ៍',
        'ក្រុមរថយន្តដឹកជញ្ជូន និងសហគ្រាស',
        'ម្ចាស់ទីតាំង / សណ្ឋាគារ / ផ្សារទំនើប',
        'ការវិនិយោគ និងភាពជាដៃគូយុទ្ធសាស្ត្រ',
        'សារព័ត៌មាន និងផ្សព្វផ្សាយ',
        'សំណើសហគ្រាសផ្សេងៗ',
      ],
    },
    download: {
      title: 'ត្រៀមខ្លួនសាកថ្មហើយឬនៅ?',
      sub: 'ទាញយក EVPin ដោយឥតគិតថ្លៃ ហើយស្វែងរកស្ថានីយ៍ជិតអ្នកបំផុតថ្ងៃនេះ។',
      items: [
        { icon: '🍎', small: 'ទាញយកនៅលើ', store: 'App Store', href: '#' },
        { icon: '▶️', small: 'ទាញយកនៅលើ', store: 'Google Play', href: '#' },
        { icon: '🌐', small: 'បើកតាមរយៈ', store: 'Browser', href: '#' },
      ],
    },
    footer: {
      links: [
        { label: 'អំពីយើង', href: '#about' },
        { label: 'ស្ថាបនិក', href: '#founder' },
        { label: 'ហេតុអ្វី EVPin', href: '#why-us' },
        { label: 'ស្វែងរកស្ថានីយ៍', href: '#finder' },
        { label: 'តំបន់គ្របដណ្តប់', href: '#regions' },
        { label: 'ដៃគូសហការ', href: '#corporate' },
        { label: 'ឯកជនភាព', href: '#privacy' },
      ],
      rights: 'EVPin. រក្សាសិទ្ធិគ្រប់យ៉ាង។',
    },
  },
};
