/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION — NEHA PRATHEESH
 * ============================================================================
 * Edit this file to update your profile photo, social links, skills,
 * projects, education details, and certifications without touching HTML/CSS.
 */

export const PORTFOLIO_CONFIG = {
  profile: {
    name: 'Neha Pratheesh',
    // Set to a local path like './assets/profile.jpg' when you add your photo.
    // Leave empty ("") to display the glowing NP monogram placeholder.
    profileImage: '',
    resumeUrl: './assets/Neha_Pratheesh_Resume.pdf',
    typingPhrases: [
      'Exploring full-stack web development',
      'Practicing Data Structures & Algorithms',
      'Building clean, user-friendly applications',
      'Turning ideas into meaningful software'
    ]
  },

  // Replace placeholder URLs and email with your actual profiles
  socials: {
    email: 'your-email@example.com',
    github: '', // e.g. 'https://github.com/your-username'
    linkedin: '' // e.g. 'https://linkedin.com/in/your-profile'
  },

  // Suggested skills — remove or add any items to match what you have learned
  skillCategories: [
    {
      id: 'languages',
      title: 'Programming Languages',
      icon: 'code',
      items: ['Python', 'Java', 'C', 'C++', 'JavaScript']
    },
    {
      id: 'frontend',
      title: 'Frontend Development',
      icon: 'layout',
      items: ['HTML5', 'CSS3', 'JavaScript', 'React.js']
    },
    {
      id: 'backend',
      title: 'Backend Development',
      icon: 'server',
      items: ['Node.js', 'Express.js', 'Basic REST API development']
    },
    {
      id: 'database',
      title: 'Database',
      icon: 'database',
      items: ['MySQL', 'MongoDB']
    },
    {
      id: 'tools',
      title: 'Tools & Technologies',
      icon: 'wrench',
      items: ['Git', 'GitHub', 'VS Code', 'Figma', 'Canva']
    },
    {
      id: 'core-cs',
      title: 'Core Computer Science',
      icon: 'cpu',
      items: [
        'Data Structures and Algorithms',
        'Object-Oriented Programming',
        'Database Management Systems',
        'Operating Systems',
        'Computer Networks'
      ]
    }
  ],

  // Editable placeholder projects — replace with your actual academic & personal projects
  projects: [
    {
      featured: true,
      badge: 'Featured Project (Placeholder)',
      title: 'Academic / Capstone Project Title',
      image: './assets/project-featured.svg',
      description:
        'Replace this placeholder with your flagship academic or personal software project. Describe the problem solved, your key contributions, and what you learned while building it.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'MySQL'],
      githubUrl: '', // Add your GitHub repo URL when ready
      liveUrl: '' // Add your live demo URL when deployed
    },
    {
      featured: false,
      badge: 'Personal Project (Placeholder)',
      title: 'Web Application Project',
      image: './assets/project-2.svg',
      description:
        'A responsive web application built to practice frontend design, state management, and clean user experience. Update this card with your own project details.',
      technologies: ['React.js', 'JavaScript', 'CSS3', 'REST API'],
      githubUrl: '',
      liveUrl: ''
    },
    {
      featured: false,
      badge: 'Coursework Project (Placeholder)',
      title: 'Database & Problem-Solving Tool',
      image: './assets/project-3.svg',
      description:
        'An academic mini-project focused on database design, structured programming, and efficient data handling. Replace with your coursework or lab project.',
      technologies: ['Python', 'Java', 'MySQL', 'Git'],
      githubUrl: '',
      liveUrl: ''
    }
  ],

  // Education timeline with editable placeholders
  education: [
    {
      degree: 'Bachelor of Technology (B.Tech) – Computer Science and Engineering',
      institution: 'Amal Jyothi College of Engineering, Kanjirappally',
      period: 'Academic Year: [e.g., 2023 – 2027]',
      status: 'Currently Pursuing',
      details: [
        { label: 'Academic Year', value: '[Current Year / Semester]' },
        { label: 'CGPA', value: '[Add Current CGPA]' },
        { label: 'Expected Graduation', value: '[Expected Year, e.g., 2027]' }
      ]
    },
    {
      degree: 'Higher Secondary Education (Class XII)',
      institution: '[Add Your School Name]',
      period: '[Start Year – Completion Year]',
      status: 'Completed (Placeholder)',
      details: [
        { label: 'Board / Stream', value: '[e.g., CBSE / State – Science]' },
        { label: 'Percentage / Grade', value: '[Add Score]' }
      ]
    }
  ],

  // Editable placeholders for Certifications & Achievements
  certifications: [
    {
      category: 'Technical Certifications',
      title: '[Technical Certification Title]',
      issuer: '[Issuing Organization, e.g., NPTEL / Coursera / HackerRank]',
      date: '[Month Year]',
      description:
        'Placeholder for a verified technical certification in programming, web development, or core computer science.'
    },
    {
      category: 'Online Courses',
      title: '[Online Course Completion]',
      issuer: '[Platform Name]',
      date: '[Month Year]',
      description:
        'Placeholder for self-paced online coursework completed alongside B.Tech studies.'
    },
    {
      category: 'Workshops',
      title: '[Technical Workshop / Bootcamp]',
      issuer: '[Host College / Community]',
      date: '[Month Year]',
      description:
        'Placeholder for hands-on workshops attended on software tools, cloud, or modern frameworks.'
    },
    {
      category: 'Hackathons',
      title: '[Hackathon Participation / Team Project]',
      issuer: '[Event Name]',
      date: '[Month Year]',
      description:
        'Placeholder for collaborative hackathon experience, prototyping under time constraints, and teamwork.'
    },
    {
      category: 'Coding Competitions',
      title: '[Coding Contest / Problem-Solving Milestone]',
      issuer: '[Platform or College Event]',
      date: '[Month Year]',
      description:
        'Placeholder for competitive programming, algorithmic challenges, or inter-college coding events.'
    },
    {
      category: 'Academic Achievements',
      title: '[Academic Honor / Recognition]',
      issuer: 'Amal Jyothi College of Engineering, Kanjirappally',
      date: '[Year]',
      description:
        'Placeholder for semester honors, scholarships, or department-level recognitions.'
    }
  ]
};
