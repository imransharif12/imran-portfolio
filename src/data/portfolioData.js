export const personalInfo = {
  name: "Imran Sharif",
  titles: [
    "Senior Full Stack Developer",
    "MERN Stack Engineer",
    "Laravel Architect",
    "SaaS Builder",
    "AI-Powered Developer",
  ],
  location: "Lahore, Pakistan",
  email: "imransharif.dev@gmail.com",
  phone: "+92-3037227372",
  summary:
    "I architect and ship production SaaS platforms that serve real users. 4+ years of building across PHP & JavaScript ecosystems - from NDIS healthcare to AI career intelligence. I integrate complex payment flows, build real-time features, and deliver clean, scalable code.",
  status: "Available for opportunities",
};

export const skills = [
  {
    category: "Frontend",
    icon: "frontend",
    items: [
      { name: "React.js", level: 95 },
      { name: "Next.js", level: 90 },
      { name: "Vue.js", level: 85 },
      { name: "TypeScript", level: 88 },
      { name: "Tailwind CSS", level: 95 },
      { name: "Redux", level: 85 },
      { name: "React Query", level: 82 },
    ],
  },
  {
    category: "Backend",
    icon: "backend",
    items: [
      { name: "Laravel / PHP", level: 95 },
      { name: "Node.js", level: 90 },
      { name: "Express.js", level: 88 },
      { name: "RESTful APIs", level: 95 },
      { name: "WebSockets", level: 82 },
      { name: "Microservices", level: 78 },
      { name: "Queue Systems", level: 85 },
    ],
  },
  {
    category: "Database",
    icon: "database",
    items: [
      { name: "MySQL", level: 92 },
      { name: "PostgreSQL", level: 90 },
      { name: "MongoDB", level: 85 },
      { name: "Supabase", level: 88 },
      { name: "Query Optimization", level: 85 },
    ],
  },
  {
    category: "DevOps & AI",
    icon: "devops",
    items: [
      { name: "Docker", level: 78 },
      { name: "CI/CD Pipelines", level: 85 },
      { name: "Git / GitHub", level: 95 },
      { name: "Claude AI / Cursor", level: 90 },
      { name: "AI-Assisted Dev", level: 88 },
    ],
  },
];

export const experience = [
  {
    role: "Senior Full Stack Developer",
    company: "Bearplex",
    period: "Dec 2022 - Present",
    type: "Full-time",
    highlights: [
      "Led development of multiple production SaaS platforms using Laravel, Node.js, React.js, and Next.js",
      "Designed modular backend systems with clean service and repository layers, building robust RESTful APIs",
      "Integrated Stripe, PayPal, Paystack, PesaPal & M-Pesa with secure webhook handling & transaction reconciliation",
      "Built real-time chat, notifications & activity feeds using Pusher, Laravel Broadcasting & Supabase channels",
      "Leveraged AI tools (Claude, Cursor) to accelerate feature delivery and improve code quality",
    ],
    technologies: ["Laravel", "React.js", "Next.js", "Node.js", "Stripe", "Pusher", "Supabase"],
  },
  {
    role: "Full Stack Developer",
    company: "Acclivious Byte",
    period: "2020 - Oct 2022",
    type: "Full-time",
    highlights: [
      "Delivered multiple full-stack applications using Laravel, Vue.js, and Node.js from requirements to production",
      "Developed robust backends with Eloquent ORM, custom middleware, and task scheduling",
      "Built dynamic frontend interfaces with Vue.js and Vuex focusing on responsive, modular design",
      "Optimized MySQL & PostgreSQL schemas with indexing strategies and query tuning for scalability",
      "Set up CI/CD pipelines with GitHub Actions for automated testing and seamless deployments",
    ],
    technologies: ["Laravel", "Vue.js", "Node.js", "MySQL", "GitHub Actions", "Vuex"],
  },
];

export const projects = [
  {
    title: "Letti AI",
    subtitle: "AI-Powered Career Intelligence Platform",
    description:
      "Full-stack AI platform with CV parsing, semantic job matching, career chat assistant, and job scraping engine.",
    tech: ["React.js", "Node.js", "Supabase", "OpenAI", "Puppeteer", "Vector Embeddings"],
    gradient: "from-violet-600 via-purple-500 to-fuchsia-500",
    accentColor: "#a855f7",
    features: [
      { label: "CV Parser", desc: "AI-powered CV parsing with multi-format support & real-time builder" },
      { label: "Job Matching", desc: "Semantic matching via vector embeddings & Supabase RPC" },
      { label: "AI Chat", desc: "Context-aware career guidance, interview prep & job recommendations" },
      { label: "Scraper", desc: "Node.js engine with Puppeteer aggregating Indeed & LinkedIn listings" },
    ],
  },
  {
    title: "Vertex360",
    subtitle: "NDIS Provider Management Platform",
    description:
      "Multi-tenant SaaS for NDIS service providers managing participants, funding, compliance & analytics.",
    tech: ["Laravel", "React.js", "AWS Cognito", "Xero", "Highcharts", "Spatie"],
    gradient: "from-cyan-500 via-blue-500 to-indigo-500",
    accentColor: "#06b6d4",
    features: [
      { label: "Multi-tenant", desc: "Full SaaS platform for NDIS providers with participant management" },
      { label: "Rostering", desc: "Shift scheduling, timesheet tracking & NDIS claim processing" },
      { label: "RBAC", desc: "5-tier access control with AWS Cognito auth & 2FA support" },
      { label: "Analytics", desc: "Real-time dashboards tracking billable hours, revenue & performance" },
    ],
  },
  {
    title: "YAAY365",
    subtitle: "Rewards & Deals Marketplace",
    description:
      "Multi-sided loyalty platform connecting users with local businesses through deals, rewards & subscriptions.",
    tech: ["Laravel", "React.js", "Paystack", "PesaPal", "M-Pesa", "Pusher", "Firebase"],
    gradient: "from-orange-500 via-red-500 to-rose-500",
    accentColor: "#f97316",
    features: [
      { label: "Multi-App", desc: "Member, Partner, Admin & Backend apps in one ecosystem" },
      { label: "Payments", desc: "Paystack, PesaPal, M-Pesa with dual-wallet & reconciliation" },
      { label: "QR Redemption", desc: "Real-time deal verification, referral tracking & points system" },
      { label: "Partner Portal", desc: "Multi-tier RBAC with analytics, deal management & payouts" },
    ],
  },
  {
    title: "CleoCard",
    subtitle: "Gift Card Marketplace & Cashback Extension",
    description:
      "Full-stack gift card marketplace with Chrome extension for real-time cashback tracking.",
    tech: ["React.js", "Node.js", "Stripe", "Chrome MV3", "Plaid", "PayPal"],
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    accentColor: "#10b981",
    features: [
      { label: "Marketplace", desc: "Buy, sell & trade digital gift cards with Reloadly validation" },
      { label: "Chrome Ext", desc: "MV3 extension for real-time cashback via Wildfire API" },
      { label: "Multi-Gateway", desc: "Stripe purchases, PayPal payouts & Plaid bank linking" },
    ],
  },
  {
    title: "People-Plus",
    subtitle: "AI-Powered HR Management Platform",
    description:
      "Comprehensive HR platform with AI recruitment, real-time messaging, and project management.",
    tech: ["React.js", "Redux Toolkit", "Supabase", "OpenAI", "Kanban"],
    gradient: "from-pink-500 via-rose-500 to-red-500",
    accentColor: "#ec4899",
    features: [
      { label: "HR Suite", desc: "Employee profiles, org hierarchy, calendar & document management" },
      { label: "AI Recruitment", desc: "Drag-and-drop kanban with OpenAI-powered candidate assessments" },
      { label: "Team Chat", desc: "Real-time messaging via Supabase channels with live notifications" },
      { label: "Project Mgmt", desc: "Scrum boards, task tracking & dashboards with RBAC" },
    ],
  },
];

export const education = [
  {
    degree: "Bachelor of Science in Information Technology (BSIT)",
    institution: "IMS University, Lahore",
    period: "Oct 2013 - Oct 2017",
  },
  {
    degree: "FSc Pre-Engineering (Mathematics)",
    institution: "Punjab College, Okara",
    period: "2011 - 2013",
  },
];
