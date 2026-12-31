// ---- Personal data for the GitHub profile README build ----
// Edit and re-run `node build.js`. Put id.png and right_pointing.png in ./input/ to replace the avatar stand-in.
module.exports = {
  name: 'Mohit Patel',
  firstName: 'MOHIT', lastName: 'PATEL',
  username: 'moohiit',
  role: 'Backend Developer', company: 'Quikkred',
  location: 'Delhi, India',
  pitch: 'Lead engineer on the Fluxus Forge lending cloud. I build fintech APIs and run them in production.',
  roles: ['Backend Developer', 'Lending Platform Engineer', 'Fintech API Developer', 'Node.js / Fastify Engineer'],
  greeting: 'hello, world. I am',
  // Pill on the hero portrait card (keep it short). Avoid 'open to work' while job-hunting quietly.
  statusChip: 'shipping fintech APIs',
  capabilities: [
    { icon: 'Fastify', title: 'Fintech APIs', text: 'Fastify + TypeScript, HMAC webhooks, idempotency' },
    { icon: 'Postgresql', title: 'Lending platforms', text: 'Multi-tenant LOS / LMS, tenant isolation, RBAC' },
    { icon: 'Googlegemini', title: 'GenAI features', text: 'RAG, vector search, structured output, streaming UX' },
    { icon: 'Cloudflare', title: 'Ship & run it', text: 'Cloudflare Workers, Docker, PM2, Nginx, CI/CD' },
  ],
  // Interests shown in the 3-slide carousel (swap in personal hobbies if you like)
  interests: [
    { kicker: 'OFF THE CLOCK / 01', title: 'Writing on dev.to', text: 'Notes from building things: signed webhooks, the Gemini free tier, status checks with no backend.' },
    { kicker: 'OFF THE CLOCK / 02', title: 'Side projects, live', text: 'A ten-tool AI Playground, Splitzy on Google Play, and PrivateChat, encrypted end to end.' },
    { kicker: 'OFF THE CLOCK / 03', title: 'Self-hosting & DSA', text: 'Running my own Ubuntu boxes behind Nginx and PM2, and grinding problems on LeetCode.' },
  ],
  stackGroups: [
    { label: 'Backend', items: ['Nodedotjs','Typescript','Fastify','Postgresql','Mongodb','Redis','Express','Socketdotio'] },
    { label: 'Frontend & Mobile', items: ['React','Nextdotjs','Javascript','Tailwindcss','Expo','Redux','Reactquery','Zod'] },
    { label: 'DevOps & Cloud', items: ['Docker','Nginx','Pm2','Ubuntu','Githubactions','Cloudflare','Sentry','amazonaws'] },
  ],
  // orbit rings: inner, middle, outer
  orbits: [
    ['Nodedotjs','Postgresql','Fastify','Redis'],
    ['Typescript','Mongodb','React','Docker','Cloudflare'],
    ['Nextdotjs','Githubactions','Expo','Nginx','Sentry','Googlegemini'],
  ],
  stackTagline: 'node · fastify · postgres at the core',
  // Fallback only: the live workflow (live.js) replaces these with fresh GitHub API numbers.
  // Verified via GitHub REST API (users/moohiit, users/moohiit/repos) on 9 Dec 2026
  stats: {
    checked: '9 Dec 2026',
    publicRepos: 37, originalRepos: 33, stars: 16, followers: 11, memberSince: 'Jul 2022',
    languages: [['JavaScript',18],['TypeScript',4],['HTML',3],['Jupyter',2]],
    repos: [
      { name: 'portfolio', lang: 'JavaScript', pushed: '26 Nov 2026' },
      { name: 'sastagram', lang: 'JavaScript', pushed: '26 Nov 2026' },
      { name: 'ai-playground', lang: 'TypeScript', pushed: '26 Nov 2026' },
    ],
  },
  socials: [
    { icon: 'linkedin', name: 'LinkedIn', handle: 'in/moohiitpatel', url: 'https://www.linkedin.com/in/moohiitpatel/', color: '#0A66C2' },
    { icon: 'globe', name: 'Portfolio', handle: 'mohitpatel.org', url: 'https://mohitpatel.org', color: '#247bff' },
    { icon: 'Devdotto', name: 'dev.to', handle: 'dev.to/moohiit', url: 'https://dev.to/moohiit', color: '#e8ecf5' },
    { icon: 'Gmail', name: 'Email', handle: 'mohitpatel.inbox@gmail.com', url: 'mailto:mohitpatel.inbox@gmail.com', color: '#EA4335' },
    { icon: 'X', name: 'X', handle: '@mooohiit', url: 'https://x.com/mooohiit', color: '#e8ecf5' },
    { icon: 'Leetcode', name: 'LeetCode', handle: 'u/moohiit', url: 'https://leetcode.com/u/moohiit/', color: '#FFA116' },
  ],
  extraLinks: [
    { name: 'Instagram', url: 'https://www.instagram.com/m.o.h.i.t.p.a.t.e.l' },
    { name: 'Docker Hub', url: 'https://hub.docker.com/u/moohiit' },
    { name: 'GeeksforGeeks', url: 'https://www.geeksforgeeks.org/user/moohiit/' },
    { name: 'Splitzy on Google Play', url: 'https://play.google.com/store/apps/details?id=com.moohiit.expensetracker' },
  ],
  // README "Writing" list (newest first). Titles and URLs as published on dev.to.
  writing: [
    { title: 'Live status checks on a static site, with no backend', url: 'https://dev.to/moohiit/live-status-checks-on-a-static-site-with-no-backend-3hhe', date: 'Dec 2026' },
    { title: "Shipping GenAI features on Gemini's free tier: what broke and how I fixed it", url: 'https://dev.to/moohiit/shipping-genai-features-on-geminis-free-tier-what-broke-and-how-i-fixed-it-4ppb', date: 'Nov 2026' },
    { title: 'Signed requests, idempotent imports and webhooks that survive downtime', url: 'https://dev.to/moohiit/signed-requests-idempotent-imports-and-webhooks-that-survive-downtime-31jd', date: 'Nov 2026' },
  ],
  // tag: small line under the name; live/liveLabel and code are optional
  projects: [
    { name: 'Fluxus Forge Lending Cloud', tag: 'Work · lead engineer', desc: "Multi-tenant, white-label lending platform for NBFCs and fintechs: LOS, LMS, collections and lender CRM from one codebase, with per-tenant domains and databases. In active development.", live: 'https://fluxusforge.in', liveLabel: 'Site', code: '', stack: 'TypeScript · Fastify 5 · PostgreSQL · Cloudflare Workers' },
    { name: 'Quikkred Collect', tag: 'Work · backend', desc: 'Field-collections platform: KYC-verified partners pick nearby overdue cases, visit, collect and earn per visit. Lenders plug in through a signed API with webhook replay and idempotent batches. 10K+ installs, 4.6★ on Google Play.', live: 'https://play.google.com/store/apps/details?id=com.quikkred.collect', liveLabel: 'Google Play', code: '', stack: 'Fastify · MongoDB · React Native (Expo)' },
    { name: 'AI Playground', repo: 'ai-playground', desc: 'Ten GenAI tools in one Next.js app: PDF chat with page citations, NL-to-SQL, resume/JD matcher, YouTube Q&A, repo explainer, scraping agent, voice assistant, eval harness, content generator and an AI expense tracker. One-click demo account; 3D home page.', live: 'https://aiplayground.mohitpatel.org', code: 'https://github.com/moohiit/ai-playground', stack: 'Next.js 14 · Gemini · MongoDB Atlas Vector Search' },
    { name: 'PrivateChat', repo: 'PrivateChat', desc: 'One-to-one chat encrypted in the browser with Web Crypto, so the servers relay and store only ciphertext. Safety numbers and pinned keys catch a swapped key. A demo page runs two people side by side, no account needed.', live: 'https://chat.mohitpatel.org/demo', liveLabel: 'Demo', code: 'https://github.com/moohiit/PrivateChat', stack: 'Next.js 16 · Cloudflare Durable Objects · R2 · Turso' },
    { name: 'Splitzy', repo: 'ai-playground', desc: 'The AI Playground expense tracker as an Android app: scan a receipt, add an expense by voice, split group bills five ways with guests, settle up, and ask a coach about your own spending. Live on Google Play.', live: 'https://play.google.com/store/apps/details?id=com.moohiit.expensetracker', liveLabel: 'Google Play', code: 'https://github.com/moohiit/ai-playground', stack: 'React Native · Expo SDK 58 · Gemini Vision' },
    { name: 'ShopEase', repo: 'e-com-shop', desc: 'Multi-vendor MERN marketplace: storefront, seller and admin panels, Razorpay (test mode) and cash-on-delivery checkout, returns, reviews and buyer–seller chat. One-click shopper, seller and admin demos.', live: 'https://shopease.mohitpatel.org/', code: 'https://github.com/moohiit/e-com-shop', stack: 'React · Node.js · MongoDB · Razorpay' },
    { name: 'SastaGram', repo: 'sastagram', desc: 'Instagram-style social app: photo and video posts, stories, polls, private accounts and real-time one-to-one and group chat. One-click demo account.', live: 'https://sastagram.mohitpatel.org/', code: 'https://github.com/moohiit/sastagram', stack: 'MERN · Socket.io · Cloudinary' },
  ],
  // Sites checked by the live workflow (status card). sleeps: a Render free
  // site, checked only inside renderAwakeUtc. A check wakes a sleeping site
  // for at least 15 minutes, and Render's 750 free hours a month are shared by
  // every free site, so outside the window the card says "sleeping" instead.
  // Same window as the sites' own keep-alive (backend/utils/keepAlive.js in
  // e-com-shop and sastagram): 10:00-19:00 IST, in minutes after midnight UTC.
  renderAwakeUtc: { from: 4 * 60 + 30, until: 13 * 60 + 30 },
  liveSites: [
    { name: 'Portfolio', url: 'https://mohitpatel.org' },
    { name: 'AI Playground', url: 'https://aiplayground.mohitpatel.org' },
    { name: 'PrivateChat', url: 'https://chat.mohitpatel.org' },
    { name: 'ShopEase', url: 'https://shopease.mohitpatel.org', sleeps: true },
    { name: 'SastaGram', url: 'https://sastagram.mohitpatel.org', sleeps: true },
  ],
  colors: { navy: '#070b16', navy2: '#0c1324', card: '#0e1628', blue: '#247bff', crimson: '#ff354f', text: '#f3f5fa', muted: '#9aa6bf', line: '#1c2740' },
};
