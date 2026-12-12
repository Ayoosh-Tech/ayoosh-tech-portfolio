// ─────────────────────────────────────────────────────────────
// PROJECTS
// status:   'deployed' | 'in-development' | 'concept'
// category: 'web-applications' | 'ai-innovation' |
//           'progressive-web-apps' | 'collaborative'
// image:    path inside /public (e.g. '/images/projects/hvolt.png'),
//           or null to show placeholder artwork.
// liveUrl / githubUrl: leave '' if unavailable. The button is hidden.
// ─────────────────────────────────────────────────────────────

export const projectCategories = [
  { id: 'all', label: 'All' },
  { id: 'web-applications', label: 'Web Applications' },
  { id: 'ai-innovation', label: 'AI & Innovation' },
  { id: 'progressive-web-apps', label: 'Progressive Web Apps' },
  { id: 'collaborative', label: 'Collaborative Projects' },
];

export const projects = [
  {
    id: 'hvolt',
    name: 'HVolt',
    subtitle: 'Electricity Outage Reporting Platform',
    summary: 'A platform that helps communities report and understand electricity interruptions.',
    description:
      'HVolt helps communities report and understand electricity interruptions through location-based reporting. It supports English and Hausa, and uses a Light Score system.',
    category: 'web-applications',
    status: 'deployed',
    featured: true,
    award: 'First Place, 3MTT NextGen Showcase (Knowledge Showcase Project 2.0)',
    image: '/images/projects/hvolt.png',
    imageAlt: 'HVolt electricity outage reporting platform',
    tags: ['Location-based reporting', 'English & Hausa', 'Light Score system'],
    liveUrl: 'https://hvolt.netlify.app/',
    githubUrl: 'https://github.com/Ayoosh-Tech/HVolt',
  },
  {
    id: 'agrolink',
    name: 'AgroLink',
    subtitle: 'Agricultural Marketplace',
    summary: '3MTT Capstone Project - A collaborative marketplace connecting buyers and sellers of agricultural produce.',
    description:
      'AgroLink is a collaborative agricultural marketplace designed to connect buyers and sellers of produce while addressing local Nigerian market needs. Developed with my team, Nova7.',
    category: 'collaborative',
    status: 'deployed',
    featured: true,
    award: null,
    image: '/images/projects/agrolink.png',
    imageAlt: 'AgroLink agricultural marketplace',
    tags: ['Marketplace', 'Team: Nova7'],
    liveUrl: 'https://agrolink-nova7.netlify.app/',
    githubUrl: 'https://github.com/Ayoosh-Tech/AgroLink-Nova7',
  },
  {
    id: 'nomalens-ai',
    name: 'NomaLens AI',
    subtitle: 'AI-Focused Application',
    summary: '3MTT/MIT Open Learning AI Innovation Challenge Project - An application exploring practical uses of artificial intelligence.',
    description:
      'NomaLens AI is an AI-focused application exploring practical uses of artificial intelligence.',
    category: 'ai-innovation',
    status: 'deployed',
    featured: true,
    award: null,
    image: '/images/projects/nomalens.png',
    imageAlt: 'NomaLens AI application',
    tags: ['Artificial Intelligence'],
    liveUrl: 'https://nomalens-ai.vercel.app/',
    githubUrl: 'https://github.com/Ayoosh-Tech/Nomalens-AI',
  },
  {
    id: 'hungivo',
    name: 'Hungivo',
    subtitle: 'Food Rescue Platform',
    summary: 'OTH Bootcamp Project - A platform connecting stakeholders so surplus food can reach communities.',
    description:
      'Hungivo is a food rescue platform designed to reduce food waste by connecting relevant stakeholders and helping surplus food reach communities.',
    category: 'web-applications',
    status: 'deployed',
    featured: true,
    award: null,
    image: '/images/projects/hungivo.png',
    imageAlt: 'Hungivo food rescue platform',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT Authentication'],
    liveUrl: 'https://hungivo.netlify.app/',
    githubUrl: 'https://github.com/Ayoosh-Tech/Hungivo',
  },
  {
    id: 'solarlink',
    name: 'SolarLink',
    subtitle: 'Solar Marketplace PWA',
    summary: 'AITS HUB Capstone Project - A solar marketplace Progressive Web App developed during the AITS Cohort 2026.',
    description:
      'SolarLink is a solar marketplace Progressive Web App developed during the AITS Cohort 2026.',
    category: 'progressive-web-apps',
    status: 'deployed',
    featured: true,
    award: null,
    image: '/images/projects/solarlink.png',
    imageAlt: 'SolarLink solar marketplace app',
    tags: ['Progressive Web App', 'AITS Cohort 2026'],
    theme: '#0b3d2e',
    // Add the correct deployment link when available.
    liveUrl: 'https://aishat-solar.netlify.app/',
    githubUrl: 'https://github.com/Ayoosh-Tech/solar-react',
  },
  {
    id: 'smartchem-toolkit',
    name: 'SmartChem Toolkit',
    subtitle: 'Chemistry Calculation Tools',
    summary: 'A chemistry-focused Progressive Web App concept with useful calculation tools.',
    description:
      'SmartChem Toolkit is a chemistry-focused Progressive Web App concept featuring useful calculation tools, drawing on my background in Chemistry.',
    category: 'progressive-web-apps',
    status: 'deployed',
    featured: true,
    award: null,
    image: '/images/projects/smartchem-toolkit.png',
    imageAlt: 'SmartChem Toolkit shown on mobile screens',
    tags: ['Progressive Web App', 'Chemistry', 'Calculation tools'],
    liveUrl: 'https://smart-chem-toolkit.vercel.app/',
    githubUrl: 'https://github.com/Ayoosh-Tech/SmartChem-Toolkit',
  },
  {
    id: 'quefore-mavuly',
    name: 'QueFore',
    subtitle: 'Know Before You Go',
    summary: 'Mavuly hackathon project - A platform that helps users understand queue conditions at essential service locations.',
    description:
      'Know Before You Go. QueFore helps users understand queue conditions at essential service locations such as banks, fuel stations, pharmacies and hospitals before travelling.',
    category: 'web-applications',
    status: 'deployed',
    featured: true,
    award: null,
    image: '/images/projects/quefore.png',
    imageAlt: 'QueFore queue status platform',
    tags: ['Queue insights', 'Essential services'],
    liveUrl: 'https://que-fore.vercel.app/',
    githubUrl: 'https://github.com/Ayoosh-Tech/QueFore',
  },
];
