// Knowledge base for the portfolio assistant.
//
// Answers here deliberately go deeper than the page copy — implementation
// details, trade-offs and stack choices pulled from the actual repositories —
// so the assistant is worth talking to rather than just re-reading the site.
//
// Every entry can offer follow-up actions:
//   { type: "scroll", to }   jump to a section of the page
//   { type: "link", href }   open an external URL
//   { type: "ask", query }   ask the assistant a follow-up question

const GITHUB = "https://github.com/Avinash123-singh";
const LINKEDIN = "https://www.linkedin.com/in/avinash-singh-b67b5116b/";

export const QUICK_QUESTIONS = [
  "What has he built?",
  "What's his tech stack?",
  "Tell me about Pulse QA",
  "Is he available for hire?",
];

export const GREETING =
  "Hi — I'm Avinash's portfolio assistant. I can go into detail on his projects, the stack behind each one, how he works, or how to get in touch. What would you like to know?";

const seeProjects = {
  type: "scroll",
  to: "projects",
  label: "See all projects",
};
const seeSkills = { type: "scroll", to: "skills", label: "See the full stack" };
const seeContact = { type: "scroll", to: "contact", label: "Get in touch" };

export const TOPICS = [
  // ---------------------------------------------------------------- greetings
  {
    id: "greeting",
    keywords: ["hi", "hello", "hey", "yo", "namaste", "good morning", "good evening", "hola"],
    answer: GREETING,
    actions: [
      { type: "ask", query: "What has he built?", label: "What has he built?" },
      { type: "ask", query: "What's his tech stack?", label: "His tech stack" },
    ],
  },
  {
    id: "thanks",
    keywords: ["thanks", "thank you", "thankyou", "bye", "goodbye", "cool", "nice", "great", "awesome", "ok thanks"],
    answer:
      "Happy to help. If anything else comes to mind I'm right here — otherwise the contact form is the fastest way to reach Avinash directly.",
    actions: [seeContact],
  },

  // ------------------------------------------------------------------ profile
  {
    id: "about",
    keywords: ["who is avinash", "who are you talking about", "about avinash", "about him", "tell me about him", "his background", "background", "introduce", "introduction", "bio", "profile"],
    answer:
      "Avinash Singh is a Full Stack Engineer with 5+ years building and shipping web platforms across healthcare, SaaS, test automation, and AI-powered analytics. He works the full feature lifecycle — UI, API, and database design through cloud deployment and production troubleshooting.\n\nStrong in React and TypeScript on the front; Node.js, Python, Express, and FastAPI on the back; PostgreSQL, MongoDB, and Redis for data. He deploys containerised services with Docker and CI/CD on AWS (ECS, Fargate, EC2, Lambda), secured with Secrets Manager and Cloudflare. Applied-AI work includes a chat assistant for test analysis, natural-language-to-chart analytics, and ML-based anomaly detection — plus Stripe, WhatsApp/SMS, custom Power BI visuals with D3.js, and real-time multiplayer apps.",
    actions: [
      { type: "scroll", to: "about", label: "Read the full background" },
      seeProjects,
    ],
  },
  {
    id: "experience",
    keywords: ["experience", "work history", "career", "argus", "bi hub", "ramy", "employer", "company", "job history", "years"],
    answer:
      "About 5+ years across three roles:\n\n• Full Stack Engineer at Argus Systems (Aug 2024 – Nov 2026) — healthcare and clinic products with Node.js, Python, React, PostgreSQL; Stripe, WhatsApp/SMS; AWS ECS, Fargate, EC2, Lambda.\n• Software Development Engineer at BI Hub Solution, remote (Dec 2021 – Jul 2024) — test-automation, load-testing, and AI analytics platforms; Python (FastAPI) and Java; Power BI custom visuals; AWS ECS/Fargate/EC2 with Cloudflare.\n• Software Engineer at Ramy Infotech, Noida (Apr 2021 – Nov 2021) — responsive UIs, front-end performance, and APIs for an e-commerce site.",
    actions: [seeProjects, { type: "scroll", to: "about", label: "Read the background" }],
  },
  {
    id: "approach",
    keywords: ["how does he work", "how do you work", "work style", "philosophy", "approach", "process", "methodology", "principles", "values", "collaborate", "team"],
    answer:
      "His stated preference is shipping something small that works every time over something large that mostly does. Concretely, that shows up as: designing from the failure cases backwards, keeping code obvious enough that the next person can change it safely, documenting APIs as they're built (Postman collections rather than after-the-fact wikis), and flagging trade-offs and timeline risk early instead of at the deadline.\n\nOn the testing side he's opinionated — his professional work includes building QA automation and load-testing platforms, so he treats automated coverage and performance profiling as part of delivery rather than a later phase.",
    actions: [{ type: "scroll", to: "about", label: "Read more" }, seeProjects],
  },
  {
    id: "location",
    keywords: ["where is he", "where are you", "location", "based", "city", "country", "timezone", "time zone", "remote", "relocate", "ghazipur"],
    answer:
      "He's based in Ghazipur, Uttar Pradesh, India, and has worked with distributed teams — including a remote role at BI Hub Solution — so remote collaboration is the norm rather than the exception. For specifics on timezone overlap, on-site availability or relocation, it's best to ask him directly.",
    actions: [seeContact],
  },
  {
    id: "education",
    keywords: ["education", "degree", "college", "university", "studied", "qualification", "certification", "graduate", "lpu", "lovely"],
    answer:
      "Bachelor of Technology in Computer Science and Engineering from Lovely Professional University, Phagwara, Punjab (2017 – 2021), CGPA 7. What he has shipped since then is on this page: healthcare and clinic SaaS, test automation, load testing, AI analytics, Power BI visuals, and real-time multiplayer games.",
    actions: [seeProjects, seeContact],
  },

  // ------------------------------------------------------------------- skills
  {
    id: "skills",
    keywords: ["skills", "skill", "tech stack", "stack", "technologies", "technology", "tools", "languages", "what does he know", "what can he do", "expertise", "toolkit"],
    answer:
      "His toolkit, as used in shipped work:\n\n• Languages — JavaScript, TypeScript, Python, HTML5, CSS3\n• Frontend — React, Redux, Vite, Tailwind CSS, Material UI, Bootstrap\n• Backend — Node.js, Express, FastAPI, REST APIs, Socket.IO, JWT\n• Data visualisation — Power BI Visuals API, D3.js, ApexCharts\n• Databases — MongoDB, PostgreSQL, SQLite, Supabase, Redis\n• Cloud and DevOps — AWS (ECS, Fargate, EC2, Lambda, S3, SES, SNS, CloudFront, Secrets Manager), Cloudflare, Docker, CI/CD\n• Testing — Locust, JMeter, k6, Selenium, Katalon, Postman\n• Integrations — Stripe, WhatsApp/SMS, Twilio, Microsoft Teams, WordPress",
    actions: [seeSkills, seeProjects],
  },
  {
    id: "frontend",
    keywords: ["react", "frontend", "front end", "front-end", "ui", "user interface", "tailwind", "css", "material ui", "mui", "vite", "component", "d3"],
    answer:
      "React and TypeScript are his main front-end tools, usually with Vite for the build. Pulse QA uses Material UI, dnd-kit, and CodeMirror for drag-and-drop test building and script editing. This portfolio uses Tailwind and Framer Motion. Custom Power BI visuals are TypeScript plus D3.js against the Power BI Visuals API.\n\nThe interesting front-end work is often state under pressure: keeping multiplayer game views consistent over Socket.IO, handling reconnects, and making sure a dropped socket doesn't leave the UI showing a stale round.",
    actions: [seeSkills, { type: "ask", query: "Tell me about Pulse QA", label: "See a real example" }],
  },
  {
    id: "backend",
    keywords: ["backend", "back end", "back-end", "node", "nodejs", "node js", "express", "fastapi", "python", "api", "apis", "rest", "server", "jwt", "auth", "authentication"],
    answer:
      "Node, Express, Python, and FastAPI are the backbone of his server work — REST APIs, JWT-based access, asynchronous background jobs with retry and stop controls, and WebSocket layers where the product needs live state.\n\nPulse QA and the load-testing platform sit on FastAPI and MongoDB. Healthcare and SchedAssist use Node.js and Python APIs on PostgreSQL. ChorKaun's backend is Express plus Socket.IO with SQLite, packaged so the API, WebSocket layer, and static frontend all serve from one origin.",
    actions: [seeSkills, seeProjects],
  },
  {
    id: "realtime",
    keywords: ["socket", "socket io", "socketio", "websocket", "web socket", "real time", "realtime", "live", "multiplayer", "concurrent"],
    answer:
      "Real-time is a distinctive personal-project area. Both ChorKaun and Question Game (Fake Answer Party) are multiplayer systems on Socket.IO: room creation with shareable join codes, server-authoritative round flow, live leaderboards, presence handling, and reconnect logic so a dropped connection doesn't kill a game in progress. ChorKaun also layers push-to-talk voice and public matchmaking.\n\nThe hard parts aren't the sockets themselves — they're deciding what the server owns versus the client, handling a host who disconnects mid-round, and making sure late joiners receive consistent state.",
    actions: [
      { type: "ask", query: "Tell me about ChorKaun", label: "ChorKaun in detail" },
      { type: "ask", query: "Tell me about Question Game", label: "Question Game" },
    ],
  },
  {
    id: "databases",
    keywords: ["database", "databases", "db", "mongodb", "mongo", "postgres", "postgresql", "sql", "sqlite", "supabase", "redis", "schema", "data model"],
    answer:
      "He picks the database to fit the problem rather than defaulting to one:\n\n• MongoDB for Pulse QA and the load-testing platform (test runs, per-endpoint metrics).\n• PostgreSQL for healthcare and clinic SaaS, and via Supabase in Question Game.\n• SQLite in ChorKaun — embedded, zero network hop, ideal for game state inside a single container.\n• Redis for caching on SchedAssist and the healthcare app.\n\nStorage choice follows deployment and access shape.",
    actions: [seeSkills, seeProjects],
  },
  {
    id: "devops",
    keywords: ["docker", "devops", "deploy", "deployment", "ci", "cd", "ci cd", "pipeline", "github actions", "container", "nginx", "infrastructure", "hosting", "render", "aws", "ecs", "fargate", "cloudflare", "lambda"],
    answer:
      "Professional work deploys Dockerised services on AWS — ECS, Fargate, EC2, Lambda — with CI/CD, Secrets Manager, and Cloudflare WAF/DDoS protection. Pulse QA runs on ECS with Fargate; the load-testing platform on EC2; healthcare APIs behind a load balancer with auto-scaling.\n\nPersonal projects ship as Docker images too: ChorKaun is live on Render; Question Game on Vercel and Railway/Render; this portfolio on GitHub Pages.",
    actions: [
      seeSkills,
      { type: "link", href: `${GITHUB}/ChorKaun`, label: "See ChorKaun on GitHub" },
    ],
  },
  {
    id: "testing",
    keywords: ["testing", "test", "tests", "qa", "quality", "automation", "selenium", "katalon", "locust", "playwright", "unit test"],
    answer:
      "Testing is a professional specialism. Pulse QA is a full test-automation platform: drag-and-drop test-case building, Java execution engines for web and mobile, a chat-based AI assistant for run analysis, parallel regression/smoke/sanity suites, and CI/CD integration.\n\nThe load-testing platform auto-generates Locust scripts, runs them asynchronously with retry and stop controls, visualises per-endpoint metrics, and adds Selenium- and Katalon-driven UI testing. Skills also include JMeter, k6, and Postman.",
    actions: [
      { type: "ask", query: "Tell me about Pulse QA", label: "Pulse QA" },
      seeProjects,
    ],
  },
  {
    id: "performance",
    keywords: ["performance", "load test", "load testing", "jmeter", "k6", "locust", "stress test", "scale", "scalability", "bottleneck", "optimisation", "optimization"],
    answer:
      "The Load Testing Platform is a full-stack system to configure, run, and monitor load and UI tests from the browser. Locust scripts are generated per project and run asynchronously with retry and stop controls. Per-endpoint metrics — request and failure counts, min/median/average/max response time, requests/sec — land in MongoDB and show up on an ApexCharts dashboard. JWT covers user, project, and invite management; hosting is AWS EC2 with Secrets Manager.\n\nJMeter and k6 sit alongside Locust in his testing toolkit.",
    actions: [
      { type: "ask", query: "Tell me about Load Testing Platform", label: "Load Testing Platform" },
      seeProjects,
    ],
  },
  {
    id: "ai",
    keywords: ["ai", "ml", "machine learning", "artificial intelligence", "nlp", "data science", "analytics", "llm", "model", "chat assistant"],
    answer:
      "His AI work is applied rather than research-flavoured. Decision Pulse AI lets users query data in natural language through a chat interface and get charts back, with ML models detecting trends, anomalies, and outliers. Pulse QA's chat assistant analyses test runs and suggests corrective actions. Question Game uses an AI-assisted generator to scale the question bank. This portfolio's assistant is a local knowledge base — no external API calls.",
    actions: [
      { type: "ask", query: "Tell me about Decision Pulse AI", label: "Decision Pulse AI" },
      seeProjects,
    ],
  },
  {
    id: "powerbi",
    keywords: ["power bi", "powerbi", "d3", "d3.js", "visual", "visuals", "heatmap", "sankey", "cohort", "tableau"],
    answer:
      "At BI Hub he built interactive Power BI custom visuals with TypeScript, D3.js, and the Power BI Visuals API for retail, pricing, and supply chain analytics: a price elasticity heatmap, a promo projection chart, cohort analysis with configurable groupings, and Sankey plus supply-chain flow charts with filtering and tooltips.",
    actions: [
      { type: "ask", query: "Tell me about Custom Power BI Visuals", label: "Power BI visuals" },
      seeProjects,
    ],
  },

  // ----------------------------------------------------------------- projects
  {
    id: "projects",
    keywords: ["project", "projects", "portfolio work", "what has he built", "what have you built", "work", "built", "case study", "apps", "products"],
    answer:
      "Twelve selected projects, grouped by where they were built.\n\nArgus Systems: a healthcare patient-provider app, and SchedAssist SaaS for clinic management.\n\nBI Hub Solution: Pulse QA (test automation), Load Testing Platform, Decision Pulse AI, and custom Power BI visuals.\n\nRamy Infotech: an e-commerce website.\n\nGrappltech and personal: this portfolio, a Doctor Management System, Question Game (Fake Answer Party), ChorKaun, and a currency converter.\n\nAsk me about any one of them and I'll go deeper.",
    actions: [
      seeProjects,
      { type: "ask", query: "Tell me about Pulse QA", label: "Pulse QA" },
      { type: "ask", query: "Tell me about ChorKaun", label: "ChorKaun" },
    ],
  },
  {
    id: "pulseqa",
    keywords: ["pulse qa", "pulseqa", "test platform", "test automation platform", "dnd-kit", "codemirror"],
    answer:
      "Pulse QA is a test automation platform built at BI Hub. He built the React, Redux, and Material UI front end for drag-and-drop test-case building and script editing (dnd-kit, CodeMirror), paired with a Java backend and web and mobile execution engines. AI features in Python (FastAPI) include a chat assistant that analyses test runs and suggests fixes, AI-generated reports after each run, and automatic project and table creation.\n\nIt supports regression, smoke, and sanity suites across web and mobile, with parallel execution and CI/CD integration, Dockerised and deployed on AWS ECS with Fargate.",
    actions: [seeProjects],
  },
  {
    id: "loadtesting",
    keywords: ["load testing project", "load testing platform", "loadtesting", "performance project", "katalon"],
    answer:
      "The Load Testing Platform is a full-stack system (Python FastAPI, MongoDB, React/Vite, ApexCharts) to configure, run, and monitor load and UI tests from the browser. Locust scripts are auto-generated per project and run asynchronously with retry and stop controls. Metrics are parsed per endpoint and visualised on a reporting dashboard. Selenium and Katalon cover UI regression, smoke, and sanity checks; JMeter sits alongside Locust. JWT handles users, projects, and invites; the app is hosted on AWS EC2 with credentials in Secrets Manager.",
    actions: [seeProjects],
  },
  {
    id: "decisionpulse",
    keywords: ["decision pulse", "decision pulse ai", "decisionpulse", "dashboard", "kpi", "self service", "embedded analytics", "bi"],
    answer:
      "Decision Pulse AI is an analytics platform with a React chat interface, backed by Python (FastAPI) services and MongoDB, that generates charts and insights from natural-language queries. Drag-and-drop dashboards sit on ML models that detect anomalies, trends, and outliers. It suggests KPIs from dataset schema and business domain, and embeds into other web apps through an iFrame or SDK. The AWS-hosted product and its embeds are protected with Cloudflare WAF and DDoS protection.\n\nIt's client work, so the repository is private — Avinash can walk through the architecture directly.",
    actions: [seeContact, seeProjects],
  },
  {
    id: "powerbiproject",
    keywords: ["custom power bi", "power bi visuals", "price elasticity", "promo projection", "sankey chart", "supply chain"],
    answer:
      "Custom Power BI visuals for retail, pricing, and supply chain analytics, built with TypeScript, D3.js, and the Power BI Visuals API.\n\n• Price Elasticity Heatmap — how price changes affect demand.\n• Promo Projection Chart — projected sales, engagement, and brand-awareness from promotions.\n• Cohort Analysis — retention and engagement with configurable groupings and color scales.\n• Sankey Chart and Supply Chain — flow across process stages, with interactive filtering and tooltips.",
    actions: [seeProjects],
  },
  {
    id: "healthcare",
    keywords: ["healthcare app", "patient-provider", "patient provider", "consultation", "ses", "sns", "cloudfront"],
    answer:
      "The healthcare app is a patient-provider communication platform for secure messaging, appointment scheduling, and operational coordination across web and mobile. REST APIs in Node.js and Python run on PostgreSQL, containerised and deployed on AWS ECS with Fargate and EC2 behind a load balancer and horizontal auto-scaling.\n\nStripe consultation payments use PaymentIntents with webhook confirmation. Background scheduling and notifications go through AWS Lambda, SNS, and SES with retries and structured logging. Sensitive data is protected with Secrets Manager, CloudFront signed URLs for private S3 files, Cloudflare WAF, and role-based authentication. CI/CD includes security gates and code-quality checks.",
    actions: [seeProjects],
  },
  {
    id: "schedassist",
    keywords: ["schedassist", "sched assist", "clinic management", "clinic", "whatsapp", "sms", "multi-tenant", "multi tenant"],
    answer:
      "SchedAssist is an end-to-end clinic management SaaS portal: live appointment scheduling, automated WhatsApp/SMS reminders, dynamic per-clinic theming, and chatbot workflows that lifted administrative productivity by 40%.\n\nReal-time booking includes slot availability and double-booking prevention. Reminders use scheduled background jobs with delivery-status webhooks and retry handling. Stripe subscription billing covers plan activation, failed payments, and cancellations. Chatbot workflows handle booking, rescheduling, and FAQs on Node.js REST APIs with Redis caching, deployed on AWS with CI/CD.",
    actions: [seeProjects],
  },
  {
    id: "ecommerce",
    keywords: ["e-commerce", "ecommerce", "e commerce", "online store", "shop", "csrf"],
    answer:
      "At Ramy Infotech he built a responsive e-commerce website: landing, contact, thank-you, and career pages, plus shop and admin flows with user login sessions. Product image upload includes file-type checks; forms are protected against CSRF. Login-protected CRUD APIs were implemented with Node.js, Express, MongoDB, and EJS, and tested in Postman.",
    actions: [seeProjects],
  },
  {
    id: "portfolio-project",
    keywords: ["personal portfolio website", "this portfolio", "grappltech"],
    answer:
      "This portfolio started as a one-month Grappltech project (certificate received) covering background, skills, and contact, then was expanded. Stack: React, Vite, Tailwind CSS, Framer Motion, React Hook Form, Axios, and the Web Speech API, deployed to GitHub Pages. It now has a typed headline, animated sections, a projects timeline, a validated contact form, and the in-browser assistant you're talking to — no external model calls.",
    actions: [{ type: "link", href: `${GITHUB}/portfolio`, label: "Source on GitHub" }],
  },
  {
    id: "chorkaun",
    keywords: ["chorkaun", "chor kaun", "chor", "raja mantri", "sipahi", "voice game", "voice chat", "matchmaking"],
    answer:
      "ChorKaun is a real-time multiplayer card game. Players create or join rooms with six-digit codes, can rejoin after disconnect, and can use public matchmaking. There's a persistent leaderboard and in-game push-to-talk voice.\n\nStack: React (Vite), Express, Socket.IO, SQLite, Docker, deployed live on Render. It's a clean example of server-authoritative real-time design, room-based WebSockets, and a containerised deploy.",
    actions: [
      { type: "link", href: `${GITHUB}/ChorKaun`, label: "View on GitHub" },
      seeProjects,
    ],
  },
  {
    id: "fakeanswer",
    keywords: ["fake answer", "fake answer party", "questiongame", "question game", "bluffing", "bluff", "fibbage", "party game", "trivia"],
    answer:
      "Question Game (Fake Answer Party) is a real-time multiplayer bluffing game. The server-authoritative flow is create room, join, submit, vote, results, across multiple game modes. An AI-assisted question generator scales the question bank.\n\nStack: React (Vite), Node.js, Express, Socket.IO, PostgreSQL/Supabase, deployed on Vercel and Railway/Render. The scoring-and-voting loop is the tricky bit — everyone has to submit before anyone sees options, and the server has to prevent players voting for their own fake answer.",
    actions: [
      { type: "link", href: `${GITHUB}/QuestionGame`, label: "View on GitHub" },
      seeProjects,
    ],
  },
  {
    id: "doctor",
    keywords: ["doctor", "doctor management", "appointment", "hospital", "twilio", "teams", "booking system"],
    answer:
      "The Doctor Management System is a personal healthcare project: a centralised Express (ES6) backend with a React front end, documented and tested in Postman. Twilio and Microsoft Teams are integrated for appointment communication and notifications.",
    actions: [seeContact, seeProjects],
  },
  {
    id: "currency",
    keywords: ["currency", "currency converter", "exchange rate", "forex", "finance utility"],
    answer:
      "A personal finance utility: a responsive multi-currency converter in React with a public exchange-rate API, CSS/Flexbox layout, real-time rates, and input validation.",
    actions: [seeProjects],
  },
  {
    id: "personal-vs-pro",
    keywords: ["personal project", "personal projects", "side project", "own time", "hobby", "professional work", "client work", "company work"],
    answer:
      "Professional work at Argus (healthcare app, SchedAssist) and BI Hub (Pulse QA, Load Testing, Decision Pulse AI, Power BI visuals) was built in a commercial setting, so most of those repositories are private.\n\nThis portfolio began as a Grappltech project. Personal builds include ChorKaun, Question Game, the Doctor Management System, and the currency converter. ChorKaun and Question Game are the best public code samples on GitHub.",
    actions: [
      seeProjects,
      { type: "link", href: GITHUB, label: "Browse GitHub" },
    ],
  },

  // ---------------------------------------------------------------- practical
  {
    id: "contact",
    keywords: ["contact", "email", "e mail", "phone", "reach", "get in touch", "message", "call", "talk", "connect", "mail"],
    answer:
      "Two direct routes: avisingh70001@gmail.com or +91 7985047536. There's also a contact form at the bottom of this page that lands straight in his inbox — usually the easiest option since it tells him who you are and what you need in one go.",
    actions: [
      seeContact,
      { type: "link", href: LINKEDIN, label: "LinkedIn" },
    ],
  },
  {
    id: "hire",
    keywords: ["hire", "hiring", "available", "availability", "freelance", "contract", "job", "opportunity", "role", "work together", "recruit", "open to work", "notice period"],
    answer:
      "Yes — he's open to full-time roles, contract work and selective side builds. He's a good fit if you need someone who can take a feature from schema through API to interface without handoffs — especially React/TypeScript, FastAPI/Node, AWS, test automation, Power BI visuals, or real-time functionality.\n\nFor specifics like notice period, rates or start dates, send him a message and he'll answer directly.",
    actions: [seeContact, { type: "ask", query: "What's his tech stack?", label: "Check the stack first" }],
  },
  {
    id: "rates",
    keywords: ["rate", "rates", "salary", "cost", "price", "pricing", "budget", "charge", "ctc", "compensation"],
    answer:
      "Rates and compensation aren't published here — they depend on scope, engagement length and whether it's contract or full-time. Send him the shape of the work through the contact form and he'll come back with something concrete.",
    actions: [seeContact],
  },
  {
    id: "resume",
    keywords: ["resume", "cv", "download", "pdf", "curriculum"],
    answer:
      "The Download Resume button at the top of the page will pull down the full PDF — experience at Argus, BI Hub, and Ramy Infotech, the twelve selected projects, and the full skills list.",
    actions: [{ type: "scroll", to: "home", label: "Go to the download button" }],
  },
  {
    id: "social",
    keywords: ["github", "git hub", "linkedin", "social", "repo", "repository", "code", "source", "open source", "profile link"],
    answer:
      "GitHub is where the public code lives — ChorKaun, Question Game, and this portfolio are the ones worth reading. LinkedIn covers the professional history in the usual format.",
    actions: [
      { type: "link", href: GITHUB, label: "GitHub" },
      { type: "link", href: LINKEDIN, label: "LinkedIn" },
    ],
  },
  {
    id: "this-site",
    keywords: ["this site", "this website", "this page", "built this", "how was this made", "what is this built with", "your website"],
    answer:
      "This page is React with Vite, styled with Tailwind, animated with Framer Motion, and using react-scroll for the section navigation. The assistant you're talking to runs entirely in your browser — no API calls, no data leaving the page — and can read its answers aloud using the browser's built-in speech synthesis. It's also listed as a project on the resume.",
    actions: [seeSkills, { type: "link", href: `${GITHUB}/portfolio`, label: "Source on GitHub" }],
  },
  {
    id: "assistant",
    keywords: ["who are you", "what are you", "are you a bot", "are you ai", "chatgpt", "are you human", "what can you do", "help"],
    answer:
      "I'm a scripted assistant built into this portfolio — no model behind me, just a hand-written knowledge base about Avinash's work, which is why my answers stay accurate and instant.\n\nI can go deep on any of the twelve projects, break down the stack by layer, explain how he approaches building and testing, or point you at the right way to get in touch. Try asking about a specific project or technology.",
    actions: [
      { type: "ask", query: "What has he built?", label: "His projects" },
      { type: "ask", query: "What's his tech stack?", label: "His stack" },
    ],
  },
];

export const FALLBACK = {
  id: "fallback",
  answer:
    "I don't have a good answer for that one. I'm most useful on his projects (Pulse QA, Load Testing, Decision Pulse AI, Power BI visuals, Healthcare App, SchedAssist, e-commerce, this portfolio, Doctor Management, Question Game, ChorKaun, Currency Converter), the stack behind them — React, TypeScript, FastAPI, Node, AWS, Socket.IO, testing — how he works, or how to reach him.\n\nFor anything outside that, the contact form is the right place to ask him directly.",
  actions: [
    { type: "ask", query: "What has he built?", label: "His projects" },
    { type: "ask", query: "What's his tech stack?", label: "His stack" },
    { type: "scroll", to: "contact", label: "Ask him directly" },
  ],
};

function normalise(text) {
  return ` ${text.toLowerCase().replace(/[^a-z0-9+#\s]/g, " ").replace(/\s+/g, " ").trim()} `;
}

/**
 * Scores every topic by how much of its vocabulary appears in the question.
 * Longer, more specific phrases outweigh single generic words so that
 * "tell me about chorkaun" resolves to the project, not to "projects".
 */
export function resolveTopic(question) {
  const haystack = normalise(question);
  let best = null;
  let bestScore = 0;

  for (const topic of TOPICS) {
    let score = 0;
    for (const keyword of topic.keywords) {
      if (haystack.includes(` ${keyword} `)) {
        const words = keyword.split(" ").length;
        score += keyword.length * words;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = topic;
    }
  }

  return bestScore >= 2 ? best : FALLBACK;
}
