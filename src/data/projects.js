// The site arranges itself from two switches on each project:
//   inProgress: true    featured at the top and named under "Currently building"
//   hackathonWin: true  featured after the projects in progress
// Set inProgress to false when a project is finished and it joins the regular list.
export const PROJECTS = [
  {
    id: "memory-engine",
    title: "Memory Engine",
    subtitle: "Local-first AI journal",
    categories: ["Local & Edge AI", "AI Privacy & Security", "Generative AI"],
    inProgress: true,
    shortDesc: "Record a voice note or write a journal entry, then find it later by meaning. You decide which facts the app remembers, and everything stays encrypted on your own computer.",
    fullDesc: "Memory Engine builds a personal archive from daily conversations and writing. It suggests facts for review and keeps a history of changes so you can correct what it remembers.",
    tech: ["Python", "FastAPI", "SQLCipher", "faster-whisper", "Ollama", "Tauri", "TypeScript"],
    githubUrl: "https://github.com/SalahHassani/memory-engine",
    liveUrl: null,
    architecture: [
      "Transcribe voice notes locally and use sentence embeddings to retrieve related entries.",
      "Encrypt journal data and media on the device.",
      "Review suggested memories before adding them to the personal archive."
    ],
    metrics: "Local transcription • Encrypted storage"
  },
  {
    id: "costramesh",
    title: "CostraMesh",
    subtitle: "Open-source workspace for people and AI agents",
    categories: ["Generative AI", "Full-Stack & AI", "Developer Tools"],
    inProgress: true,
    shortDesc: "Plan, do and review work with AI agents in one shared sandbox. You set the objective and split it into tasks, agents work on them in parallel, and you accept or reject each result.",
    fullDesc: "CostraMesh gives each mission its own protected sandbox. Agents share evidence with its sources, message each other and submit results, while people approve tools and make the final decisions. It currently runs as a local preview and is not ready for production.",
    tech: ["Python", "FastAPI", "PostgreSQL", "JavaScript", "Docker", "MCP"],
    githubUrl: "https://github.com/SalahHassani/costramesh",
    liveUrl: null,
    architecture: [
      "Give each agent its own instructions, permissions and model, and run independent tasks in parallel.",
      "Ask for approval before a tool changes something, and keep a receipt for every call.",
      "Store missions, tasks and runs in PostgreSQL so work continues after a restart."
    ],
    metrics: "Local preview • Apache 2.0"
  },
  {
    id: "flowlet",
    title: "Flowlet",
    subtitle: "QuantSingularity · Embedded finance platform",
    categories: ["Full-Stack & Web", "Backend & Data"],
    inProgress: true,
    shortDesc: "I am rebuilding this embedded finance platform around a double-entry ledger, with payments, fraud decisions, compliance cases and an operator console. It runs on sandbox payments, not real money.",
    fullDesc: "At QuantSingularity, I am rebuilding Flowlet so that every balance comes from immutable ledger postings. The work covers the payment lifecycle, reconciliation, workflows, signed webhooks and a 13-screen operator console. It is on my branch and not merged yet. Compliance screening is simulated.",
    tech: ["Python", "Flask", "SQLAlchemy", "PostgreSQL", "React", "TypeScript"],
    githubUrl: "https://github.com/QuantSingularity/Flowlet/tree/shassani",
    liveUrl: null,
    architecture: [
      "Post every payment, refund and reversal to a double-entry ledger, so every balance can be traced back to its entries.",
      "Protect payments against duplicate requests and reconcile them with signed provider webhooks.",
      "Built a responsive operator console with role-based access."
    ],
    metrics: "Sandbox payments • Not merged yet"
  },
  {
    id: "skyvision",
    title: "SkyVision",
    subtitle: "Winning Project · TU Berlin ML Hackathon | Cloud-Type Classification with PyTorch, timm & scikit-learn",
    categories: ["Computer Vision", "AI & Deep Learning", "Data Science & Analytics"],
    hackathon: true,
    hackathonWin: true,
    inProgress: false,
    shortDesc: "Winning project of the TU Berlin Machine Learning Hackathon: a computer vision system that classifies 7 cloud types from 180° fisheye sky images, built in one day. It reached the top-5 final with 3rd place on the hidden test set and won after the final pitch.",
    fullDesc: "Team project that won the TU Berlin Machine Learning Hackathon (Dec 2026). Classifies all-sky camera images into 7 cloud classes, scored by Macro-F1 on a heavily imbalanced dataset (1,733 images) whose test images came from unseen days. I built the frozen-backbone pipeline (CLIP, DINOv2, SigLIP + logistic regression), the grouped cross-validation, the data exploration and the explainability tools. The team's final model averaged fine-tuned ConvNeXt and DINOv2 models with a frozen DINOv2 classifier, scoring 95.60% Macro-F1 on the validation set and 93.8% on the hidden test set (3rd place on the leaderboard), and our pitch won 1st place overall.",
    tech: ["Python", "PyTorch", "timm", "scikit-learn", "NumPy", "pandas", "Matplotlib", "Google Colab", "Git"],
    githubUrl: "https://github.com/SalahHassani/SkyVision",
    liveUrl: null,
    architecture: [
      "Built a feature-extraction pipeline on frozen pretrained vision models (CLIP ViT-B, DINOv2 ViT-B/L, SigLIP SO400M) at up to 448 px from full-resolution fisheye images, with logistic-regression classifiers",
      "Exploited rotation invariance of the sky: trained and predicted on 8 rotated or mirrored views per image (test-time augmentation), improving Macro-F1 by about 2.6 points",
      "Designed leakage-safe evaluation with near-duplicate grouping and stratified grouped 5-fold cross-validation over all 1,381 labelled images, instead of tuning to a noisy 175-image validation leaderboard",
      "Benchmarked physics features, a ResNet-18 trained from scratch (0.62), fine-tuned CNNs and frozen transformers (0.92+), and tested self-training on unlabelled images from the unseen days",
      "Added explainability with occlusion maps, out-of-fold confusion analysis and a gallery of the model's most confident mistakes, and logged every experiment and model to Google Drive"
    ],
    metrics: "🏆 1ST PLACE OUT OF 25 TEAMS (100+ PARTICIPANTS) • 93.8% MACRO-F1 (TEST)",
  },
  {
    id: "alphamind",
    title: "AlphaMind",
    subtitle: "QuantSingularity · Quantitative research and paper trading",
    categories: ["Data Science & Analytics", "Full-Stack & AI", "Backend & Data"],
    inProgress: false,
    shortDesc: "Test trading strategies with delayed market data and track simulated trades in a personal account.",
    fullDesc: "At QuantSingularity, I work on AlphaMind’s market data, account access and paper trading. Researchers can compare backtest results and see where a metric could not be calculated.",
    tech: ["Python", "FastAPI", "React", "React Native", "PyTorch"],
    githubUrl: "https://github.com/QuantSingularity/AlphaMind",
    liveUrl: null,
    architecture: [
      "Connected the platform to delayed market data.",
      "Added sign-in and separate paper trading accounts for each user.",
      "Display unavailable backtest figures as N/A."
    ],
    metrics: "Delayed market data • Simulated trades"
  },
  {
    id: "human-ai-decision-platform",
    title: "Human-AI Decision Experiment Platform",
    subtitle: "Full-Stack Experiment Platform | Real-Time WebSockets & PostgreSQL",
    categories: ["Full-Stack & AI", "Full-Stack & Web", "Backend & Data"],
    inProgress: false,
    shortDesc: "Interactive multi-round experiment platform for studying human and AI group decision-making, featuring real-time WebSocket discussions, voting phases, and persistent session tracking.",
    fullDesc: "End-to-end full-stack research platform built with FastAPI, React/Vite, and PostgreSQL to run structured multi-round human-AI group decision experiments. Supports live real-time discussion and voting phases, dynamic HTTP/HTTPS and WS/WSS protocol routing, and persistent session/round state tracking.",
    tech: ["Python", "FastAPI", "SQLAlchemy", "React", "Vite", "PostgreSQL", "WebSockets", "Render"],
    githubUrl: "https://github.com/SalahHassani/human-ai-decision-platform",
    liveUrl: "https://human-ai-decision-platform.onrender.com/",
    architecture: [
      "Engineered an asynchronous FastAPI backend with SQLAlchemy and asyncpg backed by PostgreSQL on Render",
      "Implemented real-time WebSocket communication and live state synchronization across multi-round discussion and voting phases",
      "Built a React/Vite frontend with protocol-aware HTTP/HTTPS and WS/WSS connection handling",
      "Deployed as a multi-service cloud stack with automated Blueprint configuration and live public access"
    ],
    metrics: "LIVE DEPLOYMENT • FastAPI + WebSockets + PostgreSQL"
  },
  {
    id: "human-ai-interaction-lab",
    title: "Human AI Interaction Lab",
    subtitle: "Full-Stack Web Application | Interactive AI Interface",
    categories: ["Frontend & Web", "Full-Stack & AI"],
    inProgress: false,
    shortDesc: "Advanced web application exploring human-AI interaction dynamics, featuring modern UI components and responsive workflows.",
    fullDesc: "An immersive frontend and full-stack web application designed to study and demonstrate human-AI interaction workflows. Built with modern web technologies, responsive layouts, and seamless client-server communication.",
    tech: ["TypeScript", "React", "Vercel", "Tailwind CSS"],
    githubUrl: "https://github.com/SalahHassani/human-ai-interaction-lab",
    liveUrl: "https://human-ai-interaction-lab-frontend.vercel.app/",
    architecture: [
      "Developed responsive user interfaces optimized for interactive AI agent communication and data inspection",
      "Deployed production-ready frontend on Vercel with high performance and smooth transitions",
      "Integrated robust state management for handling real-time user inputs and AI response feedback"
    ],
    metrics: "LIVE DEPLOYMENT • Interactive AI Lab"
  },
  {
    id: "ai-coding-tutorial",
    title: "AI Coding Tutorial Platform",
    subtitle: "Interactive AI Education & Developer Platform",
    categories: ["Generative AI", "Full-Stack & AI"],
    inProgress: false,
    shortDesc: "An interactive AI-powered coding tutorial and learning platform designed to make programming concepts accessible through guided explanations, structured lessons, and intelligent code assistance.",
    fullDesc: "Programming education project combining modern full-stack engineering with Large Language Models. Built to bridge the gap between static coding documentation and personalized 1-on-1 mentorship—allowing learners to follow structured modules, ask contextual questions on code snippets, and receive instant step-by-step guidance.",
    tech: ["React", "TypeScript", "Python", "FastAPI", "Gemini", "LangChain"],
    githubUrl: null,
    liveUrl: null,
    architecture: [
      "Designed an interactive, structured tutorial interface in React & TypeScript for step-by-step programming lessons",
      "Engineered an asynchronous FastAPI backend integrating LangChain and the Google Gemini API for context-aware code tutoring",
      "Built intelligent code explanation, guided hint progression, and real-time concept breakdown workflows",
      "Focused on clean modular API design, responsive UX, and extensible curriculum authoring"
    ],
    metrics: "AI-Powered Coding Education"
  },
  {
    id: "cardiac-segmentation",
    title: "Transformer-Based Cardiac Image Segmentation",
    subtitle: "Deep Learning | Medical Image Analysis",
    categories: ["AI & Deep Learning", "Computer Vision"],
    inProgress: false,
    shortDesc: "Investigated modern Transformer-based deep learning architectures for automated anatomical structure segmentation on cardiac catheterization image datasets.",
    fullDesc: "Evaluated Vision Transformer and hybrid encoder-decoder architectures on complex cardiac catheterization imagery to accurately delineate critical anatomical structures under clinical imaging noise.",
    tech: ["Python", "PyTorch", "Computer Vision", "Deep Learning"],
    githubUrl: null,
    liveUrl: null,
    architecture: [
      "Preprocessed and augmented cardiac catheterization image datasets for robust anatomical boundary learning",
      "Implemented and benchmarked Transformer-based segmentation networks in PyTorch",
      "Evaluated mask accuracy quantitatively using Dice Similarity Coefficient (DSC), Intersection over Union (IoU), and Hausdorff Distance",
      "Analyzed boundary precision and spatial consistency across varying contrast conditions"
    ],
    metrics: "Dice, IoU & Hausdorff Metrics"
  },
  {
    id: "comic-generation",
    title: "Web-Based Automated Comic Generation",
    subtitle: "Bachelor's Thesis at ELTE | Generative AI | Stable Diffusion",
    categories: ["Generative AI", "Full-Stack & AI", "Computer Vision"],
    inProgress: false,
    shortDesc: "End-to-end generative AI web application utilizing Stable Diffusion v1.5 and FastAPI to transform narrative prompts into structured, exportable comic strips.",
    fullDesc: "Full-stack generative visual storytelling platform built around Stable Diffusion v1.5 and a secure FastAPI + PostgreSQL backend. Enables users to generate consistent panels, manage creative history, and compile finished comic layouts into downloadable PDFs.",
    tech: ["Python", "Stable Diffusion v1.5", "FastAPI", "PostgreSQL"],
    githubUrl: "https://github.com/SalahHassani/THESIS_PROJECT",
    liveUrl: null,
    architecture: [
      "Integrated Stable Diffusion v1.5 text-to-image inference pipeline for stylized comic panel synthesis",
      "Engineered asynchronous FastAPI REST endpoints backed by PostgreSQL persistence",
      "Implemented user authentication, Role-Based Access Control (RBAC), and per-user generation history",
      "Built automated multi-panel layout composition and one-click PDF export functionality"
    ],
    metrics: "B.Sc. Thesis • Stable Diffusion v1.5"
  },
  {
    id: "ai-coding-mentor",
    title: "AI Coding Mentor",
    subtitle: "Full-Stack Generative AI Application",
    categories: ["Generative AI", "Full-Stack & AI", "Developer Tools"],
    inProgress: false,
    shortDesc: "Intelligent programming education and code-review assistant powered by FastAPI, LangChain, Pydantic, and the Google Gemini API.",
    fullDesc: "Designed a modular generative AI application tailored for interactive programming mentorship, debugging explanations, and structured learning feedback by connecting Large Language Models directly into software engineering workflows.",
    tech: ["Python", "FastAPI", "LangChain", "Google Gemini API", "Pydantic"],
    githubUrl: null,
    liveUrl: null,
    architecture: [
      "Orchestrated prompt chains and conversational context using LangChain and Google Gemini API",
      "Enforced strict request/response schemas and type safety with Pydantic v2 models",
      "Structured clean FastAPI service layers with environment-based secret management",
      "Designed extensible API endpoints for code explanation, hint generation, and bug diagnosis"
    ],
    metrics: "LangChain + Gemini • Strict Pydantic Schemas"
  },
  {
    id: "diffusion-from-scratch",
    title: "Diffusion Model Implementation",
    subtitle: "Generative AI | Deep Learning",
    categories: ["Generative AI", "AI & Deep Learning", "Computer Vision"],
    inProgress: false,
    shortDesc: "From-scratch PyTorch and NumPy implementation exploring forward noise schedules, reverse denoising dynamics, and probabilistic image generation.",
    fullDesc: "Research-focused implementation built to deeply understand the mathematical and computational mechanics of Denoising Diffusion Probabilistic Models (DDPMs), noise scheduling, and neural reverse-process sampling.",
    tech: ["Python", "PyTorch", "NumPy"],
    githubUrl: null,
    liveUrl: null,
    architecture: [
      "Implemented forward Gaussian noise corruption schedules across discrete timesteps",
      "Built neural denoising U-Net training loops and loss objectives in PyTorch",
      "Analysed the mathematical relationship between score matching, denoising, and sample fidelity"
    ],
    metrics: "PyTorch & NumPy • Generative Modelling"
  },
  {
    id: "house-price-prediction",
    title: "House Price Prediction",
    subtitle: "Machine Learning | Regression",
    categories: ["Data Science & Analytics", "AI & Deep Learning"],
    inProgress: false,
    shortDesc: "End-to-end tabular machine learning regression workflow on Kaggle housing data featuring exploratory analysis, feature engineering, and model evaluation.",
    fullDesc: "Structured predictive modelling pipeline tackling real-world residential property valuation using statistical preprocessing, correlation analysis, and regularized regression estimators.",
    tech: ["Python", "NumPy", "Pandas", "Matplotlib", "Scikit-learn"],
    githubUrl: null,
    liveUrl: null,
    architecture: [
      "Conducted comprehensive Exploratory Data Analysis (EDA) and missing-value imputation in Pandas",
      "Engineered numerical and categorical features with Scikit-learn preprocessing pipelines",
      "Benchmarked regression models using cross-validated RMSE and R² metrics"
    ],
    metrics: "Kaggle ML • Scikit-learn Regression"
  },
  {
    id: "delta-loading-etl",
    title: "Data Engineering & Delta Loading Pipeline",
    subtitle: "ETL | Data Processing | Database Systems",
    categories: ["Backend & Data", "Data Science & Analytics"],
    inProgress: false,
    shortDesc: "Incremental ETL and delta-loading data pipeline developed for an AUMOVIO technical assignment using Python, SQLite, CSV datasets, and SQL.",
    fullDesc: "Engineered a reliable incremental data ingestion workflow capable of detecting new, modified, and unchanged records between CSV snapshots and updating relational SQLite tables without full reloads.",
    tech: ["Python", "SQLite", "CSV", "SQL"],
    githubUrl: null,
    liveUrl: null,
    architecture: [
      "Inspected, validated, and normalized raw CSV batch datasets",
      "Implemented deterministic change-data-capture (delta loading) logic against SQLite",
      "Optimized transactional SQL upsert/update operations for incremental pipeline reliability"
    ],
    metrics: "AUMOVIO Assignment • Incremental SQLite ETL"
  },
  {
    id: "pygame-projects",
    title: "Pygame Development Projects (The Mapmaker & SafariPark)",
    subtitle: "Software Development | Game Development",
    categories: ["Software Dev"],
    inProgress: false,
    shortDesc: "Interactive 2D simulation and strategy games built in Python and Pygame, applying object-oriented architecture, state machines, and custom rendering loops.",
    fullDesc: "Designed and implemented two complete interactive desktop applications—The Mapmaker and SafariPark—focusing on clean OOP entity hierarchies, event-driven input handling, and simulation state management.",
    tech: ["Python", "Pygame", "OOP"],
    githubUrl: null,
    liveUrl: null,
    architecture: [
      "Structured modular object-oriented entity, map, and simulation controller classes",
      "Implemented real-time game loops, collision/tile logic, and interactive UI overlays",
      "Applied clean software engineering practices for maintainable interactive applications"
    ],
    metrics: "2 Complete Games • OOP & State Architecture"
  },
  {
    id: "atlantic-budapest",
    title: "Atlantic Budapest",
    subtitle: "Business Administration & Courier Onboarding Platform | React, Vite & Tailwind CSS",
    categories: ["Frontend & Web"],
    inProgress: false,
    shortDesc: "Responsive multi-page corporate web application for a Budapest business administration and courier onboarding consultancy covering Hungarian GTR registration, Wolt/foodora onboarding, HUF pricing packages, and validated enquiries.",
    fullDesc: "Multi-page corporate web application built with React 19, Vite, and Tailwind CSS v4 (using HashRouter for static GitHub Pages hosting) for Atlantic Budapest. Streamlines Hungarian sole proprietorship (GTR) registration guidance, Wolt and foodora courier onboarding assistance, itemized HUF service packages, and client enquiry forms validated with React Hook Form and Zod.",
    tech: ["React", "Vite", "Tailwind CSS", "React Router", "React Hook Form", "Zod", "Lucide React", "GitHub Pages"],
    githubUrl: "https://github.com/SalahHassani/atlantic-budapest",
    liveUrl: "https://salahhassani.github.io/atlantic-budapest/",
    architecture: [
      "Structured multi-page navigation with React Router (HashRouter) for reliable static routing on GitHub Pages",
      "Built itemized HUF pricing tiers and service package details covering GTR registration, Wolt/foodora courier onboarding, and ongoing administration",
      "Implemented client contact and package enquiry workflows using React Hook Form with Zod schema validation",
      "Styled responsive pages and interactive package detail modals using Tailwind CSS v4 and Lucide icons"
    ],
    metrics: "LIVE DEPLOYMENT • HUF Packages & Zod Validation"
  },
  {
    id: "schengen-routes",
    title: "SchengeN Routes",
    subtitle: "European Mobility & Visa Advisory Web Platform | Next.js, TypeScript & PostgreSQL",
    categories: ["Full-Stack & Web", "Backend & Data"],
    inProgress: false,
    shortDesc: "Full-stack European visa and mobility advisory platform featuring structured Schengen entry and residency guidance alongside an end-to-end validated client enquiry pipeline.",
    fullDesc: "Full-stack web application built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS v4, backed by PostgreSQL and Prisma ORM v7 on Vercel. Guides remote workers, students, and relocating professionals through Schengen travel and European residency pathways while managing client consultations through an automated enquiry lifecycle.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma ORM", "Docker", "Vercel"],
    githubUrl: "https://github.com/SalahHassani/schengen-routes",
    liveUrl: "https://schengen-routes.vercel.app",
    architecture: [
      "Architected a full-stack Next.js 16 App Router platform with TypeScript and Tailwind CSS v4 for mobile-first visa and relocation guidance",
      "Built validated client- and server-side enquiry intake endpoints (/api/enquiries) with privacy acknowledgement checks and automated SNR reference ID generation",
      "Designed relational PostgreSQL schemas via Prisma ORM v7 (@prisma/adapter-pg) supporting enquiry lifecycle states (NEW, IN_PROGRESS, RESPONDED, CLOSED, SPAM) and indexed triage",
      "Configured Docker for local PostgreSQL development and automated CI/CD production deployment on Vercel"
    ],
    metrics: "LIVE DEPLOYMENT • Automated SNR Enquiry Tracking"
  },
  {
    id: "privacy-avatar",
    title: "Privacy Avatar",
    subtitle: "Local-First AI Privacy Layer | Rust, Tauri & AMD Lemonade · Local Hack for Local AI (Copernicus Berlin × AMD)",
    categories: ["AI Privacy & Security", "Local & Edge AI", "Generative AI", "Full-Stack & AI"],
    hackathon: true,
    inProgress: false,
    shortDesc: "Desktop app that lets you use AI on sensitive documents without exposing your data: personal details are swapped for placeholders on your own machine, a local model answers or picks the minimum to share, and real values are restored only on your laptop.",
    fullDesc: "Built in a 6-hour team hackathon (Local Hack for Local AI, Copernicus Berlin × AMD) on AMD's Lemonade local model runtime. Privacy Avatar detects personal data in documents such as German official letters (names, addresses, IBANs, phone numbers, case numbers) while keeping the facts that matter (amounts, deadlines, legal references). It replaces each value with a consistent placeholder and lets the user review every item. A local LLM answers on-device by default; only if the user chooses, the minimum relevant sentences go to a cloud model after a leak check, and the real values are restored in the reply locally. The idea: the AI meets your stand-in, not you.",
    tech: ["Rust", "Tauri", "AMD Lemonade", "Local LLMs", "Regex + checksum validation", "OpenAI-compatible API"],
    githubUrl: null,
    liveUrl: null,
    architecture: [
      "Designed a local-first privacy pipeline: detect → pseudonymise → review → local answer or minimal send → leak check → restore",
      "Built a dependency-free Rust core crate for PII detection (regex with IBAN and checksum validation), consistent placeholder mapping, sentence splitting, leak checking and restoration, covered by 30 unit tests",
      "Used a local LLM via AMD Lemonade's OpenAI-compatible API both to answer fully on-device and to choose the minimum set of sentences worth sending to a cloud model",
      "Added a mandatory human review gate and a pre-send leak check that blocks any outgoing text still containing an original value",
      "Built an evaluation set of fake labelled German letters to measure leaks and recall per data type"
    ],
    metrics: "6-HOUR HACKATHON BUILD • 100% LOCAL BY DEFAULT"
  }
];

// Finished projects to keep on the CV. Featured projects are added automatically.
export const CV_PROJECT_IDS = [
  "memory-engine",
  "costramesh",
  "flowlet",
  "alphamind",
  "skyvision",
  "comic-generation",
  "human-ai-decision-platform",
  "privacy-avatar"
];

export const PROJECT_FILTERS = [
  "All",
  "Featured",
  "In Progress",
  "Hackathons",
  "Hackathon Wins",
  "Generative AI",
  "AI & Deep Learning",
  "Computer Vision",
  "Local & Edge AI",
  "AI Privacy & Security",
  "Data Science & Analytics",
  "Full-Stack & AI",
  "Full-Stack & Web",
  "Frontend & Web",
  "Backend & Data",
  "Software Dev",
  "Developer Tools"
];

