import { FaLaptopCode, FaCloud, FaBrain, FaDatabase } from 'react-icons/fa';
import { IconType } from 'react-icons';

export interface Competency {
  icon: IconType;
  iconColor: string;
  title: string;
  description: string;
  skills: string[];
  paragraphs: string[];
}

export const competencies: Competency[] = [
  {
    icon: FaBrain,
    iconColor: 'text-purple-500',
    title: 'AI Engineering',
    description:
      'Production multi-agent systems, evaluation, observability, and autonomous coding-agent workflows.',
    skills: [
      'Multi-Agent Systems',
      'LLM Evaluation',
      'OpenCode',
      'Langfuse',
      'OpenTelemetry',
      'Google ADK',
      'Vercel AI SDK',
      'Structured Tool Calling',
    ],
    paragraphs: [
      'At DaVita I design the core orchestrator for the AI assistant for nephrologists. Clinical queries route to specialized domain agents based on intent, context, and downstream execution requirements. Structured schemas, controlled tool calling, prompt and context engineering, and callback-driven fallbacks cut error-detection turnaround from hours to minutes. PostgreSQL session history supports continuity, auditability, and compliance. A Streamlit evaluation dashboard with LLM-as-judge scoring and human-in-the-loop validation cut evaluation feedback cycles by 90%+. Agent-level latency, token, and execution metrics cut multi-agent workflow latency by 60%. Load testing scaled AI API reliability to 300+ concurrent users. Prototypes run on Google ADK and GCP Agent Engine. The Protocols initiative is in development for an upcoming release.',
      'At 85SIXTY I built a production AI analytics chatbot with Next.js, React, the Vercel AI SDK, and BigQuery, on a planner-analyzer-summarizer multi-agent architecture. Langfuse and OpenTelemetry cover prompt versioning, tracing, and evaluation.',
      'At Trikona I built a 24/7 unattended development workflow for Playfield with OpenCode, Linear, isolated Git worktrees, and a human approval gate before merge. I also operate a remote coding-agent environment on an Ubuntu VPS with Docker, systemd, Cursor workers, and OpenCode remote workers. I am leading Placement Season and building a multi-agent AI Career Advisor that evaluates profiles, jobs, and courses against a unified skill-competency model.',
      'SREAI applies related retrieval and automation work to site reliability: Bedrock embeddings make a medium-sized repository searchable in under 3 minutes, and an SQS and Lambda log pipeline returns a root-cause report in under 60 seconds with zero silent drops.',
    ],
  },
  {
    icon: FaLaptopCode,
    iconColor: 'text-pink-500',
    title: 'Full-Stack Development',
    description:
      'Product engineering across React, 3D web, and API services, kept secondary to the AI systems work.',
    skills: [
      'React',
      'Next.js',
      'React Three Fiber',
      'TypeScript',
      'Python',
      'Vite',
      'Hono',
      'Zod',
    ],
    paragraphs: [
      'Playfield is a 3D construction sim built with Vite, React 19, React Three Fiber, Cloudflare Workers/Hono, D1/Drizzle, and Zod. Native BIM-aligned 3D authoring and persistence sit on a 22-table D1/Drizzle schema with revision-CAS writes, covered by 433 unit tests and 29/29 Playwright E2E tests.',
      'On the Trikona talent platform I built core professional identity, profile, resume, credential, and role-based onboarding systems for a construction talent ecosystem designed for 5K+ users, plus bridge APIs that synchronize products, memberships, job permissions, learning access, and platform entitlements.',
      'At 85SIXTY the analytics chatbot is a full-stack product: Next.js and React on the client, tool-based retrieval against BigQuery, and streaming responses. At Truemates I built Apple and Google subscription webhooks with official verification libraries. At FlairX I scaled interview capacity from 8 to 40+ concurrent sessions with multi-host scheduling workflows.',
    ],
  },
  {
    icon: FaCloud,
    iconColor: 'text-blue-500',
    title: 'Cloud & DevOps',
    description:
      'Cloud Run, Cloudflare, Docker, and CI/CD used to ship production systems and run coding-agent workers.',
    skills: [
      'Docker',
      'Cloudflare Workers',
      'Cloud Run',
      'GitHub Actions',
      'Terraform',
      'systemd',
      'Playwright',
    ],
    paragraphs: [
      'At Trikona I built and operated a remote automated coding-agent environment on an Ubuntu VPS using Docker, isolated Git worktrees, systemd, and Cursor and OpenCode remote workers. I also containerized a WordPress multisite stack across PHP-FPM, Nginx, MariaDB, Redis, and WP-CLI, with GitHub Actions publishing immutable production images to GHCR, cutting full production restoration time by about 80%.',
      'At DaVita I authored Terraform IaC for cloud deployment of the Protocols initiative, and resolved IAM, deployment, and API-integration blockers for Alpha delivery with frontend, BFF, DevOps, and product teams. Load testing scaled AI API reliability to 300+ concurrent users, with 75 sustained at 25% utilization and zero dropped requests.',
      'At 85SIXTY, CDC-style Cloud Run ingestion from Azure MSSQL into BigQuery cut pipeline runtime from about 45 minutes to about 10 and memory from 8 GB to 2 GB. Reporting fans out through Pub/Sub with DB locking, retries, and dead-letter queues. At Truemates, GitHub Actions deployed services to GCP, with Cloud SQL, Firestore, Firebase Authentication, and Cloud Storage holding production data and media.',
    ],
  },
  {
    icon: FaDatabase,
    iconColor: 'text-green-500',
    title: 'Data Engineering',
    description:
      'CDC pipelines, D1/Drizzle schemas, and read-optimized models that keep analytics and product data usable.',
    skills: [
      'PostgreSQL',
      'BigQuery',
      'D1/Drizzle',
      'CDC/Data Pipelines',
      'Neon',
      'Redis',
      'SQL',
    ],
    paragraphs: [
      'The 85SIXTY ingestion job is a CDC-style copy from Azure MSSQL into BigQuery. Reworking that path cut runtime from about 45 minutes to about 10 and memory from 8 GB to 2 GB. Pub/Sub fanout reporting uses DB locking, retries, and dead-letter queues.',
      'Playfield persistence uses a 22-table D1/Drizzle schema with revision-CAS writes. On the Trikona talent platform, read-optimized profile models and CDC-style synchronization separate high-frequency discovery and search workloads from transactional data.',
      'PostgreSQL is the session store for the DaVita AI assistant, so historical chatbot sessions stay available for continuity, auditability, and compliance. SREAI uses Bedrock embeddings and vector search for repository lookup and log-to-RCA workflows.',
    ],
  },
];
