export type ProjectType = "video" | "code" | "data";

export interface Project {
  id: string;
  type: ProjectType;
  title: string;
  category: string;
  year: string;
  client: string;
  description: string;
  longDescription: string;
  metrics: string[];
  tags: string[];
  accentColor: string;
  featured: boolean;
  videoUrl?: string;
  liveUrl?: string;
  githubUrl?: string;
  duration?: string;
  aspectRatio?: string;
}

export interface SkillCategory {
  title: string;
  type: "video" | "code" | "motion";
  subtitle: string;
  skills: { name: string; level: number; note: string }[];
}

export const PORTFOLIO_DATA = {
  // ==========================================
  // PERSONAL PROFILE
  // ==========================================

  hero: {
    name: "KARPAGA GANESH",
    shortName: "GANESH",
    title: "AI & Data Science Engineer",
    tagline: "ANALYSES | BUILDS | INNOVATES",
    subtagline:
      "Turning data into insights and ideas into intelligent solutions.",
    status: "AI & Data Science Engineering Student",
    timecode: "00:01:24:12",

    videoSkills: [
      { name: "Python", tag: "Py", color: "#ea77ff" },
      { name: "Pandas", tag: "Data", color: "#9999ff" },
      { name: "NumPy", tag: "ML", color: "#ff8c00" },
      { name: "Matplotlib", tag: "Viz", color: "#ffffff" },
    ],

    codeSkills: [
      { name: "JavaScript", tag: "JS", color: "#f7df1e" },
      { name: "React", tag: "UI", color: "#61dafb" },
      { name: "Next.js", tag: "Web", color: "#ffffff" },
      { name: "FastAPI", tag: "API", color: "#009688" },
      { name: "PostgreSQL", tag: "DB", color: "#38bdf8" },
    ],

    narrative: [
      {
        progress: [0, 0.22],
        heading: "KARPAGA GANESH",
        subheading: "AI & Data Science Engineer",
        details:
          "An engineering student passionate about artificial intelligence, data science, programming and building practical technology solutions.",
        align: "center" as const,
      },
      {
        progress: [0.25, 0.48],
        heading: "TURNING DATA INTO INSIGHTS.",
        subheading:
          "Python • Data Analysis • Visualization • Machine Learning",
        details:
          "Exploring datasets, preparing information, discovering patterns and transforming data into meaningful insights.",
        align: "left" as const,
      },
      {
        progress: [0.52, 0.75],
        heading: "BUILDING INTELLIGENT SOLUTIONS.",
        subheading:
          "AI • Machine Learning • FastAPI • Web Development",
        details:
          "Developing practical applications that bring together programming, intelligent systems, databases and modern web technologies.",
        align: "right" as const,
      },
      {
        progress: [0.80, 0.98],
        heading: "LEARN. BUILD. INNOVATE.",
        subheading:
          "From concepts to real-world projects.",
        details:
          "Continuously learning, experimenting and building technology that solves meaningful problems.",
        align: "center" as const,
      },
    ],
  },

  // ==========================================
  // PROFILE STATISTICS
  // ==========================================

  stats: [
    {
      label: "Academic Journey",
      value: "3rd Year",
      detail: "Bachelor's in AI & Data Science",
    },
    {
      label: "FreshCart Records",
      value: "2,577",
      detail: "Cleaned and prepared",
    },
    {
      label: "QuickBite Orders",
      value: "14.6K",
      detail: "Records analyzed",
    },
    {
      label: "FreshCart Revenue",
      value: "₹8.09L",
      detail: "Revenue analyzed",
    },
  ],

  // ==========================================
  // PROJECTS
  // ==========================================

  projects: [
    {
      id: "saferoute-ai",
      type: "data" as ProjectType,
      title: "CRIME HOTSPOT VISUALIZATION",
      category: "AI & Geospatial Data Visualization",
      year: "2026",
      client: "Independent Academic Project",

      description:
        "A crime data visualization project focused on identifying crime hotspots, exploring crime patterns and supporting safer route exploration.",

      longDescription:
        "SafeRoute-AI explores crime data using Python, data analysis and geospatial visualization. The project involves combining historical crime datasets, preparing approximately 40,000 records, geocoding location information and exploring hotspot visualization. The planned direction includes time-based crime patterns, risk scores and safer-route recommendations. The pilot area is Pollachi, Tamil Nadu.",

      metrics: [
        "Approximately 40K Records",
        "Pollachi Pilot Area",
        "Geospatial Visualization",
      ],

      tags: [
        "Python",
        "Pandas",
        "Geopy",
        "MapLibre",
        "OpenStreetMap",
        "Data Visualization",
      ],

      accentColor: "#00e5ff",
      featured: true,

      githubUrl: "https://github.com/karpagaganesh2711",
    },

    {
      id: "sentinel-x",
      type: "code" as ProjectType,
      title: "SENTINEL-X",
      category: "AI Security & Intelligent Systems",
      year: "2026",
      client: "Independent Project",

      description:
        "An autonomous AI security platform concept designed to monitor AI agents and identify potentially suspicious behavior.",

      longDescription:
        "SENTINEL-X explores the development of an AI security platform focused on monitoring AI agents. The project uses a Python FastAPI backend and includes API development, testing and experimentation with security-focused monitoring workflows.",

      metrics: [
        "FastAPI Prototype",
        "API Testing",
        "AI Security Research",
      ],

      tags: [
        "Python",
        "FastAPI",
        "REST API",
        "AI Security",
        "Backend Development",
      ],

      accentColor: "#38bdf8",
      featured: true,

      githubUrl: "https://github.com/karpagaganesh2711",
    },

    {
      id: "financial-market-intelligence",
      type: "data" as ProjectType,
      title: "FINANCIAL MARKET INTELLIGENCE",
      category: "Data Science & Machine Learning",
      year: "2026",
      client: "Independent Project",

      description:
        "A financial data analysis project exploring historical market information, feature engineering and machine learning models.",

      longDescription:
        "This project explores historical financial market data using Python. The workflow includes retrieving stock market data, preparing datasets, creating analytical features and experimenting with machine learning models to explore market patterns.",

      metrics: [
        "Historical Market Data",
        "Feature Engineering",
        "Machine Learning Experiments",
      ],

      tags: [
        "Python",
        "Pandas",
        "NumPy",
        "Machine Learning",
        "Data Analysis",
      ],

      accentColor: "#818cf8",
      featured: true,

      githubUrl: "https://github.com/karpagaganesh2711",
    },

    {
      id: "freshcart",
      type: "data" as ProjectType,
      title: "FRESHCART — DATA ANALYTICS",
      category: "Internship Project • Phase 01",
      year: "2026",
      client: "LogicByte Internship — Batch 011",

      description:
        "An e-commerce order analytics project involving data cleaning, database creation, SQL analysis and business reporting.",

      longDescription:
        "Completed the FreshCart internship project by cleaning raw e-commerce order data, preparing structured datasets and creating a SQLite database. Performed SQL analysis to calculate revenue, profit, monthly revenue, top-performing products and cancellation rates. Also created an Excel analysis workbook.",

      metrics: [
        "2,577 Cleaned Rows",
        "₹8,09,220.15 Revenue",
        "₹1,03,087.15 Profit",
      ],

      tags: [
        "Python",
        "Pandas",
        "SQLite",
        "SQL",
        "Excel",
        "Data Cleaning",
      ],

      accentColor: "#00e5ff",
      featured: true,

      githubUrl: "https://github.com/karpagaganesh2711",
    },

    {
      id: "quickbite",
      type: "data" as ProjectType,
      title: "QUICKBITE — BUSINESS ANALYTICS",
      category: "Intermediate Data Analytics • Project 02",
      year: "2026",
      client: "LogicByte Internship — Batch 011",

      description:
        "A food delivery analytics project exploring orders, customers, restaurants and rider information.",

      longDescription:
        "QuickBite involves analyzing multiple related datasets, identifying missing values, checking data quality, creating derived columns and preparing audit summaries. The project also includes generating an Excel analysis workbook for business insights.",

      metrics: [
        "14,673 Orders",
        "3,200 Customers",
        "180 Restaurants",
      ],

      tags: [
        "Python",
        "Pandas",
        "NumPy",
        "Data Analysis",
        "Excel",
        "Data Quality",
      ],

      accentColor: "#38bdf8",
      featured: true,

      githubUrl: "https://github.com/karpagaganesh2711",
    },

    {
      id: "registration-management",
      type: "code" as ProjectType,
      title: "MEMBER REGISTRATION SYSTEM",
      category: "Full Stack Web Application",
      year: "2026",
      client: "Independent Project",

      description:
        "A web-based member registration and management application with database connectivity and data export functionality.",

      longDescription:
        "Developed a member registration and management application using Next.js, Drizzle ORM and PostgreSQL. The project includes a registration database, backend API endpoints, health-check testing and Excel export functionality.",

      metrics: [
        "PostgreSQL Database",
        "API Health Endpoint",
        "Excel Export",
      ],

      tags: [
        "Next.js",
        "React",
        "Drizzle ORM",
        "PostgreSQL",
        "TypeScript",
      ],

      accentColor: "#818cf8",
      featured: true,

      githubUrl: "https://github.com/karpagaganesh2711",
    },
  ] as Project[],

  // ==========================================
  // DATA WORKFLOW COMPARISON
  // ==========================================

  colorGradeDemo: {
    title: "DATA WORKFLOW COMPARISON",

    subtitle:
      "From raw datasets to prepared information",

    description:
      "Data analysis starts with understanding raw information, preparing reliable datasets and transforming them into useful insights. This section can later feature a visual comparison of a real data preparation workflow.",

    beforeLabel: "RAW DATASET",
    afterLabel: "PREPARED DATASET",
  },

  // ==========================================
  // INTERACTIVE TERMINAL COMMANDS
  // ==========================================

  terminalCommands: [
    {
      cmd: "whoami",
      output:
        "Karpaga Ganesh — AI & Data Science Engineering Student.",
    },

    {
      cmd: "skills",
      output:
        "Programming: Python, C, Java, JavaScript\nData Science: Pandas, NumPy, Matplotlib, Seaborn, Data Analysis\nDevelopment: React, Next.js, FastAPI, PostgreSQL\nTools: Git, GitHub, VS Code",
    },

    {
      cmd: "projects",
      output:
        "Featured Projects:\n1. SafeRoute-AI — Crime Hotspot Visualization\n2. SENTINEL-X — AI Security Platform\n3. Financial Market Intelligence\n4. FreshCart — Data Analytics\n5. QuickBite — Business Analytics\n6. Member Registration System",
    },

    {
      cmd: "internship",
      output:
        "LogicByte Internship — Batch 011\nCompleted Project 01: FreshCart\nWorked on Project 02: QuickBite.",
    },

    {
      cmd: "contact",
      output:
        "GitHub: github.com/karpagaganesh2711\nEmail: Please add your professional email.",
    },

    {
      cmd: "status",
      output:
        "Currently pursuing a Bachelor's degree in AI & Data Science. Learning, developing projects and preparing for professional opportunities.",
    },
  ],

  // ==========================================
  // TECHNICAL CAPABILITIES
  // ==========================================

  capabilities: [
    {
      title: "AI & Data Science",
      type: "motion" as const,

      subtitle:
        "Exploring data, discovering patterns and developing intelligent solutions.",

      skills: [
        {
          name: "Python Programming",
          level: 65,
          note: "Applied in data analysis and project development",
        },
        {
          name: "Pandas & NumPy",
          level: 65,
          note: "Data cleaning, preparation and numerical analysis",
        },
        {
          name: "Matplotlib & Seaborn",
          level: 55,
          note: "Data visualization and exploratory analysis",
        },
        {
          name: "Machine Learning",
          level: 50,
          note: "Learning and experimenting with ML workflows",
        },
        {
          name: "Data Analysis",
          level: 60,
          note: "Dataset preparation, analysis and reporting",
        },
      ],
    },

    {
      title: "Programming & Databases",
      type: "code" as const,

      subtitle:
        "Programming fundamentals, database management and backend development.",

      skills: [
        {
          name: "C Programming",
          level: 55,
          note: "Programming fundamentals and problem solving",
        },
        {
          name: "Java",
          level: 50,
          note: "Object-oriented programming fundamentals",
        },
        {
          name: "SQL",
          level: 60,
          note: "Database queries and analytical reporting",
        },
        {
          name: "PostgreSQL & SQLite",
          level: 55,
          note: "Database creation, management and querying",
        },
        {
          name: "FastAPI",
          level: 50,
          note: "Python backend and API development",
        },
      ],
    },

    {
      title: "Web Development & Tools",
      type: "code" as const,

      subtitle:
        "Building web applications using modern development technologies.",

      skills: [
        {
          name: "HTML, CSS & JavaScript",
          level: 65,
          note: "Frontend development fundamentals",
        },
        {
          name: "React & Next.js",
          level: 55,
          note: "Component-based and full-stack web development",
        },
        {
          name: "Drizzle ORM",
          level: 45,
          note: "Database integration and schema management",
        },
        {
          name: "Git & GitHub",
          level: 60,
          note: "Version control and repository management",
        },
        {
          name: "Tailwind CSS",
          level: 55,
          note: "Responsive interface development",
        },
      ],
    },
  ] as SkillCategory[],

  // ==========================================
  // EDUCATION & EXPERIENCE
  // ==========================================

  experience: [
    {
      period: "2026",
      role: "Data Analytics Intern",
      studio: "LogicByte — Batch 011",

      description:
        "Selected for an internship program and completed the FreshCart data analytics project. Also progressed to the QuickBite intermediate analytics project involving data cleaning, quality checks and business reporting.",
    },

    {
      period: "Currently Pursuing",
      role: "Bachelor's Degree — AI & Data Science",
      studio: "Engineering Education",

      description:
        "Currently in the third year of engineering, developing knowledge in artificial intelligence, data science, programming, databases, statistics and software development.",
    },

    {
      period: "Ongoing",
      role: "Independent Project Development",
      studio: "Personal Technical Projects",

      description:
        "Building and experimenting with practical projects including SafeRoute-AI, SENTINEL-X, Financial Market Intelligence and full-stack web applications.",
    },
  ],

  // ==========================================
  // SOCIAL LINKS
  // ==========================================

  socials: [
    {
      name: "GitHub",
      handle: "github.com/karpagaganesh2711",
      url: "https://github.com/karpagaganesh2711",
    },
  ],

  // ==========================================
  // CONTACT INFORMATION
  // ==========================================

  contact: {
    email: "karpagaganesh27@gmail.com",
    telegram: "",
    location: "India",
  },
};