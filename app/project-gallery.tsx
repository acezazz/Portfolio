import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";

export default function ProjectGallery({ projects }: { projects: Project[] }) {
  return (
    <div className="gallery">
      {projects.map((project) => (
        <article
          className={project.number === "01" ? "featured-card" : undefined}
          key={project.number}
        >
          <Link
            href={`/projects/${project.slug}`}
            className={`gallery-item ${project.number === "01" ? "featured-project" : ""}`}
            aria-label={`View ${project.name} project overview`}
          >
            <div
              className={`gallery-image ${project.image ? "" : "gallery-placeholder"}`}
            >
              {project.image ? (
                <Image
                  src={project.image}
                  alt={project.imageAlt ?? `${project.name} screenshot`}
                  width={1440}
                  height={900}
                  unoptimized
                />
              ) : (
                <span>
                  {project.name === "Archives" ? "A" : "AS."}
                  <small>
                    {project.name === "Archives"
                      ? "Flutter · Firebase · Riverpod"
                      : "Next.js · TypeScript"}
                  </small>
                </span>
              )}
            </div>
            <span className="gallery-info">
              <span>
                <small className="gallery-kind">
                  {project.number === "01"
                    ? "Featured project / Capstone"
                    : project.type}
                </small>
                <strong>{project.name}</strong>
                <small>{project.role}</small>
                <span className="gallery-description">
                  {project.description}
                </span>
                <span className="gallery-stack">
                  {project.stack
                    .split(", ")
                    .slice(0, 3)
                    .map((tool) => (
                      <span key={tool}>{tool}</span>
                    ))}
                </span>
                <span className="gallery-case">View overview →</span>
              </span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </span>
          </Link>
        </article>
      ))}
    </div>
  );
}
