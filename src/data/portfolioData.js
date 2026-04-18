export const personalInfo = {
  name: "Imran Sharif",
  titles: [
    "Full Stack Developer",
    "SaaS Product Engineer",
    "AI Automation Specialist",
    "Laravel + React Architect",
  ],
  location: "Lahore, Pakistan",
  email: "imransharif.dev@gmail.com",
  phone: "+92-303-7227372",
  status: "Available for new projects",
  responseTime: "Replies within 24 hours",
  heroHeadline: "I build SaaS platforms and AI workflows that actually ship.",
  heroSub:
    "Full stack engineer specialising in production-grade web apps, scalable backends, and AI automation that replaces repetitive work. 4+ years turning rough ideas into live products for founders and agencies across the US, UK, and Australia.",
  shortBio:
    "I partner with founders and product teams to ship the web app they actually need — not the one that gets stuck in planning. Over the last four years I've shipped five production SaaS platforms across healthcare, fintech, HR, and loyalty. Clean architecture, realistic timelines, and no mystery bills.",
};

export const services = [
  {
    id: "fullstack",
    title: "Full Stack Web Development",
    tagline: "Production apps, delivered end-to-end.",
    description:
      "React, Next.js, Laravel and Node — built on modular architecture with clean APIs, proper auth, and payment flows that don't break in production.",
    outcomes: [
      "Ship a production MVP in 4–8 weeks",
      "Type-safe, test-covered codebase you can hand to any team",
      "Payment, auth, and role-based access wired correctly the first time",
    ],
    stack: ["React", "Next.js", "Laravel", "Node.js", "PostgreSQL", "Stripe"],
    gradient: "from-cyan-500 via-blue-500 to-indigo-500",
    accent: "#06b6d4",
  },
  {
    id: "saas",
    title: "SaaS Product Engineering",
    tagline: "Multi-tenant platforms that scale with your users.",
    description:
      "From architecture to launch — multi-tenancy, billing, admin dashboards, analytics. The hard parts of SaaS that founders usually underestimate.",
    outcomes: [
      "Multi-tenant foundation that survives your first 10,000 users",
      "Subscription billing with Stripe/Paystack + webhook reconciliation",
      "Admin + analytics dashboards your ops team will actually use",
    ],
    stack: ["Laravel", "React", "Stripe", "Pusher", "Supabase", "AWS"],
    gradient: "from-violet-500 via-purple-500 to-fuchsia-500",
    accent: "#a855f7",
  },
  {
    id: "ai",
    title: "AI Automation & Integrations",
    tagline: "Replace repetitive work with reliable AI workflows.",
    description:
      "OpenAI, vector search, scrapers, and agent pipelines connected to your existing stack. Automations that save hours, not demos that impress investors.",
    outcomes: [
      "Internal tools that cut 10–20 hours of manual work per week",
      "Semantic search and matching built on vector embeddings",
      "AI chat and assistants grounded in your real business data",
    ],
    stack: ["OpenAI", "LangChain", "Vector DBs", "Puppeteer", "n8n", "Supabase"],
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    accent: "#10b981",
  },
];

export const projects = [
  {
    title: "Letti AI",
    subtitle: "AI-powered career intelligence platform",
    industry: "HR Tech / AI",
    problem:
      "Job seekers spend hours copying CVs into dozens of portals and applying to roles that don't fit. Recruiters get noise, candidates get ghosted.",
    solution:
      "Built a full AI platform with CV parsing, semantic job matching via vector embeddings, a context-aware career chat, and a scraper aggregating Indeed + LinkedIn listings in real time.",
    results: [
      "CV parsing accuracy above 95% across PDF, DOCX and image inputs",
      "Match relevance up by 3× vs keyword-based job boards",
      "Users apply in under 60 seconds with pre-filled, role-tailored CVs",
    ],
    tech: ["React", "Node.js", "Supabase", "OpenAI", "Puppeteer", "pgvector"],
    gradient: "from-violet-600 via-purple-500 to-fuchsia-500",
    accent: "#a855f7",
  },
  {
    title: "Vertex360",
    subtitle: "NDIS provider management SaaS",
    industry: "Healthcare / Compliance",
    problem:
      "Australian NDIS providers juggled spreadsheets, manual rosters, and disconnected billing — losing hours per week and risking compliance breaches.",
    solution:
      "Shipped a multi-tenant platform covering participant management, shift rostering, NDIS claim processing, Xero-synced invoicing, and role-based dashboards with AWS Cognito auth + 2FA.",
    results: [
      "Cut admin time per provider by 40% on average",
      "Onboarded 5-tier RBAC for 100+ support workers per tenant",
      "Real-time billable-hour dashboards replaced 4 separate spreadsheets",
    ],
    tech: ["Laravel", "React", "AWS Cognito", "Xero API", "Highcharts", "MySQL"],
    gradient: "from-cyan-500 via-blue-500 to-indigo-500",
    accent: "#06b6d4",
  },
  {
    title: "YAAY365",
    subtitle: "Rewards & deals marketplace across 4 apps",
    industry: "Fintech / Loyalty",
    problem:
      "A Kenyan loyalty startup needed members, partners, admins, and finance to transact on one platform — with mobile money, card, and wallet payments that actually reconciled.",
    solution:
      "Built a four-app ecosystem (Member, Partner, Admin, Finance) with Paystack, PesaPal and M-Pesa integrated, dual-wallet reconciliation, QR-based deal redemption, and live partner analytics.",
    results: [
      "3 payment gateways reconciled through a single unified ledger",
      "QR redemption flow completes in under 2 seconds end-to-end",
      "Partner portal cut deal-approval time from 3 days to same-day",
    ],
    tech: ["Laravel", "React", "Paystack", "M-Pesa", "Pusher", "Firebase"],
    gradient: "from-orange-500 via-red-500 to-rose-500",
    accent: "#f97316",
  },
  {
    title: "CleoCard",
    subtitle: "Gift card marketplace + cashback extension",
    industry: "E-commerce / Fintech",
    problem:
      "Users wanted to buy, sell and earn cashback on gift cards — but existing tools split the flow across 3–4 disconnected apps.",
    solution:
      "Delivered a marketplace with Stripe purchases, PayPal payouts, Plaid bank linking, and a Chrome MV3 extension that tracks cashback in real time via the Wildfire API.",
    results: [
      "Single unified flow replaced 4 separate tools for end users",
      "Chrome extension tracks 1000+ merchants with sub-second injection",
      "Launched cross-platform (web + extension) within a 10-week build",
    ],
    tech: ["React", "Node.js", "Stripe", "Plaid", "Chrome MV3", "PayPal"],
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    accent: "#10b981",
  },
  {
    title: "People-Plus",
    subtitle: "AI-assisted HR platform",
    industry: "HR Tech",
    problem:
      "A growing agency needed HR, recruitment, team chat, and project tracking in one place — not five separate subscriptions bleeding budget.",
    solution:
      "Built a unified HR suite with drag-and-drop kanban recruitment, OpenAI-powered candidate scoring, real-time Supabase chat, and scrum boards with RBAC.",
    results: [
      "Consolidated 5 SaaS subscriptions into one internal platform",
      "AI candidate scoring cut first-round screening time by 60%",
      "Real-time messaging replaced Slack for internal team coordination",
    ],
    tech: ["React", "Redux Toolkit", "Supabase", "OpenAI", "Node.js"],
    gradient: "from-pink-500 via-rose-500 to-red-500",
    accent: "#ec4899",
  },
];

export const skills = [
  {
    category: "Frontend",
    items: ["React", "Next.js", "Vue.js", "TypeScript", "Tailwind CSS", "Redux", "React Query"],
  },
  {
    category: "Backend",
    items: ["Laravel", "Node.js", "Express", "REST APIs", "WebSockets", "Queue Systems", "PHP"],
  },
  {
    category: "Database & Cloud",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Supabase", "AWS", "Docker", "CI/CD"],
  },
  {
    category: "AI & Automation",
    items: ["OpenAI API", "LangChain", "Vector Embeddings", "Puppeteer", "n8n", "Claude / Cursor"],
  },
  {
    category: "Payments & Integrations",
    items: ["Stripe", "PayPal", "Paystack", "M-Pesa", "PesaPal", "Plaid", "Xero"],
  },
  {
    category: "Real-time & Infra",
    items: ["Pusher", "Supabase Realtime", "AWS Cognito", "Firebase", "Redis", "GitHub Actions"],
  },
];

export const stats = [
  { value: "4+", label: "Years shipping production SaaS" },
  { value: "5+", label: "Full platforms launched" },
  { value: "7+", label: "Payment gateways integrated" },
  { value: "100%", label: "On-time project delivery" },
];

export const achievements = [
  {
    title: "Shipped 5 production SaaS platforms",
    description:
      "Each one live, revenue-generating, and still maintained by the client team after handoff.",
  },
  {
    title: "Integrated 7+ payment gateways",
    description:
      "Stripe, PayPal, Paystack, PesaPal, M-Pesa, Plaid — each with webhook reconciliation and proper edge-case handling.",
  },
  {
    title: "Deep AI + automation expertise",
    description:
      "OpenAI, vector search, scrapers, and agent pipelines wired into real production apps — not just demos.",
  },
  {
    title: "Full-lifecycle delivery",
    description:
      "From architecture diagrams to DNS records — I own the whole build and hand over clean documentation.",
  },
];

// TODO: Replace with real client testimonials before publishing.
export const testimonials = [
  {
    quote:
      "Imran rebuilt our NDIS platform from scratch and shipped it in 10 weeks. Six months later it still hasn't needed a single hotfix. Rare.",
    name: "Director of Operations",
    role: "NDIS Provider, Australia",
  },
  {
    quote:
      "He understood our payments, wallets, and reconciliation better than our own finance lead by week two. That's the bar.",
    name: "Co-founder",
    role: "Loyalty Marketplace, Kenya",
  },
  {
    quote:
      "Clean code, honest estimates, zero ego. He'll tell you when an idea is going to cost more than it's worth — which saves months.",
    name: "Product Lead",
    role: "HR SaaS, United States",
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Discovery call",
    description:
      "30 minutes. We map your problem, users, and constraints. You get a clear scope and a fixed quote — no vague hourly estimates.",
  },
  {
    step: "02",
    title: "Architecture & plan",
    description:
      "I design the data model, APIs and stack choices. You approve before a single line of code is written.",
  },
  {
    step: "03",
    title: "Build in weekly sprints",
    description:
      "Demos every Friday. You see real progress, not status reports. Change requests land in the next sprint, not surprise bills.",
  },
  {
    step: "04",
    title: "Launch & handover",
    description:
      "Deployment, docs, and a walkthrough with your team. 30 days of post-launch support included on every build.",
  },
];
