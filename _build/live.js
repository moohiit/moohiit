// Fetches live data for the profile and writes the live cards to out-live/:
//   data.json         everything fetched (also read by build.js for the Writing list)
//   id-dashboard.svg  ID card with current GitHub numbers
//   live.svg          status of my sites + my latest public commits
// Run by .github/workflows/live.yml every 3 hours; the files are published to the
// `output` branch, which the README links to. Locally: `GITHUB_TOKEN=$(gh auth token) node live.js`
// (the token is optional; without it the contribution count is skipped).
const fs = require('fs'); const path = require('path');
const cfg = require('./config.js');
const OUT = path.join(__dirname, 'out-live');
const USER = cfg.username;
const TOKEN = process.env.GITHUB_TOKEN || '';
const UA = 'moohiit-profile-live (+https://github.com/moohiit/moohiit)';

const day = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const month = (d) => new Date(d).toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const stamp = (d) => `${day(d)}, ${new Date(d).toISOString().slice(11, 16)} UTC`;

async function gh(pathname) {
  const res = await fetch(`https://api.github.com${pathname}`, {
    headers: {
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': UA,
      ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
    },
  });
  if (!res.ok) throw new Error(`GitHub ${pathname}: HTTP ${res.status}`);
  return res.json();
}

async function contributions() {
  if (!TOKEN) return null;
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}`, 'User-Agent': UA, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query: 'query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{totalContributions}}}}',
      variables: { login: USER },
    }),
  });
  if (!res.ok) return null;
  const j = await res.json();
  return j?.data?.user?.contributionsCollection?.contributionCalendar?.totalContributions ?? null;
}

async function latestCommits(repos) {
  const lists = await Promise.all(repos.map(async (r) => {
    try {
      const items = await gh(`/repos/${USER}/${r.name}/commits?author=${USER}&per_page=4`);
      return items.map((c) => ({
        repo: r.name,
        message: (c.commit.message || '').split('\n')[0].trim(),
        at: c.commit.committer?.date || c.commit.author?.date,
        url: c.html_url,
      }));
    } catch {
      return [];
    }
  }));
  return lists.flat()
    .filter((c) => c.message && !/^Merge (branch|pull request|remote-tracking)/i.test(c.message))
    .sort((a, b) => new Date(b.at) - new Date(a.at))
    .slice(0, 6)
    .map((c) => ({ ...c, date: day(c.at) }));
}

// dev.to's CDN can serve a stale copy of an exact URL for a day or more, so the
// request changes daily (the same trick as Blog.jsx on the portfolio).
async function posts() {
  const perPage = 6 + (Math.floor(Date.now() / 86400000) % 24);
  const res = await fetch(`https://dev.to/api/articles?username=${USER}&per_page=${perPage}`, { headers: { 'User-Agent': UA, Accept: 'application/json' } });
  if (!res.ok) throw new Error(`dev.to: HTTP ${res.status}`);
  const list = await res.json();
  return list
    .sort((a, b) => new Date(b.published_at) - new Date(a.published_at))
    .slice(0, 5)
    .map((a) => ({ title: a.title, url: a.url, date: month(a.published_at), reactions: a.positive_reactions_count || 0, comments: a.comments_count || 0 }));
}

// A sleeping Render site is not requested outside its awake window: the
// request itself would wake it and spend its free hours (see config.js).
function renderAwake(now) {
  const { from, until } = cfg.renderAwakeUtc;
  const minute = now.getUTCHours() * 60 + now.getUTCMinutes();
  return minute >= from && minute < until;
}

async function checkSite(site, now) {
  if (site.sleeps && !renderAwake(now)) return { ...site, up: null, asleep: true, code: 0, ms: 0 };
  const t0 = Date.now();
  try {
    const res = await fetch(site.url, { redirect: 'follow', headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(90000) });
    await res.arrayBuffer().catch(() => {});
    return { ...site, up: res.status < 400, code: res.status, ms: Date.now() - t0 };
  } catch {
    return { ...site, up: false, code: 0, ms: Date.now() - t0 };
  }
}

(async () => {
  const now = new Date();
  // GitHub numbers are required: if they can't be fetched, fail and leave the
  // published cards as they are rather than publish old fallback numbers.
  const [user, repos] = await Promise.all([gh(`/users/${USER}`), gh(`/users/${USER}/repos?per_page=100&type=owner&sort=pushed`)]);
  const own = repos.filter((r) => !r.fork);
  const active = own.filter((r) => !r.archived && r.name !== USER);
  const langCount = {};
  const LANG_NAME = { 'Jupyter Notebook': 'Jupyter' };
  for (const r of own) if (r.language) { const n = LANG_NAME[r.language] || r.language; langCount[n] = (langCount[n] || 0) + 1; }

  const [contrib, commits, writing, sites] = await Promise.all([
    contributions().catch(() => null),
    latestCommits(active.slice(0, 8)),
    posts().catch((e) => { console.warn(String(e)); return null; }),
    Promise.all((cfg.liveSites || []).map((site) => checkSite(site, now))),
  ]);

  const stats = {
    live: true,
    checked: stamp(now),
    publicRepos: user.public_repos,
    originalRepos: own.length,
    stars: own.reduce((n, r) => n + r.stargazers_count, 0),
    followers: user.followers,
    memberSince: month(user.created_at),
    contributions: contrib,
    languages: Object.entries(langCount).sort((a, b) => b[1] - a[1]).slice(0, 4),
    repos: active.slice(0, 3).map((r) => ({ name: r.name, lang: r.language || '—', pushed: day(r.pushed_at) })),
  };
  const data = { checked: stamp(now), checkedAt: now.toISOString(), stats, sites, commits, writing };

  // Draw the cards with the live numbers.
  cfg.stats = stats;
  const gen = require('./gen.js');
  const { liveCard } = require('./livegen.js');
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, 'data.json'), JSON.stringify(data, null, 2) + '\n');
  fs.writeFileSync(path.join(OUT, 'id-dashboard.svg'), gen.idDashboard());
  fs.writeFileSync(path.join(OUT, 'live.svg'), liveCard(data));

  console.log(`stats: ${stats.publicRepos} repos, ${stats.stars} stars, ${stats.followers} followers, ${stats.contributions ?? 'n/a'} contributions`);
  console.log(`sites: ${sites.map((s) => (s.asleep ? `${s.name} not checked (sleeping hours)` : `${s.name} ${s.up ? 'up' : 'DOWN'} ${s.ms}ms`)).join(', ')}`);
  console.log(`commits: ${commits.length}, posts: ${writing ? writing.length : 'unavailable'}`);
})().catch((e) => { console.error(e); process.exit(1); });
