import { Project, SkillCategory, AchievementItem, ExperienceItem, BeyondCodeCard } from '../types';

const BASE = import.meta.env.BASE_URL ? (import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`) : '/';
export const asset = (path: string) => `${BASE}${path.startsWith('/') ? path.slice(1) : path}`;

export const PERSONAL_INFO = {
  name: "Gnanesh Gorle",
  title: "Computer Science Undergraduate",
  shortIntro: "Exploring the intersection of Computer Science, Artificial Intelligence and Data Science.",
  bio: "Currently pursuing B.Tech in Computer Science and Engineering (Data Science) at Anil Neerukonda Institute of Technology and Sciences (ANITS), graduating in 2027. Dedicated to foundational computation, machine learning architectures, data pipelines, and scalable software systems.",
  location: "Visakhapatnam, Andhra Pradesh, India",
  email: "gnaneshgorle17@gmail.com",
  phone: "+91 9392531382",
  resumePath: asset("assets/Gnanesh_Gorle_Resume.pdf"),
  photoPath: asset("assets/gnanesh_presentation.jpg"),
  socials: {
    github: "https://github.com/Gnanesh99",
    linkedin: "https://www.linkedin.com/in/gnanesh-gorle-664a55301/",
    leetcode: "https://leetcode.com/u/Gnanesh99/",
  },
  stats: [
    { label: "LeetCode Solved", value: "400+", hint: "Algorithms & DS" },
    { label: "Hackathon Builders Led", value: "700+", hint: "Organizer TECHNOVA" },
    { label: "National Finalist", value: "IIT Bombay", hint: "NEC Finalist" },
    { label: "Graduation Expected", value: "2027", hint: "CSE (Data Science)" }
  ]
};

export const SKILL_ROOMS: SkillCategory[] = [
  {
    id: "backend",
    name: "Backend Engineering",
    roomName: "Pavilion I: Scalable Engines & REST",
    roomDesc: "High-throughput servers, deterministic business logic, and modular API pipelines.",
    roomIcon: "Server",
    skills: [
      {
        name: "Python",
        description: "Primary programming language utilized for clean OOP, backend services, algorithmic problem solving, and AI orchestration.",
        tags: ["Core Language", "Automation", "AsyncIO"],
        level: "Core Strength",
        relatedProject: "All Projects"
      },
      {
        name: "Flask",
        description: "Micro-framework chosen for lean microservices, lightweight REST API layers, and rapid AI model inference serving.",
        tags: ["Blueprints", "Flask-RESTful", "Jinja2"],
        level: "Production Experience",
        relatedProject: "AI-Based Security Analyst"
      },
      {
        name: "Django",
        description: "Enterprise-grade web framework for robust MVC patterns, ORM security, admin dashboard provisioning, and structured web engines.",
        tags: ["ORM", "Authentication", "DRF"],
        level: "Proficient",
        relatedProject: "Appointment System"
      },
      {
        name: "REST APIs",
        description: "Design and implementation of stateless, semantic HTTP endpoints with JSON serialization, JWT auth, and rate-limiting.",
        tags: ["HTTP/1.1", "JSON", "Postman", "CORS"],
        level: "Advanced Architecture",
        relatedProject: "CampusGig"
      }
    ]
  },
  {
    id: "databases",
    name: "Databases & Storage",
    roomName: "Pavilion II: Relational Integrity & Data Stores",
    roomDesc: "Relational integrity, ACID compliance, query optimizations, and document models.",
    roomIcon: "Database",
    skills: [
      {
        name: "PostgreSQL",
        description: "Enterprise relational database with complex schemas, indexed constraints, ACID guarantees, and full transaction safety.",
        tags: ["Relational", "ACID", "Transactions", "Indexes"],
        level: "Amazon Dev Certified",
        relatedProject: "CampusGig"
      },
      {
        name: "MySQL",
        description: "High-performance relational database management system for relational queries, stored routines, and normalized schemas.",
        tags: ["RDBMS", "SQL Queries", "Foreign Keys"],
        level: "Proficient",
        relatedProject: "Appointment System"
      },
      {
        name: "MongoDB",
        description: "Document-oriented NoSQL database optimized for flexible schema design, nested documents, and rapid aggregation pipelines.",
        tags: ["NoSQL", "BSON", "Aggregations"],
        level: "Credly Certified",
        relatedProject: "Tech Exploration"
      }
    ]
  },
  {
    id: "frontend",
    name: "Frontend Development",
    roomName: "Pavilion III: Modern Web Interfaces",
    roomDesc: "Semantic web architecture, responsive interfaces, and interactive client state.",
    roomIcon: "Layout",
    skills: [
      {
        name: "HTML5",
        description: "Semantic web architecture, accessible DOM hierarchy, meta tagging, and clean document layouts.",
        tags: ["Semantic markup", "A11y", "DOM"],
        level: "Core Foundation"
      },
      {
        name: "CSS3",
        description: "Modern CSS layouts with Flexbox, CSS Grid, custom properties, animations, and responsive media queries.",
        tags: ["Flexbox", "Grid", "Animations", "Tailwind"],
        level: "Proficient"
      },
      {
        name: "JavaScript (ES6+)",
        description: "Client-side interactivity, asynchronous Promises, Fetch API, DOM manipulation, and dynamic single-page behavior.",
        tags: ["ES6+", "Async/Await", "Event Loop"],
        level: "Proficient"
      }
    ]
  },
  {
    id: "ai",
    name: "AI & Generative AI",
    roomName: "Pavilion IV: Intelligent Systems & LLMs",
    roomDesc: "Foundation models, automated contextual threat scoring, and generative workflows.",
    roomIcon: "Cpu",
    skills: [
      {
        name: "Artificial Intelligence",
        description: "Heuristic classification, automated threat scoring algorithms, rule engines, and anomaly heuristics.",
        tags: ["Heuristics", "Pattern Detection", "Automation"],
        level: "Foundations",
        relatedProject: "AI-Based Security Analyst"
      },
      {
        name: "Generative AI & LLMs",
        description: "Integration of modern foundation models (Gemini AI) for prompt engineering, automated contextual risk triage, and security reasoning.",
        tags: ["Gemini API", "Prompt Engineering", "Agentic AI"],
        level: "Associate Certified",
        relatedProject: "AI-Based Security Analyst"
      }
    ]
  },
  {
    id: "programming",
    name: "Programming & Problem Solving",
    roomName: "Pavilion V: Algorithmic Vault",
    roomDesc: "Computational complexity, data structures, and consistent competitive problem solving.",
    roomIcon: "Code",
    skills: [
      {
        name: "Python (Advanced)",
        description: "Idiomatic Python programming, memory management principles, OOP design patterns, and modular packages.",
        tags: ["Cisco Certified", "OOP", "Data Structures"],
        level: "Cisco Essentials 1 & 2"
      },
      {
        name: "Data Structures & Algorithms",
        description: "Arrays, Linked Lists, Trees, Graphs, Dynamic Programming, Heaps, and Sorting/Searching paradigms.",
        tags: ["Trees", "Graphs", "DP", "Time Complexity"],
        level: "400+ Problems Solved",
        relatedProject: "LeetCode Grind"
      },
      {
        name: "Problem Solving & OOP",
        description: "Translating ambiguous challenges into efficient, clean, testable object-oriented architectures with low coupling.",
        tags: ["Polymorphism", "Abstraction", "Encapsulation"],
        level: "High Proficiency"
      }
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "campusgig",
    title: "CampusGig",
    subtitle: "Student Gig Marketplace",
    tagline: "Empowering university students to discover on-campus gigs, deliver work, and receive secure payouts.",
    category: "Full-Stack Web Application",
    overview: "A comprehensive student-centric freelancing platform tailored for university ecosystems. Enables campus employers and faculty to post micro-projects while verified students submit work and track approval workflows.",
    problemStatement: "University students lack a trusted, localized micro-economy to earn income and gain practical experience using skills without the overwhelming competition of global freelance platforms.",
    proposedSolution: "CampusGig provides a streamlined, localized marketplace with verified campus emails, role-based dashboards for employers and students, integrated milestones, and automated payment escrow via Razorpay.",
    features: [
      "Role-Based Access Control (RBAC) separating Student Freelancers and Campus Employers",
      "Opportunity discovery engine with filtering by category, stipend, and timeframe",
      "Interactive assignment submission pipeline with reviewer feedback rounds",
      "Automated payment checkout flow integrated with Razorpay gateway",
      "PostgreSQL relational backend deployed with high availability on Render"
    ],
    techStack: ["Python", "Flask / Web Engine", "PostgreSQL", "Razorpay API", "HTML/CSS/JS", "Render Cloud"],
    workflowSteps: [
      { step: "01", title: "Campus Auth", description: "Students and employers authenticate with institutional credentials and role selection.", tech: "Session Auth & RBAC" },
      { step: "02", title: "Gig Discovery", description: "Browsing indexed campus gigs with stipend filters and real-time deadline badges.", tech: "PostgreSQL Queries" },
      { step: "03", title: "Proposal & Escrow", description: "Student submits proposal; employer selects candidate and commits payment intent.", tech: "Razorpay Checkout" },
      { step: "04", title: "Review & Payout", description: "Deliverables are submitted, approved by the employer, and funds released.", tech: "Webhooks & DB Triggers" }
    ],
    liveDemo: "https://campusgig-e5w8.onrender.com/",
    githubUrl: "https://github.com/Gnanesh99/CampusGig",
    images: [
      asset("assets/projects/campusgig_1.png"),
      asset("assets/projects/campusgig_2.png"),
      asset("assets/projects/campusgig_3.png"),
      asset("assets/projects/campusgig_4.png")
    ],
    isVerified: true,
    accentColor: "#D5360C"
  },
  {
    id: "appointment-system",
    title: "Appointment System",
    subtitle: "Academic Consultation & Scheduling Hub",
    tagline: "Seamless time-slot reservations connecting university students and professors with zero calendar collisions.",
    category: "Full-Stack Scheduling Platform",
    overview: "A robust scheduling solution engineered to streamline academic advising and mentorship hours. Eliminates email ping-pong by providing real-time availability windows, instant conflict-resolution, and automated status tracking.",
    problemStatement: "University professors spend hours coordinating office hours over email, leading to double-bookings, missed appointments, and student anxiety around critical mentorship.",
    proposedSolution: "A centralized scheduling web app offering dynamic faculty calendar availability, one-click student booking, real-time status changes (Pending, Approved, Completed), and automated slot release upon cancellation.",
    features: [
      "Dynamic interactive weekly & monthly calendar with faculty availability matrices",
      "Dual role-based authorization for faculty hosts and student applicants",
      "Real-time appointment status tracker with color-coded progression badges",
      "Automated slot locking mechanism preventing race-condition double-bookings",
      "Optimized relational schema using MySQL / PostgreSQL for rapid lookup"
    ],
    techStack: ["Python", "Flask / Django", "MySQL / PostgreSQL", "REST APIs", "Modern JS UI"],
    workflowSteps: [
      { step: "01", title: "Slot Definition", description: "Professor publishes available time blocks, capacity, and consultation topics.", tech: "Faculty Dashboard" },
      { step: "02", title: "Real-time Booking", description: "Student selects active slot, specifies agenda, and triggers reservation lock.", tech: "Concurrency Guard" },
      { step: "03", title: "Review & Confirmation", description: "Professor confirms or reschedules with integrated reason notes.", tech: "State Machine" },
      { step: "04", title: "Status Tracking", description: "Both parties view synchronized timeline progression up to session completion.", tech: "REST Sync" }
    ],
    liveDemo: "https://appointment-system-uh3s.vercel.app/",
    githubUrl: "https://github.com/Gnanesh99/appointment-system",
    images: [
      asset("assets/projects/appointment_1.png"),
      asset("assets/projects/appointment_2.png"),
      asset("assets/projects/appointment_3.png"),
      asset("assets/projects/appointment_4.png")
    ],
    isVerified: true,
    accentColor: "#D5360C"
  },
  {
    id: "ai-security-analyst",
    title: "AI-Based Security Analyst",
    subtitle: "Intelligent Threat Detection & Automated Triage",
    tagline: "Autonomous cybersecurity assistant detecting malicious URLs, brute-force anomalies, and phishing vectors.",
    category: "AI & Cybersecurity Platform",
    overview: "A Flask-based cybersecurity intelligence dashboard integrating Google's Gemini AI and custom heuristic detection engines. Analyzes suspicious network logs, incoming URL payloads, and auth patterns to output actionable risk scores and remediation checklists.",
    problemStatement: "Small teams and developers face sophisticated phishing campaigns and unauthorized access attempts without access to expensive enterprise SOC (Security Operations Center) tooling.",
    proposedSolution: "An AI-powered triage platform that combines rule-based heuristic scanners (brute force detection, URL entropy analysis) with Gemini AI's contextual reasoning to explain threats in plain English.",
    features: [
      "Real-time Phishing & Malicious URL scanning engine with lexical entropy checks",
      "Brute-force authentication anomaly detector flagging IP threshold spikes",
      "Integration with Gemini AI for automated threat mitigation playbooks",
      "Dynamic risk score gauge (0 - 100) with vulnerability categorization",
      "Flask REST backend serving high-speed JSON inspection endpoints"
    ],
    techStack: ["Python", "Flask", "Gemini AI API", "Threat Heuristic Engine", "REST API", "Tailwind CSS"],
    workflowSteps: [
      { step: "01", title: "Payload Ingestion", description: "Ingesting suspicious URLs, HTTP headers, or authentication access logs.", tech: "Flask REST Endpoints" },
      { step: "02", title: "Heuristic Inspection", description: "Scanning against entropy models, URL character distributions, and IP hit rates.", tech: "Python Rule Engine" },
      { step: "03", title: "Gemini Reasoning", description: "Prompting Gemini AI with payload context to evaluate zero-day attack patterns.", tech: "Gemini AI Model" },
      { step: "04", title: "Automated Triage", description: "Generating risk score, attack classification, and instant remediation commands.", tech: "Security Dashboard" }
    ],
    liveDemo: "https://gnanesh99.pythonanywhere.com/",
    githubUrl: "https://github.com/Gnanesh99/ai-security-analyst",
    images: [
      asset("assets/projects/security_1.png"),
      asset("assets/projects/security_2.png"),
      asset("assets/projects/security_3.png"),
      asset("assets/projects/security_4.png")
    ],
    isVerified: true,
    accentColor: "#D5360C"
  }
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "iit-bombay-nec",
    title: "Finalist — National Entrepreneurship Challenge (NEC)",
    organization: "IIT Bombay",
    dateOrMetric: "National Finalist",
    category: "Hackathon",
    summary: "Selected as a national finalist in India's premier student entrepreneurship challenge hosted by IIT Bombay, competing against hundreds of collegiate tech initiatives.",
    impactDetails: [
      "Validated product-market fit and technological viability for a scalable digital startup venture.",
      "Presented technical prototypes and architectural strategies to seasoned venture analysts and founders.",
      "Demonstrated end-to-end execution, market research, and backend development feasibility."
    ],
    badge: "IIT Bombay",
    accent: "#D5360C"
  },
  {
    id: "technova-organizer",
    title: "Lead Organizer — TECHNOVA' 2k25",
    organization: "National Level Hackathon",
    dateOrMetric: "700+ Participants",
    category: "Leadership",
    summary: "Orchestrated and directed TECHNOVA' 2k25, a flagship national-level technical hackathon gathering over 700 student developers, designers, and problem solvers.",
    impactDetails: [
      "Managed technical infrastructure, problem statement formulations, and hackathon evaluation tracks.",
      "Coordinated cross-functional teams spanning logistics, developer mentorship, and judging panels.",
      "Ensured seamless 24-hour developer experiences with high uptime for participant project submissions."
    ],
    badge: "700+ Builders",
    accent: "#D5360C"
  },
  {
    id: "bizverve-techlead",
    title: "Technical Lead — BizVERVE",
    organization: "ANITS Campus Organization",
    dateOrMetric: "Lead Architect",
    category: "Leadership",
    summary: "Spearheaded technical initiatives, software workshops, and developer mentoring as Technical Lead at BizVERVE, ANITS.",
    impactDetails: [
      "Guided junior engineering students in mastering full-stack web technologies and algorithmic problem solving.",
      "Supervised internal web projects, technical events, and coding bootcamps for university peers.",
      "Championed clean code practices, Git collaboration, and modern software development pipelines."
    ],
    badge: "Tech Lead",
    accent: "#D5360C"
  },
  {
    id: "leetcode-400",
    title: "400+ Algorithmic Challenges Solved",
    organization: "LeetCode",
    dateOrMetric: "400+ Solved",
    category: "Competitive",
    summary: "Consistent algorithmic training focusing on complex data structures, graph traversals, dynamic programming, and optimization.",
    impactDetails: [
      "Deep mastery in Python for competitive programming and fast time-complexity optimization.",
      "Consistently practiced tree manipulations, sliding windows, two-pointers, and memoization.",
      "Applied structured algorithmic rigor to reduce runtime overhead in backend project services."
    ],
    badge: "400+ Solved",
    accent: "#D5360C"
  }
];

export const CERTIFICATIONS = [
  { name: "Agentic AI Foundations Associate", issuer: "Industry Credential", date: "Sept 2026" },
  { name: "PostgreSQL for Developers", issuer: "Amazon", date: "May 2026" },
  { name: "MongoDB Certified", issuer: "Credly", date: "April 2026" },
  { name: "Python Essentials 1 & 2", issuer: "Cisco Networking Academy", date: "June 2026" },
  { name: "Flask Web Development", issuer: "LinkedIn Learning", date: "March 2026" }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Web Development Intern",
    company: "TECHNOV8R Solutions",
    period: "05/2025 – 07/2025",
    location: "Visakhapatnam, India",
    mode: "Remote",
    summary: "Contributed to the design and development of an innovative teen wellness mobile web application focused on mental health, mood tracking, and positive habit building.",
    achievements: [
      "Assisted in architecting core application screens including interactive onboarding, secure user authentication (sign-up/login), and personalized profile setup.",
      "Engineered the home dashboard, interactive AI chatbot interface for supportive dialogue, dynamic wellness content feed, and daily mood tracker module.",
      "Collaborated with senior engineers on responsive UI components, state management, and seamless backend API data integration."
    ],
    skillsUsed: ["Web Development", "UI Engineering", "REST APIs", "Chatbot UI", "Authentication"]
  },
  {
    role: "Technical Lead",
    company: "BizVERVE — ANITS",
    period: "2024 – Present",
    location: "Visakhapatnam, India",
    mode: "On-Campus Leadership",
    summary: "Leading the technology arm of BizVERVE, fostering entrepreneurial tech culture, and directing software development projects across engineering batches.",
    achievements: [
      "Mentored 100+ student developers across Python, web technologies, and database architecture.",
      "Architected promotional portals, registration tracking systems, and digital voting platforms for student body events.",
      "Represented the university at national entrepreneurial symposiums including the IIT Bombay NEC finals."
    ],
    skillsUsed: ["Technical Leadership", "System Design", "Mentorship", "Python", "Web Architecture"]
  }
];

export const BEYOND_CODE_ITEMS: BeyondCodeCard[] = [
  {
    id: "leadership-bizverve",
    title: "Technical Leadership & Mentorship",
    category: "Leadership",
    abstractTheme: "BizVERVE Innovation Lab",
    subtitle: "Directing student developers, code reviews, and entrepreneurial tech initiatives.",
    description: "Leading the technology arm of BizVERVE: orchestrating team brainstorming sessions, establishing clean repository practices, mentoring 100+ junior engineers, and architecting production portals for collegiate symposiums.",
    visualGraphic: "leadership",
    imagePath: "/assets/beyond_card_bizverve.png",
    polaroidCaption: "Leadership | BizVERVE",
    tapeColor: "#E8D8A0",
    rotation: "-rotate-2",
    palette: { primary: "#D5360C", secondary: "#E6D5BD", bg: "#101010" },
    coordinates: { x: 15, y: 20 }
  },
  {
    id: "event-technova",
    title: "National Hackathon Organization",
    category: "Event Organization",
    abstractTheme: "TECHNOVA '2K25",
    subtitle: "Mobilizing 700+ builders, sponsors, and jury across 24 hours of non-stop creation.",
    description: "Key organizer for TECHNOVA '2K25, ANITS' premier national-level technical symposium. Directed hackathon tracks, stage operations, keynote speaker logistics, and real-time project evaluation infrastructure.",
    visualGraphic: "event",
    imagePath: "/assets/beyond_card_technova.png",
    polaroidCaption: "Event Organization | TECHNOVA '2K25",
    tapeColor: "#E8D8A0",
    rotation: "rotate-2",
    palette: { primary: "#D5360C", secondary: "#E6D5BD", bg: "#101010" },
    coordinates: { x: 55, y: 15 }
  },
  {
    id: "entrepreneurship-iitb",
    title: "National Entrepreneurship Triumph",
    category: "Entrepreneurship",
    abstractTheme: "IIT Bombay NEC Finalist",
    subtitle: "Representing ANITS at the prestigious National Entrepreneurship Challenge finals.",
    description: "Secured national finalist honors at the E-Cell IIT Bombay National Entrepreneurship Challenge. Pitched sustainable technology business models and represented our university incubator on India's premier entrepreneurial stage.",
    visualGraphic: "trophy",
    imagePath: "/assets/beyond_card_iitb.png",
    polaroidCaption: "Entrepreneurship | IIT Bombay",
    tapeColor: "#E8D8A0",
    rotation: "-rotate-1",
    palette: { primary: "#D5360C", secondary: "#E6D5BD", bg: "#101010" },
    coordinates: { x: 25, y: 65 }
  },
  {
    id: "problem-solving",
    title: "Algorithmic Craft & Systems",
    category: "Problem Solving",
    abstractTheme: "Problem Solving & Workspace",
    subtitle: "Deconstructing computational bottlenecks and mastering recursive mathematical logic.",
    description: "Solving 400+ algorithmic challenges across dynamic programming, graph theory, and trees. Treating every problem not just as test cases to pass, but as an exercise in optimal asymptotic bounds and deterministic invariants.",
    visualGraphic: "problem-solving",
    imagePath: "/assets/beyond_card_workspace.png",
    polaroidCaption: "Problem Solving",
    tapeColor: "#E8D8A0",
    rotation: "rotate-1",
    palette: { primary: "#D5360C", secondary: "#E6D5BD", bg: "#101010" },
    coordinates: { x: 68, y: 60 }
  }
];
