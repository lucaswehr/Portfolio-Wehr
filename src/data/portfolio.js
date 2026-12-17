export const portfolioData = {
  name: "Lucas Wehr",
  title: "Software Engineering Student | Full-Stack & Game Developer",
  email: "lucas.wehr26@gmail.com",
  phone: "509-601-0556",
  location: "Pullman, WA",
  bio: "Software Engineering student at Washington State University with a 3.9 GPA. I build production full-stack applications and modular C++ games, with features shipped to more than 3,000 employees. Seeking a Summer 2027 Software Engineering Internship.",
  
  about: `I'm a software engineering student with experience across production software and independent game development. At Schweitzer Engineering Laboratories, I support internal applications used by more than 3,000 employees across six global sites. Outside of work, I spent 1.5 years building and publishing The Last Paladin, a C++ game with a remotely hosted multiplayer server.`,
  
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
      subtitle: "ESP32 engine and GPS logger with a touchscreen dashboard, browser trip replay, and a PyTorch model in progress",
      period: "October 2026 – Present",
      featured: true,
      highlights: ["15,841 records, 0 CRC failures", "120+ host-side unit tests", "50 hours of driving data for PyTorch"],
      description: "I built an ESP32 logger for my 2001 Ford Taurus that records live engine and GPS data, shows it on a touchscreen, and lets me replay every trip in the browser.",
      bullets: [
        "Logs OBD-II engine data (ELM327 over Bluetooth, 15 readings/s, in its own FreeRTOS task) and GPS (UART/NMEA) to microSD and shows it on a touchscreen.",
        "Designed a CRC-16 binary log format with 512-byte buffered SD writes. A 15-minute, 7.9-mile test drive logged 15,841 records with 0 CRC failures, 0 missing records, and 0 stalls over 1 s.",
        "Wrote Python and browser tools to parse, verify, and chart each trip: route map, OBD signals, and fuel economy.",
        "Kept the NMEA and OBD-II parsers and dashboard logic free of hardware code, covered by 120+ host-side unit tests. Added a 10 s watchdog and OBD reconnect with backoff.",
        "Set up CI/CD: CI runs the 120+ unit tests automatically, and CD deploys the project page to GitHub Pages.",
        "Building a PyTorch neural network to analyze driving behavior, fuel use, and engine problems, and collecting 50 hours of multi-sensor driving data to train it.",
      ],
      technologies: ["C++", "ESP32", "FreeRTOS", "Bluetooth Classic", "microSD", "Unity Tests", "Python", "PyTorch", "JavaScript", "CI/CD"],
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
      bullets: [
        "Build and maintain backend services and REST APIs in C#/.NET, with React/TypeScript frontends, for 6 internal applications used by 3,000+ employees across 6 global sites.",
        "Own a production stock-management application end to end: 7 SQL stored procedures, data accessors, business logic, 6 API controllers, and the React frontend, managing 10,000+ database records.",
        "Added Redis caching to a build-times API that re-ran a full-table stored procedure on every refresh and page change, so data loads once and is served from cache, making load times 30% faster.",
        "Debugged and fixed 30+ defects across frontend, backend, and API layers, including crashes, failed API requests, data-loading failures, and authorization issues.",
        "Shipped 50+ features and configuration changes across manufacturing sites, taking each through testing, code review, approvals, and production deployment.",
      ],
    },
    {
      id: 2,
      position: "Web Developer Intern",
      company: "Small Development Team · Remote / Pullman, WA",
      duration: "Jan. 2026 – May 2026",
      bullets: [
        "Built features and fixed bugs for an AI-powered scheduling chatbot that turns student conversations (classes, sleep, routines) into structured weekly schedules using LLM prompt engineering.",
        "Maintained and extended a production React application acquired by the university for $5,000, working with a small team through sprints, stand-ups, and code reviews.",
        "Tested by 120 freshmen, with a rollout planned to 400–500+ users.",
      ],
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
