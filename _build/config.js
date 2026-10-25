// ---- Personal data for the GitHub profile README build ----
// Edit and re-run `node build.js`. Put id.png and right_pointing.png in ./input/ to replace the avatar stand-in.
module.exports = {
  name: 'Mohit Patel',
  firstName: 'MOHIT', lastName: 'PATEL',
  username: 'moohiit',
  role: 'Backend Developer', company: 'Quikkred',
  location: 'Gurgaon, India',
  pitch: 'I build fintech backends, real-time systems and GenAI products, and ship them to production.',
  roles: ['Backend Developer', 'Node.js Engineer', 'MERN Stack Developer', 'Fintech Developer'],
  greeting: 'hello, world. I am',
  capabilities: [
    { icon: 'Nodedotjs', title: 'Backend & APIs', text: 'Fastify / Express services, auth, payouts, queues' },
    { icon: 'Socketdotio', title: 'Real-time systems', text: 'Socket.io + Redis for chat, presence, notifications' },
    { icon: 'Googlegemini', title: 'GenAI features', text: 'RAG, vector search, structured output, streaming UX' },
    { icon: 'Nginx', title: 'Ship & run it', text: 'Nginx, PM2, Docker, GitHub Actions CI/CD on Linux' },
  ],
  // Interests shown in the 3-slide carousel (swap in personal hobbies if you like)
  interests: [
    { kicker: 'OFF THE CLOCK / 01', title: 'GenAI side projects', text: 'A seven-module AI Playground on the Gemini free tier: PDF chat with citations, NL-to-SQL, YouTube Q&A.' },
    { kicker: 'OFF THE CLOCK / 02', title: 'Shipping mobile apps', text: 'Splitzy, an AI expense splitter built in Expo React Native, is live on Google Play.' },
    { kicker: 'OFF THE CLOCK / 03', title: 'Self-hosting & DSA', text: 'Running my own Ubuntu boxes behind Nginx and PM2, and grinding problems on LeetCode.' },
  ],
  stackGroups: [
    { label: 'Backend', items: ['Nodedotjs','Fastify','Express','Mongodb','Redis','Socketdotio','Mysql','Jsonwebtokens'] },
    { label: 'Frontend & Mobile', items: ['React','Nextdotjs','Typescript','Javascript','Tailwindcss','Expo','Reactquery','Zod'] },
    { label: 'DevOps & Cloud', items: ['Docker','Nginx','Pm2','Ubuntu','Githubactions','amazonaws','Firebase','Razorpay'] },
  ],
  // orbit rings: inner, middle, outer
  orbits: [
    ['Nodedotjs','Mongodb','React','Redis'],
    ['Nextdotjs','Typescript','Socketdotio','Docker','Fastify'],
    ['Nginx','Githubactions','Expo','amazonaws','Mysql','Firebase'],
  ],
  // Verified via GitHub REST API (users/moohiit, users/moohiit/repos) on 25 Oct 2026
  stats: {
    checked: '25 Oct 2026',
    publicRepos: 37, originalRepos: 33, stars: 15, followers: 10, memberSince: 'Jul 2022',
    languages: [['JavaScript',17],['TypeScript',4],['HTML',3],['Jupyter',2]],
    repos: [
      { name: 'ai-playground', lang: 'TypeScript', pushed: '17 Sep 2026' },
      { name: 'e-com-shop', lang: 'JavaScript', pushed: '10 Sep 2026' },
      { name: 'sastagram', lang: 'JavaScript', pushed: '08 Sep 2026' },
    ],
  },
  socials: [
    { icon: 'linkedin', name: 'LinkedIn', handle: 'in/moohiitpatel', url: 'https://www.linkedin.com/in/moohiitpatel/', color: '#0A66C2' },
    { icon: 'Instagram', name: 'Instagram', handle: '@m.o.h.i.t.p.a.t.e.l', url: 'https://www.instagram.com/m.o.h.i.t.p.a.t.e.l', color: '#E1306C' },
    { icon: 'globe', name: 'Portfolio', handle: 'mohitpatel.org', url: 'https://mohitpatel.org', color: '#247bff' },
    { icon: 'Gmail', name: 'Email', handle: 'mohit.patel.edu@gmail.com', url: 'mailto:mohit.patel.edu@gmail.com', color: '#EA4335' },
    { icon: 'Leetcode', name: 'LeetCode', handle: 'u/moohiit', url: 'https://leetcode.com/u/moohiit/', color: '#FFA116' },
    { icon: 'Docker', name: 'Docker Hub', handle: 'moohiit', url: 'https://hub.docker.com/u/moohiit', color: '#2496ED' },
  ],
  extraLinks: [
    { name: 'GeeksforGeeks', url: 'https://www.geeksforgeeks.org/user/moohiit/' },
    { name: 'Splitzy on Google Play', url: 'https://play.google.com/store/apps/details?id=com.moohiit.expensetracker' },
  ],
  projects: [
    { name: 'AI Playground', desc: 'Seven GenAI modules in one Next.js 15 app: resume/JD matcher, NL-to-SQL sandbox, AI expense tracker, PDF chat with page citations, YouTube Q&A, streaming generator, repo explainer. Gemini 2.5 + MongoDB Atlas Vector Search.', live: 'https://aiplayground.mohitpatel.org', code: 'https://github.com/moohiit/ai-playground', stack: 'Next.js 15 · Gemini · MongoDB Atlas' },
    { name: 'Splitzy', desc: 'Expo React Native companion for the expense tracker: Gemini Vision receipt scanning, group splits, spending coach, savings goals. Live on Google Play.', live: 'https://play.google.com/store/apps/details?id=com.moohiit.expensetracker', code: 'https://github.com/moohiit/ai-playground', stack: 'React Native · Expo Router · Gemini Vision' },
    { name: 'ShopEase', desc: 'MERN e-commerce with buyer / seller / admin roles, Razorpay payments, Redux state and an admin dashboard.', live: 'https://shopease.mohitpatel.org/', code: 'https://github.com/moohiit/e-com-shop', stack: 'React · Node.js · MongoDB · Razorpay' },
    { name: 'SastaGram', desc: 'Social platform with real-time chat, posts, likes, comments, follows and notifications over Socket.io.', live: 'https://sastagram.mohitpatel.org/', code: 'https://github.com/moohiit/sastagram', stack: 'MERN · Socket.io · Tailwind' },
    { name: 'PrivateChat', desc: 'End-to-end encrypted chat with a zero-knowledge server. Next.js, PartyKit (Cloudflare Durable Objects) and Turso.', live: '', code: 'https://github.com/moohiit/PrivateChat', stack: 'Next.js · PartyKit · Turso' },
    { name: 'PrepAI', desc: 'AI interview prep: role-specific questions with real-time feedback and voice responses.', live: 'https://ai-interview-prep-mohit.vercel.app/', code: 'https://github.com/moohiit/ai-interview-prep', stack: 'Next.js · Firebase' },
  ],
  colors: { navy: '#070b16', navy2: '#0c1324', card: '#0e1628', blue: '#247bff', crimson: '#ff354f', text: '#f3f5fa', muted: '#9aa6bf', line: '#1c2740' },
};
