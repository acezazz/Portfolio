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
          <p>Full-Stack Developer · Thesis Project · Dec 2025–Nov 2026</p>
          <ul>
            <li>Contributed to a web-based sex education platform with learning modules, lessons, quizzes, and learner progress tracking.</li>
            <li>Implemented application functionality using Laravel, PHP, Blade, Alpine.js, and MySQL.</li>
            <li>Used Eloquent ORM, request validation, and authorization to support data management, application security, and role-based access control.</li>
            <li>Participated in testing, debugging, feature implementation, and deployment-related development tasks.</li>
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
          <p><strong>Languages:</strong> JavaScript, TypeScript, PHP, SQL, HTML, CSS</p>
          <p><strong>Frameworks &amp; Libraries:</strong> React.js, Next.js, Node.js, Laravel, Tailwind CSS, Alpine.js, Blade</p>
          <p><strong>Developer Tools:</strong> Git, GitHub, Visual Studio Code, npm, Vercel, PostgreSQL, Vitest, Figma, shadcn/ui</p>
          <p><strong>Workflows:</strong> AI-assisted development, agentic coding, prompt engineering, specification-driven development, test-driven development</p>
        </section>
      </article>
    </main>
  );
}
