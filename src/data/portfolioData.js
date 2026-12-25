import wajedoThumb from '../assets/wajedo internationa.png';
import purepickThumb from '../assets/mpurepick.png';
import wadejoThumb from '../assets/Wajedo oo.png';
import husbarThumb from '../assets/husbar1.png';
import softoticThumb from '../assets/softotic.png';
import lifeInsuranceThumb from '../assets/lifeinsurnace.png';
import profileImg from '../assets/profile.png';
import cvPdf from '../assets/majidcv (2).pdf';

export const PROFILE = {
  name: 'Abdul Majid',
  handle: 'majid.dev',
  role: 'Software Engineer',
  subRole: 'Full Stack Developer · MERN & Next.js',
  location: 'Jamshoro, Sindh, Pakistan',
  coordinates: '25.4304° N · 68.2809° E',
  timezone: 'Asia/Karachi',
  email: 'majidalitangri7@gmail.com',
  displayEmail: 'majidalitangri7@gmail.com',
  phone: '03712280699',
  status: 'Open to work',
  experienceYears: '1.5+',
  university: "MUET Software Engineering '27",
  avatar: profileImg,
  cv: cvPdf,
  formEndpoint: '/api/contact',
  bio: 'I build fast, responsive web applications with clean user interfaces and reliable backends. Currently studying Software Engineering at Mehran University while creating real-world products with React, Next.js, Node.js, and MongoDB.',
  socials: [
    {
      label: 'GitHub',
      handle: '@AbdulMajidtangri',
      url: 'https://github.com/AbdulMajidtangri',
    },
    {
      label: 'LinkedIn',
      handle: 'a-majid-tangri-565491453',
      url: 'https://www.linkedin.com/in/a-majid-tangri-565491453',
    },
    {
      label: 'Instagram',
      handle: '@a.majidtangri',
      url: 'https://www.instagram.com/a.majidtangri/',
    },
    {
      label: 'Facebook',
      handle: 'a.majid.tangri',
      url: 'https://web.facebook.com/a.majid.tangri',
    },
  ],
};

export const PROJECTS = [
  {
    id: 'softotic',
    code: 'PRJ-01',
    title: 'Softotic',
    subtitle: 'Animated Studio Portfolio',
    description:
      'A sleek, animated portfolio website built with modern design principles to deliver a smooth and engaging user experience.',
    architecture: 'Motion-first React interface built with reusable section components and smooth page transitions.',
    role: 'Frontend & Full Stack Intern',
    tags: ['JavaScript', 'React.js', 'Tailwind CSS'],
    category: 'portfolio',
    year: '2025',
    status: 'shipped',
    featured: true,
    liveUrl: 'https://softotic.com/',
    codeUrl: 'https://github.com/Softotic/softotic_website',
    domain: 'softotic.com',
    thumbnail: softoticThumb,
  },
  {
    id: 'purepick',
    code: 'PRJ-02',
    title: 'PurePick',
    subtitle: 'Full Stack E-Commerce Store',
    description:
      'A full-stack e-commerce website built with Next.js, offering easy product browsing, user authentication, and dynamic data management.',
    architecture: 'Next.js storefront with server-backed product queries, authentication flow, and MongoDB database.',
    role: 'Full Stack Developer',
    tags: ['Next.js', 'React.js', 'Tailwind CSS', 'MongoDB', 'Full Stack'],
    category: 'fullstack',
    year: '2025',
    status: 'shipped',
    featured: true,
    liveUrl: 'https://mpurepick.vercel.app/',
    codeUrl: 'https://github.com/AbdulMajidtangri/Full-Stack-E-Commerce-Store.git',
    domain: 'mpurepick.vercel.app',
    thumbnail: purepickThumb,
  },
  {
    id: 'husbar',
    code: 'PRJ-03',
    title: 'Husbar',
    subtitle: 'Brand & Business Website',
    description:
      'A professional business website made for clear branding and service presentation, with a clean layout and mobile-friendly design.',
    architecture: 'Component-driven React architecture with responsive layouts and clean Tailwind styling.',
    role: 'Frontend Developer',
    tags: ['JavaScript', 'React.js', 'Tailwind CSS'],
    category: 'business',
    year: '2025',
    status: 'shipped',
    featured: true,
    liveUrl: 'https://www.husbar.com/',
    codeUrl: 'https://github.com/AbdulMajidtangri/Husbar',
    domain: 'husbar.com',
    thumbnail: husbarThumb,
  },
  {
    id: 'wajedo-international',
    code: 'PRJ-04',
    title: 'Wajedo International',
    subtitle: 'Corporate Business Website',
    description:
      'A modern corporate website with a responsive layout built for international business representation.',
    architecture: 'Multi-section React website designed for clear typography, service hierarchy, and fast mobile loading.',
    role: 'Frontend Developer',
    tags: ['JavaScript', 'React.js', 'Tailwind CSS'],
    category: 'corporate',
    year: '2025',
    status: 'shipped',
    featured: true,
    liveUrl: 'https://wajedo-international-corporation.vercel.app/',
    codeUrl: 'https://github.com/AbdulMajidtangri/Wajedo_international_Corporation',
    domain: 'wajedo-international-corporation.vercel.app',
    thumbnail: wajedoThumb,
  },
  {
    id: 'state-life',
    code: 'PRJ-05',
    title: 'State Life Insurance',
    subtitle: 'Insurance Management System',
    description:
      'A complete web platform for a life insurance company, offering clear navigation, service listings, and customer features.',
    architecture: 'Full-stack MERN application with service directories, Express API routes, and MongoDB storage.',
    role: 'Full Stack Developer',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Full Stack'],
    category: 'corporate',
    year: '2025',
    status: 'shipped',
    featured: false,
    liveUrl: 'https://statelifeinsurance-demo.netlify.app/',
    codeUrl: 'https://github.com/raza-abbas-23sw/Life-Insurance-Management-System',
    domain: 'statelifeinsurance-demo.netlify.app',
    thumbnail: lifeInsuranceThumb,
  },
  {
    id: 'wadejo-site',
    code: 'PRJ-06',
    title: 'Wadejo Site',
    subtitle: 'Interactive Web Showcase',
    description:
      'A clean portfolio website with smooth animations and modern design for a great user experience.',
    architecture: 'Lightweight HTML, CSS, and JavaScript website optimized for fast loading.',
    role: 'Frontend Developer',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    category: 'portfolio',
    year: '2025',
    status: 'shipped',
    featured: false,
    liveUrl: 'https://wadejosite.vercel.app/',
    codeUrl: 'https://github.com/AbdulMajidtangri/Wadejosite',
    domain: 'wadejosite.vercel.app',
    thumbnail: wadejoThumb,
  },
];

export const EXPERIENCE = [
  {
    id: 'softotic',
    role: 'Full Stack Developer Intern',
    company: 'Softotic',
    mode: 'Remote',
    period: 'Aug 2025 to Present',
    active: true,
    summary:
      'Building and maintaining full-stack web applications with React.js, Node.js, Express.js, and MongoDB. Creating REST APIs and deploying apps on Vercel and Heroku.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Vercel'],
  },
  {
    id: 'husbar',
    role: 'Frontend Developer Intern',
    company: 'Husbar',
    mode: 'Remote',
    period: 'Jan 2025 to Jun 2025',
    active: false,
    summary:
      'Developed responsive web applications using React and Tailwind CSS. Worked closely with team members using Git and delivered client projects on time.',
    stack: ['React.js', 'JavaScript', 'Tailwind CSS', 'Git'],
  },
];

export const EDUCATION = [
  {
    id: 'muet',
    institution: 'Mehran University of Engineering and Technology',
    short: 'MUET Jamshoro',
    degree: "Bachelor's in Software Engineering",
    period: '2023 to 2027',
    status: 'In Progress · Completed 2nd Year',
    details:
      'Studying software engineering, data structures, databases, and full-stack web development.',
    achievements: ['Active in coding competitions', 'Building real-world web apps alongside classes'],
  },
  {
    id: 'pakturk-hsc',
    institution: 'Pakturk International School',
    short: 'Pakturk',
    degree: 'Higher Secondary Education (Pre-Engineering)',
    period: '2023',
    status: 'Completed with Excellence',
    details: 'Completed intermediate studies focused on pre-engineering and computer science.',
    achievements: ['A+ Grade in Computer Science', '1st Position in Science Fair', 'Member of IT Club'],
  },
  {
    id: 'pakturk-ssc',
    institution: 'Pakturk International School',
    short: 'Pakturk',
    degree: 'Matriculation (Science)',
    period: '2021',
    status: 'Completed with Distinction',
    details: 'Built strong foundations in mathematics and science where my interest in programming began.',
    achievements: ['A+ Grade in Mathematics', 'Top 5 in Class', 'Science Project Award'],
  },
];

export const SKILL_LAYERS = [
  {
    id: 'frontend',
    label: 'Frontend',
    code: 'LAYER_01',
    summary: 'Building clean user interfaces, responsive layouts, and smooth animations.',
    skills: [
      { name: 'React.js', note: 'Components, hooks, state management, and reusable UI', usedIn: ['Softotic', 'PurePick', 'Husbar', 'Wajedo International', 'State Life Insurance'] },
      { name: 'Next.js', note: 'Server-side rendering, App Router, and SEO-friendly web apps', usedIn: ['PurePick'] },
      { name: 'JavaScript', note: 'Modern ES6+, async workflows, and interactive features', usedIn: ['Softotic', 'Husbar', 'Wajedo International', 'Wadejo Site'] },
      { name: 'Tailwind CSS', note: 'Fast utility styling and responsive layouts', usedIn: ['Softotic', 'PurePick', 'Husbar', 'Wajedo International'] },
      { name: 'HTML5', note: 'Clean, accessible, and semantic page structure', usedIn: ['Wadejo Site', 'PurePick'] },
      { name: 'CSS3', note: 'Flexbox, Grid, custom animations, and responsive design', usedIn: ['Wadejo Site', 'Softotic'] },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    code: 'LAYER_02',
    summary: 'Designing reliable APIs, server logic, and user authentication.',
    skills: [
      { name: 'Node.js', note: 'Server-side JavaScript runtime for fast backend services', usedIn: ['State Life Insurance', 'PurePick'] },
      { name: 'Express.js', note: 'Clean routing, middleware, and REST API controllers', usedIn: ['State Life Insurance'] },
      { name: 'REST APIs', note: 'Structured endpoints, JWT authentication, and data validation', usedIn: ['PurePick', 'State Life Insurance'] },
    ],
  },
  {
    id: 'data',
    label: 'Data & Cloud',
    code: 'LAYER_03',
    summary: 'Database design, data modeling, and real-time cloud storage.',
    skills: [
      { name: 'MongoDB', note: 'Document database design and Mongoose models', usedIn: ['PurePick', 'State Life Insurance'] },
      { name: 'MySQL', note: 'Relational tables, SQL queries, and normalization', usedIn: ['University & backend systems'] },
      { name: 'Firebase', note: 'User authentication and real-time Firestore database', usedIn: ['Real-time web apps'] },
    ],
  },
  {
    id: 'tooling',
    label: 'Tools & Deployment',
    code: 'LAYER_04',
    summary: 'Version control, API testing, and smooth cloud deployments.',
    skills: [
      { name: 'Git & GitHub', note: 'Branching, pull requests, and team collaboration', usedIn: ['All 6 shipped projects'] },
      { name: 'Postman', note: 'Testing and documenting backend API endpoints', usedIn: ['State Life Insurance', 'PurePick'] },
      { name: 'Vercel & Netlify', note: 'Fast, reliable production hosting and deployments', usedIn: ['PurePick', 'Wajedo International', 'State Life Insurance', 'Wadejo Site'] },
    ],
  },
];
