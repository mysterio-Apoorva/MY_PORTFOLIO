import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, GraduationCap, Users } from 'lucide-react';
import { EDUCATION, LEADERSHIP, PROFILE } from '../data/portfolio';
import { CircuitBackdrop } from './CircuitBackdrop';

const FLOAT_ICONS = [
  { src: '/media/about-icons/neural-core.jpg', pos: 'top-8 left-4 xl:left-10 w-28 lg:w-44', drift: 50, rot: 18 },
  { src: '/media/about-icons/cloud-node.jpg', pos: 'top-8 right-4 xl:right-10 w-28 lg:w-44', drift: 65, rot: -16 },
  { src: '/media/about-icons/golden-pitch-orb.jpg', pos: 'bottom-10 left-6 xl:left-16 w-24 lg:w-40', drift: -45, rot: -14 },
  { src: '/media/about-icons/arcane-quill.jpg', pos: 'bottom-10 right-6 xl:right-16 w-24 lg:w-40', drift: -55, rot: 16 },
];

function FloatObj({
  src,
  pos,
  drift,
  rot,
  progress,
}: {
  src: string;
  pos: string;
  drift: number;
  rot: number;
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
}) {
  const reduced = useReducedMotion();
  const y = useTransform(progress, [0, 1], [drift, -drift]);
  const rotate = useTransform(progress, [0, 1], [-rot, rot]);
  return (
    <motion.div
      aria-hidden="true"
      style={reduced ? undefined : { y, rotate }}
      className={`pointer-events-none absolute -z-0 hidden opacity-65 md:block ${pos}`}
    >
      <img src={src} alt="" width={480} height={480} loading="lazy" decoding="async" className="studio-blend about-idle h-auto w-full object-contain" />
    </motion.div>
  );
}

export function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  return (
    <section
      ref={ref}
      id="about"
      aria-labelledby="about-title"
      className="relative isolate grid place-items-center overflow-x-clip px-5 py-16 md:min-h-[880px] md:px-10 md:py-36"
    >
      <CircuitBackdrop opacity={0.28} />
      {FLOAT_ICONS.map((icon) => (
        <FloatObj key={icon.src} {...icon} progress={scrollYProgress} />
      ))}

      <div className="relative z-10 w-full max-w-[860px]">
        <h2 id="about-title" className="section-heading hero-heading mb-6 md:mb-9">
          About me
        </h2>

        <div className="rounded-[24px] border border-[#d4af37]/30 bg-gradient-to-br from-[#1d1719]/92 to-[#0e0c0e]/96 p-5 shadow-[0_24px_70px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:rounded-[30px] sm:p-11">
          <div className="space-y-4 text-[14.5px] leading-[1.62] text-[#e8e3dc] md:space-y-5 md:text-[18px] md:leading-[1.7]">
            <p>{PROFILE.aboutParagraphs[0]}</p>
            <div className="hidden space-y-5 md:block">
              {PROFILE.aboutParagraphs.slice(1).map((p) => (
                <p key={p.slice(0, 26)}>{p}</p>
              ))}
            </div>
            <details className="group md:hidden">
              <summary className="cursor-pointer list-none font-mono text-xs uppercase tracking-[0.1em] text-[#f2d06b]">
                <span className="group-open:hidden">Read full story +</span>
                <span className="hidden group-open:inline">Show less −</span>
              </summary>
              <div className="mt-3 space-y-3">
                {PROFILE.aboutParagraphs.slice(1).map((p) => (
                  <p key={p.slice(0, 26)}>{p}</p>
                ))}
              </div>
            </details>
          </div>

          <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4 md:mt-7 md:gap-2 md:pt-5">
            {PROFILE.interests.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#c81e32]/45 bg-[#c81e32]/14 px-2.5 py-0.5 font-mono text-[10px] text-[#f8e6e8] md:px-3.5 md:py-1 md:text-[11px]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5 md:mt-8 md:gap-3">
            <a href={`mailto:${PROFILE.email}`} className="cta-pill">
              Contact Me <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer" className="github-pill">
              GitHub &amp; OSS
            </a>
          </div>
        </div>

        {/* Compact Education & Leadership Row */}
        <div className="mt-5 grid gap-4 md:mt-8 md:grid-cols-2 md:gap-5">
          <article className="rounded-2xl border border-white/12 bg-[#141114]/90 p-5 md:rounded-3xl md:p-6">
            <div className="mb-3 flex items-center gap-2.5 md:mb-4 md:gap-3">
              <GraduationCap className="h-5 w-5 text-[#f2d06b]" aria-hidden="true" />
              <h3 className="text-base font-semibold uppercase tracking-[0.06em] text-white md:text-lg">Education</h3>
            </div>
            <div className="space-y-3 md:space-y-4">
              {EDUCATION.map((ed) => (
                <div key={ed.institution} className="border-l-2 border-[#d4af37] pl-3.5">
                  <p className="text-sm font-semibold text-white md:text-base">{ed.institution}</p>
                  <p className="text-xs text-[#e8e3dc] md:text-sm">{ed.degree}</p>
                  <p className="font-mono text-[11px] text-[#f2d06b] md:text-xs">{ed.score} · {ed.period}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-2xl border border-white/12 bg-[#141114]/90 p-5 md:rounded-3xl md:p-6">
            <div className="mb-3 flex items-center gap-2.5 md:mb-4 md:gap-3">
              <Users className="h-5 w-5 text-[#f05a68]" aria-hidden="true" />
              <h3 className="text-base font-semibold uppercase tracking-[0.06em] text-white md:text-lg">Leadership &amp; OSS</h3>
            </div>
            <div className="space-y-2.5 md:space-y-3.5">
              {LEADERSHIP.map((l) => (
                <div key={l.role} className="border-l-2 border-[#c81e32] pl-3.5">
                  <p className="text-xs font-semibold text-white md:text-sm">{l.role} <span className="font-normal text-[#f2d06b]">· {l.org}</span></p>
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-[#b5ada4] md:text-[10px]">{l.period}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
