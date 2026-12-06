export type ProjectScreenshot = {
  src: string;
  alt: string;
  caption: string;
};

export type Project = {
  slug: string;
  number: string;
  name: string;
  type: string;
  role: string;
  status: string;
  year: string;
  description: string;
  problem: string;
  detail: string;
  whyItHelps: string;
  outcome: string;
  features: string[];
  highlights: string[];
  challenges?: string[];
  stack: string;
  image?: string;
  imageAlt?: string;
  screenshots?: ProjectScreenshot[];
  architectureModules?: { label: string; detail: string }[];
  url?: string;
  linkLabel?: string;
};

export const projects: Project[] = [
  {
    slug: "conscious-connections",
    number: "01",
    name: "Conscious Connections",
    type: "ACADEMIC CAPSTONE",
    role: "Full-Stack Developer (Team Capstone)",
    status: "Ongoing / Active Capstone",
    year: "2025–2026",
    description:
      "A sex education platform where learners take lessons and quizzes, instructors manage learning activities, and guardians link their accounts to dependents.",
    problem:
      "Delivering sensitive, age-appropriate sexual health and relationship education requires role separation, guardian oversight for minors, verified community organizations, and strict content moderation.",
    detail:
      "Working collaboratively via Git pull requests on our team's Laravel 12 capstone, I implemented parent-child account registration and linking ('My Parent'), the Connector Community Feed with suggested messages, guardian subscription gifting, Help Center feedback, provider-neutral email registration, suspension/appeal workflow fixes, connector registration notifications, and instructor identity resubmission fixes.",
    whyItHelps:
      "Learners get safe, structured lessons and quizzes, guardians can oversee dependents and gift subscriptions, and verified organizations can run moderated community spaces in one place.",
    outcome:
      "Conscious Connections establishes a centralized, age-aware learning and community platform—combining structured education, parent-child transparency, instructor tools, and administrative moderation across 812+ commits.",
    features: [
      "Structured learning modules, lessons, quizzes & learner gamification",
      "Age-aware content access & guardian-dependent account linking",
      "Connector organization spaces, community feed, seminars & livestreams",
      "Instructor authoring, identity verification & earnings workflows",
      "Subscriptions, guardian gifting & PayMongo payment integration",
      "Centralized moderation, suspensions & user appeal workflows",
    ],
    highlights: [
      "Service-layer Laravel 12 MVC architecture with Spatie Role/Permission authorization",
      "Collaborated across 812+ commits with feature branches, PR reviews, and Playwright/axe checks",
      "Built guardian-child and community feed workflows tailored to sensitive educational access rules",
    ],
    challenges: [
      "Resolved edge cases in instructor identity approval after resubmission and subscriber status enum comparisons",
      "Aligned parent-child account registration across existing learner, guardian, and moderator flows",
    ],
    stack: "Laravel, PHP, MySQL, Blade, Alpine.js, Tailwind CSS, Eloquent ORM",
    image: "/images/projects/conscious-connections/hero.png",
    imageAlt: "Conscious Connections landing page hero",
    screenshots: [
      {
        src: "/images/projects/conscious-connections/landing-overview.png",
        alt: "Conscious Connections platform features overview",
        caption: "Platform overview highlighting age-aware modules, quizzes, and community spaces.",
      },
      {
        src: "/images/projects/conscious-connections/landing-about.png",
        alt: "Conscious Connections about section",
        caption: "Mission and educational approach for learners, guardians, and instructors.",
      },
      {
        src: "/images/projects/conscious-connections/login.png",
        alt: "Conscious Connections user login screen",
        caption: "Authentication screen supporting learners, parents/guardians, instructors, and connectors.",
      },
      {
        src: "/images/projects/conscious-connections/register.png",
        alt: "Conscious Connections account registration screen",
        caption: "Provider-neutral account registration and role onboarding flow.",
      },
    ],
    url: "https://consciousconnections.online/",
    linkLabel: "VISIT LIVE SITE",
  },
  {
    slug: "sigamit",
    number: "02",
    name: "Sigamit",
    type: "PERSONAL PLATFORM",
    role: "Solo Full-Stack Developer",
    status: "MVP v2 Complete (Pre-Release Verification Pending)",
    year: "2026",
    description:
      "An all-in-one personal automotive ownership platform for tracking maintenance, fuel economy, expenses, private documents, and verifiable digital vehicle passports.",
    problem:
      "Vehicle owners track repairs, fuel stops, and OR/CR paperwork across scattered spreadsheets and chat photos, leaving no reliable way to calculate true cost-per-kilometre or prove maintenance history to buyers.",
    detail:
      "I designed and built Sigamit end-to-end as a solo project using Next.js 16 App Router, React 19, TypeScript, and Supabase—including PostgreSQL tables with Row-Level Security, private Storage document streams, deterministic fuel/finance analytics, and Gemini AI receipt scanning.",
    whyItHelps:
      "Owners can log maintenance, fuel, and OR/CR documents in one timeline, monitor real km/L and cost-per-kilometre, and share a verifiable Digital Vehicle Passport with buyers.",
    outcome:
      "Sigamit v2 delivers a full-featured, type-safe automotive ownership platform with 6 SQL migrations, 20/20 passing domain unit tests, and zero third-party UI bloat.",
    features: [
      "Multi-vehicle garage, archived vault & guided onboarding with smart vehicle lookup",
      "Unified vehicle timeline with single-entry maintenance, fuel & expense tracking",
      "Private OR/CR & insurance document vault with magic-byte validation & retry recovery",
      "Financial & fuel analytics (km/L, L/100km, cost/km) with RFC-4180 CSV export",
      "Shareable Digital Vehicle Passport with Buyer Trust Score (0–100)",
      "AI receipt/odometer scanning & Garage Copilot Q&A grounded in vehicle records",
    ],
    highlights: [
      "Zero third-party UI or animation bloat—built with native HTML5 <dialog>/<details> and CSS custom properties",
      "6 Supabase SQL migrations enforcing verified-email RLS and composite (vehicle_id, owner_id) foreign keys",
      "20/20 passing domain unit tests (node:test), clean TypeScript strict check, and ESLint verification",
    ],
    challenges: [
      "Pre-production security migration push and two-account hosted RLS isolation walkthroughs remain pending before public launch",
    ],
    stack: "Next.js, React, TypeScript, Supabase, PostgreSQL, Gemini AI",
    image: "/images/projects/sigamit/hero.png",
    imageAlt: "Sigamit home page showing Verified Digital Vehicle Passport preview",
    screenshots: [
      {
        src: "/images/projects/sigamit/features.png",
        alt: "Sigamit features overview showing maintenance, fuel, expense, and document vault cards",
        caption: "Core tracking pillars: maintenance history, fuel logging, single-entry expenses, and private OR/CR document vault.",
      },
      {
        src: "/images/projects/sigamit/workflow.png",
        alt: "Sigamit workflow page outlining account verification and vehicle timeline logging",
        caption: "Guided owner onboarding and verification workflow built with Next.js App Router.",
      },
      {
        src: "/images/projects/sigamit/about.png",
        alt: "Sigamit about page detailing platform principles",
        caption: "About page explaining Sigamit's ownership-first record design.",
      },
      {
        src: "/images/projects/sigamit/faq.png",
        alt: "Sigamit frequently asked questions page",
        caption: "Accordion FAQ covering privacy, document vault storage, and digital vehicle passports.",
      },
    ],
    url: "https://github.com/acezazz/AutoLog",
    linkLabel: "VIEW ON GITHUB",
  },
  {
    slug: "archives",
    number: "03",
    name: "Archives",
    type: "ACADEMIC MOBILE PROJECT",
    role: "Mobile Developer",
    status: "Functional Build",
    year: "2026",
    description:
      "A Threads-inspired social media and real-time messaging application with feeds, user profiles, chat reactions, and server-authoritative moderation.",
    problem:
      "Social apps that combine public microblogging feeds with private messaging need clear separation between client interaction gates, real-time Firestore streams, and privileged moderation actions.",
    detail:
      "I built the 80-file Flutter client using Riverpod state management and GoRouter navigation, integrated with Firebase Authentication, Cloud Firestore, Cloudinary media uploads, and Node.js Cloud Functions for server-authoritative admin commands.",
    whyItHelps:
      "Users get a fast, unified mobile experience for threads, replies, and real-time chat, while moderators enforce suspensions and content reports through server-authoritative Cloud Functions.",
    outcome:
      "Archives demonstrates clean cross-platform Flutter architecture, real-time Firestore state management, and tested serverless security boundaries.",
    features: [
      "Threads-style social feed with post creation, replies, likes & post archiving",
      "Real-time 1-on-1 chat messaging with emoji reactions & message search",
      "User profiles, follower/following graphs & activity notifications",
      "Guest interaction gates, content reporting & suspended-account handling",
      "Admin moderation dashboard backed by server-authoritative Cloud Functions",
    ],
    highlights: [
      "Clean repository/provider/service separation across 80 Dart source files",
      "Server-authoritative admin moderation via Firebase Cloud Functions (admin_commands.js)",
      "Includes Firestore security rules tests and fake_cloud_firestore test coverage",
    ],
    stack: "Flutter, Dart, Firebase, Cloud Firestore, Riverpod, Cloudinary",
    image: "/images/projects/archives/hero.jpg",
    imageAlt: "Archives mobile social media and real-time chat UI showcase",
    architectureModules: [
      { label: "Client App", detail: "Flutter + Riverpod + GoRouter (80 Dart files)" },
      { label: "Realtime Data", detail: "Cloud Firestore feeds, chats & reactions" },
      { label: "Server Controls", detail: "Firebase Cloud Functions admin moderation" },
      { label: "Media Pipeline", detail: "Cloudinary image upload & caching" },
    ],
    url: "https://github.com/acezazz/MobileProject",
    linkLabel: "VIEW ON GITHUB",
  },
  {
    slug: "enrollment-system",
    number: "04",
    name: "Student Enrollment & Queue System",
    type: "ACADEMIC SYSTEM",
    role: "Full-Stack Developer (Team Project)",
    status: "Functional Academic System",
    year: "2025",
    description:
      "A multi-role academic enrollment web system supporting walk-in queues, student registration, fee assessment, scholarships, and official PDF receipt generation.",
    problem:
      "Manual walk-in registration and cashier queuing create bottlenecks during enrollment periods when student accountabilities, course sections, and payment receipts live in separate tools.",
    detail:
      "In this 3-person team project, I built the Admin Panel (course, section, subject, and dashboard controllers and views), the Student Portal (accountabilities and dashboard), and the Online Payment workflow using Guzzle HTTP requests alongside shared header/footer templates.",
    whyItHelps:
      "Administrators can manage academic offerings, staff can process queues and walk-in enrollments, and students can check accountabilities and complete payments in one connected system.",
    outcome:
      "The system streamlines multi-role enrollment workflows—connecting admin configuration, cashier/registrar processing, and student self-service.",
    features: [
      "Dedicated Admin, Registrar/Cashier Staff & Student portals",
      "Admin CRUD management for courses, sections & subjects",
      "Walk-in enrollment queue & course-shifting workflows",
      "Fee calculation, scholarship management & student accountabilities",
      "Online payment integration (Guzzle) & PDF blue form / receipt printing (FPDF)",
    ],
    highlights: [
      "Clear MVC separation across controllers, models, and role-specific PHP views",
      "Verified Git attribution: authored 5 of 11 commits covering Admin Panel, Student Portal, and Online Payment",
    ],
    stack: "PHP, MySQL, Bootstrap, FPDF, Guzzle",
    image: "/images/projects/enrollment/student-login.png",
    imageAlt: "Neotech Institute of Technology student login portal",
    screenshots: [
      {
        src: "/images/projects/enrollment/staff-login.png",
        alt: "Neotech Institute of Technology registrar and cashier staff login portal",
        caption: "Registrar and cashier staff login portal for walk-in queues and payment processing.",
      },
      {
        src: "/images/projects/enrollment/admin-login.png",
        alt: "Neotech Institute of Technology admin login portal",
        caption: "Administrator portal login screen leading to course, section, and subject management.",
      },
    ],
    url: "https://github.com/acrosstheuniverse77/enrollment",
    linkLabel: "VIEW ON GITHUB",
  },
  {
    slug: "s3a3-ecommerce",
    number: "05",
    name: "S3A3 Construction Supply",
    type: "ACADEMIC E-COMMERCE",
    role: "Full-Stack Developer",
    status: "Complete Academic Build",
    year: "2025",
    description:
      "An online hardware and construction supply storefront with shopping cart, Cash/GCash checkout, order tracking, and an admin sales reporting dashboard.",
    problem:
      "Local hardware suppliers need a straightforward online ordering system that tracks stock levels accurately and generates printable sales and inventory reports.",
    detail:
      "Built with PHP, MySQL prepared statements, Bootstrap 5, and JavaScript, featuring customer authentication, catalog filtering, cart management, Cash/GCash checkout, and an admin panel with sales charts and PDF/Excel/CSV report exports.",
    whyItHelps:
      "Customers can browse construction supplies and place orders online, while administrators track inventory levels, update order statuses, and export sales reports in seconds.",
    outcome:
      "S3A3 Construction Supply delivers a complete storefront-to-admin-reporting workflow backed by prepared MySQL queries and automated PDF/Excel/CSV exports.",
    features: [
      "Filterable construction product catalog & live shopping cart",
      "Customer authentication, Cash & GCash checkout, and order cancellation",
      "Admin product, inventory & order status management",
      "Sales analytics chart endpoints & multi-format exports (PDF, Excel, CSV)",
    ],
    highlights: [
      "65 custom PHP files using prepared MySQL statements and CSRF/XSS protections",
      "Integrated FPDF and PhpSpreadsheet for automated sales & order reporting",
    ],
    stack: "PHP, MySQL, JavaScript, Bootstrap, FPDF, PhpSpreadsheet",
    image: "/images/projects/e-commerce/login.png",
    imageAlt: "S3A3 Construction Supply customer login interface",
    screenshots: [
      {
        src: "/images/projects/e-commerce/register.png",
        alt: "S3A3 Construction Supply customer registration page",
        caption: "Customer account registration interface.",
      },
      {
        src: "/images/projects/e-commerce/admin-login.png",
        alt: "S3A3 Construction Supply admin login portal",
        caption: "Administrator login portal for inventory, order, and sales report management.",
      },
    ],
    url: "https://github.com/acezazz/S3A3-Ecommerce",
    linkLabel: "VIEW ON GITHUB",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
