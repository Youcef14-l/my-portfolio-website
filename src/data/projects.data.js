export const projects = [
  {
    id: '01',
    slug: 'doctor-appointment-platform',
    title: 'Doctor Appointment Platform',
    shortDescription:
      'A healthcare appointment platform connecting patients with doctors. Patients can discover specialists, manage appointments, and review their booking history, while doctors can manage their medical cabinets, availability schedules, and appointments.',
    category: 'FULL-STACK WEB APPLICATION',
    year: '2025',
    status: 'COMPLETED',
    role: 'Full-Stack Developer',
    duration: '8 Weeks',
    tone: 'project-graph',
    mark: '01',
    coverImage: '/projects/MaSante.png',
    images: [
      {
        src: '/projects/MaSante.png',
        alt: 'Doctor Appointment Platform main booking and specialist discovery interface',
        caption: 'Specialist discovery, cabinet profiles, and appointment booking flow.',
      },
    ],
    techStack: ['REACT', 'NODE.JS', 'EXPRESS.JS', 'POSTGRESQL', 'SUPABASE', 'PRISMA'],
    links: {
      live: '',
      github: 'https://github.com/Youcef14-l',
    },
    caseStudy: {
      overview:
        'MaSanté is a two-sided healthcare scheduling platform built to bridge the gap between patients seeking timely medical consultations and doctors managing busy private cabinets. The system models real-world clinic workflows including specialist search, time-slot availability, and appointment lifecycle tracking.',
      problem:
        'Patients often rely on phone calls or walk-ins to check doctor availability, leading to long wait times, missed bookings, and fragmented records. Meanwhile, medical cabinets lack a lightweight digital tool to publish weekly schedules and prevent double-booking.',
      solution:
        'Designed a relational PostgreSQL schema via Prisma hosted on Supabase, paired with an Express.js REST API and a React client. Doctors configure recurring cabinet hours and exceptions, while patients browse verified specialists and book open slots in real time.',
      features: [
        'Specialist search filtered by medical specialty, city, and cabinet availability',
        'Role-based dashboards for patients and doctors with separate workflows',
        'Real-time slot validation preventing overlapping or duplicate bookings',
        'Appointment status lifecycle (pending, confirmed, completed, cancelled)',
        'Cabinet profile management with consultation hours and location details',
        'Complete patient booking history and upcoming visit reminders',
      ],
      challenges: [
        {
          title: 'Preventing Double-Bookings Under Concurrent Requests',
          description:
            'Handled race conditions when multiple patients attempt to reserve the same consultation slot by enforcing database-level uniqueness constraints and transactional checks in Prisma.',
        },
        {
          title: 'Flexible Doctor Availability Modeling',
          description:
            'Separated recurring weekly cabinet schedules from date-specific overrides so doctors can block holidays or adjust hours without regenerating future slots.',
        },
      ],
      results:
        'Delivered an end-to-end scheduling system with clean separation between patient discovery and cabinet administration, reinforcing strong relational data modeling and API validation practices.',
    },
  },
  {
    id: '02',
    slug: 'blogger-news-platform',
    title: 'Blogger & News Management Platform',
    shortDescription:
      'A full-stack content management platform that enables administrators to create, edit, publish, and organize articles. Features a rich-text editing experience, structured content management, and a responsive interface for readers.',
    category: 'FULL-STACK WEB APPLICATION',
    year: '2025',
    status: 'COMPLETED',
    role: 'Full-Stack Developer',
    duration: '6 Weeks',
    tone: 'project-lime',
    mark: '02',
    coverImage: '/projects/single-article-page.png',
    images: [
      {
        src: '/projects/single-article-page.png',
        alt: 'Blogger & News Management Platform single article reading view',
        caption: 'Article reader view with structured typography, metadata, and category navigation.',
      },
    ],
    techStack: [
      'REACT',
      'TAILWIND CSS',
      'NODE.JS',
      'EXPRESS.JS',
      'POSTGRESQL',
      'SUPABASE',
      'LEXICAL',
      'ZOD',
    ],
    links: {
      live: '',
      github: 'https://github.com/Youcef14-l',
    },
    caseStudy: {
      overview:
        'A modern publishing and editorial management platform tailored for independent blogs and newsrooms. It pairs a distraction-free reading experience with a structured admin studio powered by Meta’s Lexical rich-text editor.',
      problem:
        'Generic CMS tools often ship bloated interfaces or store fragile HTML blobs that break layout consistency across devices. Editors needed a fast, structured authoring environment with strict schema validation before content goes live.',
      solution:
        'Integrated Lexical for extensible rich-text composition, validated all payloads on both client and server with Zod, and persisted structured articles, categories, and media metadata in PostgreSQL through Supabase.',
      features: [
        'Rich-text editor built with Lexical supporting headings, lists, quotes, and code blocks',
        'Draft and publish workflow with scheduled or instant article visibility',
        'Category and tag taxonomy for organizing editorial series and news beats',
        'Strict request and payload validation using Zod schemas',
        'Responsive article reader layout optimized for long-form readability',
        'Admin content table with search, status filtering, and quick edits',
      ],
      challenges: [
        {
          title: 'Serializing Rich-Text State Safely',
          description:
            'Stored Lexical editor state as structured JSON alongside sanitized output so articles remain portable, searchable, and immune to raw HTML injection.',
        },
        {
          title: 'Consistent Validation Across Client and API',
          description:
            'Shared Zod validation rules between the React forms and Express endpoints to surface immediate, field-level editorial feedback.',
        },
      ],
      results:
        'Created a fast, maintainable publishing workflow that keeps editorial formatting predictable while giving readers a clean, responsive reading experience.',
    },
  },
  {
    id: '03',
    slug: 'nursery-management-system',
    title: 'Nursery Management System',
    shortDescription:
      'A digital management solution designed to simplify nursery operations, organize child records, manage daily activities, and centralize administrative information through an intuitive interface and real-time database integration.',
    category: 'FULL-STACK WEB APPLICATION',
    year: '2024',
    status: 'COMPLETED',
    role: 'Frontend & Firebase Developer',
    duration: '5 Weeks',
    tone: 'project-graph',
    mark: '03',
    coverImage: '/projects/nursery-project-1.png',
    images: [
      {
        src: '/projects/nursery-project-1.png',
        alt: 'Nursery Management System dashboard and child records interface',
        caption: 'Centralized nursery operations dashboard for child records and daily activity logs.',
      },
    ],
    techStack: ['REACT', 'TAILWIND CSS', 'FIREBASE', 'JAVASCRIPT'],
    links: {
      live: '',
      github: 'https://github.com/Youcef14-l',
    },
    caseStudy: {
      overview:
        'A real-time administrative web application built for childcare nurseries to replace paper registers and scattered spreadsheets with a centralized, easy-to-navigate digital workspace.',
      problem:
        'Nursery staff spent excessive time tracking attendance, emergency contacts, medical notes, and daily activity logs on paper, making handovers between shifts error-prone and slow.',
      solution:
        'Built a React and Tailwind CSS interface backed by Firebase Firestore and Authentication, enabling staff to update child profiles, log daily routines, and view real-time attendance across classrooms.',
      features: [
        'Centralized child profiles with guardian contacts and allergy/medical notes',
        'Real-time attendance check-in and check-out tracking synced via Firebase',
        'Daily activity logs covering meals, naps, and classroom milestones',
        'Staff and classroom group organization with quick search and filtering',
        'Protected administrative routes backed by Firebase Authentication',
      ],
      challenges: [
        {
          title: 'Designing for Non-Technical Staff Speed',
          description:
            'Simplified multi-step forms into single-screen cards with clear visual hierarchy so educators can log updates in seconds during busy hours.',
        },
        {
          title: 'Real-Time Sync Without Unnecessary Reads',
          description:
            'Scoped Firestore listeners to active classroom views and cleaned up subscriptions on unmount to keep usage predictable.',
        },
      ],
      results:
        'Streamlined daily nursery record-keeping into a single real-time interface, cutting manual lookup time and improving information accuracy across staff shifts.',
    },
  },
  {
    id: '04',
    slug: 'bank-management-system',
    title: 'Bank Management System',
    shortDescription:
      'A comprehensive banking management system designed to digitalize banking operations and financial transactions. Supports account management, deposits, withdrawals, fund transfers, transaction history, and role-based access control with dedicated permissions for different banking staff.',
    category: 'FULL-STACK WEB APPLICATION',
    year: '2024',
    status: 'COMPLETED',
    role: 'Full-Stack Developer',
    duration: '7 Weeks',
    tone: 'project-lime',
    mark: '04',
    coverImage: '/projects/bank-management.png',
    images: [
      {
        src: '/projects/bank-management.png',
        alt: 'Bank Management System accounts and transactions dashboard',
        caption: 'Account ledger, transfer workflow, and role-based banking staff controls.',
      },
    ],
    techStack: [
      'REACT',
      'TAILWIND CSS',
      'NODE.JS',
      'EXPRESS.JS',
      'POSTGRESQL',
      'SUPABASE',
      'PRISMA',
      'JWT',
      'ZOD',
    ],
    links: {
      live: '',
      github: 'https://github.com/Youcef14-l',
    },
    caseStudy: {
      overview:
        'An internal banking operations platform built to model core financial workflows—account creation, deposits, withdrawals, internal fund transfers, and auditable transaction ledgers—with strict role-based access control.',
      problem:
        'Financial operations require atomic balance updates, full audit trails, and clear separation of duties between tellers, managers, and administrators. Naive CRUD endpoints risk inconsistent balances or unauthorized actions.',
      solution:
        'Implemented an Express.js + Prisma backend over PostgreSQL where every monetary movement executes inside an atomic database transaction, guarded by JWT authentication, role-permission middleware, and Zod input validation.',
      features: [
        'Customer and bank account lifecycle management (creation, status, balance tracking)',
        'Atomic deposits, withdrawals, and account-to-account fund transfers',
        'Immutable transaction history ledger with filtering and reference IDs',
        'JWT authentication with role-based access control (RBAC) for banking staff',
        'Strict schema validation with Zod on all financial payloads',
      ],
      challenges: [
        {
          title: 'Guaranteeing Balance Integrity on Transfers',
          description:
            'Wrapped debit, credit, and ledger entry creation inside Prisma interactive transactions so partial failures automatically roll back.',
        },
        {
          title: 'Granular Staff Permissions',
          description:
            'Structured role-based middleware to enforce which staff tiers can approve high-value operations or manage user accounts.',
        },
      ],
      results:
        'Built a reliable, auditable banking simulation that demonstrates transactional database design, secure JWT/RBAC enforcement, and clean financial UI.',
    },
  },
  {
    id: '05',
    slug: 'professional-to-do-list',
    title: 'Professional To-Do List',
    shortDescription:
      'A productivity application focused on task organization and daily planning. Includes interactive task management, status tracking, and persistent local storage, wrapped in a clean, responsive, and user-friendly interface.',
    category: 'FRONTEND WEB APPLICATION',
    year: '2024',
    status: 'COMPLETED',
    role: 'Frontend Developer',
    duration: '2 Weeks',
    tone: 'project-paper',
    mark: '05',
    coverImage: '/projects/to-do-list.png',
    images: [
      {
        src: '/projects/to-do-list.png',
        alt: 'Professional To-Do List application interface',
        caption: 'Task management workspace with status filters and persistent local storage.',
      },
    ],
    techStack: ['HTML5', 'CSS3', 'JAVASCRIPT', 'LOCAL STORAGE'],
    links: {
      live: '',
      github: 'https://github.com/Youcef14-l',
    },
    caseStudy: {
      overview:
        'A lightweight, zero-dependency productivity web app crafted with vanilla HTML5, CSS3, and JavaScript. Designed to feel immediate and distraction-free for daily task planning without requiring an account.',
      problem:
        'Many task managers bury simple daily planning behind sign-up walls, slow sync layers, and cluttered menus when users just want fast keyboard-friendly task capture that persists between sessions.',
      solution:
        'Engineered a responsive vanilla JavaScript state manager backed by the browser’s Local Storage API, keeping task creation, editing, filtering, and completion instantaneous and offline-ready.',
      features: [
        'Instant task creation, inline editing, completion toggling, and deletion',
        'Status filtering (all, active, completed) with live task counters',
        'Automatic persistence via browser Local Storage with zero backend required',
        'Responsive CSS3 layout adapted for desktop and mobile viewports',
      ],
      challenges: [
        {
          title: 'Keeping DOM Updates Clean Without a Framework',
          description:
            'Centralized state mutations into a single render pipeline synced with Local Storage so UI counts and task lists never drift out of sync.',
        },
        {
          title: 'Handling Corrupt or Empty Storage Gracefully',
          description:
            'Added safe JSON parsing with fallback defaults so first-time visitors or cleared storage states initialize cleanly.',
        },
      ],
      results:
        'Delivered a crisp, fast-loading daily planner that demonstrates strong fundamentals in vanilla DOM manipulation, CSS layout, and client-side persistence.',
    },
  },
]

export function getProjectBySlug(slug) {
  const index = projects.findIndex(project => project.slug === slug)
  if (index === -1) return null

  const project = projects[index]
  const prevProject = index > 0 ? projects[index - 1] : null
  const nextProject = index < projects.length - 1 ? projects[index + 1] : null

  return { project, index, total: projects.length, prevProject, nextProject }
}
