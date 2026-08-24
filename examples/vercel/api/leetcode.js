// Vercel Serverless Function: /api/leetcode?username=xxx
// Copy this file to your Vercel project's api/leetcode.js

const LEETCODE_GRAPHQL = 'https://leetcode.com/graphql';
const CACHE_TTL = 300;

const GRAPHQL_QUERY = `
query getUserData($username: String!) {
  allQuestionsCount { difficulty count }
  matchedUser(username: $username) {
    username
    submitStatsGlobal {
      acSubmissionNum { difficulty count submissions }
      totalSubmissionNum { difficulty count submissions }
    }
    profile { ranking reputation }
  }
  userContestRanking(username: $username) {
    attendedContestsCount rating globalRanking totalParticipants topPercentage badge { name }
  }
  userContestRankingHistory(username: $username) {
    attended trendDirection problemsSolved totalProblems finishTimeInSeconds rating ranking contest { title startTime }
  }
}
`;

let memoryCache = new Map();

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const username = req.query.username || req.query.user || req.query[0];
  if (!username) return res.status(400).json({ error: 'Missing username' });

  const cacheKey = username.toLowerCase();
  const cached = memoryCache.get(cacheKey);
  if (cached && Date.now() - cached.ts < CACHE_TTL * 1000) {
    res.setHeader('Cache-Control', 'public, max-age=300, stale-while-revalidate=300');
    res.setHeader('X-Cache', 'HIT');
    return res.status(200).json(cached.data);
  }

  try {
    const lcRes = await fetch(LEETCODE_GRAPHQL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0',
        'Referer': `https://leetcode.com/u/${username}/`,
        'Origin': 'https://leetcode.com',
      },
      body: JSON.stringify({ query: GRAPHQL_QUERY, variables: { username } }),
    });
    if (lcRes.status === 429) throw new Error('LeetCode rate limited (429)');
    const json = await lcRes.json();
    if (json.errors?.length) throw new Error(json.errors[0].message);
    if (!json.data?.matchedUser) throw new Error(`Username "${username}" not found`);

    const data = json.data;
    const totalEasy = data.allQuestionsCount.find((x) => x.difficulty === 'Easy')?.count || 961;
    const totalMedium = data.allQuestionsCount.find((x) => x.difficulty === 'Medium')?.count || 2105;
    const totalHard = data.allQuestionsCount.find((x) => x.difficulty === 'Hard')?.count || 967;
    const totalQuestions = data.allQuestionsCount.find((x) => x.difficulty === 'All')?.count || 4033;
    const ac = data.matchedUser.submitStatsGlobal.acSubmissionNum;
    const totalSubs = data.matchedUser.submitStatsGlobal.totalSubmissionNum;
    const easySolved = ac.find((x) => x.difficulty === 'Easy')?.count || 0;
    const mediumSolved = ac.find((x) => x.difficulty === 'Medium')?.count || 0;
    const hardSolved = ac.find((x) => x.difficulty === 'Hard')?.count || 0;
    const totalSolved = ac.find((x) => x.difficulty === 'All')?.count || 0;
    const attempted = totalSubs.find((x) => x.difficulty === 'All')?.count || totalSolved;
    const acAll = ac.find((x) => x.difficulty === 'All');
    const totalAll = totalSubs.find((x) => x.difficulty === 'All');
    const acceptance = totalAll?.submissions ? Math.round((acAll.submissions / totalAll.submissions) * 100) : 0;

    const normalized = {
      username,
      ranking: data.matchedUser.profile.ranking,
      totalSolved, easySolved, mediumSolved, hardSolved,
      totalEasy, totalMedium, totalHard, totalQuestions,
      attempted, acceptance,
      totalSubmissionNum: totalSubs, acSubmissionNum: ac,
      contestRating: data.userContestRanking?.rating || 0,
      contestGlobalRanking: data.userContestRanking?.globalRanking || 0,
      contestTopPercentage: data.userContestRanking?.topPercentage || 0,
      contestAttend: data.userContestRanking?.attendedContestsCount || 0,
      contestParticipation: (data.userContestRankingHistory || []).filter((x) => x.attended),
      profile: { totalSolved, easySolved, mediumSolved, hardSolved, totalEasy, totalMedium, totalHard, totalQuestions, ranking: data.matchedUser.profile.ranking, totalSubmissions: totalSubs },
      solved: { solvedProblem: totalSolved, easySolved, mediumSolved, hardSolved, totalSubmissionNum: totalSubs, acSubmissionNum: ac },
      contest: { contestRating: data.userContestRanking?.rating || 0, contestGlobalRanking: data.userContestRanking?.globalRanking || 0, contestTopPercentage: data.userContestRanking?.topPercentage || 0, contestAttend: data.userContestRanking?.attendedContestsCount || 0, contestParticipation: (data.userContestRankingHistory || []).filter((x) => x.attended) },
    };

    memoryCache.set(cacheKey, { ts: Date.now(), data: normalized });
    res.setHeader('Cache-Control', 'public, max-age=300, stale-while-revalidate=300');
    res.setHeader('X-Cache', 'MISS');
    return res.status(200).json(normalized);
  } catch (err) {
    if (cached) {
      res.setHeader('X-Cache', 'STALE');
      return res.status(200).json(cached.data);
    }
    return res.status(err.message.includes('429') ? 429 : 500).json({ error: err.message });
  }
}
