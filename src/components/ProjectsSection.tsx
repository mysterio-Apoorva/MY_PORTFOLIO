import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, Trophy } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolio';
import { CircuitBackdrop } from './CircuitBackdrop';

function ProjectVisual({ project }: { project: (typeof FEATURED_PROJECTS)[number] }) {
  const [showAlt, setShowAlt] = useState(false);
  const src = showAlt && project.secondaryImage ? project.secondaryImage : project.image;
  const caption = showAlt && project.secondaryCaption ? project.secondaryCaption : project.imageCaption;

  return (
    <div className="relative flex min-h-[260px] flex-col overflow-hidden rounded-[26px] border border-white/10 bg-[#110f12] lg:min-h-0">
      <img
        src={src}
        alt={project.imageAlt}
        loading="lazy"
        decoding="async"
        className="h-full w-full flex-1 object-cover object-top"
      />
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#0d0b0d]/95 px-4 py-2.5">
        <span className="font-mono text-[11px] text-[#e8e3dc]">{caption}</span>
        {project.secondaryImage && (
          <button
            type="button"
            onClick={() => setShowAlt((v) => !v)}
            className="rounded-full border border-[#d4af37]/50 bg-[#d4af37]/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#f2d06b] transition hover:bg-[#d4af37]/30"
          >
            {showAlt ? 'Show Main View' : 'View Diagram / Screen 2'}
          </button>
        )}
      </div>
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative isolate z-10 -mt-14 rounded-t-[44px] bg-[#0a0a0c] px-4 pb-16 pt-24 sm:rounded-t-[60px] md:px-10 md:pt-32"
    >
      <CircuitBackdrop opacity={0.35} />

      <h2 id="projects-title" className="section-heading hero-heading">
        Projects
      </h2>

      <div className="mx-auto mb-8 mt-10 flex max-w-[1480px] items-center justify-between px-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#b5ada4]">
        <span>Selected work · Resume &amp; GitHub highlights</span>
        <span className="text-[#f2d06b]">01 — 0{FEATURED_PROJECTS.length}</span>
      </div>

      {/* Anurag-inspired sticky-stacking full cards with REAL project images & deep technical writeups */}
      <div className="mx-auto max-w-[1480px] pb-10">
        {FEATURED_PROJECTS.map((proj, idx) => (
          <div key={proj.id} className="project-slot" style={{ '--index': idx } as React.CSSProperties}>
            <article
              aria-labelledby={`proj-title-${idx}`}
              className="flex flex-col rounded-[34px] border p-5 shadow-[0_-14px_48px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:rounded-[48px] sm:p-7 lg:min-h-[clamp(540px,82svh,760px)]"
              style={{
                borderColor: `${proj.accent}52`,
                background: `radial-gradient(ellipse at 0% 0%, ${proj.accent}1f, transparent 56%), radial-gradient(ellipse at 100% 100%, rgba(200,30,50,0.12), transparent 60%), linear-gradient(135deg, rgba(26,21,23,0.97), rgba(12,10,12,0.99))`,
              }}
            >
              {/* Top Row */}
              <div className="mb-5 flex flex-wrap items-center gap-4 border-b border-white/10 pb-4 sm:gap-6">
                <span aria-hidden="true" className="text-5xl font-black leading-none tracking-[-0.06em] sm:text-7xl lg:text-8xl" style={{ color: proj.accent }}>
                  {proj.index}
                </span>
                <div className="min-w-[180px] flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-mono text-[11px] uppercase tracking-[0.11em] text-[#c7c0b8]">
                      {proj.category} / {proj.context}
                    </p>
                    {proj.badge && (
                      <span
                        className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#0a0a0c]"
                        style={{ backgroundColor: proj.accent }}
                      >
                        <Trophy className="h-3 w-3" aria-hidden="true" /> {proj.badge}
                      </span>
                    )}
                  </div>
                  <h3 id={`proj-title-${idx}`} className="mt-0.5 text-2xl font-semibold uppercase tracking-[-0.02em] text-white sm:text-4xl lg:text-[44px]">
                    {proj.name}
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  {proj.liveUrl && (
                    <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="cta-gold !min-h-[42px] !px-5">
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /> {proj.liveLabel ?? 'Live'}
                    </a>
                  )}
                  <a href={proj.repoUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${proj.name} on GitHub`} className="github-pill !min-h-[42px] !px-5">
                    <Github className="h-4 w-4" aria-hidden="true" /> GitHub <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* 40fr / 60fr Body matching Anurag's anatomy */}
              <div className="grid flex-1 gap-4 lg:grid-cols-[43fr_57fr]">
                {/* Left Copy Stack */}
                <div className="flex flex-col gap-3">
                  <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
                    <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.15em]" style={{ color: proj.accent }}>
                      The Idea &amp; Problem
                    </span>
                    <p className="text-sm font-medium leading-relaxed text-[#f8f6f2] sm:text-[15px]">
                      {proj.tagline}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#cbc4bc] sm:text-sm">
                      {proj.problem}
                    </p>
                  </div>

                  <div className="flex-1 rounded-[24px] border border-white/10 bg-[#0a090b]/75 p-5">
                    <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.15em]" style={{ color: proj.accent }}>
                      Under the Hood &amp; Engineering Depth
                    </span>
                    <p className="text-xs leading-relaxed text-[#e0dad3] sm:text-[14px]">
                      {proj.architecture}
                    </p>
                    <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#cfc8c0]">
                      {proj.technicalHighlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: proj.accent }} aria-hidden="true" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Metrics inline strip */}
                    <div className={`mt-4 grid gap-2 ${proj.metrics.length >= 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'}`}>
                      {proj.metrics.map((m) => (
                        <div key={m.label} className="rounded-xl border border-white/10 bg-white/[0.03] px-2.5 py-2 text-center">
                          <span className="block text-lg font-bold leading-tight text-white">{m.value}</span>
                          <span className="block font-mono text-[9.5px] uppercase text-[#b5ada4]">{m.label}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech tags ALWAYS visible on tablet/desktop/mobile */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {proj.tags.map((tag) => (
                        <span key={tag} className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10.5px] text-[#e8e3dc]">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Real Project Visual / Diagram */}
                <ProjectVisual project={proj} />
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
