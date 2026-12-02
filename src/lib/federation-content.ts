export type NavItem = {
  label: string;
  href: string;
};

export type BrandConfig = {
  name: string;
  shortName: string;
  url: string;
  description: string;
  tagline: string;
  announcement: {
    text: string;
    label: string;
    href: string;
  };
};

export type Metric = {
  value: string;
  label: string;
  detail?: string;
};

export type ChapterLead = {
  name: string;
  role: string;
  initials: string;
};

export type Chapter = {
  slug: string;
  name: string;
  city: string;
  region: "Türkiye" | "Diaspora Europe";
  summary: string;
  personality: string;
  audience: string;
  signature: string;
  heroImage: string;
  focus: string[];
  metrics: Metric[];
  leaders: ChapterLead[];
  joinPitch: string;
};

export type Program = {
  slug: string;
  title: string;
  summary: string;
  format: string;
  cadence: string;
  audience: string;
  image: string;
  highlights: string[];
};

export type Event = {
  slug: string;
  title: string;
  status: "Upcoming" | "Past";
  track: "Flagship" | "Chapter" | "Network";
  date: string;
  location: string;
  chapter: string;
  summary: string;
  image: string;
  tags: string[];
};

export type Story = {
  slug: string;
  title: string;
  category: "Announcement" | "Chapter Story" | "Campaign" | "Event Recap" | "Member Voice";
  date: string;
  author: string;
  readingTime: string;
  excerpt: string;
  image: string;
  tags: string[];
  chapterSlug?: string;
  pullQuote: string;
  body: string[];
};

export type JournalEntry = {
  title: string;
  format: string;
  season: string;
  summary: string;
  theme: string;
};

export type Leader = {
  slug: string;
  name: string;
  role: string;
  base: string;
  tier: "National" | "Chapter";
  initials: string;
  summary: string;
  quote: string;
  focus: string[];
  chapterSlug?: string;
};

export type FAQItem = {
  question: string;
  answer: string;
};

export type ContactChannel = {
  title: string;
  description: string;
  detail: string;
  href: string;
  icon: "mail" | "phone" | "map-pin" | "megaphone";
};

export type GalleryItem = {
  title: string;
  caption: string;
  category: "Chapters" | "Events" | "Service" | "Culture";
  image: string;
  chapterSlug?: string;
};

export type ValueCard = {
  title: string;
  description: string;
};

export type TimelineItem = {
  year: string;
  title: string;
  description: string;
};

const media = {
  summit:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDITwyjDQCGI1TqgrNqO8RklWIpmaLkhS6LqL9VqHkE3t1YBITn0DF8Gv-Gvxc4HryjgyloJiCCOF7ZXHdWcO1iAc8SxswA58Ie6IOMMNqk8-ywxkXbdB-JFyb8pNyMuj3E07qddM9qlidi4fnZN3pzdbAqtptoWbQ5rvaQWoBLG3x7KMbbfek95ESgdWVhVs_khEfd8T7boHUFc7COjzVMGAvYsZaNwgCnQPe7dnIj6U9DWEeevQZA7ULmFcRTO-HBDyO3XrS1xQ",
  volunteer:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAIzu76_U9WWpm_MbssbQxKfoR7FgqgdJhfQzw-G-SdvXyYFYq2BYYq_7iAu4GCM5L3F4hkmDNW3Bcniak0LMbR0J73fEPe5DH3ehQoKn1xg1tvacu1QRn1oLZ-lz17hUBOYvNoZ2jyS1tCtzc5ZgPAVS3zlO6ZDs38SudBuiPdYFe0Hmub__O6uJoWYQf7GOV1xlWKdzqvLibrAUo_YBz5VYJ8kpUoWudOpsbjHSoH-lS5Q0lYyiad9JHydj8LZTpxWVI6FLKzkg",
  lecture:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuD1ss4dLkcYvG7JBUCPIq1A_9lx1IrbYsnFcQUP81JN23DxWHo6NjPGq4LLU8WRd6W8k66xTpnTeW3y-s8thyncbKt3UaaIGVkoaP3-i_CIPSYiJd0HeXDS00ftZLznZm3lVmGLZkSvdPiCHix41Q99wWLlox1Lqr18KCuR9NyFqi-O1YFslSdU__Iss2momwK1wxzsw9yyeUlo2UOk_9NrjTLm6Zx4hsvTeSi2sv11VS3U0pGcndz3vxePlx63BfRnZjHuKP5wUQ",
  gathering:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAcXVkRANJ2Y1_0FkPYQL_wDpJm-tBnMHjNbLf72cjcqRv_zA4RotG15vZI19ZEBBx1GZMgaArzT3X7qsnUA8Rl6RL-t6E_HIshXeLXpQPFqiuX2aUPgEc9uWYcNETJ8Uraa1ZFzNF21kY9rLNSbvz681tGlCUAr4P6H43lTiAInuFIb22a62U6jaqHonCqW_JjggFACvBZNaz2DHP3VHjVMT8nNs9HrbVIJmNjXQ4s0EJ01w2HOjoPZfTE0YLwitDyQqtInoxvGw",
  study:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDqxanbn1F212GF5nTylnBBhOqi718yquiIUn68fQNnFKmqcNaKLehySHHjCuB_l2nSleKkXsKQCDZSyEN9MlMZhB3ajmaqffbOuWZvXi9z0C8FQtH-AhwkrjZLFINg9JjYiYzaWLgOjWI5VQOM4rGB-xmEGzntrm3AEE2eKKpeXgMqI6FXRhNRRNy4xoN3D8o5bIiHYNhDpbZNjtHI-RzFNV3clVYRKcz12ZUb5EsgZGFsECPSXP6kD_dJYDPFq2SzLGkb2YeXNQ",
  library:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuC_1dcrcfWxy42nx01U2zxUhWDTn6b4RdbRBSi1IDtf2BsNcKrbAGOoxwEA_hpoC2DTxfFt2QnMqGoCNIzYVdqCu3jqUngShNf0Vuhm-L-r7dv2hcG0_bt0XI_JTS9Mw9Stltq8mhyWdCxOBLayD_MkTKFE9Ig_SCGNWifiCugnH5tElR4KRsGc7C04Ge3S-QiwCEs7o88cKKRbq6hTd5XH1q5YBjULqst303zLIGk5TThsxnNDscu6VMI5g1hg2Tt03ykJPzw_CA",
};

export const brand: BrandConfig = {
  name: "Turkish Student Federation",
  shortName: "TSF",
  url: "https://turkishstudentfederation.org",
  description:
    "A federation for Turkish students building chapter life, public confidence, cultural continuity, and serious student leadership across campuses and cities.",
  tagline: "One network for Turkish students building chapter life, confidence, and belonging across cities.",
  announcement: {
    text: "Autumn chapter assembly registrations are open for local delegates and first-time members.",
    label: "Start Your Application",
    href: "/join",
  },
};

export const navigation: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Chapters", href: "/chapters" },
  { label: "Programs", href: "/programs" },
  { label: "Events", href: "/events" },
  { label: "News", href: "/news" },
  { label: "Journal", href: "/journal" },
  { label: "Leadership", href: "/leadership" },
  { label: "Contact", href: "/contact" },
];

export const footerGroups = [
  {
    title: "Federation",
    links: [
      { label: "About", href: "/about" },
      { label: "Leadership", href: "/leadership" },
      { label: "Journal", href: "/journal" },
    ],
  },
  {
    title: "Student Life",
    links: [
      { label: "Chapters", href: "/chapters" },
      { label: "Programs", href: "/programs" },
      { label: "Events", href: "/events" },
    ],
  },
  {
    title: "Get Involved",
    links: [
      { label: "Join", href: "/join" },
      { label: "Contact", href: "/contact" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
];

export const homeMetrics: Metric[] = [
  { value: "28", label: "Active chapter committees", detail: "Türkiye and diaspora Europe" },
  { value: "64", label: "Campus partnerships and student societies", detail: "Local host campuses" },
  { value: "14", label: "Flagship programs in the annual cycle", detail: "Leadership, culture, service" },
  { value: "9.2k", label: "Students reached through chapter life", detail: "Events, mentoring, publication" },
];

export const federationValues: ValueCard[] = [
  {
    title: "Belonging With Standards",
    description:
      "TSF is warm, but not vague. Chapters are designed to feel socially open while still asking for reliability, care, and serious student conduct.",
  },
  {
    title: "Culture In Public",
    description:
      "The federation treats Turkish identity as something to be lived in conversation, hospitality, language, and visible chapter rituals rather than decorative branding.",
  },
  {
    title: "Local Chapters, Shared Discipline",
    description:
      "Every chapter has its own character, but the federation keeps a common cadence for recruitment, student care, media quality, and flagship programming.",
  },
  {
    title: "Student Leadership That Scales",
    description:
      "Members do not stay passive. They progress into convening, programming, logistics, publication, and representation roles with clear support.",
  },
];

export const historyTimeline: TimelineItem[] = [
  {
    year: "2018",
    title: "The first cross-campus coordination table",
    description:
      "Student organizers from Ankara, Istanbul, and Izmir started a shared rhythm of chapter visits, mentoring, and annual planning instead of isolated local work.",
  },
  {
    year: "2020",
    title: "Digital chapter life becomes a federation habit",
    description:
      "Online seminars, reading rooms, and cross-city student support made the network feel national rather than event-based.",
  },
  {
    year: "2023",
    title: "Diaspora chapters join the calendar",
    description:
      "Berlin, Rotterdam, and London chapters brought an explicitly international layer to the federation’s student identity and public programming.",
  },
  {
    year: "2026",
    title: "The federation moves into a unified public platform",
    description:
      "This product phase presents TSF as one coherent institution with clear routes for chapters, membership, journalism, and event culture.",
  },
];

export const chapters: Chapter[] = [
  {
    slug: "istanbul-bosphorus",
    name: "Istanbul Bosphorus Chapter",
    city: "Istanbul",
    region: "Türkiye",
    summary:
      "A large chapter built around chapter rituals, wide campus presence, and a calendar that moves easily between discussion, culture, and service.",
    personality:
      "The federation’s most visible chapter. Istanbul blends disciplined programming with a social rhythm that feels generous, urban, and unmistakably local.",
    audience: "Students from major public and foundation universities across the city.",
    signature: "Bosphorus Assembly Night",
    heroImage: media.summit,
    focus: ["Campus organizing", "Culture nights", "Mentor pairings", "Media volunteers"],
    metrics: [
      { value: "1.8k", label: "Students in annual reach" },
      { value: "11", label: "Lead campuses in the city" },
      { value: "34", label: "Volunteer conveners" },
    ],
    leaders: [
      { name: "Merve Duran", role: "Chapter Chair", initials: "MD" },
      { name: "Burak Topal", role: "Program Lead", initials: "BT" },
    ],
    joinPitch:
      "Best for students who want a chapter with serious pace, visible public life, and room to step into responsibility quickly.",
  },
  {
    slug: "ankara-civic",
    name: "Ankara Civic Chapter",
    city: "Ankara",
    region: "Türkiye",
    summary:
      "A chapter shaped by policy discussions, student representation, and a strong culture of debate, drafting, and civic confidence.",
    personality:
      "Ankara is quieter than Istanbul on the surface, but stronger in structured conversation. It suits students who want substance, policy language, and careful organization.",
    audience: "Students working at the intersection of campus life, policy, and public leadership.",
    signature: "Student Briefing Series",
    heroImage: media.lecture,
    focus: ["Policy labs", "Debate sessions", "Campus representatives", "Research notes"],
    metrics: [
      { value: "720", label: "Students reached through briefings" },
      { value: "6", label: "Institutions with regular chapter programming" },
      { value: "18", label: "Rotating student delegates" },
    ],
    leaders: [
      { name: "Deniz Yilmaz", role: "Chapter Chair", initials: "DY" },
      { name: "Rabia Karaca", role: "Debate Convenor", initials: "RK" },
    ],
    joinPitch:
      "Best for students looking for public confidence, argument discipline, and a chapter that turns ideas into visible representation.",
  },
  {
    slug: "izmir-harbour",
    name: "Izmir Harbour Chapter",
    city: "Izmir",
    region: "Türkiye",
    summary:
      "A creative coastal chapter balancing student culture, mentorship, and a lighter but still serious chapter atmosphere.",
    personality:
      "Izmir has a softer tone, but it does not drift. The chapter is known for hospitality, design-minded programming, and student care that feels personal.",
    audience: "Students drawn to cultural programming, chapter hospitality, and peer-led support.",
    signature: "Harbour Culture Weekend",
    heroImage: media.gathering,
    focus: ["Creative programming", "Welcome circles", "Peer support", "Volunteer drives"],
    metrics: [
      { value: "540", label: "Annual member participation" },
      { value: "5", label: "Campus circles" },
      { value: "12", label: "Chapter mentors" },
    ],
    leaders: [
      { name: "Aylin Erdem", role: "Chapter Chair", initials: "AE" },
      { name: "Ozan Demir", role: "Culture Lead", initials: "OD" },
    ],
    joinPitch:
      "Best for students who want a chapter that is socially warm, design-aware, and strong on first-year belonging.",
  },
  {
    slug: "berlin-bridge",
    name: "Berlin Bridge Chapter",
    city: "Berlin",
    region: "Diaspora Europe",
    summary:
      "A diaspora chapter connecting Turkish students to each other, to home, and to a wider public culture of study, language, and civic ease.",
    personality:
      "Berlin is bridge-building by instinct. It is where students who move between languages, institutions, and public worlds find a chapter with clarity.",
    audience: "Students navigating diaspora identity, exchange life, and cross-border networks.",
    signature: "Bridge Table",
    heroImage: media.volunteer,
    focus: ["Diaspora networking", "Language circles", "Exchange mentoring", "Public culture"],
    metrics: [
      { value: "610", label: "Diaspora students engaged" },
      { value: "8", label: "Partner campuses and societies" },
      { value: "4", label: "Cross-city collaborations each term" },
    ],
    leaders: [
      { name: "Kaan Eren", role: "Chapter Chair", initials: "KE" },
      { name: "Selma Inan", role: "Community Lead", initials: "SI" },
    ],
    joinPitch:
      "Best for students who want Turkish chapter life in Europe without losing seriousness, language, or professional ambition.",
  },
  {
    slug: "rotterdam-haven",
    name: "Rotterdam Haven Chapter",
    city: "Rotterdam",
    region: "Diaspora Europe",
    summary:
      "A chapter known for career exchange, alumni dinners, and practical pathways for internationally mobile students.",
    personality:
      "Rotterdam feels future-facing. It is the chapter for students who want strong chapter warmth without separating professional growth from community life.",
    audience: "Students interested in alumni links, internships, and international career confidence.",
    signature: "Port City Exchange",
    heroImage: media.study,
    focus: ["Career tables", "Alumni links", "Mentor office hours", "Professional etiquette"],
    metrics: [
      { value: "430", label: "Students in career exchange cycle" },
      { value: "22", label: "Volunteer alumni mentors" },
      { value: "9", label: "Industry roundtables yearly" },
    ],
    leaders: [
      { name: "Ece Solak", role: "Chapter Chair", initials: "ES" },
      { name: "Yusuf Cakir", role: "Career Lead", initials: "YC" },
    ],
    joinPitch:
      "Best for students who want chapter life to strengthen both social belonging and international career direction.",
  },
  {
    slug: "london-anatolia",
    name: "London Anatolia Chapter",
    city: "London",
    region: "Diaspora Europe",
    summary:
      "A large diaspora chapter with a strong first-year welcome culture, energetic public programming, and visible federation media output.",
    personality:
      "London is the federation’s loudest diaspora chapter in the best sense: high-energy, media-literate, and always turning chapter life into public momentum.",
    audience: "Students seeking a lively chapter with media, event production, and fast pathways into volunteering.",
    signature: "Anatolia House Weekender",
    heroImage: media.library,
    focus: ["Media teams", "Orientation welcome", "Major events", "Chapter rituals"],
    metrics: [
      { value: "1.1k", label: "Students reached in the city" },
      { value: "7", label: "Flagship gatherings per year" },
      { value: "29", label: "Volunteer operators" },
    ],
    leaders: [
      { name: "Hale Cevik", role: "Chapter Chair", initials: "HC" },
      { name: "Arda Keskin", role: "Media Lead", initials: "AK" },
    ],
    joinPitch:
      "Best for students who want a high-energy chapter with visible events, production culture, and a strong welcome for new arrivals.",
  },
];

export const programs: Program[] = [
  {
    slug: "leadership-academy",
    title: "Leadership Academy",
    summary:
      "A federation-wide formation track for chapter conveners, event leads, moderators, and students moving into visible responsibility.",
    format: "Hybrid seminars and chapter workshops",
    cadence: "12-week cycle",
    audience: "Returning members and emerging chapter leads",
    image: media.lecture,
    highlights: ["Chairing and facilitation", "Event operations", "Speaking with confidence"],
  },
  {
    slug: "mentorship-circles",
    title: "Mentorship Circles",
    summary:
      "Small-group student support built around academic guidance, chapter belonging, and the social confidence required to settle quickly.",
    format: "Local circles with federation-wide check-ins",
    cadence: "Semester rhythm",
    audience: "First-year students and recent arrivals",
    image: media.study,
    highlights: ["First-month orientation", "Peer-led support", "Academic navigation"],
  },
  {
    slug: "culture-lab",
    title: "Culture Lab",
    summary:
      "A programming stream for language, literature, cinema, and hospitality formats that make Turkish identity feel present without turning it into surface branding.",
    format: "Chapter-hosted culture nights and labs",
    cadence: "Monthly",
    audience: "Members building public-facing cultural life",
    image: media.gathering,
    highlights: ["Conversation tables", "Cultural curation", "Host training"],
  },
  {
    slug: "career-exchange",
    title: "Career Exchange",
    summary:
      "A practical network linking students with alumni, internship pathways, etiquette sessions, and city-specific professional circles.",
    format: "Panels, office hours, and alumni dinners",
    cadence: "Quarterly intensives",
    audience: "Students preparing for internships and early careers",
    image: media.library,
    highlights: ["Alumni access", "Professional confidence", "City-specific opportunity maps"],
  },
  {
    slug: "service-week",
    title: "Service Week",
    summary:
      "The federation’s visible public-service format, connecting chapter volunteers to food drives, student support, and city-facing solidarity work.",
    format: "Local action with a shared federation brief",
    cadence: "Two major cycles yearly",
    audience: "Students who want visible work with real public presence",
    image: media.volunteer,
    highlights: ["Volunteer deployment", "Public coordination", "Mutual aid logistics"],
  },
];

export const events: Event[] = [
  {
    slug: "federation-autumn-assembly",
    title: "Federation Autumn Assembly",
    status: "Upcoming",
    track: "Flagship",
    date: "October 18, 2026",
    location: "Istanbul",
    chapter: "Istanbul Bosphorus Chapter",
    summary:
      "The federation’s main annual convening for chapter delegates, public programming, student leadership briefings, and membership culture.",
    image: media.summit,
    tags: ["Assembly", "Leadership", "Chapters"],
  },
  {
    slug: "ankara-policy-lab",
    title: "Ankara Policy Lab",
    status: "Upcoming",
    track: "Network",
    date: "November 06, 2026",
    location: "Ankara",
    chapter: "Ankara Civic Chapter",
    summary:
      "A federation briefing day focused on student representation, public language, and policy literacy for chapter officers.",
    image: media.lecture,
    tags: ["Representation", "Policy", "Delegates"],
  },
  {
    slug: "berlin-bridge-sofra",
    title: "Berlin Bridge Sofra Night",
    status: "Upcoming",
    track: "Chapter",
    date: "November 14, 2026",
    location: "Berlin",
    chapter: "Berlin Bridge Chapter",
    summary:
      "A public-facing chapter evening designed for new students who want an immediate first entry into diaspora chapter life.",
    image: media.gathering,
    tags: ["Culture", "Welcome", "Diaspora"],
  },
  {
    slug: "rotterdam-career-room",
    title: "Rotterdam Career Room",
    status: "Past",
    track: "Chapter",
    date: "March 09, 2026",
    location: "Rotterdam",
    chapter: "Rotterdam Haven Chapter",
    summary:
      "An alumni-intensive evening where students practised networking, interview framing, and international career etiquette.",
    image: media.library,
    tags: ["Career", "Alumni", "Networking"],
  },
  {
    slug: "service-week-city-drive",
    title: "Service Week City Drive",
    status: "Past",
    track: "Flagship",
    date: "February 20, 2026",
    location: "Multiple Cities",
    chapter: "Federation-wide",
    summary:
      "A shared public-service cycle running across local chapters, combining food support, student care, and disciplined volunteer deployment.",
    image: media.volunteer,
    tags: ["Service", "Volunteering", "Federation"],
  },
  {
    slug: "london-orientation-weekend",
    title: "London Orientation Weekend",
    status: "Past",
    track: "Network",
    date: "January 24, 2026",
    location: "London",
    chapter: "London Anatolia Chapter",
    summary:
      "A high-energy weekend for new arrivals, chapter volunteering, and media production around first-semester student life.",
    image: media.study,
    tags: ["Welcome", "Media", "First-year"],
  },
];

export const stories: Story[] = [
  {
    slug: "chapter-life-now-has-a-clear-public-shape",
    title: "Chapter life now has a clear public shape",
    category: "Announcement",
    date: "April 18, 2026",
    author: "Federation Desk",
    readingTime: "4 min read",
    excerpt:
      "TSF is moving from a loose patchwork of public pages into one route-based federation platform for chapters, membership, and publishing.",
    image: media.summit,
    tags: ["Platform", "Federation"],
    pullQuote:
      "The point of the new platform is not design for design’s sake. It is to make the federation feel as organized in public as it already is in chapter life.",
    body: [
      "For years, TSF’s strength lived in people, not presentation. Chapters knew how to host, welcome, mentor, and coordinate. What the federation lacked was a public experience that could hold all of that activity together without flattening it.",
      "The new platform gives each chapter a visible place inside one institution. Students can now understand the federation as a network with local character, not a generic organization with a single homepage and no map of its actual life.",
      "This matters for membership. First impressions shape whether a student trusts the invitation, sees themselves in the network, and understands where to start. A strong public surface removes that friction.",
      "The redesign also gives the federation a proper editorial layer. News, chapter stories, and journal-style publishing are no longer decorative extras. They are part of how the federation explains itself and records its work.",
    ],
  },
  {
    slug: "istanbul-bosphorus-built-a-better-first-month",
    title: "Istanbul Bosphorus built a better first month for new students",
    category: "Chapter Story",
    date: "April 10, 2026",
    author: "Nisa Tas",
    readingTime: "5 min read",
    excerpt:
      "The Istanbul chapter redesigned its welcome cycle around smaller tables, early follow-up, and volunteer hosts who stayed visible after the first event.",
    image: media.gathering,
    tags: ["Istanbul", "Welcome", "Mentorship"],
    chapterSlug: "istanbul-bosphorus",
    pullQuote:
      "The strongest welcome is not the loudest one. It is the one that keeps someone from disappearing after week one.",
    body: [
      "The Bosphorus chapter used to rely on one major opening event and a handful of social posts. Attendance looked healthy, but retention told a different story. Students were excited in the room and then hard to reach afterwards.",
      "This year the chapter changed the rhythm. Instead of one large intake, students were invited into smaller welcome tables, each with a named volunteer lead, a follow-up cadence, and a clear path into chapter life.",
      "That shift made the chapter feel legible. Students knew who to message, which program matched their pace, and what the next month would actually look like.",
      "The result was not only stronger attendance later in the semester. It was stronger trust. New members started to feel they had entered a chapter, not just attended an event.",
    ],
  },
  {
    slug: "service-week-proved-visibility-can-be-useful",
    title: "Service Week proved that visibility can still be useful",
    category: "Campaign",
    date: "March 24, 2026",
    author: "Murat Demir",
    readingTime: "6 min read",
    excerpt:
      "The federation’s winter service cycle showed how public-facing student work can stay disciplined, practical, and credible when local chapters share one brief.",
    image: media.volunteer,
    tags: ["Service", "Public Work", "Chapters"],
    pullQuote:
      "Visibility becomes shallow when it replaces work. It becomes powerful when it helps people find the work and trust it.",
    body: [
      "Service Week was intentionally simple. Each chapter received the same operating brief, the same public language, and a small amount of room to adapt delivery to local conditions.",
      "That prevented the usual fragmentation. Students in different cities were doing different tasks, but the federation still looked like one body acting with one standard.",
      "The campaign also corrected a common problem in student volunteering: scattered goodwill without follow-through. Chapters had reporting deadlines, named leads, and visible public notes after each delivery cycle.",
      "Students came away with a clearer sense of what disciplined service feels like. It was practical, local, and relational rather than performative.",
    ],
  },
  {
    slug: "rotterdam-career-room-made-alumni-feel-nearby",
    title: "Rotterdam Career Room made alumni feel nearby",
    category: "Event Recap",
    date: "March 12, 2026",
    author: "Ece Solak",
    readingTime: "4 min read",
    excerpt:
      "By keeping the room small, the questions precise, and the tone warm, Rotterdam created a professional event that still felt like chapter life.",
    image: media.library,
    tags: ["Career", "Rotterdam", "Alumni"],
    chapterSlug: "rotterdam-haven",
    pullQuote:
      "Professional confidence grows faster when the room feels close enough to ask the question you would normally keep to yourself.",
    body: [
      "Too many career events reproduce distance. Students listen, collect a few notes, and leave without the confidence to act. Rotterdam wanted the opposite.",
      "The Career Room was structured around small tables, concise prompts, and alumni hosts who were asked to speak plainly rather than perform expertise.",
      "Students discussed internships, workplace etiquette, and the less visible side of international mobility: how to enter professional spaces without losing social ease.",
      "What made the evening work was not just the content. It was the chapter atmosphere around it. Students felt held by the room, which made the advice stick.",
    ],
  },
  {
    slug: "why-members-stay-after-the-first-semester",
    title: "Why members stay after the first semester",
    category: "Member Voice",
    date: "February 28, 2026",
    author: "Selin Aydin",
    readingTime: "7 min read",
    excerpt:
      "Students usually join for friendship, but they remain when chapter life becomes a place where reliability, confidence, and responsibility start to grow.",
    image: media.study,
    tags: ["Membership", "Student Life"],
    pullQuote:
      "People rarely stay because a chapter looks busy. They stay because they begin to feel useful inside it.",
    body: [
      "There is a difference between attending and belonging. A student can enjoy a semester of events without ever feeling that the chapter knows them, needs them, or trusts them with anything meaningful.",
      "TSF chapters that retain members well have one thing in common: they move students from spectator positions into modest but real forms of responsibility.",
      "That may begin with hosting, photography, setup, moderation, or follow-up calls. None of these roles are glamorous, but they give students a reason to return that is deeper than entertainment.",
      "The federation’s best chapters understand this. They build belonging through practice, not just atmosphere.",
    ],
  },
];

export const journalEntries: JournalEntry[] = [
  {
    title: "Field Notes on Chapter Hospitality",
    format: "Longform essay",
    season: "Spring 2026",
    summary:
      "A journal-style reflection on why the table, the welcome rhythm, and follow-up discipline matter more than loud branding in student life.",
    theme: "Hospitality and chapter culture",
  },
  {
    title: "Annual Federation Brief",
    format: "Report",
    season: "2025 Review",
    summary:
      "A visual brief documenting chapter growth, member care, flagship programs, and the federation’s expanding public presence.",
    theme: "Institutional confidence",
  },
  {
    title: "The Student Host Manual",
    format: "Practical guide",
    season: "Edition 02",
    summary:
      "A field guide for chapter volunteers covering hosting, follow-up, small-group conversation, and room design for student gatherings.",
    theme: "Operations and care",
  },
  {
    title: "Cities, Chapters, Memory",
    format: "Photo essay",
    season: "Summer 2026",
    summary:
      "A slower visual record of chapter rooms, student rituals, and the texture of Turkish student life across multiple cities.",
    theme: "Federation identity",
  },
];

export const leaders: Leader[] = [
  {
    slug: "elif-kaya",
    name: "Elif Kaya",
    role: "President",
    base: "National Office",
    tier: "National",
    initials: "EK",
    summary:
      "Shapes federation direction, keeps chapter work aligned, and insists that TSF feel serious in public without becoming stiff or distant.",
    quote: "A federation earns trust when every chapter still feels human at ground level.",
    focus: ["Strategic direction", "Chapter standards", "Public identity"],
  },
  {
    slug: "murat-demir",
    name: "Murat Demir",
    role: "Secretary General",
    base: "National Office",
    tier: "National",
    initials: "MD",
    summary:
      "Owns the operating rhythm behind the federation: assemblies, internal briefs, and the quiet systems that make local chapters dependable.",
    quote: "Students notice structure long before they have the language to describe it.",
    focus: ["Operations cadence", "Assemblies", "Internal coordination"],
  },
  {
    slug: "selin-aydin",
    name: "Selin Aydin",
    role: "Director of Chapters",
    base: "Ankara",
    tier: "National",
    initials: "SA",
    summary:
      "Works across local teams to strengthen first-year welcome, chapter discipline, and handover quality between student leadership cycles.",
    quote: "Chapter life gets stronger when local character does not come at the cost of shared standards.",
    focus: ["Chapter coaching", "Volunteer pathways", "Retention"],
  },
  {
    slug: "kerem-sahin",
    name: "Kerem Sahin",
    role: "Programs Lead",
    base: "Istanbul",
    tier: "National",
    initials: "KS",
    summary:
      "Leads federation programs spanning leadership training, mentoring, and student-facing formats designed to feel useful from the first session.",
    quote: "Good programming leaves students more capable than when they arrived.",
    focus: ["Program design", "Mentorship", "Facilitator support"],
  },
  {
    slug: "merve-duran",
    name: "Merve Duran",
    role: "Chair, Istanbul Bosphorus Chapter",
    base: "Istanbul",
    tier: "Chapter",
    initials: "MD",
    summary:
      "Leads the federation’s most visible chapter with a reputation for strong rooms, clear volunteer culture, and a serious welcome process.",
    quote: "If the first month is handled well, the rest of the chapter year becomes possible.",
    focus: ["Welcome systems", "Major events", "Volunteer leadership"],
    chapterSlug: "istanbul-bosphorus",
  },
  {
    slug: "kaan-eren",
    name: "Kaan Eren",
    role: "Chair, Berlin Bridge Chapter",
    base: "Berlin",
    tier: "Chapter",
    initials: "KE",
    summary:
      "Builds a diaspora chapter culture that keeps Turkish identity present while staying fluent in the realities of international student life.",
    quote: "Students abroad still need a room where language, confidence, and friendship arrive together.",
    focus: ["Diaspora chapter life", "Language and culture", "International belonging"],
    chapterSlug: "berlin-bridge",
  },
];

export const testimonials = [
  {
    name: "Dila A.",
    role: "First-year member, London",
    quote:
      "TSF was the first space that felt socially open and organized at the same time. I knew where to go next after the first event.",
  },
  {
    name: "Yunus K.",
    role: "Chapter volunteer, Ankara",
    quote:
      "The federation gave me a path from attending discussions to actually helping run them. That changed how I saw myself on campus.",
  },
  {
    name: "Mina T.",
    role: "Exchange student, Berlin",
    quote:
      "I joined for community and stayed because the chapter made me feel useful, not just welcome.",
  },
];

export const faqItems: FAQItem[] = [
  {
    question: "Do I need to be Turkish to join TSF?",
    answer:
      "TSF is built around Turkish student identity and chapter culture, but many chapter events and public conversations welcome close friends, collaborators, and invited guests.",
  },
  {
    question: "How much time does membership usually require?",
    answer:
      "Most members begin with one regular chapter gathering and one program or volunteer stream. Leadership tracks ask for more consistency, but students do not need to start there.",
  },
  {
    question: "Can I join if there is no chapter in my city yet?",
    answer:
      "Yes. The join form includes an emerging-chapter route for students who want to start locally with support from the federation team.",
  },
  {
    question: "Is TSF mainly social or mainly professional?",
    answer:
      "Neither on its own. The federation is strongest when chapter life, mentoring, public confidence, and career direction all support one another.",
  },
  {
    question: "Do chapters run the same calendar everywhere?",
    answer:
      "They share a federation rhythm and common standards, but each city keeps its own local personality, signature gatherings, and membership culture.",
  },
  {
    question: "Can I volunteer before taking a formal leadership role?",
    answer:
      "That is the normal path. Most members first contribute through hosting, logistics, media, follow-up, or chapter support before moving into official roles.",
  },
];

export const contactChannels: ContactChannel[] = [
  {
    title: "Student Membership",
    description:
      "Questions about joining, finding your chapter, or starting from a city without an existing committee.",
    detail: "membership@turkishstudentfederation.org",
    href: "mailto:membership@turkishstudentfederation.org",
    icon: "mail",
  },
  {
    title: "Press and Media",
    description:
      "Use this line for interviews, federation statements, speaker requests, or publication and journal inquiries.",
    detail: "press@turkishstudentfederation.org",
    href: "mailto:press@turkishstudentfederation.org",
    icon: "megaphone",
  },
  {
    title: "Chapter Partnerships",
    description:
      "For campus societies, student unions, and partners who want to collaborate with a local chapter or federation-wide program.",
    detail: "+90 (212) 555 0142",
    href: "tel:+902125550142",
    icon: "phone",
  },
  {
    title: "Federation Office",
    description:
      "General inquiries, formal correspondence, and requests that should route through the national federation desk.",
    detail: "Karakoy, Istanbul",
    href: "/contact",
    icon: "map-pin",
  },
];

export const galleryItems: GalleryItem[] = [
  {
    title: "Assembly floor briefing",
    caption: "A federation room that feels composed before it feels loud.",
    category: "Events",
    image: media.summit,
    chapterSlug: "istanbul-bosphorus",
  },
  {
    title: "Volunteer logistics desk",
    caption: "Service work becomes credible when coordination feels calm and visible.",
    category: "Service",
    image: media.volunteer,
  },
  {
    title: "Chapter discussion circle",
    caption: "The best rooms keep the table close and the conversation generous.",
    category: "Chapters",
    image: media.lecture,
    chapterSlug: "ankara-civic",
  },
  {
    title: "Cultural evening",
    caption: "Hospitality is part of the program, not decoration around it.",
    category: "Culture",
    image: media.gathering,
    chapterSlug: "izmir-harbour",
  },
  {
    title: "Study lounge check-in",
    caption: "Mentorship starts with students knowing exactly who to ask.",
    category: "Chapters",
    image: media.study,
    chapterSlug: "london-anatolia",
  },
  {
    title: "Career exchange table",
    caption: "Professional confidence grows faster when the room still feels local and human.",
    category: "Events",
    image: media.library,
    chapterSlug: "rotterdam-haven",
  },
  {
    title: "Chapter hosts in motion",
    caption: "Volunteering is one of the federation’s clearest leadership pathways.",
    category: "Service",
    image: media.volunteer,
    chapterSlug: "berlin-bridge",
  },
  {
    title: "Welcome room arrival",
    caption: "First-year students usually remember the room before they remember the speech.",
    category: "Culture",
    image: media.gathering,
    chapterSlug: "istanbul-bosphorus",
  },
  {
    title: "Late-night program debrief",
    caption: "Some of the federation’s best work happens after the formal event has ended.",
    category: "Chapters",
    image: media.study,
    chapterSlug: "ankara-civic",
  },
];

export const joinBenefits = [
  "Find a chapter with a real local rhythm rather than a once-a-semester event calendar.",
  "Enter mentoring and welcome systems designed for first-year clarity and fast belonging.",
  "Move into visible volunteer and leadership roles without waiting for a perfect moment.",
  "Access culture, journal, service, and career formats that reinforce each other instead of competing.",
];

export const joinSteps = [
  {
    title: "Choose your city or emerging chapter route",
    description:
      "Tell us where you study and whether you want to join an active chapter or help seed a new local committee.",
  },
  {
    title: "Receive a chapter introduction",
    description:
      "A local lead or federation coordinator follows up with the next gathering, chapter contact, and suitable program starting points.",
  },
  {
    title: "Attend, settle, and volunteer when ready",
    description:
      "Membership begins with presence, but the path into responsibility is visible from the start.",
  },
];

export const chapterRegions = ["All", "Türkiye", "Diaspora Europe"] as const;
export const newsCategories = [
  "All",
  "Announcement",
  "Chapter Story",
  "Campaign",
  "Event Recap",
  "Member Voice",
] as const;
export const eventFilters = ["All", "Upcoming", "Flagship", "Past"] as const;
export const galleryFilters = ["All", "Chapters", "Events", "Service", "Culture"] as const;

export function getChapter(slug: string) {
  return chapters.find((chapter) => chapter.slug === slug);
}

export function getStory(slug: string) {
  return stories.find((story) => story.slug === slug);
}

export function getRelatedStories(slug: string) {
  const story = getStory(slug);
  if (!story) return [];

  const sameChapter = story.chapterSlug
    ? stories.filter((item) => item.slug !== slug && item.chapterSlug === story.chapterSlug)
    : [];

  const sameCategory = stories.filter(
    (item) => item.slug !== slug && item.category === story.category && !sameChapter.includes(item),
  );

  return [...sameChapter, ...sameCategory].slice(0, 3);
}

export function getChapterGallery(slug: string) {
  return galleryItems.filter((item) => item.chapterSlug === slug).slice(0, 4);
}

export function getChapterEvents(slug: string) {
  const chapter = getChapter(slug);
  if (!chapter) return [];
  return events.filter((event) => event.chapter === chapter.name || event.chapter === "Federation-wide");
}

export function getChapterStories(slug: string) {
  return stories.filter((story) => story.chapterSlug === slug).slice(0, 3);
}
