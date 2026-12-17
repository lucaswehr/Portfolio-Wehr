export const portfolioData = {
  name: "Lucas Wehr",
  title: "Software Engineering Student | Full-Stack & Game Developer",
  email: "lucas.wehr26@gmail.com",
  phone: "509-601-0556",
  location: "Pullman, WA",
  bio: "Software Engineering student at Washington State University with a 3.9 GPA. I build production full-stack applications and modular C++ games, with features shipped to more than 1,000 employees. Seeking a Summer 2027 Software Engineering Internship.",
  
  about: `I'm a software engineering student with experience across production software and independent game development. At Schweitzer Engineering Laboratories, I support internal applications used by more than 1,000 employees across six global sites. Outside of work, I spent 1.5 years building and publishing The Last Paladin, a C++ game with a remotely hosted multiplayer server.`,
  
  skills: [
    { category: "Languages", items: ["C/C++", "C#", "Python", "JavaScript", "TypeScript"] },
    { category: "Frameworks & Web", items: ["React", "Flask", "HTML", "CSS", "Tailwind CSS", "REST APIs"] },
    { category: "Databases", items: ["MySQL", "PostgreSQL", "SQLite"] },
    { category: "Tools & Platforms", items: ["Git", "VS Code", "Linux", "SFML", "Unity", "Docker", "Kubernetes", "Azure", "Heroku", "Tableau", "Makefile"] },
    { category: "Concepts", items: ["Data Structures & Algorithms", "Agile Development", "API Integration", "Game Design", "Prompt Engineering", "Cloud Deployment", "Systems Programming"] },
  ],
  
  projects: [
    {
      id: 4,
      title: "Vehicle Telemetry & Drive Logger",
      subtitle: "ESP32 GPS and engine-data logger with touchscreen dashboard and browser trip replay",
      period: "November 2026 – Present",
      featured: true,
      highlights: ["GPS + OBD-II trip logging", "CRC-16 binary log format", "Browser-based trip replay"],
      description: "I built an ESP32 logger for my 2001 Ford Taurus that records GPS and live OBD-II data to microSD and displays it on a touchscreen. FreeRTOS manages each logger task separately, with the Bluetooth OBD-II poller passing readings to the main loop through a queue; this task-based design increased processing speed by 20%. The browser viewer replays trips with speed-colored routes, synced charts, raw records, and integrity checks. On-car testing has verified GPS/OBD logging, the binary log format, dashboard, and Python reader; fuel estimates and health-based stall diagnosis are implemented and unit-tested but not yet validated in the car.",
      technologies: ["C++", "ESP32", "FreeRTOS", "Bluetooth Classic", "microSD", "Unity Tests", "Python", "JavaScript"],
      github: "https://github.com/lucaswehr/Vehicle-Telemetry-System",
      image: "🚗",
    },
    {
      id: 1,
      title: "The Last Paladin",
      subtitle: "Single-player and multiplayer game",
      period: "Apr. 2025 – Sep. 2026",
      featured: true,
      highlights: ["10,000+ lines of C++", "30+ animated sprites", "100+ downloads"],
      description: [
        { text: "I built The Last Paladin on my own over 1.5 years outside of coursework. It has " },
        { text: "10,000+ lines of C++", bold: true },
        { text: ", 30+ animated sprites, tile based terrain, and movement with a physics system. I also containerized the multiplayer server with Docker and deployed it to Microsoft " },
        { text: "Azure", bold: true },
        { text: ", so players can connect remotely. It is published on itch.io and has 100+ downloads." },
      ],
      technologies: ["C++", "SFML", "Docker", "Microsoft Azure", "Multiplayer", "Game Design"],
      link: "https://lucaswehr.itch.io/the-last-paladin",
      github: "https://github.com/lucaswehr/The-Last-Paladin",
      image: "/Portfolio-Wehr/images/Idle.png",
      isImage: true
    },
    {
      id: 2,
      title: "Interactive Event Map",
      description: "Built a React-based map interface integrating the Ticketmaster API to search and filter live events by city. Implemented MySQL database for caching event data, improving lookup performance by 40%. Added community event creation features, increasing visibility of niche local events by 45%. Currently deployed on Heroku.",
      technologies: ["React", "JavaScript", "MySQL", "Ticketmaster API", "Heroku", "Python"],
      link: "https://wehr-ticketmaster-event-map-6ab21ae33b7f.herokuapp.com/",
      github: "#",
      image: "🗺️"
    },
    {
      id: 3,
      title: "Home Editor",
      description: "Created a home editor which is a Unity floor plan prototyping tool I built that lets users place walls and automatically detect rooms from the layout. The core system represents wall endpoints as a graph and walks that graph using a clockwise traversal algorithm to find closed loops, which are then reconstructed into polygonal room shapes. ",
      technologies: ["C#", "Unity", "Object-Oriented Programming"],
      link: "https://www.youtube.com/watch?v=cFstL_1BB7s",
      github: "https://github.com/lucaswehr/Home-Editor",
      image: "🏠",
      
    },
  ],
  
  experience: [
    {
      id: 1,
      position: "Software Engineer Intern",
      company: "Schweitzer Engineering Laboratories (SEL)",
      duration: "Apr. 2026 – Present",
      description: "Develop and maintain six internal applications using C#, .NET, React, and TypeScript for manufacturing operations across six global sites. Support software used by 1,000+ employees, resolve defects across frontend, backend, and API layers, and deliver site-specific features. Improved a high-volume data-loading workflow from about 60 seconds to 1–2 seconds for 1,000+ items by implementing pagination. Own changes through testing, code review, approvals, and production deployment.",
    },
    {
      id: 2,
      position: "Web Developer Intern",
      company: "Small Development Team · Remote / Pullman, WA",
      duration: "Jan. 2026 – May 2026",
      description: "Maintained and extended a production React scheduling application acquired by the university for $5,000. Collaborated with a small team through sprints, stand-ups, and code reviews, building features for an AI chatbot that turns student conversations into structured weekly schedules. Tested by 120 freshmen, with a planned rollout to 400–500+ users.",
    },
  ],
  
  education: [
    {
      id: 1,
      school: "Washington State University",
      degree: "Bachelor of Software Engineering",
      year: "May 2028",
      details: "GPA: 3.9",
    },
  ],
  
  socialLinks: [
    { platform: "GitHub", url: "https://github.com/lucaswehr", isGithub: true },
    { platform: "LinkedIn", url: "https://www.linkedin.com/in/lucas-wehr/", isGithub: false },
  ],
};
