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
      className="relative isolate grid min-h-[880px] place-items-center overflow-x-clip px-6 py-28 md:px-10 md:py-36"
    >
      <CircuitBackdrop opacity={0.28} />
      {FLOAT_ICONS.map((icon) => (
        <FloatObj key={icon.src} {...icon} progress={scrollYProgress} />
      ))}

      <div className="relative z-10 w-full max-w-[860px]">
        <h2 id="about-title" className="section-heading hero-heading mb-9">
          About me
        </h2>

        <div className="rounded-[30px] border border-[#d4af37]/30 bg-gradient-to-br from-[#1d1719]/92 to-[#0e0c0e]/96 p-7 shadow-[0_24px_70px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-11">
          <div className="space-y-5 text-[16px] leading-[1.7] text-[#e8e3dc] sm:text-[18px]">
            {PROFILE.aboutParagraphs.map((p) => (
              <p key={p.slice(0, 26)}>{p}</p>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-2 border-t border-white/10 pt-5">
            {PROFILE.interests.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#c81e32]/45 bg-[#c81e32]/14 px-3.5 py-1 font-mono text-[11px] text-[#f8e6e8]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${PROFILE.email}`} className="cta-pill">
              Contact Me <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer" className="github-pill">
              GitHub &amp; Open Source
            </a>
          </div>
        </div>

        {/* Compact Education & Leadership Row */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <article className="rounded-3xl border border-white/12 bg-[#141114]/90 p-6">
            <div className="mb-4 flex items-center gap-3">
              <GraduationCap className="h-5 w-5 text-[#f2d06b]" aria-hidden="true" />
              <h3 className="text-lg font-semibold uppercase tracking-[0.06em] text-white">Education</h3>
            </div>
            <div className="space-y-4">
              {EDUCATION.map((ed) => (
                <div key={ed.institution} className="border-l-2 border-[#d4af37] pl-4">
                  <p className="font-semibold text-white">{ed.institution}</p>
                  <p className="text-sm text-[#e8e3dc]">{ed.degree}</p>
                  <p className="font-mono text-xs text-[#f2d06b]">{ed.score} · {ed.period}</p>
                  <p className="mt-1 text-xs text-[#b5ada4]">{ed.details}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-3xl border border-white/12 bg-[#141114]/90 p-6">
            <div className="mb-4 flex items-center gap-3">
              <Users className="h-5 w-5 text-[#f05a68]" aria-hidden="true" />
              <h3 className="text-lg font-semibold uppercase tracking-[0.06em] text-white">Leadership &amp; OSS</h3>
            </div>
            <div className="space-y-3.5">
              {LEADERSHIP.map((l) => (
                <div key={l.role} className="border-l-2 border-[#c81e32] pl-4">
                  <p className="text-sm font-semibold text-white">{l.role} <span className="font-normal text-[#f2d06b]">· {l.org}</span></p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#b5ada4]">{l.period}</p>
                  <p className="mt-0.5 text-xs text-[#cbc4bc]">{l.summary}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
