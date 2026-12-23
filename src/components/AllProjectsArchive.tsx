import { useMemo, useState } from 'react';
import { ExternalLink, GitFork, Github, Search, Sparkles } from 'lucide-react';
import { ARCHIVE_PROJECTS, PROFILE } from '../data/portfolio';

type FilterTab = 'all' | 'original' | 'opensource';

export function AllProjectsArchive() {
  const [tab, setTab] = useState<FilterTab>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARCHIVE_PROJECTS.filter((p) => {
      if (tab !== 'all' && p.kind !== tab) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.language.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [tab, query]);

  const origCount = ARCHIVE_PROJECTS.filter((p) => p.kind === 'original').length;
  const ossCount = ARCHIVE_PROJECTS.filter((p) => p.kind === 'opensource').length;

  return (
    <section
      id="archive"
      aria-labelledby="archive-title"
      className="relative px-6 py-24 md:px-10"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Prominent Open Source Contributor Spotlight */}
        <div className="mb-14 rounded-[28px] border border-[#d4af37]/40 bg-gradient-to-r from-[#231014] via-[#171214] to-[#1f190f] p-7 sm:p-9">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#c81e32] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-white">
                <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
                Open Source Contributor · GSSoC ’26
              </span>
              <h2 className="mt-3 text-3xl font-bold uppercase tracking-[-0.02em] text-white sm:text-4xl">
                Selected out of 35,000+ applicants.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#e0dad3] sm:text-base">
                Accepted into <strong className="text-[#f2d06b]">GirlScript Summer of Code 2026</strong> in both
                the <strong>Open Source Track</strong> and <strong>AI / Agents Track</strong> (May–Aug 2026).
                Shipping merged PRs across React, Next.js, TypeScript, CSS, and developer-tooling repos.
              </p>
            </div>
            <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer" className="cta-gold shrink-0">
              <Sparkles className="h-4 w-4" aria-hidden="true" /> View GitHub Profile
            </a>
          </div>
        </div>

        <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#f2d06b]">
              Complete GitHub Index · Every Repository Included
            </p>
            <h2 id="archive-title" className="mt-1 text-3xl font-bold uppercase tracking-[-0.02em] text-white sm:text-5xl">
              More Builds &amp; Open Source
            </h2>
          </div>

          <label className="relative w-full lg:w-72">
            <span className="sr-only">Search repositories</span>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#b5ada4]" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search repos, stack..."
              className="min-h-[44px] w-full rounded-full border border-white/15 bg-white/[0.04] pl-10 pr-4 text-sm text-white placeholder:text-[#a19990] focus:border-[#d4af37] focus:outline-none"
            />
          </label>
        </div>

        <div role="tablist" aria-label="Filter repositories" className="mb-7 flex flex-wrap gap-2">
          {[
            { id: 'all', label: `All (${ARCHIVE_PROJECTS.length})` },
            { id: 'original', label: `Original Builds (${origCount})` },
            { id: 'opensource', label: `Open Source & Forks (${ossCount})` },
          ].map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setTab(t.id as FilterTab)}
                className={`min-h-[40px] rounded-full px-4 text-xs font-semibold uppercase tracking-[0.08em] transition ${
                  active
                    ? 'bg-[#d4af37] text-[#0a0a0c]'
                    : 'border border-white/15 bg-white/[0.04] text-[#e8e3dc] hover:border-[#d4af37]'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((proj) => (
            <article
              key={proj.repoName}
              className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#141214] p-5 transition hover:-translate-y-0.5 hover:border-[#d4af37]/55"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] ${
                      proj.kind === 'opensource'
                        ? 'border border-[#c81e32]/50 bg-[#c81e32]/15 text-[#ff9fa8]'
                        : 'border border-[#d4af37]/40 bg-[#d4af37]/12 text-[#f2d06b]'
                    }`}
                  >
                    {proj.kind === 'opensource' && <GitFork className="h-3 w-3" aria-hidden="true" />}
                    {proj.kind === 'opensource' ? 'Open Source' : proj.language}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open live demo for ${proj.name}`}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d4af37]/40 bg-[#d4af37]/15 text-[#f2d06b]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    <a
                      href={proj.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open GitHub repo for ${proj.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:border-white/40"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
                <h3 className="mt-3 text-lg font-semibold text-white">{proj.name}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#c7c0b8]">{proj.description}</p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/10 pt-3">
                {proj.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="rounded-md bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-[#e8e3dc]">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
