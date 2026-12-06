"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import ProjectGallery from "./project-gallery";
import consciousConnections from "../img/cc.png";
import sigamitPreview from "../img/sigamit.png";
import archivesPreview from "../img/archives.jpg";
import enrollmentPreview from "../img/enrollment.jpg";
import ecommPreview from "../img/ecomm.jpg";
import GithubActivity from "./github-activity";

import { ArrowUp, ChevronDown, GraduationCap, Mail } from "lucide-react";
import { siPhp, siCss, siTypescript, siLaravel, siAlpinedotjs, siTailwindcss, siShadcnui, siNodedotjs, siNextdotjs, siReact, siMysql, siWordpress, siElementor, siGit, siGithub, siHtml5, siJavascript, siFirebase, siClaude, siGooglegemini, siGithubcopilot, siFacebook, siInstagram, siDiscord, siFlutter, siDart, siSupabase, siPostgresql, siBootstrap } from "simple-icons";
const icons: Record<string, string> = { php: siPhp.path, css: siCss.path, typescript: siTypescript.path, laravel: siLaravel.path, alpinedotjs: siAlpinedotjs.path, tailwindcss: siTailwindcss.path, shadcnui: siShadcnui.path, nodedotjs: siNodedotjs.path, nextdotjs: siNextdotjs.path, react: siReact.path, mysql: siMysql.path, wordpress: siWordpress.path, elementor: siElementor.path, git: siGit.path, github: siGithub.path, html: siHtml5.path, javascript: siJavascript.path, firebase: siFirebase.path, claude: siClaude.path, gemini: siGooglegemini.path, copilot: siGithubcopilot.path, flutter: siFlutter.path, dart: siDart.path, supabase: siSupabase.path, postgresql: siPostgresql.path, bootstrap: siBootstrap.path };
const gmailCompose = "https://mail.google.com/mail/u/0/?fs=1&to=acesabando112@gmail.com&tf=cm";
const projects = [
  { number: "01", name: "Conscious Connections", type: "CAPSTONE PROJECT", role: "Full-Stack Developer", description: "A sex education platform where learners take lessons and quizzes, instructors manage learning activities, and guardians link their accounts to dependents.", detail: "I contributed to the Laravel backend and MySQL data workflows alongside the Blade interfaces. My work included screens and account flows for learners, guardians, instructors, and administrators.", features: "Learning modules, lessons & quizzes · Learner progress & gamification · Guardian-dependent accounts · Instructor management · Subscriptions & seminars · Administrative workflows", image: consciousConnections, url: "https://consciousconnections.online/", stack: "Laravel, PHP, MySQL, Blade, Alpine.js, Tailwind CSS, Eloquent ORM" },
  { number: "02", name: "Sigamit", type: "PERSONAL PLATFORM", role: "Full-Stack Developer", description: "An all-in-one personal automotive ownership platform for tracking maintenance, fuel economy, expenses, private documents, and verifiable digital vehicle passports.", detail: "I built the Next.js App Router frontend, Server Actions, and Supabase PostgreSQL schema with Row-Level Security, private storage buckets, and AI-assisted receipt scanning and vehicle lookup.", features: "Maintenance, fuel & expense timelines · Private OR/CR & insurance document vault · Shareable Digital Vehicle Passport & Trust Score · Financial & km/L analytics with CSV export · AI receipt scan & Garage Copilot", image: sigamitPreview, url: "https://github.com/acezazz/AutoLog", linkLabel: "VIEW ON GITHUB", stack: "Next.js, React, TypeScript, Supabase, PostgreSQL, Gemini AI" },
  { number: "03", name: "Archives", type: "MOBILE & WEB APP", role: "Mobile Developer", description: "A Threads-inspired social media and real-time messaging application with feeds, user profiles, chat reactions, and server-authoritative moderation.", detail: "I developed the Flutter client with Riverpod state management and GoRouter navigation, connected to Firebase Authentication, Cloud Firestore, Cloud Functions, and Cloudinary media storage.", features: "Social feed, replies, likes & archiving · Real-time 1-on-1 chat with emoji reactions · Follow graph & activity notifications · Content reporting & user suspension flows · Admin moderation dashboard & Cloud Functions", image: archivesPreview, url: "https://github.com/acezazz/MobileProject", linkLabel: "VIEW ON GITHUB", stack: "Flutter, Dart, Firebase, Cloud Firestore, Riverpod, Cloudinary" },
  { number: "04", name: "Student Enrollment & Queue System", type: "ACADEMIC SYSTEM", role: "Full-Stack Developer", description: "A multi-role academic enrollment web system supporting walk-in queues, student registration, fee assessment, scholarships, and official PDF receipt generation.", detail: "I built PHP controllers, MySQL queries, and role-specific views for administrators, cashier/registrar staff, and students, integrating FPDF for blue forms and receipts alongside online payment handling.", features: "Admin, staff & student portals · Walk-in enrollment & queue management · Course shifting & section assignment · Fee calculation & scholarship management · PDF official receipts & blue forms", image: enrollmentPreview, url: "https://github.com/acrosstheuniverse77/enrollment", linkLabel: "VIEW ON GITHUB", stack: "PHP, MySQL, Bootstrap, FPDF, Guzzle" },
  { number: "05", name: "S3A3 Construction Supply", type: "E-COMMERCE PLATFORM", role: "Full-Stack Developer", description: "An online hardware and construction supply storefront with shopping cart, Cash/GCash checkout, order tracking, and an admin sales reporting dashboard.", detail: "I implemented the customer catalog, cart, and checkout flows with prepared MySQL statements alongside the admin dashboard for inventory updates, sales charts, and PDF/Excel/CSV exports.", features: "Filterable product catalog & shopping cart · Cash & GCash checkout with order cancellation · Admin product & order management · Sales analytics charts · PDF, Excel & CSV report generation", image: ecommPreview, stack: "PHP, MySQL, JavaScript, Bootstrap, FPDF, PhpSpreadsheet" },
];

const technologyGroups = [
  { name: "Frontend Development", tools: [["HTML", "html"], ["CSS", "css"], ["Blade", "laravel"], ["Alpine.js", "alpinedotjs"], ["Tailwind CSS", "tailwindcss"], ["Bootstrap", "bootstrap"], ["Next.js", "nextdotjs"], ["React", "react"], ["shadcn/ui", "shadcnui"]] },
  { name: "Mobile Development", tools: [["Flutter", "flutter"]] },
  { name: "Backend Development", tools: [["Laravel", "laravel"], ["Supabase", "supabase"], ["Firebase Functions", "firebase"], ["Node.js", "nodedotjs"]] },
  { name: "Programming Languages", tools: [["JavaScript", "javascript"], ["TypeScript", "typescript"], ["PHP", "php"], ["Dart", "dart"]] },
  { name: "Databases", tools: [["MySQL", "mysql"], ["PostgreSQL", "postgresql"], ["Cloud Firestore", "firebase"]] },
  { name: "CMS & page builders", tools: [["WordPress", "wordpress"], ["Elementor", "elementor"]] },
  { name: "Development Tools", tools: [["Git", "git"], ["GitHub", "github"]] },
  { name: "AI-assisted tools", tools: [["Codex", "codex"], ["Claude", "claude"], ["Gemini", "gemini"], ["GitHub Copilot", "copilot"]] },
];

const primaryTools = [
  ["Laravel", "laravel"], ["PHP", "php"], ["MySQL", "mysql"], ["JavaScript", "javascript"],
  ["Tailwind CSS", "tailwindcss"], ["Node.js", "nodedotjs"], ["React", "react"], ["Git", "git"], ["GitHub", "github"],
];

function Technology({ name, icon }: { name: string; icon: string }) {
  return <span className="tool" data-icon={icon}>
    {icon === "codex" ? <Image src="/codex.png" className="tool-icon" alt="" width={14} height={14} unoptimized /> :
      <svg className="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><path d={icons[icon]} /></svg>}
    <span>{name}</span>
  </span>;
}

const subscribeToYear = () => () => {};

export default function Home() {
  const year = useSyncExternalStore(subscribeToYear, () => new Date().getFullYear(), () => null);
  const [sending, setSending] = useState(false);
  const [contactFeedback, setContactFeedback] = useState("");
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("section-entered");
        observer.unobserve(entry.target);
      }
    });
    document.querySelectorAll(".site main > .section, .connect-footer").forEach(section => {
      if (section.getBoundingClientRect().top >= window.innerHeight) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);
  function toggleTheme() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
    } catch { /* The current document still retains the selection. */ }
  }
  return (
    <div className="site">
      <header className="header wrap">
        <a className="logo" href="#top" aria-label="Ace Randyll Sabando home">AS<span>.</span></a>
        <nav aria-label="Main navigation"><a href="#work">Projects</a><a href="#stack">Tools</a><a href="#about">About</a><a href="#stats">Activity</a><a href="#contact">Contact</a></nav>
        <button type="button" className="theme-toggle" onClick={toggleTheme}><span className="theme-light"><span aria-hidden="true">&#9790;</span><span className="sr-only">Switch to dark mode</span></span><span className="theme-dark"><span aria-hidden="true">&#9728;</span><span className="sr-only">Switch to light mode</span></span></button>
      </header>
      <main id="top">
        <section className="hero wrap">
          <div className="hero-content"><div className="hero-copy"><h1>Ace Randyll Sabando</h1><p className="hero-role">Full-Stack Developer</p><p className="hero-bio">I&apos;m an IT student and developer who enjoys turning ideas into applications people can use. I like working across the stack, from the interface to the logic and data behind it.</p><div className="hero-actions"><a className="resume-primary" href="/resume" target="_blank" rel="noopener noreferrer" aria-label="View Resume (opens in a new tab)">View Resume</a><a className="resume-action" href="#contact">Contact Me</a></div></div><figure className="portrait"><Image src="/ace-sabando.jpg" alt="Portrait of Ace Randyll Sabando" width={961} height={1280} unoptimized priority /></figure></div>
          
        </section>
        <section id="work" className="section wrap work"><div className="section-heading"><div><h2>Projects<span className="period">.</span></h2></div></div>
          <ProjectGallery projects={projects} />
        </section>
        <section id="stack" className="section wrap stack-section">
          <div className="section-heading"><div><h2>Tools I use<span className="period">.</span></h2></div></div>
          <ul className="primary-stack">{primaryTools.map(([name, icon]) => <li key={name}><Technology name={name} icon={icon} /></li>)}</ul>
          <details className="stack-disclosure">
            <summary className="stack-toggle"><span className="stack-show">View full tech stack</span><span className="stack-hide">Show less</span><ChevronDown size={16} aria-hidden="true" /></summary>
            <div className="stack-rows">
              {technologyGroups.map(({ name, tools }) => {
                const additional = tools.filter(([tool]) => !primaryTools.some(([primary]) => primary === tool));
                if (!additional.length) return null;
                return (
                  <div className="stack-row" key={name}>
                    <h3>{name}</h3>
                    <ul>{additional.map(([tool, icon]) => (
                      <li key={tool}><Technology name={tool} icon={icon} /></li>
                    ))}</ul>
                  </div>
                );
              })}
            </div>
          </details>
        </section>
        <section id="about" className="section about" aria-labelledby="about-title">
          <div className="wrap">
            <div className="about-grid">
              <h2 id="about-title">My approach<span className="period">.</span></h2>
              <div className="about-copy">
                <ol role="list"><li>I start by figuring out what someone needs to do and where they might get stuck.</li><li>I break the work into smaller pieces and build the simplest version I can test.</li><li>I refine it as I find what could work better.</li></ol>
              </div>
            </div>
          </div>
        </section>
        <section id="education" className="section education" aria-labelledby="education-title">
          <div className="wrap">
            <div className="section-heading"><h2 id="education-title">Education<span className="period">.</span></h2></div>
            <div className="education-record">
              <h3><GraduationCap size={22} aria-hidden="true" /> Bachelor of Science in Information Technology</h3>
              <p>National College of Science and Technology</p>
              <dl>
                <div><dt>Status</dt><dd>Fourth-year student</dd></div>
                <div><dt>Expected graduation</dt><dd>April 2027</dd></div>
                <div className="education-gpa"><dt>GPA</dt><dd>1.191</dd></div>
              </dl>
            </div>
          </div>
        </section>
        <section id="stats" className="section" aria-label="GitHub contributions">
          <div className="wrap stats-calendar"><GithubActivity /></div>
        </section>
        <section id="contact" className="section wrap contact" aria-labelledby="contact-title">
          <div className="contact-layout">
            <div className="contact-intro">
              <h2 id="contact-title">Let&apos;s work together.</h2>
              <p>I’m looking for a <strong>486-hour software development internship</strong>. If your team builds web or mobile applications, I’d love to hear about the role.</p>
              <a href={gmailCompose} target="_blank" rel="noopener noreferrer">acesabando112@gmail.com</a>
              <details><summary>What should I include?</summary><p>Your team’s name, the kind of work involved, and the timeline are a good place to start.</p></details>
            </div>
            <form className="contact-form" onChange={() => setContactFeedback("")} onSubmit={async event => {
              event.preventDefault();
              if (sending) return;
              const form = event.currentTarget;
              const data = Object.fromEntries(new FormData(form));
              setSending(true);
              setContactFeedback("");
              try {
                const response = await fetch("/api/contact", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(data),
                });
                const result = await response.json();
                if (!response.ok) {
                  setContactFeedback(result.error);
                  return;
                }
                form.reset();
                setContactFeedback("Thanks. Your message was submitted for delivery.");
              } catch {
                setContactFeedback("Could not send your message. Please try again or use the email link.");
              } finally {
                setSending(false);
              }
            }}>
              <h3>Get in touch</h3>
              <label>Full name<input required name="name" maxLength={100} autoComplete="name" placeholder="Your name" /></label>
              <label>Email address<input required type="email" name="email" maxLength={254} autoComplete="email" placeholder="you@example.com" /></label>
              <label>Subject<input required name="subject" maxLength={150} placeholder="Internship opportunity" /></label>
              <label className="message-field">Message<textarea required name="message" maxLength={5000} rows={5} placeholder="Tell me about your team or project" /></label>
              <button className="resume-primary" type="submit" disabled={sending}>{sending ? "Sending..." : "Send Message"}</button>
              <p className="contact-feedback" role="status">{contactFeedback}</p>
            </form>
          </div>
        </section>
        </main>
      <footer className="connect-footer"><div className="wrap connect-inner"><div className="connect-identity"><strong>Ace Randyll Sabando</strong><span>Full-Stack Developer</span><small>&copy; {year} Ace Randyll Sabando</small></div><div className="connect-links"><h2>Connect</h2><a href={gmailCompose} target="_blank" rel="noopener noreferrer"><Mail size={16} aria-hidden="true" />acesabando112@gmail.com</a>{[["GitHub", "https://github.com/acezazz", siGithub.path], ["Discord", "https://discord.com/users/591518381635796993", siDiscord.path]].map(([label, url, path]) => <a key={label} href={url} target="_blank" rel="noopener noreferrer"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={path} /></svg>{label}</a>)}<a href="https://www.facebook.com/acesabandoz" target="_blank" rel="noopener noreferrer"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={siFacebook.path} /></svg> Facebook</a>
          <a href="https://www.instagram.com/acesabando_/" target="_blank" rel="noopener noreferrer"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={siInstagram.path} /></svg> Instagram</a><a href="#top"><ArrowUp size={16} aria-hidden="true" /> Back to top</a></div></div></footer>
    </div>
  );
}
