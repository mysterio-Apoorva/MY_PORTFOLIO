import type { IncomingMessage, ServerResponse } from 'node:http';

// Vercel Serverless Function: GET /api/stats
// Aggregates live GitHub, LeetCode & Codeforces stats with CDN edge caching.
// Falls back cleanly to null fields if any upstream API rate-limits or times out.

const GITHUB_USER = 'mysterio-Apoorva';
const LEETCODE_USER = 'Apoorva_Kumar_Jha';
const CODEFORCES_HANDLE = 'apoorvajha1209';

async function fetchJson<T>(url: string, init?: RequestInit, timeoutMs = 6000): Promise<T | null> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...init, signal: ctrl.signal });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export default async function handler(_req: IncomingMessage, res: ServerResponse) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');

  const [ghUser, cfInfo, cfRating, lcData] = await Promise.all([
    fetchJson<{ public_repos?: number; followers?: number }>(
      `https://api.github.com/users/${GITHUB_USER}`,
      { headers: { 'User-Agent': 'apoorva-portfolio-api' } }
    ),
    fetchJson<{ result?: Array<{ rating?: number; maxRating?: number; rank?: string; maxRank?: string }> }>(
      `https://codeforces.com/api/user.info?handles=${CODEFORCES_HANDLE}`
    ),
    fetchJson<{ result?: Array<{ contestName: string; rank: number; oldRating: number; newRating: number; ratingUpdateTimeSeconds: number }> }>(
      `https://codeforces.com/api/user.rating?handle=${CODEFORCES_HANDLE}`
    ),
    fetchJson<{
      data?: {
        matchedUser?: {
          profile?: { ranking?: number };
          userCalendar?: { streak?: number; totalActiveDays?: number };
          submitStatsGlobal?: { acSubmissionNum?: Array<{ difficulty: string; count: number }> };
        };
      };
    }>('https://leetcode.com/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Referer: 'https://leetcode.com' },
      body: JSON.stringify({
        query:
          'query($u:String!){matchedUser(username:$u){profile{ranking}userCalendar{streak totalActiveDays}submitStatsGlobal{acSubmissionNum{difficulty count}}}}',
        variables: { u: LEETCODE_USER },
      }),
    }),
  ]);

  const lcSubs = lcData?.data?.matchedUser?.submitStatsGlobal?.acSubmissionNum ?? [];
  const byDiff = (d: string) => lcSubs.find((x) => x.difficulty === d)?.count ?? null;
  const cfProfile = cfInfo?.result?.[0];

  const payload = {
    updatedAt: new Date().toISOString(),
    github: ghUser
      ? {
          publicRepos: ghUser.public_repos ?? null,
          followers: ghUser.followers ?? null,
        }
      : null,
    leetcode: lcData?.data?.matchedUser
      ? {
          totalSolved: byDiff('All'),
          easy: byDiff('Easy'),
          medium: byDiff('Medium'),
          hard: byDiff('Hard'),
          ranking: lcData.data.matchedUser.profile?.ranking ?? null,
          streak: lcData.data.matchedUser.userCalendar?.streak ?? null,
          activeDays: lcData.data.matchedUser.userCalendar?.totalActiveDays ?? null,
        }
      : null,
    codeforces: cfProfile
      ? {
          rating: cfProfile.rating ?? null,
          maxRating: cfProfile.maxRating ?? null,
          rank: cfProfile.rank ?? null,
          maxRank: cfProfile.maxRank ?? null,
          contests: cfRating?.result?.length ?? null,
          history: (cfRating?.result ?? []).map((c) => ({
            contest: c.contestName,
            rank: c.rank,
            oldRating: c.oldRating,
            newRating: c.newRating,
            date: new Date(c.ratingUpdateTimeSeconds * 1000).toISOString().slice(0, 10),
          })),
        }
      : null,
  };

  res.statusCode = 200;
  res.end(JSON.stringify(payload));
}
