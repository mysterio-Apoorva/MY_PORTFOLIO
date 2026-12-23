import { ArrowUpRight, Code2, Flame, TrendingUp, Trophy } from 'lucide-react';
import { CODEFORCES_HIGHLIGHTS, LEETCODE_TOP_TAGS, PROFILE } from '../data/portfolio';
import type { LiveStats } from '../types/portfolio';
import { CircuitBackdrop } from './CircuitBackdrop';

export function CompetitiveProgramming({ stats, isLive }: { stats: LiveStats; isLive: boolean }) {
  const lc = stats.leetcode;
  const cf = stats.codeforces;

  const total = lc?.totalSolved ?? 300;
  const easy = lc?.easy ?? 189;
  const medium = lc?.medium ?? 109;
  const hard = lc?.hard ?? 2;
  const streak = lc?.streak ?? 55;
  const activeDays = lc?.activeDays ?? 180;
  const ranking = lc?.ranking ?? 545583;

  const cfRating = cf?.rating ?? 1167;
  const cfHistory = cf?.history ?? [];
  const pointsToPupil = Math.max(0, 1200 - cfRating);

  const width = 520;
  const height = 190;
  const padX = 42;
  const padY = 26;
  const maxVal = Math.max(1300, ...cfHistory.map((h) => h.newRating + 80));
  const points = cfHistory.map((h, i) => ({
    ...h,
    x: cfHistory.length > 1 ? padX + (i / (cfHistory.length - 1)) * (width - padX * 2) : width / 2,
    y: height - padY - (h.newRating / maxVal) * (height - padY * 2),
  }));
  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const areaPath = points.length > 0 ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${height - padY} L ${points[0].x.toFixed(1)} ${height - padY} Z` : '';
  const pupilY = height - padY - (1200 / maxVal) * (height - padY * 2);

  const r = 54;
  const circ = 2 * Math.PI * r;
  const easyArc = (easy / total) * circ;
  const medArc = (medium / total) * circ;
  const hardArc = (hard / total) * circ;

  return (
    <section id="cp" aria-labelledby="cp-title" className="relative isolate overflow-x-clip px-5 py-14 md:px-10 md:py-32">
      <CircuitBackdrop opacity={0.3} />

      <div className="mx-auto max-w-[1380px]">
        <h2 id="cp-title" className="section-heading hero-heading">
          CP &amp; DSA
        </h2>
        <p className="mx-auto mb-8 mt-3 text-center font-mono text-[10px] uppercase tracking-[0.12em] text-[#f2d06b] md:mb-12 md:mt-4 md:text-xs md:tracking-[0.14em]">
          {isLive ? 'Live API Data' : 'Verified Snapshot'} · LeetCode &amp; Codeforces
        </p>

        <div className="grid gap-4 md:gap-6 lg:grid-cols-2">
          {/* LeetCode */}
          <article className="rounded-[24px] border border-[#d4af37]/38 bg-gradient-to-br from-[#1b1610] to-[#0f0d0f] p-5 md:rounded-[30px] md:p-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#f2d06b]">LeetCode · Apoorva_Kumar_Jha</p>
                <h3 className="mt-1 text-3xl font-bold uppercase text-white">{total} Solved</h3>
              </div>
              <a href={PROFILE.links.leetcode} target="_blank" rel="noopener noreferrer" className="github-pill !min-h-[38px] !px-4">
                Profile <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-7 grid items-center gap-6 sm:grid-cols-[145px_1fr]">
              <div className="relative mx-auto flex h-[140px] w-[140px] items-center justify-center">
                <svg viewBox="0 0 140 140" className="-rotate-90" role="img" aria-label={`${total} solved`}>
                  <circle cx="70" cy="70" r={r} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="14" />
                  <circle cx="70" cy="70" r={r} fill="none" stroke="#f8f6f2" strokeWidth="14" strokeDasharray={`${easyArc} ${circ}`} strokeDashoffset={0} />
                  <circle cx="70" cy="70" r={r} fill="none" stroke="#d4af37" strokeWidth="14" strokeDasharray={`${medArc} ${circ}`} strokeDashoffset={-easyArc} />
                  <circle cx="70" cy="70" r={r} fill="none" stroke="#e53e4f" strokeWidth="14" strokeDasharray={`${Math.max(5, hardArc)} ${circ}`} strokeDashoffset={-(easyArc + medArc)} />
                </svg>
                <div className="absolute text-center">
                  <span className="block text-3xl font-black text-white">{total}</span>
                  <span className="font-mono text-[10px] uppercase text-[#b5ada4]">Total</span>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  { label: 'Easy', count: easy, color: '#f8f6f2' },
                  { label: 'Medium', count: medium, color: '#d4af37' },
                  { label: 'Hard', count: hard, color: '#e53e4f' },
                ].map((row) => (
                  <div key={row.label}>
                    <div className="mb-1 flex justify-between text-sm">
                      <span className="text-[#e8e3dc]">{row.label}</span>
                      <span className="font-mono text-xs text-white">{row.count}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full rounded-full" style={{ width: `${Math.max(3, (row.count / total) * 100)}%`, backgroundColor: row.color }} />
                    </div>
                  </div>
                ))}

                <div className="grid grid-cols-3 gap-2 pt-2 text-center">
                  <div className="rounded-xl bg-white/[0.05] p-2.5">
                    <Flame className="mx-auto mb-1 h-3.5 w-3.5 text-[#f05a68]" aria-hidden="true" />
                    <span className="block text-lg font-bold text-white">{streak}d</span>
                    <span className="font-mono text-[10px] text-[#b5ada4]">Streak</span>
                  </div>
                  <div className="rounded-xl bg-white/[0.05] p-2.5">
                    <Code2 className="mx-auto mb-1 h-3.5 w-3.5 text-[#f2d06b]" aria-hidden="true" />
                    <span className="block text-lg font-bold text-white">{activeDays}</span>
                    <span className="font-mono text-[10px] text-[#b5ada4]">Active</span>
                  </div>
                  <div className="rounded-xl bg-white/[0.05] p-2.5">
                    <Trophy className="mx-auto mb-1 h-3.5 w-3.5 text-[#f8f6f2]" aria-hidden="true" />
                    <span className="block text-base font-bold text-white">#{Math.round(ranking / 1000)}k</span>
                    <span className="font-mono text-[10px] text-[#b5ada4]">Rank</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-5">
              <div className="flex flex-wrap gap-1.5">
                {LEETCODE_TOP_TAGS.slice(0, 9).map((t) => (
                  <span key={t.tag} className="rounded-full bg-white/[0.06] px-2.5 py-1 text-xs text-[#e8e3dc]">
                    {t.tag} <strong className="ml-1 font-mono text-[11px] text-[#f2d06b]">{t.count}</strong>
                  </span>
                ))}
              </div>
              <a href={PROFILE.links.solutions} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 font-mono text-xs uppercase text-[#f2d06b] hover:underline">
                C++ Solutions <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>

          {/* Codeforces */}
          <article className="rounded-[24px] border border-[#c81e32]/45 bg-gradient-to-br from-[#1b1114] to-[#0f0d0f] p-5 md:rounded-[30px] md:p-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#f05a68]">Codeforces · apoorvajha1209</p>
                <div className="mt-1 flex flex-wrap items-center gap-3">
                  <h3 className="text-3xl font-bold uppercase text-white">{cfRating} Rating</h3>
                  <span className="rounded-full border border-[#d4af37]/50 bg-[#d4af37]/15 px-3 py-0.5 font-mono text-[11px] font-semibold text-[#f2d06b]">
                    5/5 Green Deltas
                  </span>
                </div>
              </div>
              <a href={PROFILE.links.codeforces} target="_blank" rel="noopener noreferrer" className="github-pill !min-h-[38px] !px-4">
                Profile <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-[#0a090b]/80 p-4">
              <div className="mb-2 flex justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-mono text-[#cfc8c0]">
                  <TrendingUp className="h-3.5 w-3.5 text-[#f05a68]" aria-hidden="true" /> Contest Rating Climb
                </span>
                <span className="font-mono text-[#f2d06b]">{pointsToPupil > 0 ? `${pointsToPupil} pts to Pupil` : 'Pupil+'}</span>
              </div>
              <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full" role="img" aria-label="Codeforces rating graph climbing from 415 to 1167">
                <defs>
                  <linearGradient id="cfRedGold" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#c81e32" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#c81e32" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <line x1={padX} x2={width - padX} y1={pupilY} y2={pupilY} stroke="#d4af37" strokeOpacity="0.6" strokeDasharray="5 5" strokeWidth="1.2" />
                <text x={width - padX} y={pupilY - 6} textAnchor="end" fill="#f2d06b" fontSize="10" fontFamily="JetBrains Mono, monospace">Pupil (1200)</text>
                {areaPath && <path d={areaPath} fill="url(#cfRedGold)" />}
                {linePath && <path d={linePath} fill="none" stroke="#f05a68" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />}
                {points.map((p) => (
                  <g key={p.date}>
                    <circle cx={p.x} cy={p.y} r="5.5" fill="#0a0a0c" stroke="#f2d06b" strokeWidth="2.5" />
                    <text x={p.x} y={p.y - 11} textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600" fontFamily="JetBrains Mono, monospace">{p.newRating}</text>
                    <text x={p.x} y={height - 6} textAnchor="middle" fill="#b5ada4" fontSize="10" fontFamily="JetBrains Mono, monospace">{p.date.slice(5)}</text>
                  </g>
                ))}
              </svg>
            </div>

            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {CODEFORCES_HIGHLIGHTS.slice(0, 4).map((p) => (
                <div key={p.id} className="flex items-center justify-between gap-2 rounded-xl bg-white/[0.05] px-3.5 py-2.5">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-white"><span className="mr-1.5 font-mono text-xs text-[#f2d06b]">{p.id}</span>{p.name}</p>
                    <p className="truncate font-mono text-[10px] text-[#b5ada4]">{p.tags.join(' · ')}</p>
                  </div>
                  {'rating' in p && p.rating && <span className="shrink-0 rounded-full bg-[#c81e32]/25 px-2 py-0.5 font-mono text-[10px] text-[#ff9fa8]">{p.rating}</span>}
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
