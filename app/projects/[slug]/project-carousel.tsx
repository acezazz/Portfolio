"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";

type Slide = {
  src: string;
  alt: string;
  caption?: string;
};

export default function ProjectCarousel({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  if (!slides.length) return null;

  const current = slides[index];
  const total = slides.length;
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="case-carousel" aria-label="Project screenshots">
      <div className="case-carousel-bar">
        <span className="case-eyebrow">
          {pad(index + 1)} / {pad(total)}
        </span>
        {total > 1 && (
          <div className="case-carousel-controls">
            <button
              type="button"
              onClick={() => setIndex((index - 1 + total) % total)}
              aria-label="Previous screenshot"
            >
              <ArrowLeft size={14} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setIndex((index + 1) % total)}
              aria-label="Next screenshot"
            >
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      <figure className="case-hero-media">
        <Image
          src={current.src}
          alt={current.alt}
          width={1440}
          height={900}
          unoptimized
          priority
        />
      </figure>

      <div className="case-carousel-foot">
        <a
          className="case-fullsize"
          href={current.src}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open full size <ExternalLink size={12} aria-hidden="true" />
        </a>
        {current.caption && (
          <span className="case-caption">{current.caption}</span>
        )}
      </div>
    </section>
  );
}
