"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import type { Project } from "@/lib/projects";

export default function ProjectGallery({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (selected) dialog.current?.showModal();
  }, [selected]);

  return (
    <>
      <div className="gallery">
        {projects.map((project) => (
          <article
            className={project.number === "01" ? "featured-card" : undefined}
            key={project.number}
          >
            <button
              className={`gallery-item ${project.number === "01" ? "featured-project" : ""}`}
              type="button"
              aria-haspopup="dialog"
              onClick={() => setSelected(project)}
              aria-label={`View ${project.name} project details`}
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
                  <span className="gallery-case">View case study →</span>
                </span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </span>
            </button>
          </article>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="project-dialog-title"
        className="project-dialog"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current?.close();
        }}
      >
        {selected && (
          <article>
            <div className="dialog-head">
              <span>
                {selected.number} · {selected.type}
              </span>
              <button
                onClick={() => dialog.current?.close()}
                aria-label="Close project details"
              >
                <X size={20} />
              </button>
            </div>
            <h3 id="project-dialog-title">{selected.name}</h3>
            <p className="dialog-role">
              {selected.role} · {selected.status}
            </p>
            {selected.image && (
              <Image
                className="dialog-image"
                src={selected.image}
                alt={selected.imageAlt ?? `${selected.name} screenshot`}
                width={1440}
                height={900}
                unoptimized
              />
            )}
            <p>{selected.description}</p>
            <div className="dialog-detail">
              <strong>My verified contribution</strong>
              <p>{selected.detail}</p>
            </div>
            <div className="dialog-detail">
              <strong>What the project includes</strong>
              <ul>
                {selected.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
            <div className="dialog-detail">
              <strong>Technologies</strong>
              <p>{selected.stack}</p>
            </div>
            <div className="dialog-actions">
              <Link
                className="live-link"
                href={`/projects/${selected.slug}`}
                onClick={() => dialog.current?.close()}
              >
                READ FULL CASE STUDY →
              </Link>
              {selected.url && (
                <a
                  className="live-link"
                  href={selected.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {selected.linkLabel ?? "VISIT LIVE SITE"} ↗
                </a>
              )}
            </div>
          </article>
        )}
      </dialog>
    </>
  );
}
