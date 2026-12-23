import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Download, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'CP & DSA', href: '#cp' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (menuOpen) {
      if (!d.open) d.showModal();
      document.body.style.overflow = 'hidden';
    } else {
      if (d.open) d.close();
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    openBtnRef.current?.focus({ preventScroll: true });
  };

  return (
    <>
      {/* Top full-width spread navigation on desktop hero (matching Anurag's signature nav) */}
      <div className="absolute inset-x-0 top-0 z-30 hidden px-10 pt-7 md:block">
        <nav aria-label="Main navigation" className="flex items-center justify-between">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[clamp(13px,1.35vw,19px)] font-medium uppercase tracking-[0.09em] text-[#f8f6f2] transition hover:text-[#f2d06b]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      {/* Subtle sticky pill nav after scrolling past the hero on desktop */}
      <div
        className={`fixed inset-x-0 top-4 z-50 hidden justify-center px-4 transition-all duration-300 md:flex ${
          scrolled ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-6 opacity-0'
        }`}
      >
        <div className="flex items-center gap-5 rounded-full border border-[#d4af37]/35 bg-[#0f0d0f]/88 px-6 py-2.5 shadow-[0_14px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl">
          <a href="#top" className="text-xs font-bold uppercase tracking-[0.14em] text-[#f2d06b]">
            {PROFILE.shortBrand}
          </a>
          <span className="h-3.5 w-px bg-white/20" aria-hidden="true" />
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium uppercase tracking-[0.1em] text-[#e8e3dc] transition hover:text-[#f2d06b]"
            >
              {item.label}
            </a>
          ))}
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#c81e32] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-white transition hover:bg-[#e53e4f]"
          >
            <Download className="h-3 w-3" aria-hidden="true" /> CV
          </a>
        </div>
      </div>

      {/* Floating mobile nav bar with owner's name */}
      <header className="fixed inset-x-3 top-3 z-50 flex h-14 items-center justify-between rounded-2xl border border-[#d4af37]/30 bg-[#141114]/90 px-4 shadow-[0_10px_28px_rgba(0,0,0,0.45)] backdrop-blur-xl md:hidden">
        <a href="#top" className="flex items-center gap-2.5 text-white">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#c81e32] text-sm font-black text-[#f2d06b]">
            A
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-sm font-semibold text-[#f8f6f2]">{PROFILE.shortBrand}</span>
            <span className="text-[10px] uppercase tracking-[0.12em] text-[#d4af37]">DTU · CSE</span>
          </span>
        </a>
        <button
          ref={openBtnRef}
          type="button"
          aria-label="Open navigation"
          onClick={() => setMenuOpen(true)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </header>

      <dialog
        ref={dialogRef}
        className="cert-dialog"
        aria-labelledby="mobile-menu-title"
        onClose={() => setMenuOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeMenu();
        }}
      >
        <div className="w-full max-w-sm rounded-3xl border border-[#d4af37]/40 bg-[#120f12] p-6 shadow-2xl">
          <div className="mb-5 flex items-center justify-between">
            <span id="mobile-menu-title" className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d4af37]">
              Explore
            </span>
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close navigation"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile navigation" className="divide-y divide-white/10">
            {[{ label: 'Certificates', href: '#certificates' }, ...NAV_LINKS].map((item, i) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="flex min-h-[54px] items-center justify-between text-xl font-medium text-[#f8f6f2] hover:text-[#f2d06b]"
              >
                <span className="flex items-center gap-4">
                  <span className="font-mono text-xs text-[#e53e4f]">0{i + 1}</span>
                  {item.label}
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#d4af37]" aria-hidden="true" />
              </a>
            ))}
          </nav>
          <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer" className="cta-gold mt-6 w-full">
            <Download className="h-4 w-4" aria-hidden="true" /> Download Resume
          </a>
        </div>
      </dialog>
    </>
  );
}
