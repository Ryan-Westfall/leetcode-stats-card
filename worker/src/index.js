// Cloudflare Worker proxy for leetcode-stats-card
// - Queries LeetCode GraphQL server-side (no CORS, proper UA)
// - Caches globally for 5 minutes using Cloudflare Cache API (same as leetcard.jacoblin.cool)
// - Supports ?username=xxx and /xxx
// Deploy: cd worker && npx wrangler deploy

const LEETCODE_GRAPHQL = 'https://leetcode.com/graphql';
const CACHE_TTL = 300; // 5 minutes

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
    attendedContestsCount
    rating
    globalRanking
    totalParticipants
    topPercentage
    badge { name }
  }
  userContestRankingHistory(username: $username) {
    attended
    trendDirection
    problemsSolved
    totalProblems
    finishTimeInSeconds
    rating
    ranking
    contest { title startTime }
  }
}
`;

async function fetchLeetCode(username) {
  const res = await fetch(LEETCODE_GRAPHQL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
      'Referer': `https://leetcode.com/u/${username}/`,
      'Origin': 'https://leetcode.com',
    },
    body: JSON.stringify({ query: GRAPHQL_QUERY, variables: { username } }),
  });
  if (res.status === 429) throw new Error('LeetCode rate limited (429)');
  if (!res.ok) throw new Error(`LeetCode GraphQL error ${res.status}`);
  const json = await res.json();
  if (json.errors?.length) throw new Error(json.errors[0].message);
  if (!json.data?.matchedUser) throw new Error(`Username "${username}" not found`);
  return json.data;
}

function normalize(data, username) {
  const { allQuestionsCount, matchedUser, userContestRanking, userContestRankingHistory } = data;
  const totalEasy = allQuestionsCount.find((x) => x.difficulty === 'Easy')?.count || 961;
  const totalMedium = allQuestionsCount.find((x) => x.difficulty === 'Medium')?.count || 2105;
  const totalHard = allQuestionsCount.find((x) => x.difficulty === 'Hard')?.count || 967;
  const totalQuestions = allQuestionsCount.find((x) => x.difficulty === 'All')?.count || 4033;
  const ac = matchedUser.submitStatsGlobal.acSubmissionNum;
  const totalSubs = matchedUser.submitStatsGlobal.totalSubmissionNum;
  const easySolved = ac.find((x) => x.difficulty === 'Easy')?.count || 0;
  const mediumSolved = ac.find((x) => x.difficulty === 'Medium')?.count || 0;
  const hardSolved = ac.find((x) => x.difficulty === 'Hard')?.count || 0;
  const totalSolved = ac.find((x) => x.difficulty === 'All')?.count || 0;
  const attempted = totalSubs.find((x) => x.difficulty === 'All')?.count || totalSolved;
  const acAll = ac.find((x) => x.difficulty === 'All');
  const totalAll = totalSubs.find((x) => x.difficulty === 'All');
  const acceptance = totalAll?.submissions ? Math.round((acAll.submissions / totalAll.submissions) * 100) : 0;
  return {
    username,
    ranking: matchedUser.profile.ranking,
    totalSolved, easySolved, mediumSolved, hardSolved,
    totalEasy, totalMedium, totalHard, totalQuestions,
    attempted, acceptance,
    totalSubmissionNum: totalSubs,
    acSubmissionNum: ac,
    contestRating: userContestRanking?.rating || 0,
    contestGlobalRanking: userContestRanking?.globalRanking || 0,
    contestTopPercentage: userContestRanking?.topPercentage || 0,
    contestAttend: userContestRanking?.attendedContestsCount || 0,
    contestBadges: userContestRanking?.badge || null,
    contestParticipation: (userContestRankingHistory || []).filter((x) => x.attended),
    profile: {
      totalSolved, easySolved, mediumSolved, hardSolved,
      totalEasy, totalMedium, totalHard, totalQuestions,
      ranking: matchedUser.profile.ranking,
      totalSubmissions: totalSubs,
    },
    solved: {
      solvedProblem: totalSolved, easySolved, mediumSolved, hardSolved,
      totalSubmissionNum: totalSubs, acSubmissionNum: ac,
    },
    contest: {
      contestRating: userContestRanking?.rating || 0,
      contestGlobalRanking: userContestRanking?.globalRanking || 0,
      contestTopPercentage: userContestRanking?.topPercentage || 0,
      contestAttend: userContestRanking?.attendedContestsCount || 0,
      contestParticipation: (userContestRankingHistory || []).filter((x) => x.attended),
    },
  };
}

export default {
  async fetch(request, env, ctx) {
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    const url = new URL(request.url);
    let username = url.searchParams.get('username') || url.searchParams.get('user');

    if (!username) {
      const parts = url.pathname.split('/').filter(Boolean);
      if (parts.length > 0) {
        username = parts[parts.length - 1];
      }
    }

    if (!username || username === 'favicon.ico') {
      return new Response(JSON.stringify({ error: 'Missing username. Use ?username=Ryan-Westfall or /Ryan-Westfall' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Cloudflare Cache API – global, shared across all visitors
    const cache = caches.default;
    const cacheKey = new Request(`https://leetcode-stats-card.local/${username.toLowerCase()}`, request);
    const cached = await cache.match(cacheKey);
    if (cached) {
      const hit = new Response(cached.body, cached);
      hit.headers.set('X-Cache', 'HIT');
      hit.headers.set('Access-Control-Allow-Origin', '*');
      return hit;
    }

    try {
      const data = await fetchLeetCode(username);
      const normalized = normalize(data, username);
      const body = JSON.stringify(normalized);

      const response = new Response(body, {
        status: 200,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
          'Cache-Control': `public, max-age=${CACHE_TTL}, stale-while-revalidate=${CACHE_TTL}`,
          'X-Cache': 'MISS',
        },
      });

      // Put into Cloudflare cache for 5 min
      ctx.waitUntil(cache.put(cacheKey, response.clone()));
      return response;
    } catch (err) {
      console.error(err);
      // Try stale cache on 429
      // Cloudflare cache doesn't have stale by default, but we can try again with different key?
      return new Response(JSON.stringify({ error: err.message }), {
        status: err.message.includes('429') ? 429 : 500,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
          'Retry-After': '60',
        },
      });
    }
  },
};
