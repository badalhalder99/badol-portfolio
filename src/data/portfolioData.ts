import type { PortfolioData } from '../types';

export const portfolioData: PortfolioData = {
  name: 'Badal Halder',
  title: 'Front-End Developer',
  about: "I'm passionate about building scalable web platforms, crafting powerful developer tools, and creating seamless, impactful user experiences.",
  profileImage: '/badal.jpg', // We'll copy the image later

  experiences: [
    {
      id: '1',
      title: 'Front End Developer',
      company: 'KT informatik',
      location: 'Dhaka, Bangladesh',
      period: 'September 2022 - Present',
      description: [
        'Worked with the KT informatik team to create modern web applications using React, Next.js, Redux, and Tailwind CSS.',
        'Migrated a multi-page user experience into a single page app.',
        'Integrated RESTful APIs to fetch and update data, ensuring seamless communication with the server.',
      ],
      technologies: ['React', 'Next.js', 'Redux', 'Tailwind CSS', 'TypeScript', 'RESTful APIs'],
    },
    {
      id: '2',
      title: 'Front End Developer (Intern)',
      company: 'Micro Web Technology',
      location: 'Dhaka, Bangladesh',
      period: 'February 2022 - May 2022',
      description: [
        'Gained hands-on experience in utilizing React.js library to build dynamic and interactive user interfaces.',
        'Assisted in the development of user-friendly web interfaces using HTML5, CSS3, and JavaScript.',
      ],
      technologies: ['React.js', 'HTML5', 'CSS3', 'JavaScript'],
    },
  ],

  education: [
    {
      id: '1',
      degree: 'Professional Training - Complete Front-End Web Development Course',
      institution: 'Udemy & Various Online Platforms',
      period: '2020 - 2021',
    },
    {
      id: '2',
      degree: 'React - The Complete Guide (incl Hooks, React Router, Redux)',
      institution: 'Udemy',
      period: '2022',
    },
    {
      id: '3',
      degree: 'Bachelor of Business Administration (BBA) | Management',
      institution: 'National University (Govt. BM College, Barisal)',
      period: 'October 2015 - November 2019',
      cgpa: '3.10 out of 4',
    },
  ],

  projects: [
    {
      id: '1',
      title: 'ABMOR (Ecommerce)',
      description: 'A sourcing platform where fashion brands can discover and connect with verified apparel manufacturers across Asia.',
      technologies: ['Next.js', 'Tailwind CSS', 'Express.js', 'MongoDB'],
      liveUrl: 'https://abmor.com',
      githubUrl: '#',
    },
    {
      id: '2',
      title: 'Harmony Sourcing',
      description: 'The proprietor of the store can sell goods to customers via the application.',
      technologies: ['Next.js', 'Tailwind CSS', 'Express.js', 'MongoDB'],
      liveUrl: 'https://harmonysourcingbd.com/',
      githubUrl: '#',
    },
    {
      id: '3',
      title: 'Socialcrew (AI Agent)',
      description: 'AI-powered content management platform that helps users create, schedule, and automate posts across multiple social media platforms.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
      liveUrl: 'https://socialcrew.app/',
      githubUrl: '#',
    },
    {
      id: '4',
      title: 'Arab Canada News',
      description: 'A modern news and media platform designed for the Arab community in Canada.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
      liveUrl: 'https://arabcanadanews.ca/en',
      githubUrl: '#',
    },
    {
      id: '5',
      title: 'LifterBrand',
      description: 'Brand management and marketing platform.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
      liveUrl: 'https://lifterbrand.com/',
      githubUrl: '#',
     },
    {
      id: '6',
      title: 'Bonik Ecommerce',
      description: 'Ecommerce platform for selling products.',
      technologies: ['React', 'Redux', 'Bootstrap'],
      liveUrl: 'https://bonik-ecommerce-full-application-ten.vercel.app/',
      githubUrl: '#',
     },
    {
      id: '7',
      title: 'Orfano',
      description: 'Charity token on BNB Smart Chain (BSC).',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
      liveUrl: 'https://badalhalder99.github.io/orphano-website/',
      githubUrl: '#',
     },
    {
      id: '8',
      title: 'Meta Wolves Club',
      description: 'Meta Wolves Club is an online NFT collection built around wolf-themed digital art. It presents itself as an exclusive membership community offering special perks and access to future Web3 activities.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
      liveUrl: 'https://badalhalder99.github.io/meta-wolves-club/',
      githubUrl: '#',
     },
    {
      id: '9',
      title: 'Susi-App',
      description: 'Susi-App is a frontend interface that mimics a DeFi platform with features like swap, pool, lending, borrowing, and staking.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
      liveUrl: 'https://badalhalder99.github.io/susi-app/',
      githubUrl: '#',
     },
    {
      id: '10',
      title: 'LifterBrand',
      description: 'Brand management and marketing platform.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
      liveUrl: '#',
      githubUrl: '#',
     },
    {
      id: '11',
      title: 'Freelancer Dashboard',
      description: 'A dashboard interface aimed at freelancers for tracking projects, income, or tasks.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
      liveUrl: 'https://badalhalder99.github.io/dashboard/',
      githubUrl: '#',
    },
  ],

  skills: [
    // Frontend
    { name: 'React.js', category: 'frontend' },
    { name: 'Next.js', category: 'frontend' },
    { name: 'TypeScript', category: 'frontend' },
    { name: 'JavaScript', category: 'frontend' },
    { name: 'Tailwind CSS', category: 'frontend' },
    { name: 'Bootstrap', category: 'frontend' },
    { name: 'HTML5', category: 'frontend' },
    { name: 'CSS3', category: 'frontend' },
    { name: 'Redux', category: 'frontend' },

    // Backend
    { name: 'Node.js', category: 'backend' },
    { name: 'Express.js', category: 'backend' },
    { name: 'REST API', category: 'backend' },
    { name: 'MongoDB', category: 'backend' },
    { name: 'MySQL', category: 'backend' },

    // Tools
    { name: 'Git', category: 'tools' },
    { name: 'GitHub', category: 'tools' },
    { name: 'Figma', category: 'tools' },
    { name: 'VS Code', category: 'tools' },
  ],

  blogs: [
    {
      id: '1',
      title: 'How to Create a Responsive Navbar in React',
      excerpt: 'Learn how to build a responsive navigation bar with React and modern CSS techniques.',
      url: 'https://medium.com/@badalchandrahalder99/how-to-create-a-responsive-navbar-in-react-2bbc51081571',
      date: '2024',
    },
    {
      id: '2',
      title: 'How to Create a Loading Spinner using ReactJS and Vanilla CSS',
      excerpt: 'A comprehensive guide to creating beautiful loading spinners with React and CSS animations.',
      url: 'https://medium.com/@badalchandrahalder99/how-to-create-a-loading-spinner-using-reactjs-and-vanilla-css-956e64264130',
      date: '2024',
    },
    {
      id: '3',
      title: 'More Articles on Medium',
      excerpt: 'Check out my Medium profile for more articles on web development, React, and frontend technologies.',
      url: 'https://medium.com/@badalchandrahalder99',
      date: '2024',
    },
  ],

  contact: {
    email: 'badalchandrahalder99@gmail.com',
    phone: '+8801789901789',
    linkedin: 'https://linkedin.com/in/badol/',
    github: 'https://github.com/badalhalder99',
    location: 'Dhaka, Bangladesh',
  },
};
