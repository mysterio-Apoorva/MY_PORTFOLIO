import { useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, ExternalLink, Github, Plus, Trophy } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolio';
import { CircuitBackdrop } from './CircuitBackdrop';

function ProjectVisual({ project, compact = false }: { project: (typeof FEATURED_PROJECTS)[number]; compact?: boolean }) {
  const [showAlt, setShowAlt] = useState(false);
  const src = showAlt && project.secondaryImage ? project.secondaryImage : project.image;
  const caption = showAlt && project.secondaryCaption ? project.secondaryCaption : project.imageCaption;

  return (
    <div
      className={`relative flex flex-col overflow-hidden border border-white/10 bg-[#110f12] ${
        compact ? 'rounded-2xl' : 'min-h-[260px] rounded-[26px] lg:min-h-0'
      }`}
    >
      <img
        src={src}
        alt={project.imageAlt}
        loading="lazy"
        decoding="async"
        className={`w-full object-cover object-top ${compact ? 'aspect-[16/10]' : 'h-full flex-1'}`}
      />
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#0d0b0d]/95 px-3 py-2">
        <span className="truncate font-mono text-[10px] text-[#e8e3dc] md:text-[11px]">{caption}</span>
        {project.secondaryImage && (
          <button
            type="button"
            onClick={() => setShowAlt((v) => !v)}
            className="shrink-0 rounded-full border border-[#d4af37]/50 bg-[#d4af37]/15 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.06em] text-[#f2d06b] transition hover:bg-[#d4af37]/30"
          >
            {showAlt ? 'Main View' : 'View 2'}
          </button>
        )}
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const goTo = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(FEATURED_PROJECTS.length - 1, index));
    el.scrollTo({ left: clamped * (el.clientWidth + 12), behavior: 'smooth' });
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative isolate z-10 -mt-10 rounded-t-[36px] bg-[#0a0a0c] px-4 pb-12 pt-16 sm:rounded-t-[60px] md:-mt-14 md:px-10 md:pb-16 md:pt-32"
    >
      <CircuitBackdrop opacity={0.35} />

      <h2 id="projects-title" className="section-heading hero-heading">
        Projects
      </h2>

      {/* MOBILE: Compact horizontal swipe carousel (cuts ~5,500px of scrolling!) */}
      <div className="mt-6 md:hidden">
        <div className="mb-3 flex items-center justify-between px-1">
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#f2d06b]" aria-live="polite">
            {String(activeIdx + 1).padStart(2, '0')} / {String(FEATURED_PROJECTS.length).padStart(2, '0')} · Swipe
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => goTo(activeIdx - 1)}
              disabled={activeIdx === 0}
              aria-label="Previous project"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goTo(activeIdx + 1)}
              disabled={activeIdx === FEATURED_PROJECTS.length - 1}
              aria-label="Next project"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={(e) => {
            const el = e.currentTarget;
            const i = Math.round(el.scrollLeft / Math.max(1, el.clientWidth + 12));
            setActiveIdx(Math.max(0, Math.min(FEATURED_PROJECTS.length - 1, i)));
          }}
          className="cert-viewport flex snap-x snap-mandatory scroll-px-0 gap-3 pb-2"
        >
          {FEATURED_PROJECTS.map((proj) => (
            <article
              key={`m-${proj.id}`}
              className="flex w-full shrink-0 snap-start flex-col rounded-[26px] border p-4"
              style={{
                borderColor: `${proj.accent}55`,
                background: `radial-gradient(ellipse at 0 0, ${proj.accent}20, transparent 58%), #141114`,
              }}
            >
              <ProjectVisual project={proj} compact />

              <div className="mt-3.5 flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em]" style={{ color: proj.accent }}>
                      {proj.index} · {proj.category}
                    </span>
                    {proj.badge && (
                      <span
                        className="inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-[#0a0a0c]"
                        style={{ backgroundColor: proj.accent }}
                      >
                        <Trophy className="h-2.5 w-2.5" aria-hidden="true" /> {proj.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-0.5 text-xl font-bold uppercase text-white">{proj.name}</h3>
                </div>
              </div>

              <p className="mt-2 text-[13px] leading-relaxed text-[#e8e3dc]">{proj.tagline}</p>

              {/* Compact 3-metric row */}
              <div className={`mt-3 grid gap-1.5 ${proj.metrics.length >= 4 ? 'grid-cols-4' : 'grid-cols-3'}`}>
                {proj.metrics.map((m) => (
                  <div key={m.label} className="rounded-xl border border-white/10 bg-white/[0.04] px-1.5 py-2 text-center">
                    <span className="block text-sm font-bold leading-none text-white">{m.value}</span>
                    <span className="mt-1 block truncate font-mono text-[8.5px] uppercase text-[#b5ada4]">{m.label}</span>
                  </div>
                ))}
              </div>

              {/* Expandable technical deep-dive */}
              <details className="group mt-3 border-y border-white/10">
                <summary className="flex min-h-[42px] cursor-pointer list-none items-center justify-between font-mono text-[11px] uppercase tracking-[0.1em] text-[#f2d06b]">
                  <span>Under the hood &amp; tech stack</span>
                  <Plus className="h-4 w-4 transition-transform group-open:rotate-45" aria-hidden="true" />
                </summary>
                <div className="pb-3.5 text-xs leading-relaxed text-[#cfc8c0]">
                  <p>{proj.architecture}</p>
                  <ul className="mt-2 space-y-1">
                    {proj.technicalHighlights.slice(0, 3).map((h) => (
                      <li key={h} className="flex items-start gap-1.5">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full" style={{ backgroundColor: proj.accent }} />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-2.5 flex flex-wrap gap-1">
                    {proj.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-white/15 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-[#e8e3dc]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </details>

              <div className="mt-3.5 flex items-center gap-2">
                {proj.liveUrl && (
                  <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="cta-gold flex-1 !min-h-[40px] !px-3">
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /> Live
                  </a>
                )}
                <a href={proj.repoUrl} target="_blank" rel="noopener noreferrer" className="github-pill flex-1 !min-h-[40px] !px-3">
                  <Github className="h-3.5 w-3.5" aria-hidden="true" /> GitHub
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Dots pagination */}
        <div className="mt-3 flex items-center justify-center gap-1.5">
          {FEATURED_PROJECTS.map((proj, i) => (
            <button
              key={proj.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show ${proj.name}`}
              aria-current={activeIdx === i ? 'true' : undefined}
              className="flex h-6 items-center px-0.5"
            >
              <span
                className={`block h-1.5 rounded-full transition-all ${
                  activeIdx === i ? 'w-5 bg-[#d4af37]' : 'w-1.5 bg-white/30'
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      {/* DESKTOP: Full Anurag sticky-stacking deck */}
      <div className="mx-auto mb-8 mt-10 hidden max-w-[1480px] items-center justify-between px-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#b5ada4] md:flex">
        <span>Selected work · Resume &amp; GitHub highlights</span>
        <span className="text-[#f2d06b]">01 — 0{FEATURED_PROJECTS.length}</span>
      </div>

      <div className="mx-auto hidden max-w-[1480px] pb-10 md:block">
        {FEATURED_PROJECTS.map((proj, idx) => (
          <div key={proj.id} className="project-slot" style={{ '--index': idx } as React.CSSProperties}>
            <article
              aria-labelledby={`proj-title-${idx}`}
              className="flex flex-col rounded-[48px] border p-7 shadow-[0_-14px_48px_rgba(0,0,0,0.55)] backdrop-blur-xl lg:min-h-[clamp(540px,82svh,760px)]"
              style={{
                borderColor: `${proj.accent}52`,
                background: `radial-gradient(ellipse at 0% 0%, ${proj.accent}1f, transparent 56%), radial-gradient(ellipse at 100% 100%, rgba(200,30,50,0.12), transparent 60%), linear-gradient(135deg, rgba(26,21,23,0.97), rgba(12,10,12,0.99))`,
              }}
            >
              <div className="mb-5 flex flex-wrap items-center gap-6 border-b border-white/10 pb-4">
                <span aria-hidden="true" className="text-7xl font-black leading-none tracking-[-0.06em] lg:text-8xl" style={{ color: proj.accent }}>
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
                  <h3 id={`proj-title-${idx}`} className="mt-0.5 text-4xl font-semibold uppercase tracking-[-0.02em] text-white lg:text-[44px]">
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

              <div className="grid flex-1 gap-4 lg:grid-cols-[43fr_57fr]">
                <div className="flex flex-col gap-3">
                  <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
                    <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.15em]" style={{ color: proj.accent }}>
                      The Idea &amp; Problem
                    </span>
                    <p className="text-[15px] font-medium leading-relaxed text-[#f8f6f2]">{proj.tagline}</p>
                    <p className="mt-2 text-sm leading-relaxed text-[#cbc4bc]">{proj.problem}</p>
                  </div>

                  <div className="flex-1 rounded-[24px] border border-white/10 bg-[#0a090b]/75 p-5">
                    <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.15em]" style={{ color: proj.accent }}>
                      Under the Hood &amp; Engineering Depth
                    </span>
                    <p className="text-[14px] leading-relaxed text-[#e0dad3]">{proj.architecture}</p>
                    <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#cfc8c0]">
                      {proj.technicalHighlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: proj.accent }} aria-hidden="true" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className={`mt-4 grid gap-2 ${proj.metrics.length >= 4 ? 'grid-cols-4' : 'grid-cols-3'}`}>
                      {proj.metrics.map((m) => (
                        <div key={m.label} className="rounded-xl border border-white/10 bg-white/[0.03] px-2.5 py-2 text-center">
                          <span className="block text-lg font-bold leading-tight text-white">{m.value}</span>
                          <span className="block font-mono text-[9.5px] uppercase text-[#b5ada4]">{m.label}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {proj.tags.map((tag) => (
                        <span key={tag} className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10.5px] text-[#e8e3dc]">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <ProjectVisual project={proj} />
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
