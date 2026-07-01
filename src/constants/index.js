export const SITE = {
  name: 'Binalf Studio',
  role: 'Full Stack Developer',
  title: 'Full Stack Developer Building Premium Digital Products',
  description:
    'I design and build polished web, mobile, and AI-assisted products with a strong focus on performance, usability, and business impact.',
  email: 'binalfstudio@gmail.com',
  location: 'Ethiopia',
  avatar: '/profile-avatar.svg',
  logo: '/brand-mark.svg',
  social: {
    github: 'https://github.com/binalfstudio',
    linkedin: 'https://linkedin.com/in/binalfstudio',
    instagram: 'https://instagram.com/binalfstudio',
  },
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const SKILLS = {
  Frontend: [
    { name: 'React', icon: 'SiReact', color: '#61DAFB' },
    { name: 'JavaScript', icon: 'SiJavascript', color: '#F7DF1E' },
    { name: 'HTML', icon: 'SiHtml5', color: '#E34F26' },
    { name: 'CSS', icon: 'SiCss', color: '#1572B6' },
    { name: 'Tailwind CSS', icon: 'SiTailwindcss', color: '#06B6D4' },
  ],
  Backend: [
    { name: 'Node.js', icon: 'SiNodedotjs', color: '#339933' },
    { name: 'Express.js', icon: 'SiExpress', color: '#FFFFFF' },
  ],
  Database: [{ name: 'MySQL', icon: 'SiMysql', color: '#4479A1' }],
  Mobile: [{ name: 'Flutter', icon: 'SiFlutter', color: '#02569B' }],
  Tools: [
    { name: 'Git', icon: 'SiGit', color: '#F05032' },
    { name: 'GitHub', icon: 'SiGithub', color: '#FFFFFF' },
    { name: 'VS Code', icon: 'VscCode', color: '#007ACC' },
    { name: 'AI Tools', icon: 'SiOpenai', color: '#412991' },
  ],
};

export const SERVICES = [
  {
    id: 1,
    title: 'Web Development',
    description:
      'Crafting responsive, performant web applications with modern React ecosystems and best practices.',
    icon: 'FaGlobe',
  },
  {
    id: 2,
    title: 'Mobile App Development',
    description:
      'Building cross-platform mobile experiences with Flutter and Firebase for iOS and Android.',
    icon: 'FaMobileAlt',
  },
  {
    id: 3,
    title: 'Full Stack Solutions',
    description:
      'End-to-end development from database design to deployment with React, Node.js, and MySQL.',
    icon: 'FaLayerGroup',
  },
  {
    id: 4,
    title: 'Database Design',
    description:
      'Designing scalable, normalized database schemas and optimizing queries for peak performance.',
    icon: 'FaDatabase',
  },
  {
    id: 5,
    title: 'AI Integration',
    description:
      'Integrating AI capabilities into applications using Gemini API and modern AI-assisted workflows.',
    icon: 'FaRobot',
  },
  {
    id: 6,
    title: 'UI/UX Development',
    description:
      'Creating premium, user-centered interfaces with glassmorphism, animations, and accessibility.',
    icon: 'FaPaintBrush',
  },
];

export const PROJECTS = [
  {
    id: 1,
    title: 'Job Advertisement Platform',
    description:
      'A full-featured job portal connecting employers and job seekers with advanced search, filtering, and application management.',
    technologies: ['React', 'Node.js', 'MySQL'],
    category: 'web',
    status: 'In Progress',
    year: '2026',
    highlights: ['Role-based dashboards', 'Smart job filtering', 'Application tracking'],
    github: 'https://github.com/binalfstudio',
    demo: '#',
    gradient: 'from-indigo-500 to-purple-600',
  },
  {
    id: 2,
    title: 'Eyeglass Store',
    description:
      'An online eyewear storefront with product browsing, responsive layouts, and a polished shopping experience.',
    technologies: ['React', 'Node.js', 'MySQL'],
    category: 'web',
    status: 'Live',
    year: '2026',
    highlights: ['Responsive storefront', 'Clean shopping flow', 'Professional product presentation'],
    github: 'https://github.com/binalfstudio/eyeglass-store',
    demo: 'https://eyeglass-store-indol.vercel.app/login',
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    id: 3,
    title: 'Flutter Mobile Application',
    description:
      'Cross-platform mobile app with real-time data sync, push notifications, and offline support via Firebase.',
    technologies: ['Flutter', 'Firebase'],
    category: 'mobile',
    status: 'Case Study',
    year: '2025',
    highlights: ['Cross-platform UI', 'Offline-ready architecture', 'Realtime sync'],
    github: 'https://github.com/binalfstudio',
    demo: '#',
    gradient: 'from-blue-400 to-indigo-600',
  },
  {
    id: 4,
    title: 'AI-Powered Application',
    description:
      'Intelligent application leveraging Gemini API for natural language processing, smart recommendations, and automation.',
    technologies: ['React', 'Gemini API'],
    category: 'ai',
    status: 'Concept + Build',
    year: '2026',
    highlights: ['AI workflow automation', 'Context-aware responses', 'Modern product UX'],
    github: 'https://github.com/binalfstudio',
    demo: '#',
    gradient: 'from-violet-500 to-fuchsia-600',
  },
];

export const PROJECT_FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'web', label: 'Web' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'ai', label: 'AI' },
];

export const EXPERIENCE = [
  {
    id: 1,
    title: 'Learning Journey',
    period: 'Foundation',
    description:
      'Started with HTML, CSS, and JavaScript fundamentals. Built a strong foundation in programming concepts, algorithms, and problem-solving.',
    icon: 'FaGraduationCap',
  },
  {
    id: 2,
    title: 'Full Stack Development',
    period: 'Growth',
    description:
      'Mastered React, Node.js, Express, and MySQL. Delivered complete web applications from database design to production deployment.',
    icon: 'FaCode',
  },
  {
    id: 3,
    title: 'AI-Assisted Development',
    period: 'Innovation',
    description:
      'Integrated AI tools into development workflow. Built AI-powered applications using Gemini API and modern AI-assisted coding practices.',
    icon: 'FaBrain',
  },
  {
    id: 4,
    title: 'Mobile Development',
    period: 'Expansion',
    description:
      'Expanded into cross-platform mobile development with Flutter and Firebase, delivering native-quality experiences on iOS and Android.',
    icon: 'FaMobileAlt',
  },
];

export const STATS = [
  { id: 1, label: 'Projects Completed', value: 15, suffix: '+' },
  { id: 2, label: 'Technologies Learned', value: 20, suffix: '+' },
  { id: 3, label: 'Repositories', value: 25, suffix: '+' },
  { id: 4, label: 'Hours of Coding', value: 3000, suffix: '+' },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Product Thinking',
    role: 'How I work',
    company: 'Strategy',
    content:
      'I approach each build with a clear product mindset so features solve real problems, support business goals, and stay easy for users to understand.',
    avatar: 'PT',
  },
  {
    id: 2,
    name: 'Reliable Delivery',
    role: 'What I prioritize',
    company: 'Execution',
    content:
      'I care about clean structure, responsive layouts, and maintainable code so projects feel polished today and remain easier to improve tomorrow.',
    avatar: 'RD',
  },
  {
    id: 3,
    name: 'Modern Interfaces',
    role: 'Visual quality',
    company: 'Experience',
    content:
      'I focus on interfaces that feel fast, trustworthy, and visually sharp, with enough detail to make a product look ready for real users and clients.',
    avatar: 'MI',
  },
  {
    id: 4,
    name: 'Growth Mindset',
    role: 'Long-term value',
    company: 'Improvement',
    content:
      'I keep learning across web, mobile, databases, and AI-assisted workflows so each new project benefits from broader technical and product insight.',
    avatar: 'GM',
  },
];

export const TYPING_PHRASES = [
  'Full Stack Developer',
  'React Specialist',
  'AI-Assisted Solutions',
  'Mobile App Developer',
  'UI/UX Enthusiast',
];
