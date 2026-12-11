export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  badge?: string;
  period: string;
  mode: string;
  responsibilities: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: string;
  theme: 'dark' | 'blue' | 'lavender' | 'white';
  featured?: boolean;
  flagship?: boolean;
  description: string;
  highlights: string[];
  metrics?: { label: string; value: string }[];
  tech: string[];
  githubUrl: string;
  architectureSteps?: string[];
  visualType: 'resolveai' | 'ewaste' | 'resqpulse' | 'mentormesh' | 'ticketenv' | 'khojmitra' | 'crudapp';
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  focus: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  type: 'Certification' | 'Hackathon' | 'Leadership' | 'Extra-Curricular';
  detail: string;
  certificateImage?: string;
  credentialMeta?: string;
  verifyUrl?: string;
}

export interface ClientPortfolioItem {
  id: string;
  clientName: string;
  clientRole: string;
  projectTitle: string;
  tagline: string;
  deliveryType: string;
  year: string;
  summary: string;
  highlights: string[];
  tech: string[];
  githubUrl: string;
  liveUrl: string;
  palettePreview: string[];
  featuredMetrics: { label: string; value: string }[];
}

export interface AINode {
  id: string;
  label: string;
  shortLabel: string;
  x: number;
  y: number;
  color: string;
  summary: string;
  techniques: string[];
  appliedIn: string[];
  connections: string[];
}

export const PROFILE = {
  name: 'Prakhar Porwal',
  role: 'AI/ML Engineer | Agentic AI Developer | Full Stack Developer',
  headlineLine1: 'Building Intelligent Systems.',
  headlineLine2: "Engineering What's Next.",
  heroSummary:
    'AI/ML Engineer specializing in machine learning, LLM-powered applications, RAG, NLP, computer vision, and full-stack development — turning complex intelligence into production-ready software.',
  location: 'Firozabad – 283203, Uttar Pradesh, India',
  email: 'porwalprakhar98@gmail.com',
  phone: '+91 7820098039',
  github: 'https://github.com/Prakharporwal120',
  linkedin: 'https://www.linkedin.com/in/prakhar-porwal-12a1b334b',
  leetcode: 'https://leetcode.com/u/_prakhar_porwal_/',
  resumePath: '/Prakhar_Porwal_Resume.pdf',
  resumeFileName: 'Prakhar_Porwal_Resume.pdf',
};

export const ABOUT_HIGHLIGHTS = [
  'Artificial Intelligence',
  'Machine Learning',
  'Agentic AI',
  'Large Language Models',
  'Retrieval-Augmented Generation',
  'Natural Language Processing',
  'Computer Vision',
  'Full Stack Development',
];

export const AI_GRAPH_NODES: AINode[] = [
  {
    id: 'ml',
    label: 'Machine Learning',
    shortLabel: 'ML Core',
    x: 16,
    y: 26,
    color: '#3B82F6',
    summary:
      'Supervised classification, feature engineering, and classical statistical modeling engineered for measurable real-world accuracy.',
    techniques: ['Supervised Learning', 'Feature Engineering', 'scikit-learn', 'pandas & NumPy'],
    appliedIn: ['E-Waste Classification (89%+ accuracy)', 'Edunet Foundation AICTE Internship'],
    connections: ['nlp', 'cv', 'apps'],
  },
  {
    id: 'cv',
    label: 'Computer Vision',
    shortLabel: 'Vision',
    x: 18,
    y: 74,
    color: '#67E8F9',
    summary:
      'Real-time visual perception, object detection, and domain-specific model optimization for hardware-integrated AI products.',
    techniques: ['OpenCV', 'YOLOv8', 'Deep Learning', 'Data Preprocessing'],
    appliedIn: ['Linexvision AI-Eyewear Pvt. Ltd.'],
    connections: ['ml', 'apps'],
  },
  {
    id: 'nlp',
    label: 'Natural Language Processing',
    shortLabel: 'NLP',
    x: 44,
    y: 20,
    color: '#A78BFA',
    summary:
      'Text normalization, intent categorization, TF-IDF vectorization, and semantic similarity scoring across unstructured inputs.',
    techniques: ['TF-IDF Retrieval', 'Cosine Similarity', 'Intent Classification', 'Text Pipelines'],
    appliedIn: ['MentorMesh Semantic Matcher', 'ResolveAI Ticket Triage'],
    connections: ['ml', 'llm', 'rag'],
  },
  {
    id: 'llm',
    label: 'Large Language Models',
    shortLabel: 'LLMs',
    x: 50,
    y: 52,
    color: '#8B5CF6',
    summary:
      'Structured reasoning, deterministic fallback adapters, and latency-conscious prompt orchestration with Google Gemini.',
    techniques: ['Google Gemini API', 'Structured Outputs', 'Prompt Engineering', 'Fallback Guards'],
    appliedIn: ['ResolveAI (~97% classification accuracy)', 'MentorMesh Career Assistant'],
    connections: ['nlp', 'rag', 'agentic'],
  },
  {
    id: 'rag',
    label: 'Retrieval-Augmented Generation',
    shortLabel: 'RAG',
    x: 45,
    y: 82,
    color: '#38BDF8',
    summary:
      'Grounding LLM responses in indexed knowledge bases via SQLite FTS5 and TF-IDF ranking to prevent hallucination and cut latency.',
    techniques: ['SQLite FTS5', 'Top-K Ranking', 'Source Citation', 'Context Grounding'],
    appliedIn: ['ResolveAI (top-3 KB retrieval, ~35% faster)', 'MentorMesh RAG Retriever'],
    connections: ['nlp', 'llm', 'agentic'],
  },
  {
    id: 'agentic',
    label: 'Agentic AI',
    shortLabel: 'Agentic AI',
    x: 76,
    y: 34,
    color: '#C084FC',
    summary:
      'Multi-step autonomous workflows combining state machines, tool execution, deterministic evaluation, and human-in-the-loop approval.',
    techniques: ['State Machines', 'Human-in-the-Loop', 'OpenEnv Evaluation', 'Background Workers'],
    appliedIn: ['ResolveAI 5-State Pipeline', 'SupportTicketEnv (OpenEnv)'],
    connections: ['llm', 'rag', 'apps'],
  },
  {
    id: 'apps',
    label: 'Intelligent Applications',
    shortLabel: 'Full-Stack Apps',
    x: 84,
    y: 70,
    color: '#67E8F9',
    summary:
      'Production-grade web platforms pairing FastAPI/Node backends, auth, and real-time UIs with embedded AI capabilities.',
    techniques: ['FastAPI & Node.js', 'React & Tailwind', 'JWT & Google OAuth', 'Docker & SQLite'],
    appliedIn: ['ResolveAI Dual Portals', 'LifeLink AI (ResQPulse)', 'MentorMesh AI'],
    connections: ['ml', 'cv', 'agentic'],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'ai-ml',
    title: 'AI / Machine Learning',
    subtitle: 'Modeling, LLMs, vision & retrieval',
    accent: 'from-violet-500/15 to-blue-500/15',
    items: [
      'Supervised Learning',
      'Classification',
      'NLP',
      'Computer Vision',
      'Deep Learning',
      'OpenCV',
      'YOLOv8',
      'Gemini API',
      'scikit-learn',
      'pandas',
      'NumPy',
      'TensorFlow (basic)',
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core systems & algorithmic logic',
    accent: 'from-blue-500/15 to-cyan-400/15',
    items: ['Python', 'C++'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Responsive & interactive interfaces',
    accent: 'from-indigo-500/15 to-purple-500/15',
    items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'APIs, auth & orchestration',
    accent: 'from-emerald-500/15 to-teal-500/15',
    items: ['Node.js', 'Express.js', 'FastAPI'],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational, NoSQL & FTS5 search',
    accent: 'from-amber-500/15 to-orange-500/15',
    items: ['MongoDB', 'MySQL', 'SQLite'],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    subtitle: 'Deployment, containers & integrations',
    accent: 'from-sky-500/15 to-violet-500/15',
    items: ['Git', 'GitHub', 'Docker', 'Streamlit', 'Firebase', 'Razorpay'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'ready-wealth',
    role: 'Frontend Developer Intern',
    company: 'Ready Wealth Pvt. Ltd.',
    period: 'June 2026 – August 2026',
    mode: 'Hybrid',
    responsibilities: [
      'Developed responsive, component-based UI features using React.js, Tailwind CSS, HTML5, and CSS3.',
      'Translated design requirements into functional and user-friendly interfaces.',
    ],
    tags: ['React.js', 'Tailwind CSS', 'HTML5', 'CSS3'],
  },
  {
    id: 'linexvision',
    role: 'AI and Machine Learning Intern',
    company: 'Linexvision AI-Eyewear Pvt. Ltd.',
    badge: 'Govt. Funded Startup',
    period: 'February 2026 – April 2026',
    mode: 'Hybrid',
    responsibilities: [
      'Developed and optimized ML models for real-world computer vision applications.',
      'Performed data preprocessing, cleaning, and feature engineering.',
      'Collaborated with the team to integrate AI/ML features into production-grade eyewear products.',
    ],
    tags: ['Computer Vision', 'ML Optimization', 'Feature Engineering', 'Production AI'],
  },
  {
    id: 'edunet',
    role: 'AI & Machine Learning Intern',
    company: 'Edunet Foundation – AICTE Collaboration',
    period: 'June 2025 – July 2025',
    mode: 'Remote',
    responsibilities: [
      'Built an e-waste classification model using supervised learning and scikit-learn.',
      'Achieved 89%+ accuracy; adopted under AICTE sustainability guidelines.',
      'Worked on data preprocessing and feature engineering.',
    ],
    tags: ['Python', 'scikit-learn', 'Supervised Learning', '89%+ Accuracy'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'resolveai',
    title: 'ResolveAI — Agentic LLM Customer Support System',
    tagline: 'Flagship End-to-End Agentic Support Pipeline with Human-in-the-Loop',
    category: 'Agentic AI · RAG · Full Stack',
    theme: 'dark',
    flagship: true,
    featured: true,
    description:
      'Production-structured customer support platform routing tickets through an autonomous Gemini pipeline (classify → RAG draft → human approve) across role-guarded Customer and Agent portals.',
    highlights: [
      'Built an end-to-end agentic LLM pipeline (classify → RAG draft → human approve) using the Google Gemini API.',
      'Achieved ~97% ticket classification accuracy across 8+ tested support categories.',
      'Implemented SQLite FTS5 knowledge-base retrieval returning top-3 articles per ticket with ~35% latency reduction.',
      'Engineered a 5-state ticket lifecycle (open → classifying → drafting → pending_review → resolved/closed).',
      'Secured dual role-guarded portals (Customer & Agent) with JWT, Google OAuth, and Streamlit 4s auto-polling.',
    ],
    metrics: [
      { label: 'Classification Accuracy', value: '~97%' },
      { label: 'Tested Categories', value: '8+' },
      { label: 'Latency Reduction', value: '~35%' },
      { label: 'Ticket State Machine', value: '5 States' },
    ],
    tech: ['FastAPI', 'Streamlit', 'Google Gemini', 'SQLite FTS5', 'JWT', 'Google OAuth', 'RAG'],
    githubUrl: 'https://github.com/Prakharporwal120/ResolveAI-Agentic-LLM-Customer-Support-System',
    architectureSteps: [
      'Customer submits ticket via Streamlit Portal (JWT / Google OAuth)',
      'FastAPI persists ticket (open) & triggers background orchestrator',
      'Classification Agent (Gemini) assigns category, priority & reasoning',
      'RAG Agent queries SQLite FTS5 (top-3 KB articles) & drafts response',
      'Support Agent reviews, edits, or approves in Command Center',
    ],
    visualType: 'resolveai',
  },
  {
    id: 'ewaste',
    title: 'E-Waste Classification — ML Sustainability Model',
    tagline: 'Supervised Machine Learning Pipeline Adopted Under AICTE Guidelines',
    category: 'Machine Learning · Sustainability',
    theme: 'blue',
    featured: true,
    description:
      'Supervised machine learning classification system engineered to categorize electronic waste streams accurately for sustainable recycling workflows.',
    highlights: [
      'Built a supervised machine learning classification model using Python and scikit-learn.',
      'Designed structured data preprocessing, cleaning, and feature engineering pipelines using pandas and NumPy.',
      'Achieved 89%+ classification accuracy on evaluation benchmarks.',
      'Developed during the Edunet Foundation – AICTE Collaboration and adopted under AICTE sustainability guidelines.',
    ],
    metrics: [
      { label: 'Model Accuracy', value: '89%+' },
      { label: 'Adoption', value: 'AICTE Guidelines' },
    ],
    tech: ['Python', 'scikit-learn', 'pandas', 'NumPy', 'Feature Engineering'],
    githubUrl: 'https://github.com/Prakharporwal120/E-waste-classification',
    architectureSteps: [
      'Raw e-waste dataset ingestion & anomaly cleaning',
      'Feature engineering & scaling with pandas / NumPy',
      'Supervised classifier training & cross-validation (scikit-learn)',
      'Sustainability categorization achieving 89%+ accuracy',
    ],
    visualType: 'ewaste',
  },
  {
    id: 'resqpulse',
    title: 'LifeLink AI (ResQPulse) — Emergency Response & Health Monitoring',
    tagline: 'Connectivity-Aware Biomechanical Fall Detection & Caregiver Escalation',
    category: 'Applied AI · IoT Telemetry · Full Stack',
    theme: 'lavender',
    featured: true,
    description:
      'Customizable emergency-response and remote health-monitoring platform pairing a sliding-window fall-detection engine with WebSocket alerts, Cellular SMS fallback, and offline event queueing.',
    highlights: [
      'Implemented biomechanical sliding-window fall detection over tri-axial acceleration & angular velocity (freefall < 0.55g, impact > 2.8g, stillness check, 20s cooldown).',
      'Built deterministic manual SOS bypass so distress signals immediately trigger emergency escalation.',
      'Engineered 3-tier connectivity-aware routing: ONLINE (WebSocket + Push), INTERNET_DOWN (SIM800L Cellular SMS fallback), and NO_NETWORK (local buffer + auto-flush).',
      'Delivered role-based portals (Admin, Caregiver, Patient) and verified all 16 core scenarios with pytest.',
    ],
    metrics: [
      { label: 'Pytest Scenarios', value: '16 Passed' },
      { label: 'Routing Modes', value: '3-Tier' },
    ],
    tech: ['FastAPI', 'React 19', 'TypeScript', 'Tailwind CSS', 'WebSockets', 'SQLAlchemy', 'Recharts'],
    githubUrl: 'https://github.com/Prakharporwal120/ResQPulse',
    architectureSteps: [
      'ESP32 / Simulator streams tri-axial accelerometer & gyroscope telemetry',
      'Sliding-window detector evaluates freefall, impact peak & stillness',
      'Connectivity router dispatches via WebSocket, SMS AT fallback, or offline queue',
      'Caregiver portal tracks acknowledgement countdown & backup escalation',
    ],
    visualType: 'resqpulse',
  },
  {
    id: 'mentormesh',
    title: 'MentorMesh AI — Explainable Career & Mentorship Platform',
    tagline: 'TF-IDF RAG Career Assistant & Semantic Opportunity Matching',
    category: 'NLP · Retrieval · Full Stack',
    theme: 'white',
    description:
      'Full-stack alumni mentorship and career-discovery platform enhanced with transparent TF-IDF/cosine RAG retrieval, explainable skill-gap scoring, and Dockerized deployment.',
    highlights: [
      'Implemented transparent TF-IDF/cosine retrieval (rag_retriever.py) over a career knowledge base with ranked source citations.',
      'Added explainable semantic profile-to-opportunity matching (semantic_matcher.py) and AI evaluation tests.',
      'Integrated Gemini & OpenAI LLM adapters with deterministic fallback and verified with 50 passing backend pytest tests.',
    ],
    metrics: [{ label: 'Backend Tests', value: '50 Passed' }],
    tech: ['React 19', 'FastAPI', 'Python', 'TF-IDF RAG', 'Gemini API', 'Docker'],
    githubUrl: 'https://github.com/Prakharporwal120/MentorMesh',
    visualType: 'mentormesh',
  },
  {
    id: 'ticketenv',
    title: 'SupportTicketEnv — OpenEnv AI Agent Evaluation Testbed',
    tagline: 'Deterministic RL/Agent Benchmark Environment for Ticket Automation',
    category: 'Agent Evaluation · FastAPI · Docker',
    theme: 'blue',
    description:
      'OpenEnv-compatible FastAPI simulation environment where AI agents learn and get graded on categorizing, prioritizing, resolving, and closing customer support tickets.',
    highlights: [
      'Designed OpenEnv endpoints (/reset, /step, /state) with Pydantic schemas and deterministic graders (0.0–1.0).',
      'Curated 25 tickets across 5 categories including edge cases (empty, typo, multi-issue, long-form).',
      'Included multi-difficulty tasks (easy, medium, hard), reward shaping table, evaluation harness, and Dockerfile.',
    ],
    tech: ['Python', 'FastAPI', 'Pydantic', 'OpenEnv', 'Docker'],
    githubUrl: 'https://github.com/Prakharporwal120/Ticket-Support-System',
    visualType: 'ticketenv',
  },
  {
    id: 'khojmitra',
    title: 'Khoj Mitra — AI-Assisted Lost & Found Platform',
    tagline: 'Smart Item Recovery with AI Matching & Verified Handover',
    category: 'Product Concept · AI Matching',
    theme: 'lavender',
    description:
      'Lost & Found platform architecture enabling users to report lost or found belongings, receive AI-powered matching suggestions, communicate securely, and verify recovery.',
    highlights: [
      'Designed workflows for reporting lost/found items with structured item attributes.',
      'Outlined AI-powered matching suggestions, secure owner-finder messaging, and optional escrow verification.',
    ],
    tech: ['AI Matching', 'Platform Architecture', 'Verification Flow'],
    githubUrl: 'https://github.com/Prakharporwal120/Khoj-Mitra',
    visualType: 'khojmitra',
  },
  {
    id: 'crudapp',
    title: 'Student CRUD Application — Modular Record Manager',
    tagline: 'Clean Create, Read, Update & Delete Architecture in React + TypeScript',
    category: 'Frontend · React · TypeScript',
    theme: 'white',
    description:
      'Responsive student record management application built with React 19, TypeScript, and Vite, demonstrating Create, Read, Update, and Delete workflows with a modular API folder architecture.',
    highlights: [
      'Implemented full Create, Read, Update, and Delete student record flows with instant UI state updates.',
      'Structured modular operation handlers across dedicated CREATE, READ, UPDATE, and DELETE folders with TypeScript interfaces.',
      'Built lightweight responsive components using React functional hooks and Vite for fast local builds.',
    ],
    metrics: [
      { label: 'Core Operations', value: '4 (CRUD)' },
      { label: 'Stack', value: 'React 19 + TS' },
    ],
    tech: ['React 19', 'TypeScript', 'Vite', 'CSS3', 'Modular API'],
    githubUrl: 'https://github.com/Prakharporwal120/CRUD_OPERATION',
    architectureSteps: [
      'User enters student name and email in the Create form',
      'Modular CREATE handler validates & appends typed student record',
      'READ view renders live student directory with instant state sync',
      'UPDATE & DELETE handlers edit or remove selected records cleanly',
    ],
    visualType: 'crudapp',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech',
    degree: 'B.Tech — Artificial Intelligence, Machine Learning & Deep Learning',
    institution: 'Teerthanker Mahaveer University',
    location: 'Moradabad, Uttar Pradesh',
    period: 'August 2023 – Present',
    focus: 'Core specialization in AI, Machine Learning, Deep Learning, NLP, Computer Vision, and full-stack software engineering.',
  },
  {
    id: 'intermediate',
    degree: 'Intermediate — Science (Class XII)',
    institution: 'Amardeep School',
    location: 'Firozabad, Uttar Pradesh',
    period: 'June 2022 – April 2023',
    focus: 'Higher secondary science curriculum building analytical and mathematical foundations.',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'codec',
    title: 'Full Stack Developer Certification',
    issuer: 'Codec Technologies Pvt. Ltd.',
    date: 'October 2025',
    type: 'Certification',
    detail:
      'Completed the 4-month AICTE & ICAC approved Full Stack Developer Intern program (21 Jun 2025 – 21 Oct 2025, Google for Education Partner).',
    certificateImage: '/certs/codec-fullstack.jpg',
    credentialMeta: 'AICTE & ICAC Approved · Jun–Oct 2025',
  },
  {
    id: 'edunet-cert',
    title: 'Artificial Intelligence & Data Analytics Certification',
    issuer: 'Edunet Foundation · AICTE · Shell India',
    date: 'July 2025',
    type: 'Certification',
    detail:
      'Completed 4-week internship on AI & Data Analytics focused on Green Skills under Skills4Future (16 Jun 2025 – 16 Jul 2025).',
    certificateImage: '/certs/edunet-aicte.jpg',
    credentialMeta: 'Student ID: STU68389d1c7f4151748540700',
  },
  {
    id: 'isp',
    title: 'Internshala Student Partner Program Certification',
    issuer: 'Internshala',
    date: 'September 2025',
    type: 'Leadership',
    detail:
      'Awarded Certificate of Appreciation for ISP 51 First Training Contest, assisting peers to upskill via Internshala.',
    certificateImage: '/certs/internshala-isp.png',
    credentialMeta: 'Issued: 23/09/2025 · ISP 51',
  },
  {
    id: 'dalle',
    title: 'AI Content Creation with DALL-E: Visual SEO Strategy',
    issuer: 'Coursera Project Network',
    date: 'July 2025',
    type: 'Certification',
    detail:
      'Completed Coursera Project Network hands-on credential on AI visual content creation with DALL-E (Jul 3, 2025).',
    certificateImage: '/certs/coursera-dalle.jpg',
    credentialMeta: 'Coursera Verified · Jul 3, 2025',
    verifyUrl: 'https://coursera.org/verify/N3SF5BQJ2PPJ',
  },
  {
    id: 'comsoc',
    title: 'ComSoc HackX 2025 Participation',
    issuer: 'Chandigarh University (via Unstop)',
    date: '2025',
    type: 'Hackathon',
    detail:
      'Participated in ComSoc HackX 2025 organised by Chandigarh University (CU), Ajitgarh, Punjab.',
    certificateImage: '/certs/comsoc-hackx.jpg',
    credentialMeta: 'Unstop Verified Participation',
  },
  {
    id: 'hackshift',
    title: 'HackShift Hackathon — E-Cell',
    issuer: 'IIIT Delhi (E-Cell)',
    date: 'October 2026',
    type: 'Hackathon',
    detail:
      'Active participation in HackShift Hackathon organized by E-Cell, Indraprastha Institute of Information Technology Delhi (18 Oct 2026).',
    certificateImage: '/certs/hackshift-iiitd.jpg',
    credentialMeta: 'E-Cell IIIT Delhi · 18 Oct 2026',
  },
  {
    id: 'idst-sports',
    title: 'IDST-2025 Inter-Departmental Sports Tournament — Volunteer',
    issuer: 'Sports Club, CCSIT · Teerthanker Mahaveer University',
    date: 'October 2025',
    type: 'Extra-Curricular',
    detail:
      'Volunteered in the Inter-Departmental Sports Tournament (IDST-2025) held 13th–15th October 2025 at CCSIT, TMU Moradabad.',
    certificateImage: '/certs/idst-sports-2025.jpg',
    credentialMeta: 'Sports Club CCSIT · 13–15 Oct 2025',
  },
  {
    id: 'sdg-cip',
    title: 'Research Paper Presenter — International Conference (SDG-CIP 2025)',
    issuer: 'TMIMT - College of Management, TMU',
    date: 'April 2025',
    type: 'Extra-Curricular',
    detail:
      'Presented research paper "Microfinance in India: A Transformative Force for Financial Inclusion" at SDG-CIP 2025 (25th–26th April 2025).',
    certificateImage: '/certs/sdg-cip-2025.jpg',
    credentialMeta: 'Research Paper Presenter · Apr 2025',
  },
  {
    id: 'ieee-day',
    title: 'IEEE Day 2025 – TechNoFest Volunteer',
    issuer: 'IEEE Student Branch CCSIT & IEEE WIE Affinity Group (TMU)',
    date: 'October 2025',
    type: 'Leadership',
    detail:
      'Volunteered in IEEE Day 2025 – TechNoFest (28th–30th October 2025) organized by IEEE Student Branch CCSIT (STB-15123) at TMU Moradabad.',
    certificateImage: '/certs/ieee-day-2025.jpg',
    credentialMeta: 'IEEE STB-15123 · 28–30 Oct 2025',
  },
  {
    id: 'ieee-smart',
    title: '14th International Conference on SMART-2025 (IEEE UP Section)',
    issuer: 'CCSIT, TMU · IEEE UP Section',
    date: 'November 2025',
    type: 'Extra-Curricular',
    detail:
      'Attended the 14th International Conference on System Modeling & Advancement in Research Trends (SMART-2025), IEEE Conference Record No. #66937.',
    certificateImage: '/certs/ieee-smart-2025.jpg',
    credentialMeta: 'IEEE #66937 · S.No. SMART025/PE/76',
  },
];

export const CLIENT_PORTFOLIOS: ClientPortfolioItem[] = [
  {
    id: 'client-prakriti',
    clientName: 'Prakriti Jain',
    clientRole: 'Software Developer & AI/ML Engineer',
    projectTitle: 'Multi-Themed 3D Engineering Portfolio',
    tagline: 'Interactive 3D Personal Brand with Studio Canvas, CAD Blueprint & Credential Vault',
    deliveryType: 'End-to-End Client Build',
    year: '2026',
    summary:
      'Designed and engineered a multi-themed 3D interactive portfolio for Prakriti Jain where every navigation chapter transforms into a bespoke visual environment — pairing React Three Fiber geometry with live interactive canvases and a verified credential vault.',
    highlights: [
      'Built an interactive Studio Canvas artboard on the hero with Portrait Scale, Halo Glow, Grid Overlay, and zoom controls.',
      'Created dedicated visual worlds: Topographic About, Editorial Poster Experience, Burnt Ember 3D Projects (with live drawable Doodlr HTML5 Canvas), and Swiss Blueprint Skills across 38 technologies.',
      'Engineered a Midnight Sapphire Credential Vault for 7 verified certificates with category filters and a keyboard-navigable lightbox, plus Print/PDF resume export.',
    ],
    tech: ['React 18', 'TypeScript', 'Three.js', 'React Three Fiber', 'Tailwind CSS', 'Framer Motion', 'Vite 6'],
    githubUrl: 'https://github.com/Prakharporwal120/Portfolio-project-Prakriti',
    liveUrl: 'https://portfolio-prakriti-nine.vercel.app',
    palettePreview: ['#0F172A', '#EA580C', '#1E3A8A', '#D97706', '#F8F5EE'],
    featuredMetrics: [
      { label: 'Dedicated Worlds', value: '7 Views' },
      { label: 'Skill Proofs', value: '38 Techs' },
      { label: 'Deployment', value: 'Live · Vercel' },
    ],
  },
  {
    id: 'client-bhuvi',
    clientName: 'Bhuvi Porwal',
    clientRole: 'Event Management & Creative Curation (AAFT, Noida)',
    projectTitle: 'Editorial Event Curation & Lookbook Portfolio',
    tagline: 'Butter-Cream & Candlelit Gold Multi-Chapter Editorial Experience',
    deliveryType: 'End-to-End Client Build',
    year: '2026',
    summary:
      'Crafted an editorial luxury-magazine personal brand and portfolio for event curator Bhuvi Porwal, blending Butter-Cream, Deep Espresso, and Rose-Copper aesthetics with hash-synced chapter navigation and interactive stage storytelling.',
    highlights: [
      'Designed a split-hero editorial cover with rotating seal, scrolling discipline marquee, and an interactive 5-slide "Five Worlds of Execution" lookbook.',
      'Built a 5-chapter Midnight Espresso & Candlelit Gold Experience archive showcasing Infinity Eventz, weddings, and Hariharan Ji’s Live Concert.',
      'Implemented an Architectural Bento Expertise grid with modal explanations, 3D-tilt credential cards, and a two-tone Contact concierge composer.',
    ],
    tech: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Framer Motion', 'Lucide Icons', 'Vite 6'],
    githubUrl: 'https://github.com/Prakharporwal120/Portfolio-Project',
    liveUrl: 'https://bhuvi-porwal-portfolio.vercel.app',
    palettePreview: ['#F7EED3', '#29231F', '#B47A5E', '#211C19', '#C9AE82'],
    featuredMetrics: [
      { label: 'Editorial Chapters', value: '6 Views' },
      { label: 'Competency Bento', value: '9 Cards' },
      { label: 'Deployment', value: 'Live · Vercel' },
    ],
  },
];
