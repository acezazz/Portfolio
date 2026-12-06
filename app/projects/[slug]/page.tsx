import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { getProjectBySlug, projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found | Ace Randyll Sabando" };
  return {
    title: `${project.name} | Ace Randyll Sabando`,
    description: project.description,
  };
}

export default async function ProjectCaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const prevProject = index > 0 ? projects[index - 1] : null;
  const nextProject = index < projects.length - 1 ? projects[index + 1] : null;

  return (
    <div className="site">
      <header className="header wrap">
        <Link className="logo" href="/" aria-label="Ace Randyll Sabando home">
          AS<span>.</span>
        </Link>
        <nav aria-label="Case study navigation">
          <Link href="/#work">
            <ArrowLeft size={14} aria-hidden="true" /> All Projects
          </Link>
          <Link href="/resume">Resume</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
      </header>

      <main className="case-study">
        <div className="wrap">
        <header className="case-header">
          <p className="case-eyebrow">
            {project.number} / {project.type}
          </p>
          <h1>{project.name}</h1>
          <p className="case-lead">{project.description}</p>

          <dl className="case-meta">
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{project.status}</dd>
            </div>
            <div>
              <dt>Timeline</dt>
              <dd>{project.year}</dd>
            </div>
            <div>
              <dt>Stack</dt>
              <dd>{project.stack}</dd>
            </div>
          </dl>

          {project.url && (
            <div className="case-actions">
              <a
                className="resume-primary"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.linkLabel ?? "VISIT LIVE SITE"}{" "}
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            </div>
          )}
        </header>

        {project.image ? (
          <figure className="case-hero-media">
            <Image
              src={project.image}
              alt={project.imageAlt ?? `${project.name} screenshot`}
              width={1440}
              height={900}
              unoptimized
              priority
            />
          </figure>
        ) : (
          project.architectureModules && (
            <section
              className="case-arch-panel"
              aria-label={`${project.name} architecture overview`}
            >
              <div className="case-arch-head">
                <span className="case-eyebrow">ARCHITECTURE OVERVIEW</span>
                <small>
                  Real device/emulator screenshots pending local Flutter SDK setup
                </small>
              </div>
              <div className="case-arch-grid">
                {project.architectureModules.map((mod) => (
                  <div className="case-arch-item" key={mod.label}>
                    <strong>{mod.label}</strong>
                    <p>{mod.detail}</p>
                  </div>
                ))}
              </div>
            </section>
          )
        )}

        <section className="case-grid" aria-label="Problem and verified contribution">
          <div className="case-block">
            <h2>Problem &amp; Purpose</h2>
            <p>{project.problem}</p>
          </div>
          <div className="case-block">
            <h2>My Verified Contribution</h2>
            <p>{project.detail}</p>
          </div>
        </section>

        <section className="case-grid" aria-label="Features and highlights">
          <div className="case-block">
            <h2>Implemented Features</h2>
            <ul>
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
          <div className="case-block">
            <h2>Technical Highlights</h2>
            <ul>
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
            {project.challenges && project.challenges.length > 0 && (
              <>
                <h2 className="case-subheading">Challenges &amp; Status Notes</h2>
                <ul>
                  {project.challenges.map((challenge) => (
                    <li key={challenge}>{challenge}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </section>

        {project.screenshots && project.screenshots.length > 0 && (
          <section className="case-screenshots" aria-label="Additional screens">
            <h2>Captured Screens</h2>
            <div className="case-screenshots-grid">
              {project.screenshots.map((shot) => (
                <figure className="case-shot" key={shot.src}>
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={1440}
                    height={900}
                    unoptimized
                  />
                  <figcaption>{shot.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        <nav className="case-nav" aria-label="Other projects">
          {prevProject ? (
            <Link className="case-nav-link" href={`/projects/${prevProject.slug}`}>
              <span>
                <ArrowLeft size={14} aria-hidden="true" /> Previous
              </span>
              <strong>{prevProject.name}</strong>
            </Link>
          ) : (
            <span />
          )}
          {nextProject && (
            <Link
              className="case-nav-link case-nav-next"
              href={`/projects/${nextProject.slug}`}
            >
              <span>
                Next <ArrowRight size={14} aria-hidden="true" />
              </span>
              <strong>{nextProject.name}</strong>
            </Link>
          )}
        </nav>
        </div>
      </main>
    </div>
  );
}
