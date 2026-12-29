export const projects = [
  {
    id: '01',
    slug: 'doctor-appointment-platform',
    title: 'Doctor Appointment & Healthcare Management Platform',
    shortDescription:
      'MaSanté is a full-stack healthcare management platform connecting patients with verified doctors and simplifying medical appointment management.',
    category: 'FULL-STACK WEB APPLICATION',
    year: '2025',
    status: 'COMPLETED',
    role: 'Full-Stack Developer',
    duration: '8 Weeks',
    tone: 'project-graph',
    mark: '01',
    coverImage: '/projects/DoctorAppointment/nursery-project-1.png',
    images: [
      {
        src: '/projects/DoctorAppointment/nursery-project-1.png',
        alt: 'Doctor Appointment & Healthcare Management Platform interface preview',
        caption: 'Healthcare appointment and cabinet management interface preview.',
      },
    ],
    techStack: ['REACT', 'NODE.JS', 'EXPRESS.JS', 'POSTGRESQL', 'SUPABASE', 'PRISMA', 'ZOD', 'JWT'],
    links: {
      live: '#',
      github: '#',
    },
    caseStudy: {
      overview:
        'MaSanté is a two-sided healthcare management platform designed to digitize the interaction between patients and independent medical practitioners. Patients can discover healthcare specialists, explore cabinet information, and schedule consultations without relying on phone-based booking, while doctors manage medical cabinets, recurring weekly schedules, availability exceptions, and appointment requests.',
      problem:
        'Traditional appointment scheduling depends on phone calls and manual coordination—patients have limited visibility into doctors’ availability, manual booking increases the risk of scheduling conflicts and duplicate appointments, doctors lack a centralized cabinet and schedule tool, appointment histories become fragmented, and administrators need better control over accounts and platform activity.',
      solution:
        'Developed a full-stack application using React for the client and Node.js with Express.js for the REST API following a modular, layered architecture. Routes and controllers handle HTTP concerns, services encapsulate business rules, repositories isolate Prisma ORM database access, Zod schemas validate incoming payloads, and PostgreSQL on Supabase enforces database-level constraints, transactions, and triggers.',
      architecture: [
        'React Client',
        'Express Routes',
        'Controllers',
        'Services',
        'Repositories',
        'Prisma ORM',
        'PostgreSQL (Supabase)',
      ],
      features: [
        'Specialist Discovery — Search and discover doctors using medical specialties, location, and professional information',
        'Role-Based Access Control — Dedicated experiences and permissions for PATIENT, DOCTOR, and ADMIN roles',
        'Medical Cabinet Management — Doctors manage cabinet profiles, consultation details, and professional availability',
        'Availability & Scheduling — Recurring weekly schedules paired with date-specific availability exceptions',
        'Appointment Lifecycle Management — Full workflow across PLANNED, CONFIRMED, CANCELLED, COMPLETED, and ABSENT states',
        'Booking History & Rescheduling — Patients and doctors consult appointments and perform authorized status updates',
        'Consultation & Evaluation Management — Structured consultation records and patient evaluations linked to completed visits',
        'Event-Driven Notification System — Decoupled email and SMS delivery adapters for appointment updates',
        'Administration Dashboard — User supervision, doctor verification, appointment monitoring, subscriptions, and platform stats',
      ],
      patterns: [
        {
          title: 'State Pattern (AppointmentState)',
          description:
            'Each appointment state defines its permitted next states and authorized roles, preventing invalid transitions and centralizing lifecycle rules.',
        },
        {
          title: 'Observer Pattern (Domain Events)',
          description:
            'Publishes domain events on appointment creation, confirmation, cancellation, and completion so notification observers react without coupling to services.',
        },
        {
          title: 'Adapter Pattern (NotificationChannelAdapter)',
          description:
            'Defines a common contract for email and SMS adapters so external notification providers can be swapped without changing business logic.',
        },
        {
          title: 'Repository Pattern',
          description:
            'Isolates Prisma persistence behind repository modules, keeping database queries separate from business rules and easier to test.',
        },
      ],
      challenges: [
        {
          title: 'Preventing Double Bookings Under Concurrent Requests',
          description:
            'Supported transactional database operations with PostgreSQL exclusion constraints and database-level validation rules so overlapping appointments cannot be accepted simultaneously.',
        },
        {
          title: 'Modeling Flexible Doctor Availability',
          description:
            'Separated recurring weekly working schedules from date-specific availability exceptions so doctors can adjust hours without modifying their entire scheduling structure.',
        },
        {
          title: 'Enforcing Appointment Business Rules',
          description:
            'Combined the State Pattern in application services with PostgreSQL triggers at the database level to validate transitions by current state, user role, and consultation/evaluation status.',
        },
        {
          title: 'Consistent Timezone Handling (Africa/Algiers)',
          description:
            'Built centralized timezone utilities using Africa/Algiers to convert reliably between local cabinet working hours and UTC database timestamps.',
        },
      ],
      results:
        'Delivered an end-to-end healthcare scheduling and management platform with clear separation between presentation, business rules, and persistence—strengthening practical experience in layered REST APIs, PostgreSQL integrity constraints, SOLID principles, design patterns, and concurrent booking protection.',
    },
  },
  {
    id: '02',
    slug: 'blogger-news-platform',
    title: 'Blogger & Actuality Management System',
    shortDescription:
      'A full-stack content management module built with React, Node.js, Express, and PostgreSQL. Features include article CRUD operations, blog/news categorization, draft-publish workflow, tagging system, likes and saved articles functionality, responsive admin dashboard, and RESTful API architecture.',
    category: 'FULL-STACK WEB APPLICATION',
    year: '2025',
    status: 'COMPLETED',
    role: 'Full-Stack Developer',
    duration: '6 Weeks',
    tone: 'project-lime',
    mark: '02',
    coverImage: '/projects/Blogger/1.png',
    images: [
      {
        src: '/projects/Blogger/1.png',
        alt: 'Blogger & Actuality Management System main view',
        caption: 'Primary publishing interface and article overview.',
      },
      {
        src: '/projects/Blogger/2.png',
        alt: 'Blogger & Actuality Management System article editor view',
        caption: 'Rich article content management and structured editing controls.',
      },
      {
        src: '/projects/Blogger/3.png',
        alt: 'Blogger & Actuality Management System admin dashboard',
        caption: 'Secure admin dashboard for managing drafts, published articles, and tags.',
      },
      {
        src: '/projects/Blogger/4.png',
        alt: 'Blogger & Actuality Management System reader layout',
        caption: 'Responsive reader view with article details, likes, and saved articles.',
      },
      {
        src: '/projects/Blogger/5.png',
        alt: 'Blogger & Actuality Management System detail view',
        caption: 'Article categorization, tag filtering, and content workflow view.',
      },
    ],
    techStack: [
      'REACT',
      'JAVASCRIPT',
      'TAILWIND CSS',
      'NODE.JS',
      'EXPRESS.JS',
      'POSTGRESQL',
      'REST API',
      'JSONB',
    ],
    links: {
      live: '#',
      github: '#',
    },
    caseStudy: {
      overview:
        'Developed a complete Blog and News (Actuality) Management Module as part of a larger web platform. The system enables administrators to create, manage, publish, and organize articles while providing users with an interactive reading experience.',
      problem:
        'Publishing both editorial blog articles and timely news (actuality) updates requires distinct content types, draft-before-publish workflows, flexible tagging, and personalized reader interactions without sacrificing relational data integrity or maintainability.',
      solution:
        'Built a modular React.js and Tailwind CSS frontend with reusable components, form validation, and API service layers connected to a Node.js and Express.js RESTful API. On the data layer, designed a relational PostgreSQL schema with JSONB data structures covering users, administrators, articles, article types, tags, article-tag relationships, likes, and saved articles.',
      architecture: [
        'React.js + Tailwind CSS',
        'Service Layers',
        'Express.js REST API',
        'PostgreSQL + JSONB',
      ],
      features: [
        'Full CRUD operations for articles through a secure admin dashboard',
        'Support for two content types: Blog Articles and News (Actuality) Articles',
        'Draft and Published article status workflow',
        'Article categorization using tags and article-tag relationships',
        'Like and Save article functionality via dedicated user interaction endpoints',
        'Rich article content management backed by PostgreSQL JSONB data structures',
        'Optional author visibility configuration per article',
        'Responsive article listing, article details, and administration pages',
      ],
      challenges: [
        {
          title: 'Relational Schema for Multi-Type Content & Engagement',
          description:
            'Designed a normalized PostgreSQL database spanning Users, Administrators, Articles, Article Types, Tags, Article-Tag relationships, Likes, and Saved Articles with constraints for data integrity and scalability.',
        },
        {
          title: 'Rich Content Management with JSONB',
          description:
            'Used PostgreSQL JSONB data structures alongside relational metadata to store and retrieve structured rich article content cleanly.',
        },
        {
          title: 'Modular Frontend & RESTful API Architecture',
          description:
            'Organized the React frontend with reusable components, form validation, and service layers paired with Express REST endpoints for CRUD, status workflows, tags, likes, and saved articles.',
        },
      ],
      results:
        'Delivered a scalable content management module that lets organizations publish blogs and news efficiently while increasing user engagement through personalized likes and saved articles.',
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
    coverImage: '/projects/DoctorAppointment/nursery-project-1.png',
    images: [
      {
        src: '/projects/DoctorAppointment/nursery-project-1.png',
        alt: 'Nursery Management System dashboard and child records interface',
        caption: 'Centralized nursery operations dashboard for child records and daily activity logs.',
      },
    ],
    techStack: ['REACT', 'TAILWIND CSS', 'FIREBASE', 'JAVASCRIPT'],
    links: {
      live: '#',
      github: '#',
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
      'BankServices is a full-stack banking operations platform that models everyday branch workflows—combining customer and account management, financial operations, transaction records, and five-role staff access control.',
    category: 'FULL-STACK WEB APPLICATION',
    year: '2025',
    status: 'COMPLETED',
    role: 'Full-Stack Developer',
    duration: 'Academic Project',
    tone: 'project-lime',
    mark: '04',
    coverImage: '/projects/BankManagement/1.png',
    images: [
      {
        src: '/projects/BankManagement/1.png',
        alt: 'BankServices main dashboard with overview cards and account statistics',
        caption: 'Main branch operations dashboard with account summaries and recent activity.',
      },
      {
        src: '/projects/BankManagement/2.png',
        alt: 'BankServices customer and bank account management view',
        caption: 'Customer records and bank account management within role-based workflows.',
      },
      {
        src: '/projects/BankManagement/3.png',
        alt: 'BankServices transaction records and financial operations view',
        caption: 'Financial operations and persisted transaction history records.',
      },
      {
        src: '/projects/BankManagement/4.png',
        alt: 'BankServices staff roles and permission management interface',
        caption: 'Five-role staff access control and permission boundaries.',
      },
    ],
    techStack: [
      'REACT',
      'TAILWIND CSS',
      'VITE',
      'NODE.JS',
      'EXPRESS.JS',
      'POSTGRESQL',
      'SUPABASE',
      'PRISMA',
      'JWT',
      'BCRYPTJS',
      'ZOD',
      'JEST',
      'SUPERTEST',
    ],
    links: {
      live: '#',
      github: '#',
    },
    caseStudy: {
      overview:
        'BankServices was developed as a banking operations simulation to bring everyday branch activities—customer records, bank accounts, financial operations, transaction history, and staff access control—into a single application organized around role-specific tasks rather than unrestricted employee access.',
      problem:
        'Banking workflows require accurate customer and account data, controlled access to sensitive actions, and a reliable record of financial activity. The main engineering challenge was coordinating these requirements across the frontend, API, and relational database without mixing business rules into UI components.',
      solution:
        'Built a layered client–server architecture where React + Tailwind CSS pages communicate with a Node.js and Express REST API. Routes define endpoints, controllers handle HTTP concerns, services contain application logic, and middleware enforces JWT authentication, five-role RBAC permissions, and Zod request validation, with bcryptjs password hashing, Prisma ORM over PostgreSQL on Supabase, and Jest + Supertest API tests.',
      architecture: [
        'React + Vite UI',
        'Express REST API',
        'Auth & RBAC Middleware',
        'Controllers & Services',
        'Prisma ORM',
        'PostgreSQL (Supabase)',
      ],
      roles: [
        {
          title: 'Administrateur (ADMINISTRATEUR)',
          description:
            'Manages employees, roles, permissions, and overall administrative configuration.',
        },
        {
          title: 'Directeur d’agence (DIRECTEUR_AGENCE)',
          description:
            'Oversees branch operations and handles management-level actions where implemented.',
        },
        {
          title: 'Contrôleur / Auditeur (CONTROLEUR)',
          description:
            'Reviews operational activity and audit records across branch workflows.',
        },
        {
          title: 'Chargé de clientèle (CHARGE_CLIENTELE)',
          description:
            'Creates and manages customer records and bank accounts within assigned permissions.',
        },
        {
          title: 'Caissier (CAISSIER)',
          description:
            'Handles permitted cashier operations such as deposits and withdrawals.',
        },
      ],
      features: [
        'Customer Management — Create, view, update, search, and manage customer records following backend lifecycle rules',
        'Bank Account Management — Create and manage customer accounts, view account details, and track status and balances',
        'Staff Roles & Permissions — Backend RBAC enforcement across five distinct banking staff roles',
        'Financial Operations — Deposit, withdrawal, and transfer workflows with amount and account-status validation',
        'Transaction History & Audit Trail — Persisted transaction records and staff action audit logging for traceability',
        'Security & Automated API Testing — JWT authentication, bcryptjs hashing, Zod validation, and Jest + Supertest endpoint tests',
      ],
      challenges: [
        {
          title: 'Access Control Across Five Staff Roles',
          description:
            'Enforced permission boundaries for ADMINISTRATEUR, DIRECTEUR_AGENCE, CONTROLEUR, CHARGE_CLIENTELE, and CAISSIER in backend RBAC middleware rather than merely hiding UI controls.',
        },
        {
          title: 'Keeping Business Rules Out of Route Handlers',
          description:
            'Separated Express routes, controllers, services, and middleware so financial and customer rules stay decoupled from HTTP transport and remain testable with Jest and Supertest.',
        },
        {
          title: 'Protecting Customer & Banking Data',
          description:
            'Combined JWT authentication, bcryptjs password hashing, Zod payload validation, and ownership checks to block unauthorized access and malformed requests without exposing password hashes.',
        },
        {
          title: 'Maintaining Consistent Financial Data',
          description:
            'Validated amounts and account statuses at the service layer before updating balances and recording persisted transaction entries.',
        },
      ],
      results:
        'Demonstrated how a multi-role business application can be structured cleanly across a React frontend, Express REST API, Prisma ORM, and PostgreSQL database—building practical experience in server-side RBAC, Zod validation, relational modeling, API testing, and separation of presentation from business logic.',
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
    coverImage: '/projects/ToDoList/to-do-list.png',
    images: [
      {
        src: '/projects/ToDoList/to-do-list.png',
        alt: 'Professional To-Do List application interface',
        caption: 'Task management workspace with status filters and persistent local storage.',
      },
    ],
    techStack: ['HTML5', 'CSS3', 'JAVASCRIPT', 'LOCAL STORAGE'],
    links: {
      live: '#',
      github: '#',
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
