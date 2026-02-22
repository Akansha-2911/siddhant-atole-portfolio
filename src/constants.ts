import { Github, Linkedin, Mail, MessageCircle, Code2, Palette, Zap, Atom, Wind, Server, Database, GitBranch } from 'lucide-react';

export const NAV_LINKS = [
  { name: 'Home', href: 'home' },
  { name: 'About', href: 'about' },
  { name: 'Skills', href: 'skills' },
  { name: 'Projects', href: 'projects' },
  { name: 'Contact', href: 'contact' },
];

export const SOCIAL_LINKS = [
  { name: 'GitHub', href: 'https://github.com/Siddhantatole', icon: Github, color: 'hover:text-white' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/siddhant-atole-a971643a8', icon: Linkedin, color: 'hover:text-blue-400' },
  { name: 'WhatsApp', href: 'https://wa.me/918605459115', icon: MessageCircle, color: 'hover:text-green-400' },
  { name: 'Email', href: 'mailto:siddhantatole9115@gmail.com', icon: Mail, color: 'hover:text-red-400' },
];

export const SKILLS = {
  frontend: [
    { name: 'HTML', level: 95, icon: Code2 },
    { name: 'CSS', level: 90, icon: Palette },
    { name: 'JavaScript', level: 85, icon: Zap },
    { name: 'React', level: 80, icon: Atom },
    { name: 'Tailwind', level: 90, icon: Wind },
  ],
  backend: [
    { name: 'Node.js', level: 60, icon: Server },
    { name: 'MongoDB', level: 55, icon: Database },
  ],
  tools: [
    { name: 'Git', level: 85, icon: GitBranch },
    { name: 'GitHub', level: 88, icon: Github },
  ],
};

export const PROJECTS = [
  {
    title: 'Travel & Tourism Management',
    description: 'A comprehensive system for managing travel bookings, itineraries, and customer data with a modern UI.',
    tech: ['React', 'Tailwind', 'Node.js'],
    image: 'https://picsum.photos/seed/resort/800/600',
    live: '#',
    github: '#',
  },
  {
    title: 'Student Management System',
    description: 'An efficient platform for educational institutions to track student records, grades, and attendance.',
    tech: ['React', 'Firebase', 'Tailwind'],
    image: 'https://picsum.photos/seed/university/800/600',
    live: '#',
    github: '#',
  },
  {
    title: 'Personal Portfolio',
    description: 'A high-performance, animated portfolio website built with React and Framer Motion.',
    tech: ['React', 'Framer Motion', 'Tailwind'],
    image: 'https://picsum.photos/seed/workspace/800/600',
    live: '#',
    github: '#',
  },
];
