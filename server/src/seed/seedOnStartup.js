import { Blog } from '../models/Blog.js';
import { Course } from '../models/Course.js';
import { Enrollment } from '../models/Enrollment.js';
import { User } from '../models/User.js';

const defaultCourses = [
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
      }
    ],
    skills: ['UX Research', 'Wireframing', 'Prototyping', 'Design Systems'],
    featured: true,
    rating: 4.8,
    enrollmentCount: 320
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
      }
    ],
    skills: ['Structural Analysis', 'RCC Design', 'Detailing', 'Design Codes'],
    featured: false,
    rating: 4.7,
    enrollmentCount: 165
  }
];

const defaultBlogs = [
  {
    title: 'How to Build a Portfolio That Gets Interviews',
    excerpt: 'A practical framework for showcasing projects with impact, outcomes, and storytelling.',
    content:
      'Great portfolios focus on decisions, collaboration, and measurable outcomes. Start by framing each project with context, constraints, and your role. Then show process artifacts, key tradeoffs, and final impact metrics.',
    coverImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
    category: 'Career',
    tags: ['portfolio', 'career growth']
  },
  {
    title: 'Civil Site Planning: 5 Mistakes to Avoid in Early Project Stages',
    excerpt: 'Prevent costly rework by addressing key planning risks before execution starts.',
    content:
      'Early-stage civil planning decisions have cascading effects on budget and schedule. This article covers common scope, estimation, and sequencing mistakes teams should resolve before mobilization.',
    coverImage: 'https://images.unsplash.com/photo-1590490359854-dfba19688d70?auto=format&fit=crop&w=1200&q=80',
    category: 'Architecture',
    tags: ['civil engineering', 'project planning']
  }
];

export const seedOnStartup = async () => {
  const courseCount = await Course.countDocuments();
  if (courseCount > 0) {
    return;
  }

  let admin = await User.findOne({ email: 'admin@example.com' });
  if (!admin) {
    admin = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'Admin1234',
      role: 'admin',
      headline: 'Platform Administrator'
    });
  }

  let student = await User.findOne({ email: 'jane@example.com' });
  if (!student) {
    student = await User.create({
      name: 'Jane Student',
      email: 'jane@example.com',
      password: 'Student1234',
      role: 'student',
      headline: 'Aspiring Civil Engineer'
    });
  }

  const createdCourses = await Course.insertMany(defaultCourses);

  const blogCount = await Blog.countDocuments();
  if (blogCount === 0) {
    await Blog.insertMany(defaultBlogs.map((blog) => ({ ...blog, author: admin._id })));
  }

  const enrollmentCount = await Enrollment.countDocuments();
  if (enrollmentCount === 0 && createdCourses.length > 0) {
    await Enrollment.create({
      user: student._id,
      course: createdCourses[0]._id,
      progress: 42,
      status: 'active'
    });
  }

  console.log('Startup seed complete: default courses/blogs/users created');
};
