import { useState, type FormEvent } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Download, Github, Linkedin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { CircuitBackdrop } from './CircuitBackdrop';

export function ContactFooter({ copied, onCopyEmail }: { copied: boolean; onCopyEmail: () => void }) {
  const [openForm, setOpenForm] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'fallback' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });
      const data = (await res.json()) as { ok?: boolean; delivered?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setStatus('error');
        setFeedback(data.error ?? 'Could not send message.');
        return;
      }
      if (data.delivered) {
        setStatus('sent');
        setFeedback('Sent! I will reply soon.');
        setName('');
        setEmail('');
        setMessage('');
      } else {
        setStatus('fallback');
        window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(`Portfolio inquiry from ${name}`)}&body=${encodeURIComponent(`${message}\n\n— ${name} (${email})`)}`;
        setFeedback('Opening your email app to finish sending!');
      }
    } catch {
      setStatus('fallback');
      window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(`Portfolio inquiry from ${name}`)}&body=${encodeURIComponent(`${message}\n\n— ${name} (${email})`)}`;
      setFeedback('Opening your email app!');
    }
  };

  return (
    <footer id="contact" className="relative isolate overflow-x-clip border-t border-white/15 px-5 pb-8 pt-16 text-center md:px-10 md:pt-36">
      <CircuitBackdrop opacity={0.4} />

      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#f2d06b] md:text-xs md:tracking-[0.16em]">
        Have an idea in mind?
      </p>
      <h2 className="hero-heading mt-3 text-[clamp(44px,12.5vw,180px)] font-black uppercase leading-[0.95] tracking-[-0.05em] md:mt-4">
        Let&rsquo;s build.
      </h2>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:mt-8 md:gap-4">
        <a
          href={`mailto:${PROFILE.email}`}
          className="inline-flex max-w-full items-center gap-2 border-b border-[#d4af37]/60 pb-1 text-[clamp(14px,4vw,28px)] font-light text-[#f8f6f2] transition hover:text-[#f2d06b]"
        >
          <span className="truncate">{PROFILE.email}</span>
          <ArrowUpRight className="h-5 w-5 shrink-0 md:h-6 md:w-6" aria-hidden="true" />
        </a>
        <button
          type="button"
          onClick={onCopyEmail}
          aria-label="Copy email address"
          className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 font-mono text-xs text-[#e8e3dc] hover:border-[#d4af37]"
        >
          {copied ? <><Check className="h-3.5 w-3.5 text-[#f2d06b]" /> Copied</> : <><Copy className="h-3.5 w-3.5" /> Copy</>}
        </button>
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer" className="cta-gold">
          <Download className="h-4 w-4" aria-hidden="true" /> Download Resume
        </a>
        <a href={PROFILE.phoneHref} className="github-pill">
          <Phone className="h-4 w-4 text-[#f05a68]" aria-hidden="true" /> {PROFILE.phone}
        </a>
        <button type="button" onClick={() => setOpenForm((v) => !v)} className="cta-pill">
          <Send className="h-4 w-4" aria-hidden="true" /> {openForm ? 'Hide Form' : 'Quick Message'}
        </button>
      </div>

      {openForm && (
        <form onSubmit={handleSubmit} className="mx-auto mt-10 max-w-xl rounded-3xl border border-[#d4af37]/35 bg-[#141114]/95 p-6 text-left shadow-2xl">
          <div className="grid gap-4 sm:grid-cols-2">
            <input type="text" required minLength={2} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="min-h-[46px] rounded-xl border border-white/15 bg-[#0a0a0c] px-4 text-sm text-white placeholder:text-[#a19990] focus:border-[#d4af37] focus:outline-none" />
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" className="min-h-[46px] rounded-xl border border-white/15 bg-[#0a0a0c] px-4 text-sm text-white placeholder:text-[#a19990] focus:border-[#d4af37] focus:outline-none" />
          </div>
          <textarea required minLength={10} rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell me about the role, project, or idea..." className="mt-4 w-full rounded-xl border border-white/15 bg-[#0a0a0c] p-4 text-sm text-white placeholder:text-[#a19990] focus:border-[#d4af37] focus:outline-none" />
          <button type="submit" disabled={status === 'sending'} className="cta-gold mt-4 w-full">
            {status === 'sending' ? 'Sending...' : 'Send Message'}
          </button>
          {feedback && <p role="status" className="mt-3 text-center text-xs text-[#f2d06b]">{feedback}</p>}
        </form>
      )}

      <div className="mx-auto mt-14 flex max-w-[1440px] flex-wrap items-center justify-center gap-4 border-t border-white/15 pt-5 font-mono text-[11px] text-[#b5ada4] md:mt-28 md:justify-between md:gap-5 md:pt-6 md:text-xs">
        <span>&copy; {new Date().getFullYear()} {PROFILE.fullName}</span>
        <div className="flex flex-wrap items-center gap-6">
          <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-[#f2d06b]">
            <Github className="h-3.5 w-3.5" aria-hidden="true" /> GitHub <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a href={PROFILE.links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-[#f2d06b]">
            <Linkedin className="h-3.5 w-3.5" aria-hidden="true" /> LinkedIn <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a href={PROFILE.links.leetcode} target="_blank" rel="noopener noreferrer" className="hover:text-[#f2d06b]">LeetCode</a>
          <a href={PROFILE.links.codeforces} target="_blank" rel="noopener noreferrer" className="hover:text-[#f05a68]">Codeforces</a>
        </div>
        <a href="#top" className="inline-flex items-center gap-1.5 text-[#f8f6f2] hover:text-[#f2d06b]">
          Back to top <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
