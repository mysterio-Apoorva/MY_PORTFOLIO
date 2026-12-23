import { useEffect, useState } from 'react';
import { DEFAULT_LIVE_STATS } from '../data/portfolio';
import type { LiveStats } from '../types/portfolio';

export function useLiveStats() {
  const [stats, setStats] = useState<LiveStats>(DEFAULT_LIVE_STATS);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let active = true;
    const ctrl = new AbortController();

    fetch('/api/stats', { signal: ctrl.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: LiveStats | null) => {
        if (!active || !data) return;
        setStats((prev) => ({
          updatedAt: data.updatedAt ?? prev.updatedAt,
          github: data.github?.publicRepos ? data.github : prev.github,
          leetcode: data.leetcode?.totalSolved ? data.leetcode : prev.leetcode,
          codeforces: data.codeforces?.rating ? data.codeforces : prev.codeforces,
        }));
        if (data.leetcode?.totalSolved || data.codeforces?.rating) {
          setIsLive(true);
        }
      })
      .catch(() => {
        // Silently retain verified snapshot when running local static preview
      });

    return () => {
      active = false;
      ctrl.abort();
    };
  }, []);

  return { stats, isLive };
}
