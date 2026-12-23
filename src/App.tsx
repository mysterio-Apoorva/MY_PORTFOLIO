import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CredentialsSection } from './components/CredentialsSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AllProjectsArchive } from './components/AllProjectsArchive';
import { CompetitiveProgramming } from './components/CompetitiveProgramming';
import { ContactFooter } from './components/ContactFooter';
import { PROFILE } from './data/portfolio';
import { useLiveStats } from './hooks/useLiveStats';

export default function App() {
  const { stats, isLive } = useLiveStats();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    let timer = 0;
    const onScroll = () => {
      root.dataset.scrolling = 'true';
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        delete root.dataset.scrolling;
      }, 150);
    };
    const onVis = () => {
      root.dataset.pageHidden = String(document.hidden);
    };
    onVis();
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVis);
      window.clearTimeout(timer);
      delete root.dataset.scrolling;
      delete root.dataset.pageHidden;
    };
  }, []);

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard
      ?.writeText(PROFILE.email)
      .then(() => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      })
      .catch(() => {
        window.location.href = `mailto:${PROFILE.email}`;
      });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0a0a0c] text-[#e8e3dc]">
        <a href="#main" className="skip-link">
          Skip to content
        </a>

        <Navbar />

        {/* Exact Anurag structural sequence: Hero -> Certificates Marquee -> About -> Skills (White) -> Projects (Sticky Stack) -> Open Source & All Repos -> CP Arena -> Footer */}
        <main id="main">
          <Hero />
          <CredentialsSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <AllProjectsArchive />
          <CompetitiveProgramming stats={stats} isLive={isLive} />
        </main>

        <ContactFooter copied={copied} onCopyEmail={handleCopyEmail} />
      </div>
    </MotionConfig>
  );
}
