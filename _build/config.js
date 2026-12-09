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
    { kicker: 'OFF THE CLOCK / 01', title: 'Writing on dev.to', text: 'Three posts so far: signed webhooks, the Gemini free tier, and live status checks with no backend.' },
    { kicker: 'OFF THE CLOCK / 02', title: 'GenAI side projects', text: 'A seven-module AI Playground on Gemini, plus Splitzy, an AI expense app live on Google Play.' },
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
    { name: 'AI Playground', desc: 'Seven GenAI modules in one Next.js 15 app: resume/JD matcher, NL-to-SQL sandbox, AI expense tracker, PDF chat with page citations, YouTube Q&A, streaming generator, repo explainer. Gemini 2.5 + MongoDB Atlas Vector Search.', live: 'https://aiplayground.mohitpatel.org', code: 'https://github.com/moohiit/ai-playground', stack: 'Next.js 15 · Gemini · MongoDB Atlas' },
    { name: 'Splitzy', desc: 'Expo React Native companion for the expense tracker: Gemini Vision receipt scanning, group splits, spending coach, savings goals. Live on Google Play.', live: 'https://play.google.com/store/apps/details?id=com.moohiit.expensetracker', code: 'https://github.com/moohiit/ai-playground', stack: 'React Native · Expo Router · Gemini Vision' },
    { name: 'ShopEase', desc: 'MERN e-commerce with buyer / seller / admin roles, Razorpay payments, Redux state and an admin dashboard.', live: 'https://shopease.mohitpatel.org/', code: 'https://github.com/moohiit/e-com-shop', stack: 'React · Node.js · MongoDB · Razorpay' },
    { name: 'SastaGram', desc: 'Social platform with real-time chat, posts, likes, comments, follows and notifications over Socket.io.', live: 'https://sastagram.mohitpatel.org/', code: 'https://github.com/moohiit/sastagram', stack: 'MERN · Socket.io · Tailwind' },
    { name: 'PrivateChat', desc: 'End-to-end encrypted chat with a zero-knowledge server. Next.js, PartyKit (Cloudflare Durable Objects) and Turso.', live: '', code: 'https://github.com/moohiit/PrivateChat', stack: 'Next.js · PartyKit · Turso' },
    { name: 'PrepAI', desc: 'AI interview prep: role-specific questions with real-time feedback and voice responses.', live: 'https://ai-interview-prep-mohit.vercel.app/', code: 'https://github.com/moohiit/ai-interview-prep', stack: 'Next.js · Firebase' },
  ],
  colors: { navy: '#070b16', navy2: '#0c1324', card: '#0e1628', blue: '#247bff', crimson: '#ff354f', text: '#f3f5fa', muted: '#9aa6bf', line: '#1c2740' },
};
