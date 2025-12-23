// Project type definition
export interface Technology {
    name: string;
    icon: string; // Simple Icons slug
}

export interface Project {
    title: string;
    description: string;
    image: string;
    link?: string;
    technologies: Technology[];
    github?: string;
    live?: string;
    isWorking?: boolean;
}

// User's personal projects
export const projects: Project[] = [
    {
        title: 'Learnix',
        description: 'Modern Learning Management System with course management, user roles, and interactive learning tools',
        image: '/images/projects/learnix.png',
        technologies: [
            { name: 'Next.js', icon: 'nextdotjs' },
            { name: 'TypeScript', icon: 'typescript' },
            { name: 'React', icon: 'react' },
            { name: 'Node.js', icon: 'nodedotjs' },
            { name: 'PostgreSQL', icon: 'postgresql' },
        ],
        github: '#',
        live: '#',
        isWorking: true,
    },
    {
        title: 'RankUp - AI Learning Assistant',
        description: 'AI-powered learning platform with document ingestion, flashcard generation, and spaced repetition system',
        image: '/images/projects/lamp.jpg',
        technologies: [
            { name: 'React', icon: 'react' },
            { name: 'Tailwind CSS', icon: 'tailwindcss' },
            { name: 'Node.js', icon: 'nodedotjs' },
            { name: 'MongoDB', icon: 'mongodb' },
        ],
        github: '#',
        live: '#',
        isWorking: true,
    },
    {
        title: 'QuickChat',
        description: 'Real-time chat application with user authentication, instant messaging, and modern UI/UX design',
        image: '/images/projects/pencil.avif',
        technologies: [
            { name: 'React', icon: 'react' },
            { name: 'Node.js', icon: 'nodedotjs' },
            { name: 'MongoDB', icon: 'mongodb' },
            { name: 'Socket.io', icon: 'socketdotio' },
        ],
        github: '#',
        live: '#',
        isWorking: true,
    },
    {
        title: 'CaptionKatha',
        description: 'AI-powered social media caption generator supporting multiple languages with cultural relevance',
        image: '/images/projects/notesbuddy.webp',
        technologies: [
            { name: 'React', icon: 'react' },
            { name: 'Node.js', icon: 'nodedotjs' },
            { name: 'Express', icon: 'express' },
            { name: 'Vercel', icon: 'vercel' },
        ],
        github: '#',
        live: '#',
        isWorking: true,
    },
    {
        title: 'Moody Player',
        description: 'Music recommendation system using real-time facial expression detection and AI emotion analysis',
        image: '/images/projects/lamp.jpg',
        technologies: [
            { name: 'React', icon: 'react' },
            { name: 'Node.js', icon: 'nodedotjs' },
            { name: 'Express', icon: 'express' },
        ],
        github: '#',
        live: '#',
        isWorking: true,
    },
    {
        title: 'Chatur AI',
        description: 'AI-powered chat application with real-time messaging, user authentication, and AI integration',
        image: '/images/projects/pencil.avif',
        technologies: [
            { name: 'React', icon: 'react' },
            { name: 'Node.js', icon: 'nodedotjs' },
            { name: 'MongoDB', icon: 'mongodb' },
            { name: 'Socket.io', icon: 'socketdotio' },
        ],
        github: '#',
        live: '#',
        isWorking: true,
    }
];
