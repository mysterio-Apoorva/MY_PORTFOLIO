export interface LiveStats {
  updatedAt: string;
  github: {
    publicRepos: number | null;
    followers: number | null;
  } | null;
  leetcode: {
    totalSolved: number | null;
    easy: number | null;
    medium: number | null;
    hard: number | null;
    ranking: number | null;
    streak: number | null;
    activeDays: number | null;
  } | null;
  codeforces: {
    rating: number | null;
    maxRating: number | null;
    rank: string | null;
    maxRank: string | null;
    contests: number | null;
    history: Array<{
      contest: string;
      rank: number;
      oldRating: number;
      newRating: number;
      date: string;
    }>;
  } | null;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface FeaturedProject {
  id: string;
  index: string;
  name: string;
  category: string;
  context: string;
  accent: string;
  tagline: string;
  problem: string;
  architecture: string;
  technicalHighlights: string[];
  tags: string[];
  metrics: ProjectMetric[];
  repoUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  badge?: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  imageContain?: boolean;
  secondaryImage?: string;
  secondaryCaption?: string;
  pipelineSteps: string[];
}

export interface ArchiveProject {
  name: string;
  repoName: string;
  repoUrl: string;
  liveUrl?: string;
  category: 'AI & ML' | 'Full-Stack' | 'Cloud & Tools' | 'Health & Civic' | 'Open Source';
  language: string;
  kind: 'original' | 'opensource';
  description: string;
  tags: string[];
}

export interface CertificateItem {
  id: string;
  issuer: string;
  title: string;
  description: string;
  image: string;
  accent: string;
  dateNote: string;
  verifyUrl?: string;
  badge?: string;
}
