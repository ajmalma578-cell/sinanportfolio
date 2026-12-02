export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  responsibilities: string[];
  stack: string[];
}

export interface TechCategory {
  id: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    detail: string;
  }[];
}

export interface ProjectCaseStudy {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  year: string;
  featured?: boolean;
  layoutVariant: 'portrait-large-left' | 'portrait-medium-right' | 'landscape-wide-offset';
  overview: string;
  problemStatement: string;
  objectives: string[];
  contributions: string[];
  architectureSummary: string;
  engineeringFocus: string[];
  technologies: string[];
  keyFeatures: {
    title: string;
    description: string;
  }[];
  /**
   * Optional configurable real URLs. Leave undefined if private/internal so no fabricated URLs appear.
   */
  liveUrl?: string;
  repoUrl?: string;
  availabilityNote: string;
}

export interface EducationItem {
  id: string;
  index: string;
  credential: string;
  field: string;
  institution: string;
  focus: string;
  highlights: string[];
}

export const PORTFOLIO_DATA = {
  personal: {
    fullName: 'Mohammed Sinan NA',
    monogram: 'MS',
    roleLabel: 'Software Developer / Python Engineer',
    heroHeadingLine1: 'Engineering',
    heroHeadingLine2: 'Digital Excellence.',
    heroDescription:
      'I build scalable applications, intelligent systems and meaningful digital experiences through thoughtful engineering.',
    location: 'Kerala, India',
    email: 'mhdsinanvmd@gmail.com',
    phone: '+91 80897 19497',
    linkedinUrl: 'https://www.linkedin.com/in/mohammed-sinanvmd',
    linkedinHandle: 'linkedin.com/in/mohammed-sinanvmd',
    cvFileName: 'Mohammed_Sinan_NA_CV.pdf',
  },

  about: {
    heading: 'Behind Every Great Product Is Thoughtful Engineering.',
    paragraphs: [
      'I am a Software Developer and Python Engineer dedicated to architecting reliable backend systems, structured data pipelines, and intuitive full-stack applications. My work sits at the intersection of disciplined system design and pragmatic execution—transforming complex operational requirements into clean, maintainable software.',
      'Working primarily with Python, Django, FastAPI, and PostgreSQL, I specialize in designing REST APIs, backend automation workflows, and intelligent integrations. From orchestrating high-integrity WhatsApp Business Cloud API communication flows to building AI-assisted recruitment screening microservices, I focus on clarity, security, and long-term scalability.',
    ],
    principles: [
      {
        title: 'Backend Architecture',
        detail: 'Modular Python services built with Django and FastAPI for clarity and durability.',
      },
      {
        title: 'Relational Integrity',
        detail: 'Normalized PostgreSQL schemas, strict validation layers, and clean query patterns.',
      },
      {
        title: 'API & Automation',
        detail: 'Resilient REST APIs, webhook handlers, and third-party cloud platform integrations.',
      },
      {
        title: 'Intelligent Workflows',
        detail: 'Structured NLP extraction and Gemini AI pipelines engineered for practical utility.',
      },
    ],
    currentPosition: {
      role: 'Software Developer Intern',
      company: 'Cieso Hubots Private Limited',
      period: 'January 2026 — November',
    },
  },

  experience: [
    {
      id: 'cieso-hubots',
      role: 'Software Developer Intern',
      company: 'Cieso Hubots Private Limited',
      period: 'January 2026 — November',
      location: 'Software Engineering',
      summary:
        'Contributing to production backend architecture, API integrations, and full-stack internal and client-facing web platforms using Python, Django, FastAPI, and PostgreSQL.',
      responsibilities: [
        'Architecting and developing backend modules, RESTful APIs, and scalable business workflows using Python, Django, and FastAPI.',
        'Designing relational database schemas, managing migrations, and refining data access patterns in PostgreSQL.',
        'Integrating external platforms including the WhatsApp Business Cloud API and Gemini AI to power automated messaging and intelligent evaluation workflows.',
        'Implementing strict file validation pipelines, structured metadata storage, and full CRUD management interfaces with clean separation of concerns.',
        'Collaborating closely across backend and frontend layers to ensure responsive interfaces, dependable error handling, and maintainable code quality.',
      ],
      stack: ['Python', 'Django', 'FastAPI', 'PostgreSQL', 'REST APIs', 'Gemini AI'],
    },
  ] as ExperienceItem[],

  techEcosystem: [
    {
      id: 'programming',
      title: 'Programming',
      subtitle: 'Core languages for backend logic, database querying, and interactive systems',
      items: [
        { name: 'Python', detail: 'Primary language for backend architectures, APIs & automation' },
        { name: 'SQL', detail: 'Relational querying, joins, indexing & data manipulation' },
        { name: 'JavaScript', detail: 'Asynchronous client scripting & dynamic DOM workflows' },
      ],
    },
    {
      id: 'backend',
      title: 'Backend',
      subtitle: 'Server architecture, modular web services, async APIs, and relational ORM patterns',
      items: [
        { name: 'Django', detail: 'Batteries-included Python web framework for production systems' },
        { name: 'Django REST Framework', detail: 'Structured serializers, viewsets & API authentication' },
        { name: 'Django ORM', detail: 'Relational model design, query optimization & schema migrations' },
        { name: 'FastAPI', detail: 'High-performance asynchronous Python microservices & typed schemas' },
      ],
    },
    {
      id: 'frontend',
      title: 'Frontend',
      subtitle: 'Responsive web interfaces, hypermedia-driven UI, and server templates',
      items: [
        { name: 'HTML5', detail: 'Semantic document structure & accessible markup' },
        { name: 'CSS3', detail: 'Modern layout systems, animations & responsive styling' },
        { name: 'HTMX', detail: 'Hypermedia-driven dynamic server interactions without heavy SPA overhead' },
        { name: 'Bootstrap', detail: 'Rapid responsive grid layouts & UI component scaffolding' },
        { name: 'Jinja2', detail: 'Server-side templating engine for clean dynamic HTML rendering' },
      ],
    },
    {
      id: 'database',
      title: 'Database',
      subtitle: 'Relational data modeling, transactional integrity, and structured storage',
      items: [
        { name: 'PostgreSQL', detail: 'Production-grade relational database for scalable applications' },
        { name: 'SQLite', detail: 'Lightweight self-contained relational engine for development & edge apps' },
      ],
    },
    {
      id: 'integrations',
      title: 'Integrations',
      subtitle: 'RESTful architecture, cloud messaging webhooks, and external platforms',
      items: [
        { name: 'REST APIs', detail: 'Clean resource contracts, JSON payloads & HTTP status semantics' },
        { name: 'WhatsApp Business Cloud API', detail: 'Automated template messaging, webhooks & opt-in flows' },
        { name: 'Third-Party APIs', detail: 'External service orchestration, webhook ingestion & OAuth/token flows' },
      ],
    },
    {
      id: 'tools',
      title: 'Tools',
      subtitle: 'Access control, input verification, version control, and development environment',
      items: [
        { name: 'Authentication', detail: 'Session, token & credential verification workflows' },
        { name: 'Authorization', detail: 'Role-based permissions & protected endpoint guards' },
        { name: 'File Validation', detail: 'Strict extension, MIME signature & payload size verification' },
        { name: 'Git', detail: 'Distributed version control, branching & clean commit history' },
        { name: 'Linux', detail: 'POSIX shell environments, process management & server administration' },
        { name: 'VS Code', detail: 'Configured engineering workspace, debugging & linting toolchain' },
      ],
    },
  ] as TechCategory[],

  projects: [
    {
      id: 'whatsapp-marketing-platform',
      number: '01',
      title: 'WhatsApp Marketing Platform',
      subtitle: 'Automated Business Messaging & Campaign Orchestration',
      category: 'AUTOMATION / WEB APPLICATION',
      description:
        'A campaign management platform designed to streamline customer communication through WhatsApp Business Cloud API.',
      year: '2026',
      layoutVariant: 'portrait-large-left',
      overview:
        'A full-featured messaging and campaign management platform built on top of the official WhatsApp Business Cloud API. Engineered to give teams structured control over audience segmentation, approved message templates, scheduled campaign execution, and strict opt-in / opt-out consent governance.',
      problemStatement:
        'Organizations managing outbound customer communication often rely on fragmented manual messaging or unverified scripts that lack structured template management, audience segmentation, and reliable opt-out compliance tracking.',
      objectives: [
        'Build a centralized campaign management platform directly integrated with Meta’s official WhatsApp Business Cloud API.',
        'Provide structured contact grouping and dynamic variable binding for reusable message templates.',
        'Automate inbound webhook event ingestion to synchronize delivery statuses and enforce recipient opt-out preferences.',
      ],
      contributions: [
        'Designed and implemented the Python & Django backend architecture and normalized PostgreSQL models for campaigns, contact groups, templates, and consent state.',
        'Engineered the WhatsApp Business Cloud API dispatch layer with dynamic template placeholder validation and REST webhook handlers.',
        'Built responsive HTMX-powered dashboard interfaces for real-time campaign creation, template inspection, and contact segmentation.',
      ],
      architectureSummary:
        'Designed around a modular Python and Django backend backed by PostgreSQL. Outbound dispatches flow through structured template validation and contact-group resolution before hitting Meta Graph endpoints, while inbound webhooks synchronize message states and enforce opt-out compliance automatically.',
      engineeringFocus: [
        'Structured relational models separating campaigns, contact segments, message templates, and consent state.',
        'Webhook verification and event ingestion to process inbound replies and opt-out keywords reliably.',
        'Dynamic template parameter binding ensuring every outbound payload conforms to WhatsApp Cloud API schemas.',
      ],
      technologies: [
        'PYTHON',
        'DJANGO',
        'POSTGRESQL',
        'WHATSAPP API',
        'HTMX',
      ],
      keyFeatures: [
        {
          title: 'Campaign Management',
          description:
            'End-to-end campaign creation, recipient targeting, draft review, and organized dispatch orchestration.',
        },
        {
          title: 'WhatsApp Business Cloud API',
          description:
            'Direct integration with Meta Cloud API endpoints for compliant business-initiated and session messaging.',
        },
        {
          title: 'Automated Messaging',
          description:
            'Scheduled and event-driven message delivery pipelines eliminating repetitive manual outreach.',
        },
        {
          title: 'Contact Grouping',
          description:
            'Flexible audience segmentation and contact list organization for targeted campaign broadcasts.',
        },
        {
          title: 'Template Management',
          description:
            'Centralized library for managing approved message templates with dynamic variable placeholders.',
        },
        {
          title: 'Opt-In / Opt-Out Handling',
          description:
            'Automated consent tracking that respects recipient preferences and suppresses opted-out contacts.',
        },
      ],
      availabilityNote:
        'Illustrative system preview — architectural walkthrough available on request.',
    },
    {
      id: 'document-management-system',
      number: '02',
      title: 'Document Management System',
      subtitle: 'Structured File Repository & Metadata Control Plane',
      category: 'WEB APPLICATION',
      description:
        'A secure document management application featuring file validation, metadata management and structured business workflows.',
      year: '2026',
      layoutVariant: 'portrait-medium-right',
      overview:
        'A clean, security-conscious document management platform designed for uploading, validating, organizing, and maintaining organizational files. Built to replace scattered folder workflows with reliable file verification, searchable metadata records, and responsive CRUD interfaces.',
      problemStatement:
        'Unstructured document storage leads to inconsistent file naming, missing metadata context, and security risks from unvalidated file uploads across business workflows.',
      objectives: [
        'Enforce strict server-side file validation across extensions, MIME signatures, and file size boundaries.',
        'Decouple physical document storage from searchable relational metadata in PostgreSQL.',
        'Deliver a fast, intuitive interface for folder organization, metadata editing, and full CRUD lifecycle control.',
      ],
      contributions: [
        'Architected the multi-stage server-side file validation pipeline in Python and Django to verify uploads prior to storage persistence.',
        'Modeled the PostgreSQL relational schema for document records, categories, ownership metadata, and audit status.',
        'Developed dynamic HTMX and Bootstrap management views for seamless document inspection, filtering, and CRUD workflows.',
      ],
      architectureSummary:
        'Built with a layered backend validation pipeline that inspects file extensions, MIME types, and size boundaries prior to persisting artifacts. Document storage is decoupled from relational metadata tables in PostgreSQL, enabling fast filtering, clean auditing, and smooth full-CRUD lifecycle operations.',
      engineeringFocus: [
        'Server-side file verification rejecting malformed extensions, disallowed MIME types, and oversized uploads.',
        'Normalized metadata architecture supporting categorization, ownership attributes, and rapid filtering.',
        'Clean CRUD workflows paired with responsive dynamic interfaces for frictionless file administration.',
      ],
      technologies: [
        'PYTHON',
        'DJANGO',
        'POSTGRESQL',
        'HTMX',
        'BOOTSTRAP',
      ],
      keyFeatures: [
        {
          title: 'Secure File Validation',
          description:
            'Strict server-side verification of file formats, content types, and upload constraints before persistence.',
        },
        {
          title: 'Document Storage',
          description:
            'Organized storage architecture pairing deterministic file paths with reliable retrieval workflows.',
        },
        {
          title: 'Metadata Management',
          description:
            'Structured tagging, classification, and descriptive attribute management for every stored record.',
        },
        {
          title: 'CRUD Workflows',
          description:
            'Complete create, inspect, update, and controlled archival/deletion flows with clear state feedback.',
        },
        {
          title: 'Dynamic Interfaces',
          description:
            'Responsive client views enabling live filtering, preview inspection, and intuitive record updates.',
        },
      ],
      availabilityNote:
        'Illustrative system preview — live engineering walkthrough available on request.',
    },
    {
      id: 'ats-screening-evaluation-system',
      number: '03',
      title: 'ATS CV Screening & Evaluation System',
      subtitle: 'AI-Driven Resume Intelligence & FastAPI Microservice Architecture',
      category: 'AI / AUTOMATION / BACKEND',
      description:
        'An intelligent recruitment screening platform that analyzes multiple resumes against configurable job requirements using NLP and AI-powered evaluation.',
      year: '2026',
      featured: true,
      layoutVariant: 'landscape-wide-offset',
      overview:
        'An intelligent Applicant Tracking & Candidate Evaluation platform engineered to parse unstructured resumes, extract verified technical competencies via NLP, align candidates against job specifications, and synthesize transparent evaluation reports powered by Gemini AI and FastAPI microservices.',
      problemStatement:
        'Screening high volumes of unstructured resumes against complex technical job descriptions manually is slow and prone to keyword-matching blind spots that miss genuine engineering competency.',
      objectives: [
        'Automate multi-resume ingestion, text normalization, and structured NLP entity extraction.',
        'Compare candidate skill profiles against configurable job requirements with transparent rubric criteria.',
        'Integrate Gemini AI over decoupled FastAPI microservices to produce structured, deterministic evaluation summaries.',
      ],
      contributions: [
        'Designed the decoupled Python architecture combining Django workflow management with asynchronous FastAPI evaluation microservices.',
        'Built the NLP resume parsing and skill-matching pipeline to extract technical competencies, experience timelines, and domain alignment.',
        'Integrated Gemini AI using strict JSON schema contracts to generate consistent candidate evaluation breakdowns persisted in PostgreSQL.',
      ],
      architectureSummary:
        'Architected as decoupled FastAPI microservices paired with Django and PostgreSQL, handling document ingestion, NLP entity extraction, skills matching, and Gemini AI rubric synthesis independently. Structured JSON schemas enforce deterministic output contracts from the LLM layer for recruiter review.',
      engineeringFocus: [
        'Decoupled FastAPI microservice boundaries separating resume parsing, NLP extraction, and Gemini AI evaluation.',
        'Structured prompt and schema design translating unstructured CVs into transparent skill-match matrices and rubric scores.',
        'Composable candidate scoring model weighing required skills, domain relevance, and experience alignment without black-box opacity.',
      ],
      technologies: [
        'PYTHON',
        'DJANGO',
        'FASTAPI',
        'POSTGRESQL',
        'NLP',
        'GEMINI AI',
      ],
      keyFeatures: [
        {
          title: 'Resume Analysis',
          description:
            'Automated ingestion and structural parsing of multi-format candidate resumes into normalized profiles.',
        },
        {
          title: 'Candidate Evaluation',
          description:
            'Consistent, rubric-aligned candidate summaries highlighting strengths, gaps, and role readiness.',
        },
        {
          title: 'Skills Matching',
          description:
            'Granular alignment between job description requirements and verified competencies found in the resume.',
        },
        {
          title: 'NLP Extraction',
          description:
            'Structured extraction of skills, roles, timelines, tools, and educational credentials from freeform text.',
        },
        {
          title: 'Candidate Scoring',
          description:
            'Transparent multi-criteria scoring breakdown enabling recruiters to compare applicants objectively.',
        },
        {
          title: 'Gemini AI Integration',
          description:
            'Context-aware semantic evaluation and reasoning powered by Gemini models via structured schemas.',
        },
        {
          title: 'FastAPI Microservices',
          description:
            'Asynchronous, independently maintainable Python services delivering clean API contracts across the pipeline.',
        },
      ],
      availabilityNote:
        'Flagship engineering showcase (illustrative interface preview) — architecture walkthrough available on request.',
    },
  ] as ProjectCaseStudy[],

  education: [
    {
      id: 'bsc-cs',
      index: '01',
      credential: '2025',
      field: 'B.Sc. Computer Science',
      institution: 'ICA College, Thozhiyoor (University of Calicut)',
      focus: 'Computer Science Foundations & Software Engineering',
      highlights: [
        'Data Structures & Algorithms',
        'Database Management Systems',
        'Operating Systems & Networks',
        'Object-Oriented Software Design',
      ],
    },
    {
      id: 'python-fullstack',
      index: '02',
      credential: '2025',
      field: 'Python Full Stack Development Certification',
      institution: 'QSpiders Institute, Bengaluru',
      focus: 'Production Web Applications & Backend Architecture',
      highlights: [
        'Python & Django Web Architecture',
        'PostgreSQL & Relational Design',
        'RESTful API Development',
        'Modern Frontend Integration',
      ],
    },
  ] as EducationItem[],
};
