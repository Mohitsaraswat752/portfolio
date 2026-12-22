/*
 * Centralized portfolio data.
 * All external URLs and project details reflect verified repositories.
 */

export const personal = {
  name: 'Mohit Saraswat',
  role: 'Aspiring Software Engineer | Full-Stack Developer',
  bio: `I'm a B.Tech student passionate about Java, problem-solving, and building practical web applications. I'm developing my full-stack skills and preparing for software engineering opportunities.`,
  github: 'https://github.com/Mohitsaraswat752',
  linkedin: 'https://www.linkedin.com/in/mohit-saraswat-363918303/',
  email: 'mohitsaraswat7521@gmail.com',
  resumeUrl: null, // Add a real resume file path when available (e.g. '/resume.pdf')
};

export const about = {
  paragraphs: [
    `I'm pursuing B.Tech in Cyber Security with AI at GLA University, Mathura. I practice Data Structures and Algorithms using Java and am learning full-stack development with the MERN stack.`,
    `I have a keen interest in backend development, system design fundamentals, and practical software engineering. I enjoy solving coding problems and building clean, reliable web applications.`,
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
  description:
    'A full-stack task management application that helps students organize study goals, manage tasks, and focus on priorities with authenticated REST APIs.',
  features: [
    'User registration and login',
    'Password hashing using bcryptjs',
    'JWT authentication',
    'Protected routes and APIs',
    'Per-user task management',
    'Create, update and delete tasks',
  ],
  techStack: ['React', 'Node.js', 'Express.js', 'MongoDB'],
  liveDemo: 'https://student-task-manager-1-eyj5.onrender.com/',
  liveDemoNote: 'The demo may take a little while to load on first visit.',
  github: 'https://github.com/Mohitsaraswat752/student-task-manager',
  screenshot: null, // Replace with actual screenshot path (e.g. '/taskflow-screenshot.png')
};

export const mediumProjects = [
  {
    title: 'Real-Time File Integrity Monitor',
    status: 'In Progress',
    label: 'Group Project',
    description:
      'A Java-based file monitoring tool designed to detect unexpected file changes using OS-level file-system events and SHA-256 cryptographic hashes.',
    points: [
      'Monitors files and folders.',
      'Detects file creation, modification and deletion.',
      'Saves file integrity baselines.',
      'Compares file hashes to identify changes.',
    ],
    techStack: ['Java', 'Java NIO', 'SHA-256'],
    github: 'https://github.com/Mohitsaraswat752/file-integrity-monitor-java',
  },
  {
    title: 'DSA Mentor AI',
    status: 'In Progress',
    label: null,
    description:
      'A web-based study assistant that takes a pasted LeetCode problem and uses the Gemini API to structure a guided problem-solving breakdown.',
    points: [
      'Accepts pasted LeetCode problems for AI analysis.',
      'Shows a concise hint and optimal approach outline.',
      'Generates a Java solution with a short explanation.',
      'Extracts time and space complexity estimates.',
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'Gemini API'],
    github: 'https://github.com/Mohitsaraswat752/dsa-mentor-ai',
    liveDemo: 'https://magical-custard-3dff12.netlify.app/',
  },
];

export const moreProjects = [
  {
    title: 'Weather App',
    description:
      'Fetches and displays a city’s current metric temperature and weather description using the OpenWeatherMap API, with an error message when a city is not found.',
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
    screenshot: '/leetcode-profile.jpg',
    screenshotAlt:
      'LeetCode profile snapshot for mohit7521 showing contest rating, global ranking, badges, solved problems breakdown, and submission activity heatmap.',
  },
};

export const education = {
  institution: 'GLA University, Mathura',
  degree: 'B.Tech, Cyber Security with AI',
  status: 'Currently in third year',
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
