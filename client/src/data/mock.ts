import type { Blog, Course } from '@/lib/types';

const now = new Date().toISOString();

export const mockCourses: Course[] = [
  {
    _id: 'course-1',
    title: 'Master Product Design with AI Workflows',
    slug: 'master-product-design-with-ai-workflows',
    category: 'Product Design',
    level: 'Intermediate',
    shortDescription: 'Learn the complete product design process with modern AI-enhanced workflows.',
    description:
      'Build end-to-end product design skills including UX research, wireframes, prototyping, usability testing, and portfolio storytelling with practical studio projects.',
    thumbnail: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1200&q=80',
    duration: '24 Weeks',
    pricing: { currency: 'USD', amount: 1499, discountedAmount: 999 },
    instructor: {
      name: 'Aria Mitchell',
      title: 'Lead Product Designer at ScaleUp',
      bio: '10+ years in digital product teams, mentoring over 700 designers.',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=500&q=80'
    },
    modules: [
      {
        title: 'Foundations of UX',
        summary: 'Research methods, problem framing, and hypothesis definition.',
        lessons: [
          { title: 'User Interviews', duration: '45 min' },
          { title: 'Journey Mapping', duration: '35 min' }
        ]
      },
      {
        title: 'Design Systems and Handoff',
        summary: 'Build scalable systems and collaborate with developers.',
        lessons: [
          { title: 'Token-driven systems', duration: '40 min' },
          { title: 'Developer handoff', duration: '30 min' }
        ]
      }
    ],
    skills: ['UX Research', 'Wireframing', 'Prototyping', 'Design Systems'],
    featured: true,
    enrollmentCount: 320,
    rating: 4.8,
    published: true,
    createdAt: now,
    updatedAt: now
  },
  {
    _id: 'course-2',
    title: 'Interior Design Professional Accelerator',
    slug: 'interior-design-professional-accelerator',
    category: 'Interior Design',
    level: 'Beginner',
    shortDescription: 'From space planning to client-ready presentations in one guided program.',
    description:
      'Master technical and aesthetic aspects of interior design through studio assignments and real-world briefs tailored for modern residential and commercial spaces.',
    thumbnail: 'https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=1200&q=80',
    duration: '18 Weeks',
    pricing: { currency: 'USD', amount: 1199, discountedAmount: 799 },
    instructor: {
      name: 'Noah Benson',
      title: 'Principal Interior Designer at Formline',
      bio: 'Specialist in hospitality and premium retail experiences.',
      image: 'https://images.unsplash.com/photo-1542382257-80dedb725088?auto=format&fit=crop&w=500&q=80'
    },
    modules: [
      {
        title: 'Space Planning Basics',
        summary: 'Understand circulation, zoning, and ergonomics.',
        lessons: [
          { title: 'Furniture Layouts', duration: '30 min' },
          { title: 'Material Selection', duration: '25 min' }
        ]
      }
    ],
    skills: ['Space Planning', 'Mood Boards', 'Visualization'],
    featured: true,
    enrollmentCount: 250,
    rating: 4.7,
    published: true,
    createdAt: now,
    updatedAt: now
  },
  {
    _id: 'course-3',
    title: 'Software Engineering for Designers',
    slug: 'software-engineering-for-designers',
    category: 'Software',
    level: 'Beginner',
    shortDescription: 'Build coding literacy to collaborate effectively with engineering teams.',
    description:
      'Understand frontend architecture, APIs, state management, and deployment to become a stronger cross-functional product contributor.',
    thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    duration: '12 Weeks',
    pricing: { currency: 'USD', amount: 899, discountedAmount: 599 },
    instructor: {
      name: 'Priya Raman',
      title: 'Staff Engineer at Forward Labs',
      bio: 'Mentors PMs and designers on engineering collaboration.',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=80'
    },
    modules: [
      {
        title: 'Web Fundamentals',
        summary: 'Core HTML, CSS, JavaScript concepts for product work.',
        lessons: [
          { title: 'Semantic HTML', duration: '25 min' },
          { title: 'API Basics', duration: '30 min' }
        ]
      }
    ],
    skills: ['HTML', 'CSS', 'JavaScript', 'APIs'],
    featured: false,
    enrollmentCount: 180,
    rating: 4.6,
    published: true,
    createdAt: now,
    updatedAt: now
  },
  {
    _id: 'course-4',
    title: 'Civil Engineering Project Planning and Estimation',
    slug: 'civil-engineering-project-planning-and-estimation',
    category: 'Civil Engineering',
    level: 'Intermediate',
    shortDescription: 'Master BOQ preparation, estimation workflows, and project scheduling for civil projects.',
    description:
      'Learn how to read structural and architectural drawings, prepare quantities, build BOQs, estimate costs, and manage project timelines using practical case studies from residential and infrastructure projects.',
    thumbnail: 'https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?auto=format&fit=crop&w=1200&q=80',
    duration: '16 Weeks',
    pricing: { currency: 'USD', amount: 1099, discountedAmount: 749 },
    instructor: {
      name: 'Rahul Verma',
      title: 'Senior Civil Project Manager',
      bio: '12+ years in infrastructure and commercial construction planning.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80'
    },
    modules: [
      {
        title: 'Quantity Surveying Fundamentals',
        summary: 'Take-off methods and quantity calculations from drawings.',
        lessons: [
          { title: 'Drawing Interpretation', duration: '40 min' },
          { title: 'BOQ Setup', duration: '35 min' }
        ]
      },
      {
        title: 'Costing and Scheduling',
        summary: 'Rate analysis, contingency planning, and milestone scheduling.',
        lessons: [
          { title: 'Rate Analysis', duration: '45 min' },
          { title: 'Project Scheduling Basics', duration: '30 min' }
        ]
      }
    ],
    skills: ['Quantity Surveying', 'BOQ', 'Cost Estimation', 'Project Scheduling'],
    featured: true,
    enrollmentCount: 210,
    rating: 4.8,
    published: true,
    createdAt: now,
    updatedAt: now
  },
  {
    _id: 'course-5',
    title: 'Structural Design Essentials for Civil Engineers',
    slug: 'structural-design-essentials-for-civil-engineers',
    category: 'Civil Engineering',
    level: 'Advanced',
    shortDescription: 'Build practical skills in load calculations, RCC detailing, and code-based structural checks.',
    description:
      'Advance your structural engineering fundamentals with real-world workflows covering load paths, analysis assumptions, beam-slab-column design logic, and detailing practices aligned with industry standards.',
    thumbnail: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=80',
    duration: '20 Weeks',
    pricing: { currency: 'USD', amount: 1299, discountedAmount: 899 },
    instructor: {
      name: 'Neha Iyer',
      title: 'Structural Consultant',
      bio: 'Specialist in RCC and steel structural systems for urban projects.',
      image: 'https://images.unsplash.com/photo-1545167622-3a6ac756afa4?auto=format&fit=crop&w=500&q=80'
    },
    modules: [
      {
        title: 'Structural Analysis Principles',
        summary: 'Load combinations, support conditions, and analysis checks.',
        lessons: [
          { title: 'Load Path Fundamentals', duration: '35 min' },
          { title: 'Analysis Assumptions', duration: '30 min' }
        ]
      },
      {
        title: 'RCC Design and Detailing',
        summary: 'Member sizing and practical detailing standards.',
        lessons: [
          { title: 'Beam and Slab Design Logic', duration: '40 min' },
          { title: 'Detailing for Site Execution', duration: '35 min' }
        ]
      }
    ],
    skills: ['Structural Analysis', 'RCC Design', 'Detailing', 'Design Codes'],
    featured: false,
    enrollmentCount: 165,
    rating: 4.7,
    published: true,
    createdAt: now,
    updatedAt: now
  }
];

export const mockBlogs: Blog[] = [
  {
    _id: 'blog-1',
    title: 'How to Build a Portfolio That Gets Interviews',
    slug: 'how-to-build-a-portfolio-that-gets-interviews',
    excerpt: 'A practical framework for showcasing projects with impact, outcomes, and storytelling.',
    content:
      'Great portfolios focus on decisions, collaboration, and measurable outcomes. Start by framing each project with context, constraints, and your role. Then show process artifacts, key tradeoffs, and final impact metrics.',
    coverImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
    category: 'Career',
    tags: ['portfolio', 'career growth'],
    author: {
      _id: 'author-1',
      name: 'Admin User',
      email: 'admin@example.com',
      role: 'admin',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80'
    },
    published: true,
    publishedAt: now,
    seo: {
      metaTitle: 'Portfolio tips for design and product careers',
      metaDescription: 'Learn how to structure your portfolio to stand out in interviews.'
    },
    createdAt: now
  },
  {
    _id: 'blog-2',
    title: 'The Rise of AI in Design Education',
    slug: 'the-rise-of-ai-in-design-education',
    excerpt: 'Why modern design programs now include AI workflows and prompt literacy.',
    content:
      'AI tools can accelerate ideation and execution, but outcomes still depend on craft. Programs that teach critical thinking, ethics, and validation will produce stronger designers than prompt-only courses.',
    coverImage: 'https://images.unsplash.com/photo-1677442135722-5f5f7f9f1f06?auto=format&fit=crop&w=1200&q=80',
    category: 'Technology',
    tags: ['AI', 'education'],
    author: {
      _id: 'author-1',
      name: 'Admin User',
      email: 'admin@example.com',
      role: 'admin',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80'
    },
    published: true,
    publishedAt: now,
    seo: {
      metaTitle: 'AI in design education: what matters in 2026',
      metaDescription: 'A practical look at integrating AI responsibly in design learning.'
    },
    createdAt: now
  },
  {
    _id: 'blog-3',
    title: 'Student Spotlight: From Architect to Product Designer',
    slug: 'student-spotlight-from-architect-to-product-designer',
    excerpt: 'A transformation story on switching careers with structured mentorship.',
    content:
      'Career transitions are easier with accountability and project-based learning. This story breaks down the timeline, projects completed, and interview strategy that helped secure a role in product design.',
    coverImage: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
    category: 'Student Stories',
    tags: ['student stories', 'career switch'],
    author: {
      _id: 'author-1',
      name: 'Admin User',
      email: 'admin@example.com',
      role: 'admin',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80'
    },
    published: true,
    publishedAt: now,
    createdAt: now
  }
];

export const companyLogos = ['Adobe', 'Autodesk', 'Google', 'Accenture', 'Meta', 'Airbnb'];

export const studentStories = [
  {
    name: 'Rhea Kapoor',
    role: 'Interior Designer at Habitat Works',
    story:
      'After six months in the mentorship-driven cohort, I moved from freelance uncertainty to a full-time role with a 2.2x salary increase.',
    image: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=400&q=80'
  },
  {
    name: 'Daniel Lee',
    role: 'UX Designer at Finloop',
    story:
      'The studio projects and mock interviews gave me confidence and practical experience that directly matched hiring requirements.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80'
  },
  {
    name: 'Sara Ahmed',
    role: 'Product Designer at Loop Labs',
    story:
      'The instructors reviewed every milestone. My portfolio became narrative-driven, and I received three interview calls in one month.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80'
  }
];

export const testimonials = [
  {
    quote: 'Hands down the most practical upskilling platform I have used in years.',
    name: 'Kunal Sharma',
    title: 'Senior Designer'
  },
  {
    quote: 'Every module had direct feedback loops. It felt like a real studio environment.',
    name: 'Meera Nair',
    title: 'Program Alumna'
  },
  {
    quote: 'The curriculum balance of strategy and tools is what hiring teams now expect.',
    name: 'Ryan Cooper',
    title: 'Hiring Manager'
  }
];


