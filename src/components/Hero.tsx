import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Download, Linkedin, GitBranch } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { CircuitBackdrop } from './CircuitBackdrop';

export function Hero() {
  const reduced = useReducedMotion();
  const magRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const el = magRef.current;
    if (!el) return;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const r = e.clientX - (rect.left + rect.width / 2);
        const o = e.clientY - (rect.top + rect.height / 2);
        if (Math.abs(r) < rect.width / 2 + 160 && Math.abs(o) < rect.height / 2 + 160) {
          el.style.transform = `translate3d(${Math.max(-16, Math.min(16, r / 20))}px, ${Math.max(-12, Math.min(12, o / 20))}px, 0)`;
        } else {
          el.style.transform = 'translate3d(0,0,0)';
        }
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, [reduced]);

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-x-clip px-5 pb-6 pt-20 md:h-[100svh] md:min-h-[660px] md:max-h-[1120px] md:px-10 md:pb-10 md:pt-20"
    >
      {/* Dramatic crimson + imperial gold radial ambiance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[52%] -z-10 h-[380px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-45 blur-[110px] md:h-[540px] md:w-[760px] md:blur-[130px]"
        style={{
          background:
            'radial-gradient(circle at 38% 45%, rgba(200,30,50,0.48), rgba(212,175,55,0.28) 55%, transparent 78%)',
        }}
      />
      <CircuitBackdrop interactive opacity={0.5} />

      {/* Massive uppercase headline ALWAYS clearly above avatar */}
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-20 w-full shrink-0 text-center"
      >
        <h1
          id="hero-title"
          className="hero-heading whitespace-nowrap font-black uppercase leading-[0.94] tracking-[-0.045em] text-[clamp(2.55rem,13vw,3.9rem)] md:text-[clamp(2.9rem,11.6vw,10.8rem)]"
        >
          <span className="md:hidden">
            Hi, I&rsquo;m
            <br />
            {PROFILE.firstName}
          </span>
          <span className="hidden md:inline">Hi, I&rsquo;m {PROFILE.firstName}</span>
        </h1>
      </motion.div>

      {/* Dedicated middle flex slot so the transparent avatar NEVER overlaps the headline */}
      <div className="pointer-events-none relative z-10 -mb-2 flex min-h-0 flex-1 items-end justify-center pt-2 md:-mb-12 md:pt-4">
        <div
          ref={magRef}
          className="flex h-full w-full items-end justify-center transition-transform duration-300 ease-out"
          style={{ willChange: 'transform' }}
        >
          <img
            src="/media/avatar/apoorva-3d-avatar.png"
            alt="3D stylized portrait avatar of Apoorva Kumar Jha"
            width={806}
            height={871}
            fetchPriority="high"
            decoding="async"
            className="h-full max-h-[42svh] w-auto max-w-[min(82vw,340px)] object-contain object-bottom drop-shadow-[0_16px_34px_rgba(0,0,0,0.45)] md:max-h-[60svh] md:max-w-[560px]"
          />
        </div>
      </div>

      {/* Bottom row: left description | center scroll cue | right CTA pills */}
      <div className="relative z-20 flex shrink-0 flex-col items-center justify-between gap-3 pt-2 text-center md:flex-row md:items-end md:gap-4 md:pt-3 md:text-left">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15 }}
          className="max-w-[330px]"
        >
          <p className="mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/40 bg-[#0a0a0c]/75 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#f2d06b] backdrop-blur-md md:mb-2 md:px-3 md:py-1 md:text-[11px] md:tracking-[0.12em]">
            <GitBranch className="h-3 w-3 shrink-0 text-[#f05a68]" aria-hidden="true" />
            Open Source · GSSoC &rsquo;26
          </p>
          <p className="text-[13px] font-medium uppercase leading-[1.35] tracking-[0.02em] text-[#cbc4bc] drop-shadow-[0_2px_16px_rgba(0,0,0,0.95)] md:text-[clamp(14px,1.35vw,20px)]">
            CSE undergrad at DTU building{' '}
            <strong className="block font-semibold text-[#f8f6f2]">
              Agentic AI, AWS &amp; full-stack systems.
            </strong>
          </p>
        </motion.div>

        <a
          href="#certificates"
          aria-label="Scroll to certificates"
          className="absolute bottom-0 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#e8e3dc]/70 transition hover:text-[#f2d06b] lg:flex"
        >
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
          Scroll to explore
        </a>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.25 }}
          className="flex w-full max-w-[320px] items-center justify-center gap-2.5 md:w-auto md:max-w-none"
        >
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="github-pill flex-1 bg-[#0a0a0c]/70 backdrop-blur-md md:flex-none"
          >
            <Download className="h-3.5 w-3.5 text-[#f2d06b] md:h-4 md:w-4" aria-hidden="true" />
            Resume
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn (opens in new tab)"
            className="cta-pill flex-1 md:flex-none"
          >
            <Linkedin className="h-3.5 w-3.5 md:h-4 md:w-4" aria-hidden="true" />
            LinkedIn
          </a>
        </motion.div>
      </div>
    </section>
  );
}
