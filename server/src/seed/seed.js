import dotenv from 'dotenv';
import { connectDB } from '../config/db.js';
import { Blog } from '../models/Blog.js';
import { Course } from '../models/Course.js';
import { Enrollment } from '../models/Enrollment.js';
import { User } from '../models/User.js';

dotenv.config();

const seed = async () => {
  await connectDB();

  await Promise.all([User.deleteMany(), Course.deleteMany(), Blog.deleteMany(), Enrollment.deleteMany()]);

  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'Admin1234',
    role: 'admin',
    headline: 'Platform Administrator'
  });

  const student = await User.create({
    name: 'Jane Student',
    email: 'jane@example.com',
    password: 'Student1234',
    role: 'student',
    headline: 'Aspiring Product Designer'
  });

  const courses = await Course.insertMany([
    {
      title: 'Master Product Design with AI Workflows',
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
      rating: 4.8,
      enrollmentCount: 320
    },
    {
      title: 'Interior Design Professional Accelerator',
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
      rating: 4.7,
      enrollmentCount: 250
    },
    {
      title: 'Software Engineering for Designers',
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
      rating: 4.6,
      enrollmentCount: 180
    },
    {
      title: 'Civil Engineering Project Planning and Estimation',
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
      rating: 4.8,
      enrollmentCount: 210
    },
    {
      title: 'Structural Design Essentials for Civil Engineers',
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
      rating: 4.7,
      enrollmentCount: 165
    }
  ]);

  await Enrollment.create({
    user: student._id,
    course: courses[0]._id,
    progress: 42,
    status: 'active'
  });

  await Blog.insertMany([
    {
      title: 'How to Build a Portfolio That Gets Interviews',
      excerpt: 'A practical framework for showcasing projects with impact, outcomes, and storytelling.',
      content:
        'Great portfolios focus on decisions, collaboration, and measurable outcomes. Start by framing each project with context, constraints, and your role. Then show process artifacts, key tradeoffs, and final impact metrics.',
      coverImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
      category: 'Career',
      tags: ['portfolio', 'career growth'],
      author: admin._id,
      seo: {
        metaTitle: 'Portfolio tips for design and product careers',
        metaDescription: 'Learn how to structure your portfolio to stand out in interviews.'
      }
    },
    {
      title: 'The Rise of AI in Design Education',
      excerpt: 'Why modern design programs now include AI workflows and prompt literacy.',
      content:
        'AI tools can accelerate ideation and execution, but outcomes still depend on craft. Programs that teach critical thinking, ethics, and validation will produce stronger designers than prompt-only courses.',
      coverImage: 'https://images.unsplash.com/photo-1677442135722-5f5f7f9f1f06?auto=format&fit=crop&w=1200&q=80',
      category: 'Technology',
      tags: ['AI', 'education'],
      author: admin._id,
      seo: {
        metaTitle: 'AI in design education: what matters in 2026',
        metaDescription: 'A practical look at integrating AI responsibly in design learning.'
      }
    }
  ]);

  console.log('Seed complete');
  process.exit(0);
};

seed().catch((error) => {
  console.error('Seed failed:', error);
  process.exit(1);
});


