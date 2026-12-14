/**
 * Editable Portfolio Configuration for Neha Pratheesh
 * ---------------------------------------------------
 * Update your social URLs, skills, projects, education details,
 * and certifications here without modifying HTML or CSS.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: 'Neha Pratheesh',
    email: 'nehapratheesh2030@cs.ajce.in',
    // Replace '#' with your real profile URLs when ready
    githubUrl: '',
    linkedinUrl: '',
    typingTopics: [
      'Software Development',
      'Full-Stack Web Applications',
      'Data Structures & Algorithms',
      'Clean & Accessible UI/UX',
      'Emerging Technologies',
    ],
  },

  /**
   * Suggested Technical Skills (Editable — remove or add items as needed)
   */
  skills: [
    {
      id: 'languages',
      category: 'Programming Languages',
      icon: 'code',
      items: ['Python', 'Java', 'C', 'C++', 'JavaScript'],
    },
    {
      id: 'frontend',
      category: 'Frontend Development',
      icon: 'layout',
      items: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
    },
    {
      id: 'backend',
      category: 'Backend Development',
      icon: 'server',
      items: ['Node.js', 'Express.js', 'Basic REST API development'],
    },
    {
      id: 'database',
      category: 'Database',
      icon: 'database',
      items: ['MySQL', 'MongoDB'],
    },
    {
      id: 'tools',
      category: 'Tools & Technologies',
      icon: 'wrench',
      items: ['Git', 'GitHub', 'VS Code', 'Figma', 'Canva'],
    },
    {
      id: 'core-cs',
      category: 'Core Computer Science',
      icon: 'cpu',
      items: [
        'Data Structures and Algorithms',
        'Object-Oriented Programming',
        'Database Management Systems',
        'Operating Systems',
        'Computer Networks',
      ],
    },
  ],

  /**
   * Editable Project Placeholders
   * Replace with your real academic/personal projects, descriptions,
   * screenshots, GitHub repository URLs, and live demo URLs.
   */
  featuredProject: {
    badge: 'Featured Project Placeholder',
    title: 'Featured Academic / Full-Stack Project',
    description:
      'Replace this placeholder with your flagship software or web development project. Describe the problem you solved, your architecture, and what you learned while building it.',
    image: 'assets/project-featured.svg',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    githubUrl: '',
    liveUrl: '',
  },

  projects: [
    {
      badge: 'Academic Project Slot',
      title: 'Web Application Project (Placeholder)',
      description:
        'A responsive frontend or full-stack web application built during coursework or personal learning. Update this card with your actual project summary.',
      image: 'assets/project-placeholder-1.svg',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'MySQL'],
      githubUrl: '',
      liveUrl: '',
    },
    {
      badge: 'Personal Project Slot',
      title: 'DSA / Problem-Solving Tool (Placeholder)',
      description:
        'A console, algorithm visualizer, or utility project demonstrating core computer science concepts, clean modular code, and problem-solving skills.',
      image: 'assets/project-placeholder-2.svg',
      technologies: ['Python', 'C++', 'Git'],
      githubUrl: '',
      liveUrl: '',
    },
  ],

  /**
   * Education Timeline (Editable Placeholders)
   */
  education: [
    {
      degree: 'Bachelor of Technology – Computer Science and Engineering',
      institution: 'Amal Jyothi College of Engineering, Kanjirappally',
      status: 'Pursuing',
      academicYear: '[Editable: e.g., 2026 – 2030]',
      cgpa: '[Editable: e.g., X.XX / 10.0]',
      expectedGraduation: '[Editable: e.g., 2030]',
      highlights:
        'Focusing on core Computer Science fundamentals, software engineering practices, and hands-on coding projects.',
    },
  ],

  /**
   * Certifications & Achievements (Editable Placeholders)
   */
  certifications: [
    {
      type: 'Technical Certification',
      category: 'Certifications',
      date: '[Month Year]',
      title: '[Certification Title Placeholder]',
      issuer: '[Issuing Organization / Platform]',
      description:
        'Replace with your earned technical certification details, credential ID, or key skills covered.',
    },
    {
      type: 'Online Course',
      category: 'Courses',
      date: '[Month Year]',
      title: '[Online Course Placeholder]',
      issuer: '[Coursera / NPTEL / Udemy / freeCodeCamp]',
      description:
        'Add completed programming, web development, or computer science courses here.',
    },
    {
      type: 'Workshop',
      category: 'Workshops',
      date: '[Month Year]',
      title: '[Hands-on Workshop Placeholder]',
      issuer: '[College / Tech Community]',
      description:
        'Document practical workshops attended on Git, cloud, UI/UX, or software development.',
    },
    {
      type: 'Hackathon',
      category: 'Competitions',
      date: '[Month Year]',
      title: '[Hackathon Participation Placeholder]',
      issuer: '[Event / Organizer Name]',
      description:
        'Share your team role, problem statement tackled, and prototype built during hackathons.',
    },
    {
      type: 'Coding Competition',
      category: 'Competitions',
      date: '[Month Year]',
      title: '[Coding Contest Placeholder]',
      issuer: '[Platform / College Event]',
      description:
        'Highlight competitive programming contests or algorithmic problem-solving milestones.',
    },
    {
      type: 'Academic Achievement',
      category: 'Achievements',
      date: '[Year]',
      title: '[Academic Honor / Milestone Placeholder]',
      issuer: 'Amal Jyothi College of Engineering',
      description:
        'Add semester honors, club leadership, or academic recognitions when applicable.',
    },
  ],
};
