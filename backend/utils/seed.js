/**
 * Seed script — populates the database with starter data for Rahul Kumar's portfolio.
 * Run: node utils/seed.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const About = require('../models/About');
const Skill = require('../models/Skill');
const Project = require('../models/Project');
const Experience = require('../models/Experience');
const Education = require('../models/Education');

const seed = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB...');

  // Clear collections
  await Promise.all([
    User.deleteMany(), About.deleteMany(), Skill.deleteMany(),
    Project.deleteMany(), Experience.deleteMany(), Education.deleteMany(),
  ]);
  console.log('Cleared existing data...');

  // Admin user
  await User.create({
    name: 'Rahul Kumar',
    email: process.env.ADMIN_EMAIL || 'admin@rahulkumar.dev',
    password: process.env.ADMIN_PASSWORD || 'Admin@123456',
    role: 'admin',
  });

  // About
  await About.create({
    name: 'Rahul Kumar',
    title: 'Full Stack Developer',
    tagline: 'Building scalable digital experiences with modern technologies',
    bio: "I'm a passionate Full Stack Developer based in India with 2+ years of experience building production-grade web applications. I specialize in the MERN stack and love turning complex problems into elegant, user-friendly solutions.",
    bio2: "When I'm not coding, you'll find me contributing to open source, writing tech blogs, or leveling up on LeetCode. I'm always excited to collaborate on interesting projects — let's build something amazing together!",
    email: 'rahul@rahulkumar.dev',
    location: 'India',
    yearsOfExp: 2,
    projectsDone: 20,
    happyClients: 15,
    social: {
      github: 'https://github.com/rahulkumar',
      linkedin: 'https://linkedin.com/in/rahulkumar',
      twitter: 'https://twitter.com/rahulkumar',
      leetcode: 'https://leetcode.com/rahulkumar',
    },
    seo: {
      metaTitle: 'Rahul Kumar — Full Stack Developer',
      metaDescription: 'Full Stack Developer specializing in React, Node.js, and MongoDB. Available for freelance and full-time opportunities.',
      keywords: ['Full Stack Developer', 'React Developer', 'Node.js', 'MERN Stack', 'India'],
    },
  });

  // Skills
  const skills = [
    { name: 'React.js', category: 'Frontend', icon: 'react', proficiency: 90, featured: true },
    { name: 'Next.js', category: 'Frontend', icon: 'nextdotjs', proficiency: 85, featured: true },
    { name: 'JavaScript', category: 'Frontend', icon: 'javascript', proficiency: 92, featured: true },
    { name: 'TypeScript', category: 'Frontend', icon: 'typescript', proficiency: 78 },
    { name: 'Tailwind CSS', category: 'Frontend', icon: 'tailwindcss', proficiency: 88 },
    { name: 'HTML5', category: 'Frontend', icon: 'html5', proficiency: 95 },
    { name: 'CSS3', category: 'Frontend', icon: 'css3', proficiency: 90 },
    { name: 'Node.js', category: 'Backend', icon: 'nodedotjs', proficiency: 88, featured: true },
    { name: 'Express.js', category: 'Backend', icon: 'express', proficiency: 85 },
    { name: 'Python', category: 'Backend', icon: 'python', proficiency: 75 },
    { name: 'MongoDB', category: 'Database', icon: 'mongodb', proficiency: 85, featured: true },
    { name: 'PostgreSQL', category: 'Database', icon: 'postgresql', proficiency: 72 },
    { name: 'Redis', category: 'Database', icon: 'redis', proficiency: 68 },
    { name: 'Docker', category: 'DevOps', icon: 'docker', proficiency: 72 },
    { name: 'AWS', category: 'DevOps', icon: 'amazonaws', proficiency: 65 },
    { name: 'Git', category: 'Tools', icon: 'git', proficiency: 92 },
    { name: 'Postman', category: 'Tools', icon: 'postman', proficiency: 88 },
    { name: 'Figma', category: 'Tools', icon: 'figma', proficiency: 70 },
  ];
  await Skill.insertMany(skills);

  // Projects
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-featured e-commerce platform with real-time inventory, payment gateway integration, and an admin dashboard.',
      longDescription: 'Built a production-ready e-commerce solution featuring product management, cart & checkout flow, Stripe payment integration, order tracking, and an admin panel for managing products, orders, and customers.',
      techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe', 'Redux', 'Tailwind CSS'],
      category: 'Full Stack',
      githubUrl: 'https://github.com/rahulkumar/ecommerce',
      liveUrl: 'https://shop.rahulkumar.dev',
      featured: true,
      order: 1,
    },
    {
      title: 'Real-time Chat App',
      description: 'WhatsApp-inspired real-time messaging application with rooms, file sharing, and online presence indicators.',
      techStack: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'Express', 'JWT'],
      category: 'Full Stack',
      githubUrl: 'https://github.com/rahulkumar/chat-app',
      liveUrl: 'https://chat.rahulkumar.dev',
      featured: true,
      order: 2,
    },
    {
      title: 'AI Task Manager',
      description: 'Smart task management app with AI-powered task categorization and priority suggestions using OpenAI.',
      techStack: ['Next.js', 'TypeScript', 'OpenAI API', 'PostgreSQL', 'Prisma', 'Tailwind CSS'],
      category: 'AI/ML',
      githubUrl: 'https://github.com/rahulkumar/ai-tasks',
      liveUrl: 'https://tasks.rahulkumar.dev',
      featured: true,
      order: 3,
    },
    {
      title: 'Dev Blog Platform',
      description: 'Medium-inspired blogging platform with markdown support, syntax highlighting, and social sharing.',
      techStack: ['Next.js', 'MDX', 'MongoDB', 'Tailwind CSS', 'Vercel'],
      category: 'Full Stack',
      githubUrl: 'https://github.com/rahulkumar/devblog',
      featured: false,
      order: 4,
    },
    {
      title: 'GitHub Analytics Dashboard',
      description: 'Visualize your GitHub activity — contributions, language stats, popular repos, and commit history.',
      techStack: ['React', 'GitHub GraphQL API', 'D3.js', 'Chart.js'],
      category: 'Web',
      githubUrl: 'https://github.com/rahulkumar/github-stats',
      liveUrl: 'https://githubstats.rahulkumar.dev',
      featured: false,
      order: 5,
    },
    {
      title: 'URL Shortener Microservice',
      description: 'High-performance URL shortener with analytics, QR code generation, and custom aliases.',
      techStack: ['Node.js', 'Express', 'Redis', 'MongoDB', 'Docker'],
      category: 'Backend',
      githubUrl: 'https://github.com/rahulkumar/url-shortener',
      featured: false,
      order: 6,
    },
  ];
  await Project.create(projects); // create() runs the pre('save') slug hook; insertMany() does not

  // Experience
  await Experience.insertMany([
    {
      company: 'TechCorp Solutions',
      role: 'Full Stack Developer Intern',
      type: 'Internship',
      location: 'Bangalore, India',
      remote: false,
      startDate: new Date('2023-06-01'),
      endDate: new Date('2023-12-01'),
      current: false,
      description: 'Worked on building and optimizing the company\'s main SaaS product.',
      points: [
        'Developed 10+ RESTful API endpoints using Node.js and Express, reducing data fetch time by 30%',
        'Built reusable React components that reduced UI development time by 40%',
        'Implemented JWT authentication and role-based access control',
        'Collaborated with the design team to deliver pixel-perfect responsive UIs',
      ],
      techStack: ['React', 'Node.js', 'MongoDB', 'Express', 'Tailwind CSS'],
      order: 1,
    },
    {
      company: 'Freelance',
      role: 'Full Stack Developer',
      type: 'Freelance',
      location: 'Remote',
      remote: true,
      startDate: new Date('2024-01-01'),
      current: true,
      description: 'Building web solutions for clients across India and internationally.',
      points: [
        'Delivered 5+ client projects including e-commerce, portfolio, and SaaS applications',
        'Integrated third-party APIs (Stripe, SendGrid, Cloudinary) for production apps',
        'Maintained 100% on-time delivery with high client satisfaction',
      ],
      techStack: ['Next.js', 'Node.js', 'MongoDB', 'PostgreSQL', 'AWS'],
      order: 2,
    },
  ]);

  // Education
  await Education.insertMany([
    {
      institution: 'National Institute of Technology',
      degree: 'Bachelor of Technology',
      field: 'Computer Science and Engineering',
      grade: '8.5 CGPA',
      startDate: new Date('2020-08-01'),
      endDate: new Date('2024-05-01'),
      current: false,
      description: 'Focused on software engineering, data structures, algorithms, and distributed systems.',
      achievements: [
        'Top 5% of graduating class',
        'Technical Head of the Coding Club',
        'Winner — National Hackathon 2023',
      ],
      location: 'Patna, Bihar',
      order: 1,
    },
    {
      institution: 'Delhi Public School',
      degree: 'Higher Secondary Certificate (XII)',
      field: 'Science (PCM + Computer Science)',
      grade: '94.2%',
      startDate: new Date('2018-04-01'),
      endDate: new Date('2020-03-01'),
      current: false,
      achievements: ['School topper in Computer Science', 'State-level Math Olympiad participant'],
      location: 'Patna, Bihar',
      order: 2,
    },
  ]);

  console.log('✅ Seed data inserted successfully!');
  console.log(`Admin email: ${process.env.ADMIN_EMAIL || 'admin@rahulkumar.dev'}`);
  console.log(`Admin password: ${process.env.ADMIN_PASSWORD || 'Admin@123456'}`);
  process.exit(0);
};

seed().catch(err => { console.error('Seed error:', err); process.exit(1); });
