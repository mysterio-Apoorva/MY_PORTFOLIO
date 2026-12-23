import { lazy, Suspense, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATES } from '../data/portfolio';
import { CircuitBackdrop } from './CircuitBackdrop';

const CertificateModal = lazy(() => import('./CertificateModal'));

function CertRow({
  items,
  rowNum,
  onOpen,
}: {
  items: typeof CERTIFICATES;
  rowNum: number;
  onOpen: (idx: number, btn: HTMLButtonElement) => void;
}) {
  const viewRef = useRef<HTMLDivElement>(null);

  const nudge = (dir: number) => {
    viewRef.current?.scrollBy({ left: dir * 392, behavior: 'smooth' });
  };

  return (
    <div className="relative mb-3" role="region" aria-roledescription="carousel" aria-label={`Certificates row ${rowNum}`}>
      <div className="mb-1 flex items-center justify-between px-6 md:px-10">
        <button
          type="button"
          onClick={() => nudge(-1)}
          aria-label={`Scroll certificates row ${rowNum} left`}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#e8e3dc] transition hover:border-[#d4af37] hover:text-[#f2d06b]"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => nudge(1)}
          aria-label={`Scroll certificates row ${rowNum} right`}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#e8e3dc] transition hover:border-[#d4af37] hover:text-[#f2d06b]"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div ref={viewRef} className="cert-viewport px-6 md:px-10">
        <div className="flex w-max gap-3 py-2">
          {items.map((cert) => {
            const globalIdx = CERTIFICATES.indexOf(cert);
            return (
              <button
                key={cert.id}
                type="button"
                aria-label={`View ${cert.title}`}
                aria-haspopup="dialog"
                onClick={(e) => onOpen(globalIdx, e.currentTarget)}
                style={{ '--cert-accent': cert.accent } as React.CSSProperties}
                className="cert-tile group relative"
              >
                <img src={cert.image} alt={cert.title} loading="lazy" decoding="async" />
                {cert.badge && (
                  <span className="absolute left-3 top-3 rounded-full bg-[#0a0a0c]/90 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#f2d06b] ring-1 ring-[#d4af37]/60">
                    {cert.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function CredentialsSection() {
  const [selected, setSelected] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const half = Math.ceil(CERTIFICATES.length / 2);

  const openCert = (idx: number, btn: HTMLButtonElement) => {
    triggerRef.current = btn;
    setSelected(idx);
  };

  return (
    <section
      id="certificates"
      aria-label="Certificates and achievements"
      className="relative isolate overflow-x-clip py-24 md:py-32"
    >
      <CircuitBackdrop opacity={0.32} />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 px-6 font-mono text-[11px] uppercase tracking-[0.14em] text-[#b5ada4] md:px-10">
        <span>Always learning. Always building.</span>
        <span className="text-[#f2d06b]">10 Verified Certificates &amp; Wins / 2025—26</span>
      </div>

      {/* Anurag's signature 2-row horizontal certificate marquee with ALL 10 real uploaded images */}
      <CertRow items={CERTIFICATES.slice(0, half)} rowNum={1} onOpen={openCert} />
      <CertRow items={CERTIFICATES.slice(half)} rowNum={2} onOpen={openCert} />

      {/* Podium Highlights */}
      <div className="mx-auto mt-14 max-w-[1380px] px-6 md:px-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ACHIEVEMENTS.map((a) => (
            <article
              key={a.title}
              className="rounded-2xl border p-5"
              style={{
                borderColor: `${a.accent}50`,
                background: `radial-gradient(ellipse at 0 0, ${a.accent}18, transparent 60%), #121012`,
              }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em]" style={{ color: a.accent }}>
                  {a.badge}
                </span>
                <Trophy className="h-4 w-4" style={{ color: a.accent }} aria-hidden="true" />
              </div>
              <h3 className="mt-3 text-lg font-semibold leading-snug text-white">{a.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#c7c0b8]">{a.detail}</p>
            </article>
          ))}
        </div>
      </div>

      <Suspense fallback={null}>
        {selected !== null && (
          <CertificateModal
            selectedIndex={selected}
            onSelect={setSelected}
            onClose={() => {
              setSelected(null);
              triggerRef.current?.focus({ preventScroll: true });
            }}
          />
        )}
      </Suspense>
    </section>
  );
}
