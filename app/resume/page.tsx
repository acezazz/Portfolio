import Link from "next/link";

export default function ResumePreview() {
  return (
    <main className="resume-preview">
      <header>
        <Link href="/">Back to portfolio</Link>
        <a className="resume-primary" href="/resume.pdf" download="Ace-Randyll-Sabando-Resume.pdf">Download PDF</a>
      </header>
      <article className="resume-sheet" aria-labelledby="resume-name">
        <h1 id="resume-name">Ace Randyll Sabando</h1>
        <address>
          <a href="mailto:acesabando112@gmail.com">acesabando112@gmail.com</a>
          <a href="https://github.com/acezazz">github.com/acezazz</a>
          <a href="tel:+639309191103">+63 930 919 1103</a>
          <span>Cavite, Philippines</span>
        </address>
        <section>
          <h2>Professional Summary</h2>
          <p>Fourth-year BS Information Technology student with hands-on experience developing full-stack web applications through academic and independent projects. Experienced in backend development, database integration, authentication, access control, and frontend implementation. Familiar with AI-assisted development, specification-driven workflows, and software testing.</p>
        </section>
        <section>
          <h2>Projects &amp; Development Experience</h2>
          <h3>Conscious Connections · Educational Learning Platform</h3>
          <p>Full-Stack Developer · Academic Capstone · Dec 2025–Nov 2026</p>
          <ul>
            <li>Contributed to a web-based sex education platform with learning modules, lessons, quizzes, and learner progress tracking.</li>
            <li>Implemented application functionality using Laravel, PHP, Blade, Alpine.js, and MySQL.</li>
            <li>Used Eloquent ORM, request validation, and authorization to support data management, application security, and role-based access control.</li>
            <li>Participated in testing, debugging, feature implementation, and deployment-related development tasks.</li>
          </ul>
          <h3>Sigamit · Automotive Ownership Platform</h3>
          <p>Solo Full-Stack Developer · Personal Project · 2026</p>
          <ul>
            <li>Built a full-stack vehicle maintenance, fuel, expense, and private document vault platform using Next.js 16, React 19, TypeScript, and Supabase.</li>
            <li>Designed 6 PostgreSQL migrations with Row-Level Security (RLS), private Storage streams, and verifiable Digital Vehicle Passports.</li>
            <li>Verified core domain logic with 20/20 passing unit tests (<code>node:test</code>), strict TypeScript checks, and ESLint.</li>
          </ul>
          <h3>Archives · Social &amp; Real-Time Messaging App</h3>
          <p>Mobile Developer · Academic Project · 2026</p>
          <ul>
            <li>Developed a Threads-inspired Flutter application with Riverpod state management, GoRouter, Firebase Auth, Cloud Firestore, and Cloudinary.</li>
            <li>Implemented feeds, real-time 1-on-1 chat with emoji reactions, content reporting, and server-authoritative Cloud Functions moderation.</li>
          </ul>
          <h3>Student Enrollment &amp; Queue System</h3>
          <p>Full-Stack Developer · Academic Team Project · 2025</p>
          <ul>
            <li>Built the Admin Panel (course, section, and subject management), Student Portal, and Guzzle-based Online Payment flow using PHP and MySQL.</li>
          </ul>
          <h3>AI-Assisted Development</h3>
          <p>Self-Directed Practice · 2024–Present</p>
          <ul>
            <li>Use AI coding agents for implementation planning, development, debugging, and refactoring.</li>
            <li>Apply specification-driven development and structured task planning to guide implementation.</li>
            <li>Use testing and manual verification to identify issues and validate changes.</li>
          </ul>
        </section>
        <section>
          <h2>Education</h2>
          <h3>National College of Science and Technology</h3>
          <p>BS Information Technology · Expected graduation April 2027 · GPA 1.191</p>
        </section>
        <section>
          <h2>Technical Skills</h2>
          <p><strong>Languages:</strong> JavaScript, TypeScript, PHP, Dart, SQL, HTML, CSS</p>
          <p><strong>Frameworks &amp; Libraries:</strong> React.js, Next.js, Node.js, Laravel, Flutter, Tailwind CSS, Alpine.js, Blade</p>
          <p><strong>Developer Tools &amp; Databases:</strong> Git, GitHub, Visual Studio Code, npm, Vercel, Supabase, Firebase, PostgreSQL, MySQL, Vitest, Figma, shadcn/ui</p>
          <p><strong>Workflows:</strong> AI-assisted development, agentic coding, prompt engineering, specification-driven development, test-driven development</p>
        </section>
      </article>
    </main>
  );
}
