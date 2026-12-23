export interface WriteUpSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface WriteUpMetric {
  label: string;
  value: string;
}

export interface WriteUp {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  description: string;
  metrics?: WriteUpMetric[];
  sections: WriteUpSection[];
}

export const writeUps: WriteUp[] = [
  {
    slug: 'playfield-agent-autonomy',
    kicker: 'Trikona Playfield',
    title: 'Unattended Playfield development with a human merge gate',
    summary:
      'A 24/7 coding-agent workflow for a 3D construction sim. Agents pick up Linear tasks, work in isolated Git worktrees, and stop at a human approval gate before merge.',
    description:
      'How Trikona Playfield runs a 24/7 unattended development workflow with OpenCode, Linear dependency gating, isolated Git worktrees, and a human approval gate before merge.',
    metrics: [
      { label: '1,000-wall draw calls', value: '37,806 to 2,647' },
      { label: 'Browser retained heap', value: '457.6 to 149.9 MiB' },
      { label: 'Scene-open latency', value: '22.4 s to 1.93 s' },
      { label: 'Orbit frame p95', value: '884.9 to 54.6 ms' },
    ],
    sections: [
      {
        heading: 'The short version',
        paragraphs: [
          'Trikona Playfield is a 3D construction sim. I built a 24/7 fully unattended development workflow for it, with a human approval gate before merging. All Playfield product development and pull requests flow through that workflow, including overnight runs.',
          'Ideas start in ChatGPT and become Linear tasks. An OpenCode automation polls Linear every minute. Ready tasks run in up to 3 parallel isolated Git worktrees, each executing a structured coding-agent workflow. Dependent tasks wait for their prerequisites. Verification is sealed into an owner-gated integration pull request. A person still decides what merges.',
        ],
      },
      {
        heading: 'What Playfield is',
        paragraphs: [
          'Playfield is built with Vite, React 19, React Three Fiber, Cloudflare Workers and Hono, D1 with Drizzle, and Zod. Product work on that stack includes native BIM-aligned 3D authoring and persistence on a 22-table D1/Drizzle schema with revision-CAS writes, covered by 433 unit tests and 29/29 Playwright E2E tests.',
        ],
      },
      {
        heading: 'From ChatGPT notes to Linear tasks',
        paragraphs: [
          'Work starts as ChatGPT ideation. Those ideas are tracked in Linear. Linear is both the queue and the place where blocking relations live. A task that depends on another task does not start until its prerequisites are done.',
        ],
      },
      {
        heading: 'OpenCode polls Linear every minute',
        paragraphs: [
          'An OpenCode automation polls Linear every minute. That poll is the idle path. There is zero idle inference: the coding agent does not sit in a model loop waiting for work. When a ready task appears, OpenCode starts a structured coding-agent workflow for that task.',
        ],
      },
      {
        heading: 'What pstack skills are',
        paragraphs: [
          'pstack is a collection of rigorous agent workflow skills. It is not a model, and it is not a Playfield product feature. It is a set of written procedures that tell a coding agent how to take a task from a stated goal through implementation and verification, instead of improvising a new process on every run.',
          'On Playfield, those structured coding-agent workflows are what the parallel agents execute inside each worktree. The skills keep planning, implementation, and verification on a repeatable path so overnight runs stay inspectable the next morning.',
        ],
      },
      {
        heading: 'Up to 3 parallel isolated worktrees',
        paragraphs: [
          'The workflow can run up to 3 tasks at once. Each task gets its own isolated Git worktree, so one agent\'s checkout, branch, and files do not collide with another\'s. Isolation is what makes parallel overnight work safe enough to leave running.',
        ],
      },
      {
        heading: 'Dependency gating and re-verification',
        paragraphs: [
          'Linear blocking relations enforce exact prerequisite ordering. Dependent tasks wait. If a prerequisite is reworked, downstream work is re-verified automatically. That keeps a later change from landing on a stale assumption.',
        ],
      },
      {
        heading: 'Sealed verification and a human merge gate',
        paragraphs: [
          'Verification checks are sealed into an owner-gated integration pull request. Agents can run overnight. They cannot merge on their own. All Playfield pull requests flow through this path, including overnight execution.',
        ],
      },
      {
        heading: 'Verified outcomes',
        paragraphs: [
          'The Playfield work that moved through this development path produced measured results. InstancedMesh fine-grid batching cut 1,000-wall draw calls 93 percent, from 37,806 to 2,647. Browser retained heap fell 67 percent, from 457.6 to 149.9 MiB. Scene-open latency fell 91 percent, from 22.4 s to 1.93 s. Orbit frame p95 fell 94 percent, from 884.9 to 54.6 ms.',
          'At 20 walls, draw calls fell from 842 to 61, and the scene locked 60 fps with a 16.7 ms p95 on a hardware GPU. The same product surface is covered by the 22-table D1/Drizzle BIM schema, 433 unit tests, and 29/29 Playwright E2E tests.',
          'The checked-in verification skills and Chromium Playwright harness that captured those measurements are described in Custom data-driven skills for verification and review.',
        ],
      },
    ],
  },
  {
    slug: 'remote-coding-agent-platform',
    kicker: 'Remote agent infrastructure',
    title: 'A remote coding-agent platform on a VPS',
    summary:
      'An Ubuntu VPS that runs Cursor workers and OpenCode remote workers side by side, with Docker, systemd, and isolated Git worktrees for containerized task execution.',
    description:
      'Architecture of a remote coding-agent environment on an Ubuntu VPS using Docker, isolated Git worktrees, systemd, Cursor workers, and OpenCode remote workers.',
    sections: [
      {
        heading: 'The short version',
        paragraphs: [
          'I built and operate a remote automated coding-agent environment on an Ubuntu VPS. Cursor workers and OpenCode remote workers run side by side. Tasks execute in isolation, in containers, inside separate Git worktrees. A unified agent-worker setup skill brings that environment up the same way each time.',
          'The goal is practical: a coding agent needs a machine that stays available, a checkout that does not collide with another run, and a setup that can be repeated.',
        ],
      },
      {
        heading: 'Why a remote platform',
        paragraphs: [
          'Playfield\'s unattended workflow needs workers that can run overnight. Those workers need a host, a process supervisor, and a clean tree for each task. The VPS is that host. systemd keeps the worker services running. Docker provides the containerized execution environment. Git worktrees keep parallel tasks from sharing one working copy.',
        ],
      },
      {
        heading: 'What runs on the machine',
        paragraphs: [
          'The environment uses Docker, isolated Git worktrees, systemd services, Cursor workers, and OpenCode remote workers. Cursor cloud-agent workers and OpenCode remote workers sit on the same host so either path can take a task. The unified agent-worker setup skill is the repeatable install and configuration path for those workers.',
        ],
        bullets: [
          'Ubuntu VPS as the always-on host',
          'Docker for isolated, containerized task execution',
          'Isolated Git worktrees so parallel tasks do not share a working tree',
          'systemd services for long-running workers',
          'Cursor workers and OpenCode remote workers side by side',
          'A unified agent-worker setup skill for bringing workers up',
        ],
      },
      {
        heading: 'Isolation',
        paragraphs: [
          'Each task runs in an isolated Git worktree. One agent can edit, test, and fail without rewriting another agent\'s files. Containerized execution adds a second boundary around the task itself. That isolation is what lets the Playfield workflow run up to 3 tasks in parallel.',
        ],
      },
      {
        heading: 'Parallelism',
        paragraphs: [
          'Cursor workers and OpenCode remote workers run side by side on the VPS. Combined with worktrees, more than one task can be in flight. The Playfield loop uses that capacity for up to 3 parallel tasks, including overnight execution, while a human still approves the merge.',
        ],
      },
      {
        heading: 'Reproducibility',
        paragraphs: [
          'A worker environment that lives only in someone\'s memory cannot be rebuilt after a failure. Docker plus the unified agent-worker setup skill makes the Cursor and OpenCode worker setup something that can be repeated. systemd then keeps those services running after the setup step is done.',
        ],
      },
    ],
  },
  {
    slug: 'data-driven-verification-skills',
    kicker: 'Verification and review',
    title: 'Custom data-driven skills for verification and review',
    summary:
      'Five checked-in skills and a Chromium Playwright harness that gate Playfield agent work on draw calls, heap, latency, and frame p95 instead of a model\'s impression.',
    description:
      'How checked-in Playfield skills and a Chromium Playwright performance harness use measured draw calls, heap, latency, and frame p95 to gate coding-agent work.',
    metrics: [
      { label: 'Draw calls, 1,000 walls', value: '93% fewer' },
      { label: 'Browser retained heap', value: '67% lower' },
      { label: 'Scene-open latency', value: '91% lower' },
      { label: 'Orbit frame p95', value: '94% lower' },
    ],
    sections: [
      {
        heading: 'The short version',
        paragraphs: [
          'On Playfield, agent work is gated by measured data. I checked in 5 curated verification, review, and 3D performance skills, and built a Chromium Playwright performance harness that records the numbers those skills care about. A coding agent can say a scene feels faster. Draw calls, retained heap, scene-open latency, and orbit frame p95 are the actual merge evidence.',
        ],
      },
      {
        heading: 'The five checked-in skills',
        paragraphs: [
          'The skills live in the repository so an agent or a reviewer can load the same procedure every time. They cover 3D performance, browser debugging, memory-leak work, current web guidance, and construction-sim development.',
        ],
        bullets: [
          'playfield-3d-performance',
          'chrome-devtools',
          'memory-leak-debugging',
          'modern-web-guidance',
          'construction-sim-dev',
        ],
      },
      {
        heading: 'The Chromium Playwright harness',
        paragraphs: [
          'The paired Chromium Playwright performance harness captures frame p95, input-to-render latency, WebGL draw calls, CDP CPU traces, and post-GC heap and listener retention. It runs across scenes from 1 wall to 1,000 walls, so a change can be compared at a small scene and at a dense one.',
        ],
      },
      {
        heading: 'Measured gates, not impressions',
        paragraphs: [
          'The unattended Playfield workflow seals verification into an owner-gated integration pull request. These skills and this harness are how that verification gets numbers. After InstancedMesh fine-grid batching, the verified 1,000-wall results were:',
        ],
        bullets: [
          'Draw calls cut 93 percent, from 37,806 to 2,647',
          'Browser retained heap cut 67 percent, from 457.6 to 149.9 MiB',
          'Scene-open latency cut 91 percent, from 22.4 s to 1.93 s',
          'Orbit frame p95 cut 94 percent, from 884.9 to 54.6 ms',
        ],
      },
      {
        heading: 'The same measurements at 20 walls',
        paragraphs: [
          'The 20-wall scene is the smaller check. Draw calls fell from 842 to 61. On a hardware GPU the scene locked 60 fps with a 16.7 ms p95. Those figures sit next to the 1,000-wall numbers so a change cannot look good only on an empty scene.',
        ],
      },
      {
        heading: 'How this ties back to the agent loop',
        paragraphs: [
          'The Playfield workflow can run overnight, in parallel worktrees, with OpenCode polling Linear. That only works if verification is mechanical. The skills tell the agent what to measure. The harness records the measurement. The owner-gated integration pull request is where a person reviews the result before merge.',
        ],
      },
    ],
  },
];

export const getWriteUp = (slug: string): WriteUp | undefined =>
  writeUps.find((writeUp) => writeUp.slug === slug);
