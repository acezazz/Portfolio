import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { getProjectBySlug, projects } from "@/lib/projects";
import ProjectCarousel from "./project-carousel";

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

export default function ProjectCaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="site">
          <main className="case-study">
            <div className="wrap">
              <p className="case-eyebrow">Loading project overview…</p>
            </div>
          </main>
        </div>
      }
    >
      <ProjectCaseStudyContent params={params} />
    </Suspense>
  );
}

async function ProjectCaseStudyContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const relatedProject = projects[(index + 1) % projects.length];

  const slides = [
    ...(project.image
      ? [
          {
            src: project.image,
            alt: project.imageAlt ?? `${project.name} screenshot`,
          },
        ]
      : []),
    ...(project.screenshots ?? []),
  ];

  return (
    <div className="site">
      <main className="case-study">
        <div className="wrap">
          <Link className="case-back" href="/#work">
            <ArrowLeft size={14} aria-hidden="true" /> All projects
          </Link>

          <header className="case-header">
            <p className="case-eyebrow">{project.number}</p>
            <h1>{project.name}</h1>
            <p className="case-lead">{project.description}</p>

            <div className="case-meta-row">
              <dl className="case-meta">
                <div>
                  <dt>PROJECT TYPE</dt>
                  <dd>{project.type}</dd>
                </div>
                <div>
                  <dt>BUILT WITH</dt>
                  <dd>{project.stack.replace(/, /g, " · ")}</dd>
                </div>
                <div>
                  <dt>ROLE</dt>
                  <dd>{project.role}</dd>
                </div>
              </dl>
              {project.url && (
                <a
                  className="case-pill-btn"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.linkLabel ?? "Live site"}{" "}
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              )}
            </div>
          </header>

          <ProjectCarousel slides={slides} />

          <section className="case-section" aria-label="Project overview">
            <p className="case-section-label">OVERVIEW</p>
            <div className="case-overview">
              <p>
                <strong>The problem.</strong> {project.problem}
              </p>
              <p>
                <strong>What I built.</strong> {project.detail}
              </p>
              <p>
                <strong>Why it helps.</strong> {project.whyItHelps}
              </p>
            </div>
          </section>

          <section className="case-section" aria-label="Key features">
            <p className="case-section-label">KEY FEATURES</p>
            <ul className="case-features-grid">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </section>

          <section className="case-section case-outcome" aria-label="Project outcome">
            <h2>Project outcome</h2>
            <p>{project.outcome}</p>
          </section>

          <section className="case-section case-related" aria-label="Related project">
            <p className="case-section-label">RELATED PROJECT</p>
            <Link
              className="case-related-link"
              href={`/projects/${relatedProject.slug}`}
            >
              <span>{relatedProject.name}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </section>
        </div>
      </main>
    </div>
  );
}
