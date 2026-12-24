/*
 * Centralized portfolio data.
 * All external URLs, stats, and project details come from verified sources.
 */

export const personal = {
  name: 'Mohit Saraswat',
  role: 'Full-stack (MERN) and Java developer with a cyber security focus',
  availability: 'Open to software engineering internships',
  github: 'https://github.com/Mohitsaraswat752',
  linkedin: 'https://www.linkedin.com/in/mohit-saraswat-363918303/',
  email: 'mohitsaraswat7521@gmail.com',
  resumeUrl: '/resume.pdf',
};

export const about = {
  paragraphs: [
    `I'm a third-year B.Tech student in Cyber Security with AI at GLA University, Mathura. I practice Data Structures and Algorithms regularly in Java and build full-stack web applications with the MERN stack.`,
    `My focus is on backend development, secure authentication, system design fundamentals, and writing clean, maintainable code for practical tools.`,
  ],
};

export const skills = [
  {
    category: 'Programming',
    items: ['Java', 'JavaScript'],
  },
  {
    category: 'Frontend',
    items: ['HTML', 'CSS', 'React'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication'],
  },
  {
    category: 'Database',
    items: ['MongoDB', 'MongoDB Atlas'],
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Postman'],
  },
  {
    category: 'Computer Science',
    items: ['Data Structures and Algorithms', 'DBMS', 'Computer Networks'],
  },
];

export const featuredProject = {
  title: 'Student Task Manager',
  appTitle: 'TaskFlow – Student Pro',
  status: 'Completed',
  problem:
    'Students need one private place to organize coursework, deadlines, and priorities without losing track of overdue tasks.',
  features: [
    'User registration and login with bcryptjs password hashing',
    'JWT authentication protecting routes and REST APIs',
    'Per-user task creation, editing, completion, and deletion',
    'Priority levels, due dates, search, filtering, and sorting',
  ],
  techStack: ['React', 'Node.js', 'Express.js', 'MongoDB'],
  liveDemo: 'https://student-task-manager-1-eyj5.onrender.com/',
  liveDemoNote: 'The demo may take a little while to load on first visit.',
  github: 'https://github.com/Mohitsaraswat752/student-task-manager',
  screenshots: [
    {
      src: '/taskflow-login.png',
      label: 'Login',
      alt: 'Student Task Manager login screen with email and password sign-in form',
    },
    {
      src: '/taskflow-register.png',
      label: 'Register',
      alt: 'Student Task Manager registration screen with name, email, and password fields',
    },
  ],
};

export const mediumProjects = [
  {
    title: 'Real-Time File Integrity Monitor',
    status: 'In Progress',
    label: 'Group Project',
    myRole: null, // Add specific personal contribution once confirmed
    problem:
      'Unexpected or unauthorized file edits inside sensitive folders often go unnoticed without automated integrity verification.',
    features: [
      'Monitors folders in real time via Java NIO WatchService',
      'Generates and stores SHA-256 baseline snapshots',
      'Detects file creation, modification, and deletion events',
      'Compares current file hashes against the saved baseline',
    ],
    techStack: ['Java', 'Java NIO', 'SHA-256'],
    github: 'https://github.com/Mohitsaraswat752/file-integrity-monitor-java',
  },
  {
    title: 'DSA Mentor AI',
    status: 'In Progress',
    label: null,
    problem:
      'Jumping straight to full solutions makes DSA practice less effective; learners benefit from structured hints before reading code.',
    features: [
      'Accepts pasted LeetCode problems for Gemini API analysis',
      'Displays a short hint and step-by-step approach first',
      'Generates a Java solution with a concise explanation',
      'Extracts time and space complexity estimates',
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'Gemini API'],
    github: 'https://github.com/Mohitsaraswat752/dsa-mentor-ai',
    liveDemo: 'https://magical-custard-3dff12.netlify.app/',
  },
];

export const moreProjects = [
  {
    title: 'Weather App',
    problem:
      'Provides a quick lookup for current weather conditions in any city without clutter.',
    features: [
      'Search by city name using the OpenWeatherMap API',
      'Displays metric temperature and weather description',
      'Shows an error message when a city is not found',
    ],
    techStack: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Mohitsaraswat752/Weather-App',
  },
];

export const codingProfiles = {
  leetcode: {
    platform: 'LeetCode',
    username: 'mohit7521',
    url: 'https://leetcode.com/u/mohit7521/',
    description:
      'Consistently practising Data Structures and Algorithms and improving problem-solving skills.',
    asOf: 'December 2026',
    stats: {
      totalSolved: 616,
      easy: 352,
      medium: 247,
      hard: 17,
      activeDays: 318,
      maxStreak: 53,
    },
  },
};

export const education = {
  institution: 'GLA University, Mathura',
  degree: 'B.Tech, Cyber Security with AI',
  status: 'Currently in third year (5th Semester)',
  expectedGraduation: '2028',
};

export const navLinks = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'coding-profiles', label: 'Coding Profiles', href: '#coding-profiles' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];
