// ── lib/data.ts — complete rewrite, no cricket ────────────────────────────

export const personal = {
  name: "Ramcharan Kottam",
  headline: "Building intelligent systems\nthat help people learn.",
  subheadline:
    "CS student at NC State. Undergraduate researcher in AI-powered education. I design systems at the intersection of machine learning, human cognition, and software.",
  email: "ramcharan1152122@gmail.com",
  location: "Raleigh, NC",
  university: "NC State University",
  github: "https://github.com/ramcharan2336",
  linkedin: "https://www.linkedin.com/in/ramcharan-reddy-kottam-b4028a2b1/",
  status: "Open to research internships · 2026",
  origin: "Hyderabad, India",
};

export const currentFocus = {
  research: {
    title: "Current Research",
    description:
      "Designing a Bayesian Knowledge Tracing model that estimates per-concept mastery from student interaction logs — enabling a tutoring system to hint at the right moment with the right depth.",
  },
  building: {
    title: "Currently Building",
    items: [
      "LLM-guided proof tutor with RAG-grounded responses",
      "IPL match outcome forecast engine (XGBoost + PyTorch)",
      "Claim verification browser extension",
    ],
  },
  interests: {
    title: "Current Interests",
    items: [
      "Learning sciences & intelligent tutoring",
      "Knowledge tracing and mastery models",
      "LLM reasoning and chain-of-thought",
      "Sports analytics as a testing ground for prediction",
    ],
  },
  reading: {
    title: "Reading",
    items: [
      { title: "Thinking, Fast and Slow", author: "Daniel Kahneman" },
      { title: "The Art of Learning", author: "Josh Waitzkin" },
      { title: "Attention Is All You Need", author: "Vaswani et al." },
    ],
  },
};

export const projects = [
  {
    id: "deep-thought",
    label: "Research",
    title: "Deep Thought Learning Tutor",
    tagline: "An LLM-powered system that teaches logic through guided reasoning, not answers.",
    problem:
      "Students learning formal proof systems often get stuck and either give up or copy answers. Standard hints are too vague or too direct — neither builds understanding.",
    approach:
      "Built a rule-based + LLM-assisted hinting system that analyses exactly where a student's proof diverges from valid paths, then generates a Socratic hint — pushing toward insight rather than solution. Grounded responses in course materials via a RAG pipeline.",
    outcome:
      "Accuracy of LLM responses improved from 65% to 90% with RAG grounding. Instructor dashboard saves 2+ hours/week of manual progress review.",
    lessons:
      "Prompt engineering alone isn't enough for educational AI. Domain grounding and pedagogical theory (specifically Bloom's taxonomy) need to be baked into the system architecture.",
    stack: ["Python", "LLMs", "RAG", "FastAPI", "PostgreSQL"],
    award: null,
    year: "2025–Present",
  },
  {
    id: "datafest",
    label: "Data Science",
    title: "Healthcare Appointment Predictor",
    tagline: "Predicting which patients need the most future care — before it becomes a crisis.",
    problem:
      "Hospital systems struggle to anticipate appointment demand from patients with complex, co-occurring conditions. Reactive scheduling leads to overwhelmed clinics and delayed care.",
    approach:
      "Analysed 947K patient records across demographics, diagnoses, and social determinants of health. Engineered 12 composite risk features, handled class imbalance with SMOTE, and built a Random Forest classifier.",
    outcome:
      "91.5% accuracy. Flagged 33,432 high-risk patients. Cluster analysis revealed that patients with 4+ concurrent risk factors need 6× more future appointments — a finding judges called 'clinically actionable.' Won Best Data Science at DataFest 2026.",
    lessons:
      "The most important insight wasn't in the model — it was in the cluster analysis. Sometimes the story lives in the structure of the data, not the prediction.",
    stack: ["Python", "Random Forest", "K-Means", "Pandas", "Tableau"],
    award: "Best Data Science · DataFest 2026",
    year: "March 2026",
  },
  {
    id: "slacker",
    label: "Full-Stack",
    title: "Slacker Tracker",
    tagline: "A shared household management app with an LLM that has opinions.",
    problem:
      "Roommate coordination is a solved problem that nobody has actually solved well. Most apps are either too complex or too passive.",
    approach:
      "Built a full-stack web app in 24 hours at HackNC 2025. Integrated an LLM assistant that tracks tasks, expenses, and repairs — and comments on who's falling behind. Retro aesthetic, real functionality.",
    outcome:
      "1st place, Retro Theme track. 50+ live users during the event. People were using it to settle actual disputes.",
    lessons:
      "Personality in product is underrated. The LLM wasn't the technical achievement — the decision to make it opinionated was.",
    stack: ["Next.js", "PostgreSQL", "Prisma", "OpenAI API", "TypeScript"],
    award: "1st Place · HackNC 2025",
    year: "October 2025",
  },
  {
    id: "trust-issues",
    label: "AI Tools",
    title: "Trust Issues",
    tagline: "Real-time fact-checking on any webpage, backed by evidence.",
    problem:
      "Misinformation spreads faster than correction. Browser-based fact-checking tools either miss context or take too long to be useful.",
    approach:
      "Built a Chrome extension that extracts 3–7 factual claims per page, validates each against live web sources via OpenAI, and returns a credibility score with citations. Batched API calls and browser caching to hit sub-500ms response time.",
    outcome:
      "75–80% claim scoring accuracy. Sub-500ms on most pages. Live demo that works on any webpage.",
    lessons:
      "Latency is a feature. A fact-checker that takes 5 seconds will never be used. The engineering problem was performance, not accuracy.",
    stack: ["OpenAI API", "JavaScript", "Chrome Extension API"],
    award: null,
    year: "February 2026",
  },
];

export const experience = [
  {
    role: "Data Science Research Assistant",
    org: "Game2Learn Lab · NC State University",
    period: "May 2025 – Present",
    type: "Research",
    description:
      "Designing and building the AI layer of the Deep Thought logic tutor. Work spans LLM-assisted hinting, RAG pipeline construction, instructor analytics, and Bayesian Knowledge Tracing.",
    highlights: [
      "RAG pipeline: 65% → 90% response accuracy",
      "1,500+ student interactions labeled for LLM training",
      "Instructor dashboard saving 2+ hrs/week",
    ],
  },
  {
    role: "Software Engineering Intern",
    org: "CovanTech · Hyderabad, India",
    period: "June – August 2024",
    type: "Engineering",
    description:
      "Built data infrastructure for business operations. Owned an ETL pipeline from SFTP log ingestion to structured KPI dashboards.",
    highlights: [
      "SQL optimisation: 60% faster report generation",
      "Tableau dashboards + Dell Boomi integrations",
      "Python ETL pipeline processing daily operational data",
    ],
  },
  {
    role: "Technology Sales Supervisor",
    org: "Techden, WolfPack Outfitters · Raleigh, NC",
    period: "May 2024 – Present",
    type: "Leadership",
    description:
      "Managed a team of 5, advised customers on technical products, and improved the store's web filtering and categorisation.",
    highlights: [
      "100+ product sales per month",
      "Improved website product filtering for 50+ items",
    ],
  },
];

export const journey = [
  {
    period: "Before 2023",
    place: "Hyderabad, India",
    title: "Learning to think under pressure",
    description:
      "Grew up competing — in sport and in code. Both taught the same lesson: preparation, pattern recognition, and staying composed when conditions change. Studied competitive programming seriously. Started asking why algorithms work, not just how.",
    tags: ["Competitive Programming", "Problem Solving", "Hyderabad"],
  },
  {
    period: "Fall 2023",
    place: "NC State University",
    title: "Starting over in a new system",
    description:
      "Moved to Raleigh. Declared CS. Immediately noticed the gap between the algorithms I'd studied and the AI systems I was reading about. The question that stuck: how do you build systems that actually help people think — rather than thinking for them?",
    tags: ["NC State", "AI Fundamentals", "Data Structures"],
  },
  {
    period: "Summer 2024",
    place: "CovanTech, Hyderabad",
    title: "First lesson in production engineering",
    description:
      "Interned at a software company. Built things real people depended on. Discovered the uncomfortable gap between code that works and code that performs at scale. Optimised SQL queries until report generation dropped by 60%. Learned that clarity and efficiency are the same thing.",
    tags: ["Python", "ETL", "SQL", "Production Systems"],
  },
  {
    period: "Fall 2024",
    place: "Game2Learn Lab",
    title: "The question that changed everything",
    description:
      "Joined as an undergraduate researcher. The lab's question — how do you build AI that teaches rather than tells? — became mine. Started working on Deep Thought. Read about Bayesian Knowledge Tracing, Bloom's taxonomy, and Socratic method. Realised that good educational AI is more about pedagogy than parameters.",
    tags: ["LLMs", "RAG", "Educational AI", "Research"],
  },
  {
    period: "2025",
    place: "Hackathons + Lab",
    title: "Shipping things that win",
    description:
      "Won 1st place at HackNC. Won Best Data Science at DataFest. Not because of clever tricks — because of clear thinking about what the problem actually was. In both cases, the insight came before the code.",
    tags: ["HackNC 1st", "DataFest Winner", "Full-Stack", "ML"],
  },
  {
    period: "Now",
    place: "Raleigh, NC",
    title: "Building toward something larger",
    description:
      "Designing a BKT model to estimate per-concept mastery at the individual level. Forecasting sports outcomes to test probabilistic reasoning at scale. Looking for research internships where the problem is hard and the stakes are real.",
    tags: ["BKT", "IPL Forecasting", "Internship Search 2026"],
  },
];

export const philosophy = [
  {
    q: "What problems do I gravitate toward?",
    a: "Problems where the interesting difficulty is conceptual, not technical. Building an LLM tutor is a machine learning problem on the surface — but the hard part is understanding how humans learn. I'm drawn to places where CS and another discipline (education, cognitive science, decision theory) have to meet.",
  },
  {
    q: "How do I approach learning?",
    a: "I try to find the simplest question that exposes the deepest confusion. I don't move on until I can explain something from first principles. I keep notes. I return to them. I notice when my mental model breaks and treat that as information.",
  },
  {
    q: "What motivates me?",
    a: "The moment when a system I built actually helps someone understand something they didn't before. That's it. Everything else — the awards, the metrics, the technology — is infrastructure for that moment.",
  },
];

export const gardenNotes = [
  {
    id: "bkt-vs-dkt",
    category: "Research Notes",
    title: "BKT vs. Deep Knowledge Tracing — when does the simpler model win?",
    preview:
      "Bayesian KT is interpretable. Deep KT is powerful. The question isn't which is better — it's which is appropriate for the data you have and the decisions you need to make.",
    date: "June 2025",
    status: "Growing",
  },
  {
    id: "llm-tutoring",
    category: "AI Notes",
    title: "Why LLMs make bad tutors by default — and what to do about it",
    preview:
      "An LLM's default behaviour is to answer. A tutor's job is to question. Bridging that gap requires more than a prompt.",
    date: "August 2025",
    status: "Seedling",
  },
  {
    id: "dhoni-decisions",
    category: "Thinking",
    title: "Decision-making under uncertainty: what sports can teach ML",
    preview:
      "The best decisions in cricket — and in machine learning — aren't the ones that turn out right. They're the ones that were correct given what was known at the time.",
    date: "March 2026",
    status: "Evergreen",
  },
  {
    id: "feature-engineering",
    category: "Technical",
    title: "Feature engineering is domain knowledge in disguise",
    preview:
      "Every good feature is a hypothesis. The process of engineering features is the process of encoding what you believe about the world.",
    date: "January 2026",
    status: "Growing",
  },
];

export const navLinks = [
  { href: "#work",        label: "Work"      },
  { href: "#research",   label: "Research"  },
  { href: "#journey",    label: "Journey"   },
  { href: "#garden",     label: "Garden"    },
  { href: "#philosophy", label: "Philosophy"},
];
