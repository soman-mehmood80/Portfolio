// Default content. Used by `npm run seed` and by demo (in-memory) mode.
// Edit these freely from the admin dashboard once the app is running.

const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=80`;

export const profile = {
  key: 'main',
  name: 'Muhammad Soman',
  headline: 'Website & Mobile App Developer',
  subtitle: 'MERN Stack · Flutter · Dart · Generative AI',
  bio: "I'm Muhammad Soman — a developer who builds fast, beautiful websites and cross-platform mobile apps. I work end-to-end with the MERN stack on the web, Flutter & Dart on mobile, and I'm passionate about weaving generative AI into real products. I care about clean code, smooth interactions, and details that make an interface feel alive.",
  email: 'muhammadsoman757@gmail.com',
  phone: '',
  location: 'Available for remote work',
  availability: 'Open to new projects',
  avatar: 'https://res.cloudinary.com/dqijylcn3/image/upload/v1784759634/contentai_profiles/gjirumgybvxuet0uekzw.jpg',
  resumeUrl: '',
  github: '',
  linkedin: '',
  twitter: '',
  stats: { projects: 5, technologies: 10, platforms: 2 },
};

export const skills = [
  { name: 'React', category: 'frontend', level: 90, order: 1 },
  { name: 'Next.js', category: 'frontend', level: 78, order: 2 },
  { name: 'Tailwind CSS', category: 'frontend', level: 85, order: 3 },
  { name: 'Three.js / Motion', category: 'frontend', level: 70, order: 4 },
  { name: 'Node.js', category: 'backend', level: 86, order: 5 },
  { name: 'Express.js', category: 'backend', level: 88, order: 6 },
  { name: 'MongoDB', category: 'backend', level: 85, order: 7 },
  { name: 'REST APIs & JWT', category: 'backend', level: 82, order: 8 },
  { name: 'Flutter', category: 'mobile', level: 85, order: 9 },
  { name: 'Dart', category: 'mobile', level: 88, order: 10 },
  { name: 'Firebase', category: 'mobile', level: 76, order: 11 },
  { name: 'Generative AI / LLM APIs', category: 'ai', level: 80, order: 12 },
  { name: 'Prompt Engineering', category: 'ai', level: 84, order: 13 },
  { name: 'Git & GitHub', category: 'tools', level: 88, order: 14 },
  { name: 'Cloudinary', category: 'tools', level: 80, order: 15 },
  { name: 'Figma', category: 'tools', level: 72, order: 16 },
];

export const projects = [
  {
    title: 'Nova Commerce',
    description: 'A modern full-stack storefront with cart, checkout and a role-based admin panel.',
    details:
      'Built with the MERN stack: React + Vite on the client, Express + MongoDB on the server, JWT authentication, Cloudinary product images and a responsive design with animated product transitions.',
    category: 'web',
    image: img('photo-1555066931-4365d14bab8c'),
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Cloudinary'],
    features: ['JWT auth', 'Cart & checkout', 'Admin dashboard', 'Image uploads'],
    liveUrl: '',
    repoUrl: '',
    featured: true,
    order: 1,
  },
  {
    title: 'FitTrack Mobile',
    description: 'A cross-platform fitness companion with workouts, streaks and progress charts.',
    details:
      'A Flutter + Dart application with Firebase authentication and Firestore, animated charts, offline caching and a polished Material 3 interface for both iOS and Android.',
    category: 'mobile',
    image: img('photo-1512941937669-90a1b58e7e9c'),
    tech: ['Flutter', 'Dart', 'Firebase', 'Material 3'],
    features: ['Cross-platform', 'Firebase sync', 'Progress charts', 'Offline mode'],
    liveUrl: '',
    repoUrl: '',
    featured: true,
    order: 2,
  },
  {
    title: 'AI Content Studio',
    description: 'Generate blog ideas, captions and emails with a generative-AI powered workspace.',
    details:
      'A React + Node application that streams responses from an LLM API, with prompt templates, history stored in MongoDB, and a sleek editor experience.',
    category: 'ai',
    image: img('photo-1677442136019-21780ecad995'),
    tech: ['React', 'Node.js', 'LLM API', 'MongoDB'],
    features: ['Streaming output', 'Prompt library', 'History & saved drafts', 'JWT auth'],
    liveUrl: '',
    repoUrl: '',
    featured: true,
    order: 3,
  },
  {
    title: 'TaskFlow',
    description: 'A collaborative task board with real-time updates and team workspaces.',
    details:
      'MERN task manager with drag-and-drop boards, Socket.IO real-time collaboration and activity logging in MongoDB.',
    category: 'web',
    image: img('photo-1460925895917-afdab827c52f'),
    tech: ['React', 'Express', 'MongoDB', 'Socket.IO'],
    features: ['Drag & drop', 'Real-time updates', 'Team workspaces'],
    liveUrl: '',
    repoUrl: '',
    featured: false,
    order: 4,
  },
  {
    title: 'EduConnect',
    description: 'An learning platform where students join live classes and track assignments.',
    details:
      'A Flutter mobile client paired with a Node.js API, featuring course browsing, assignment submissions and push notifications.',
    category: 'mobile',
    image: img('photo-1526304640581-d334cdbbf45e'),
    tech: ['Flutter', 'Dart', 'Node.js', 'MongoDB'],
    features: ['Course browser', 'Assignments', 'Push notifications'],
    liveUrl: '',
    repoUrl: '',
    featured: false,
    order: 5,
  },
];
