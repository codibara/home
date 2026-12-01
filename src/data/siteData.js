export const CONTACT_EMAIL = 'Codibara.info@gmail.com';

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'works', label: 'Works' },
  { id: 'team', label: 'Team' },
  { id: 'contact', label: 'Contact' },
];

export const WORKS = [
  {
    id: 'thul-club',
    title: 'thul.club',
    subtitle: 'Real people. Real knowledge. Real connections.',
    categoryBadge: 'Knowledge Matching',
    awardBadge: {
      label: 'Silicon Valley Startup Ideathon',
      url: 'https://www.newsprime.co.kr/news/article/?no=609556',
    },
    marketTag: 'KR Market · Archive',
    bullets: [
      'Your experience could be someone’s guide',
      'Connecting those who want to learn with those who want to share',
      'A matching platform for real knowledge and stories',
    ],
    overview:
      'Born out of the Silicon Valley Startup Ideathon, thul.club is a 1:1 knowledge-sharing and mentoring platform that connects everyday practitioners with people seeking authentic, first-hand advice.',
    highlights: [
      'Recognized at the Silicon Valley Startup Ideathon',
      'Streamlined profile discovery and scheduling for 1:1 sessions',
      'Focused on practical lived experience over generic content',
    ],
    liveUrl: null,
  },
  {
    id: 'cavy',
    title: 'CAVY',
    subtitle: 'Capture, Archive, Vault, Your Moments.',
    categoryBadge: 'Productivity App',
    awardBadge: {
      label: 'Low-code App Competition',
      url: 'https://flextudio.com/blog/archives/2652',
    },
    marketTag: 'KR Market · Live',
    bullets: [
      'For those with too much on their mind',
      'Helps you remember, record, and remind',
      'A smart app that makes everyday life memorable',
    ],
    overview:
      'CAVY is a personal memory and reflection app that turns fleeting quotes, books, movies, and everyday thoughts into an organized vault with gentle reminders to revisit what matters.',
    highlights: [
      'Award-winning entry in the Low-code App Competition',
      'Category-based archiving with calendar & mood views',
      'Smart reminders that help build a consistent recording habit',
    ],
    liveUrl: 'https://cavy.app.flextudio.com',
  },
  {
    id: 'bori',
    title: 'bori',
    subtitle: 'Bring Online Retails In your Palm.',
    categoryBadge: 'Live Web App',
    awardBadge: null,
    marketTag: 'KR Market · Live',
    bullets: [
      'A web app for exploring Instagram businesses in one place',
      'Clean, card-style layout for easy browsing',
      'Direct link to each Instagram account for quick access',
    ],
    overview:
      'bori curates independent Instagram-based shops and brands into a clean, browsable card feed so shoppers can discover niche businesses without getting lost in algorithmic feeds.',
    highlights: [
      'Unified card-style discovery interface for Instagram shops',
      'One-tap direct navigation to each store’s Instagram profile',
      'Mobile-first web experience built for quick browsing',
    ],
    liveUrl: 'https://bori.codibara.com/',
  },
  {
    id: 'blanket-and-acorn',
    title: 'Blanket & Acorn',
    subtitle: 'Reading alone, yet staying together — a cozy forest pixel reading room.',
    categoryBadge: 'iOS App',
    awardBadge: null,
    marketTag: 'App Store · Live',
    bullets: [
      'Pick from 10 cute animal avatars with blankets and cozy accessories',
      'Quietly read alongside up to 10 readers with live day-to-night skies',
      'Gentle jazz BGM, bonfire & rain white noise, reading logs, and acorn rewards',
    ],
    overview:
      'Blanket & Acorn (담요와 도토리) is a tiny online pixel bookshop in the forest where readers gather quietly. Even without chatting, simply turning pages beside fellow animal avatars makes reading feel warmer.',
    highlights: [
      'Live on the Apple App Store for iPhone & iPad',
      'Real-time sky transitions, wandering cats, jazz BGM, and white noise',
      'Daily reading logs, heart reactions, and acorn collection rewards',
    ],
    liveUrl: 'https://apps.apple.com/ca/app/%EB%8B%B4%EC%9A%94%EC%99%80-%EB%8F%84%ED%86%A0%EB%A6%AC/id6839756316',
  },
  {
    id: 'grow-a-startup',
    title: 'Grow a Startup',
    subtitle: 'Build, hire, and scale your 3D voxel startup from day one.',
    categoryBadge: '3D Simulation',
    awardBadge: null,
    marketTag: 'Codibara Original',
    bullets: [
      'Manage cash, runway, team morale, and product progress week by week',
      'Watch your 3D voxel office come alive as you hire teammates',
      'Navigate real founder loops: hiring, shipping, issues, and settlement',
    ],
    overview:
      'Grow a Startup (스타트업 키우기) turns the rollercoaster journey of building a tech company into a playful 3D voxel office simulation — balancing runway, monthly burn, team morale, and product launches.',
    highlights: [
      'Interactive 3D voxel office built with Three.js',
      'Weekly startup loop covering hiring, product work, issues, and finances',
      'Crafted by real makers who love startup culture and indie games',
    ],
    liveUrl: null,
  },
  {
    id: 'scoop',
    title: 'Scoop - Receipt Illustrator',
    subtitle: 'Draw your meals on receipts — turn photos into illustrated keepsakes.',
    categoryBadge: 'iOS App',
    awardBadge: null,
    marketTag: 'App Store · Live',
    bullets: [
      'Scan a receipt and add a food photo with on-device background removal',
      'AI illustrates your meal in watercolor or marker style right onto the receipt',
      'No login needed — your receipt photos never leave your phone',
    ],
    overview:
      'Scoop - Receipt Illustrator turns a receipt photo and a food photo into a one-of-a-kind illustrated keepsake. Drag, resize, and rotate your watercolor or marker food drawing directly onto the receipt and save it to Photos.',
    highlights: [
      'Available live on the Apple App Store for iPhone',
      'On-device background removal with AI watercolor & marker styles',
      'Privacy-first design with zero sign-up required',
    ],
    liveUrl: 'https://apps.apple.com/ca/app/scoop-receipt-illustrator/id6829127717',
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Joshua',
    role: 'Product Owner',
    image: '/images/member-joshua.jpg',
    mobileBandClass: 'bg-[#F4F0D7] text-[#1F242A]',
    roleColorClass: 'text-[#5C6570]',
    bio: 'Shapes product vision, strategy, and user-centered priorities across every Codibara launch.',
  },
  {
    name: 'Koo',
    role: 'Full Stack Engineer',
    image: '/images/member-koo.jpg',
    mobileBandClass: 'bg-[#CE5B16] text-[#FAF8EE]',
    roleColorClass: 'text-[#FAF8EE]/90',
    bio: 'Architects and builds resilient web & mobile experiences from backend APIs to crisp front-end interactions.',
  },
  {
    name: 'Soyeong',
    role: 'Project Manager & Designer',
    image: '/images/member-soyeong.jpg',
    mobileBandClass: 'bg-[#E6E9EC] text-[#1F242A]',
    roleColorClass: 'text-[#5C6570]',
    bio: 'Bridges brand storytelling, UI/UX design, and smooth project delivery from idea to release.',
  },
];
