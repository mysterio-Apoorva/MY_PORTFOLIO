import { useEffect, useId, useRef, useState } from 'react';
import { motion, useReducedMotion, useSpring } from 'framer-motion';

const TRACES = [
  'M680 370 H570 L490 290 H330 L210 170 H0',
  'M660 395 H530 L445 310 H265 L155 200 H0',
  'M655 425 H465 L395 355 H195 L130 420 H0',
  'M665 450 H555 L465 540 H290 L190 640 H0',
  'M690 475 V545 L570 665 H350 L225 790',
  'M710 485 V610 L630 690 V800',
  'M680 350 L600 270 V160 L510 70 V0',
  'M710 335 V215 L650 155 V0',
  'M760 370 H870 L950 290 H1110 L1230 170 H1440',
  'M780 395 H910 L995 310 H1175 L1285 200 H1440',
  'M785 425 H975 L1045 355 H1245 L1310 420 H1440',
  'M775 450 H885 L975 540 H1150 L1250 640 H1440',
  'M750 475 V545 L870 665 H1090 L1215 790',
  'M730 485 V610 L810 690 V800',
  'M760 350 L840 270 V160 L930 70 V0',
  'M730 335 V215 L790 155 V0',
];

const NODES: Array<[number, number]> = [
  [330, 290], [265, 310], [195, 355], [290, 540], [350, 665], [510, 70],
  [1110, 290], [1175, 310], [1245, 355], [1150, 540], [1090, 665], [930, 70],
];

export function CircuitBackdrop({ interactive = false, opacity = 0.5 }: { interactive?: boolean; opacity?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [mounted, setMounted] = useState(false);
  const reduced = useReducedMotion();
  const uid = useId().replace(/:/g, '');

  const lightX = useSpring(720, { stiffness: 120, damping: 28 });
  const lightY = useSpring(400, { stiffness: 120, damping: 28 });
  const lightOpacity = useSpring(0, { stiffness: 90, damping: 24 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setActive(entry.isIntersecting);
        if (entry.isIntersecting) setMounted(true);
      },
      { rootMargin: '160px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent || !interactive || reduced || !active) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      lightX.set(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)) * 1440);
      lightY.set(Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)) * 800);
      lightOpacity.set(1);
    };
    const onLeave = () => lightOpacity.set(0);
    parent.addEventListener('pointermove', onMove, { passive: true });
    parent.addEventListener('pointerleave', onLeave);
    return () => {
      parent.removeEventListener('pointermove', onMove);
      parent.removeEventListener('pointerleave', onLeave);
      lightOpacity.set(0);
    };
  }, [interactive, reduced, active, lightX, lightY, lightOpacity]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${active ? 'backdrop-active' : ''}`}
      style={{
        opacity,
        maskImage: 'linear-gradient(transparent, black 16%, black 85%, transparent)',
        WebkitMaskImage: 'linear-gradient(transparent, black 16%, black 85%, transparent)',
      }}
    >
      {mounted && (
        <svg viewBox="0 0 1440 800" preserveAspectRatio="none" fill="none" className="h-full w-full">
          {interactive && (
            <defs>
              <radialGradient id={`${uid}-light`}>
                <stop stopColor="#fff" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </radialGradient>
              <mask id={`${uid}-mask`} maskUnits="userSpaceOnUse" x="0" y="0" width="1440" height="800">
                <motion.circle cx={lightX} cy={lightY} r="230" fill={`url(#${uid}-light)`} />
              </mask>
            </defs>
          )}
          {TRACES.map((d, i) => (
            <g
              key={d}
              style={{
                '--trace-delay': `${-i * 1.6}s`,
                '--trace-duration': `${10 + (i % 4) * 1.6}s`,
              } as React.CSSProperties}
            >
              <path d={d} stroke={i % 3 === 0 ? '#c81e32' : '#d4af37'} strokeOpacity="0.16" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
              <path d={d} pathLength={100} stroke={i % 2 === 0 ? '#f2d06b' : '#f05a68'} strokeOpacity="0.58" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="trace-pulse" />
            </g>
          ))}
          {NODES.map(([cx, cy], i) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3" stroke={i % 2 === 0 ? '#d4af37' : '#e53e4f'} strokeOpacity="0.4" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
          ))}
          {interactive && (
            <motion.g mask={`url(#${uid}-mask)`} style={{ opacity: lightOpacity }}>
              {TRACES.map((d, i) => (
                <path key={`e-${d}`} d={d} stroke={i % 2 === 0 ? '#f2d06b' : '#ff6b78'} strokeOpacity="0.72" strokeWidth="2" vectorEffect="non-scaling-stroke" />
              ))}
            </motion.g>
          )}
        </svg>
      )}
    </div>
  );
}
