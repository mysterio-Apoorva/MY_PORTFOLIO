import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { SKILLS } from '../data/portfolio';

function SkillRow({ skill, idx }: { skill: (typeof SKILLS)[number]; idx: number }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.88', 'center 0.44'] });
  const ruleScale = useTransform(scrollYProgress, [0, 1], [0.05, 1]);
  const numOpacity = useTransform(scrollYProgress, [0, 1], [0.18, 0.92]);

  return (
    <article
      ref={ref}
      className="relative grid grid-cols-[170px_1fr] items-center gap-12 border-t border-[#1f1d1f]/12 py-11 first:border-t-0 lg:grid-cols-[210px_1fr]"
      style={{ '--skill-accent': skill.accent } as React.CSSProperties}
    >
      <motion.div
        aria-hidden="true"
        style={{
          scaleX: reduced ? 1 : ruleScale,
          background: `linear-gradient(90deg, ${skill.accent}, transparent)`,
        }}
        className="absolute inset-x-0 top-[-1px] h-[2px] origin-left"
      />
      <motion.span
        aria-hidden="true"
        style={{ opacity: reduced ? 0.92 : numOpacity, color: skill.accent }}
        className="text-8xl font-black leading-none tracking-[-0.06em] lg:text-[116px]"
      >
        {String(idx + 1).padStart(2, '0')}
      </motion.span>
      <div>
        <h3 className="text-2xl font-semibold uppercase tracking-[-0.01em] lg:text-[30px]" style={{ color: skill.accent }}>
          {skill.name}
        </h3>
        <p className="mt-3 max-w-2xl text-[16px] font-light leading-[1.68] text-[#3a3638] lg:text-[18px]">
          {skill.description}
        </p>
      </div>
    </article>
  );
}

export function SkillsSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative isolate rounded-t-[36px] bg-[#f8f6f2] px-5 pb-20 pt-14 text-[#141214] sm:rounded-t-[60px] md:px-10 md:pb-44 md:pt-32"
    >
      <h2 id="skills-title" className="section-heading text-[#141214]">
        Skills
      </h2>

      {/* Desktop Anurag-style bordered frosted list */}
      <div className="mx-auto mt-16 hidden max-w-[1100px] rounded-[32px] border border-[#141214]/10 bg-white/80 px-10 shadow-[0_24px_80px_rgba(20,18,20,0.06)] md:block">
        {SKILLS.map((skill, idx) => (
          <SkillRow key={skill.name} skill={skill} idx={idx} />
        ))}
      </div>

      {/* Mobile accessible accordion */}
      <div className="mx-auto mt-7 max-w-xl overflow-hidden rounded-[22px] border border-[#141214]/12 bg-white shadow-sm md:hidden">
        {SKILLS.map((skill, idx) => {
          const isOpen = openIdx === idx;
          return (
            <article key={skill.name} className="border-t border-[#141214]/10 first:border-t-0">
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`skill-m-${idx}`}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="grid min-h-[58px] w-full grid-cols-[28px_1fr_18px] items-center gap-3 px-4 text-left"
                  style={{ backgroundColor: isOpen ? 'rgba(212,175,55,0.1)' : 'transparent' }}
                >
                  <span className="font-mono text-xs font-semibold text-[#6b6560]">0{idx + 1}</span>
                  <span className="text-[15px] font-semibold uppercase" style={{ color: skill.accent }}>
                    {skill.name}
                  </span>
                  {isOpen ? <Minus className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
                </button>
              </h3>
              {isOpen && (
                <div id={`skill-m-${idx}`} className="px-4 pb-4 pl-[48px]">
                  <p className="text-[13px] font-light leading-relaxed text-[#3a3638]">{skill.description}</p>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
