import { useMemo, useState } from 'react';
import { ExternalLink, GitFork, Github, Search, Sparkles } from 'lucide-react';
import { ARCHIVE_PROJECTS, PROFILE } from '../data/portfolio';

type FilterTab = 'all' | 'original' | 'opensource';

export function AllProjectsArchive() {
  const [tab, setTab] = useState<FilterTab>('all');
  const [query, setQuery] = useState('');
  const [showAllMobile, setShowAllMobile] = useState(false);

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
  const hasSearchOrFilter = query.trim().length > 0 || tab !== 'all';

  return (
    <section
      id="archive"
      aria-labelledby="archive-title"
      className="relative px-5 py-14 md:px-10 md:py-24"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Open Source Contributor Spotlight */}
        <div className="mb-10 rounded-[24px] border border-[#d4af37]/40 bg-gradient-to-r from-[#231014] via-[#171214] to-[#1f190f] p-5 md:mb-14 md:rounded-[28px] md:p-9">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center lg:gap-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#c81e32] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-white md:px-3 md:py-1 md:text-[11px]">
                <GitFork className="h-3 w-3 md:h-3.5 md:w-3.5" aria-hidden="true" />
                Open Source Contributor · GSSoC ’26
              </span>
              <h2 className="mt-2.5 text-2xl font-bold uppercase tracking-[-0.02em] text-white md:mt-3 md:text-4xl">
                Selected out of 35,000+ applicants.
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#e0dad3] md:mt-2 md:text-base">
                Accepted into <strong className="text-[#f2d06b]">GirlScript Summer of Code 2026</strong> in both
                the <strong>Open Source</strong> &amp; <strong>AI / Agents</strong> tracks (May–Aug 2026).
              </p>
            </div>
            <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer" className="cta-gold shrink-0 self-start lg:self-center">
              <Sparkles className="h-3.5 w-3.5 md:h-4 md:w-4" aria-hidden="true" /> View GitHub
            </a>
          </div>
        </div>

        <div className="mb-6 flex flex-col justify-between gap-4 lg:mb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#f2d06b] md:text-xs">
              Complete GitHub Index
            </p>
            <h2 id="archive-title" className="mt-1 text-2xl font-bold uppercase tracking-[-0.02em] text-white sm:text-4xl md:text-5xl">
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
              className="min-h-[42px] w-full rounded-full border border-white/15 bg-white/[0.04] pl-10 pr-4 text-sm text-white placeholder:text-[#a19990] focus:border-[#d4af37] focus:outline-none"
            />
          </label>
        </div>

        <div role="tablist" aria-label="Filter repositories" className="mb-5 flex flex-wrap gap-2 md:mb-7">
          {[
            { id: 'all', label: `All (${ARCHIVE_PROJECTS.length})` },
            { id: 'original', label: `Original (${origCount})` },
            { id: 'opensource', label: `Open Source (${ossCount})` },
          ].map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setTab(t.id as FilterTab);
                  setShowAllMobile(false);
                }}
                className={`min-h-[36px] rounded-full px-3.5 text-[11px] font-semibold uppercase tracking-[0.06em] transition md:min-h-[40px] md:px-4 md:text-xs ${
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

        <div className="grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-3">
          {filtered.map((proj, idx) => {
            const hideOnMobile = !hasSearchOrFilter && !showAllMobile && idx >= 6;
            return (
              <article
                key={proj.repoName}
                className={`flex-col justify-between rounded-2xl border border-white/12 bg-[#141214] p-4 transition hover:-translate-y-0.5 hover:border-[#d4af37]/55 md:p-5 ${
                  hideOnMobile ? 'hidden md:flex' : 'flex'
                }`}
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
                  <h3 className="mt-2.5 text-base font-semibold text-white md:mt-3 md:text-lg">{proj.name}</h3>
                  <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-[#c7c0b8] md:line-clamp-none">{proj.description}</p>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5 border-t border-white/10 pt-2.5 md:mt-4 md:pt-3">
                  {proj.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="rounded-md bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-[#e8e3dc]">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        {/* Mobile "Show all" toggle */}
        {!hasSearchOrFilter && filtered.length > 6 && (
          <div className="mt-5 text-center md:hidden">
            <button
              type="button"
              onClick={() => setShowAllMobile((v) => !v)}
              className="github-pill w-full max-w-xs"
            >
              {showAllMobile ? 'Show fewer repos' : `Show all ${filtered.length} repos`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
