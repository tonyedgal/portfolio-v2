// every fact here comes from the résumé or the site's own pages; search metadata, structured data
// and llms.txt all read from this one place so they never disagree

export const profile = {
  name: "Tony Edgal",
  givenName: "Tony",
  familyName: "Edgal",
  // Tony is short for Anthony; people search for either
  alternateNames: ["Anthony Edgal"],
  headline: "Frontend, Design, and Fullstack Engineer",
  description:
    "Tony Edgal, also known as Anthony Edgal, is a Frontend, Design, and Fullstack Engineer building web and desktop applications with TypeScript, React, and Next.js.",
  summary: [
    "I design and build interfaces for web and desktop applications.",
    "I have worked on products in AI, security, ecommerce, and EdTech. At RIGR AI, I build privacy-sensitive software that supports offline and air-gapped deployments.",
    "Outside work, I write about JavaScript and React and build open-source tools for interface theming.",
  ],
  roles: ["Frontend Engineer", "Design Engineer", "Fullstack Engineer"],
  email: "tonyedgal@gmail.com",
  resume: "/Tony-Resume-Frontend-Engineer.pdf",
  avatar: "/icon.png",
  social: {
    github: "https://github.com/tonyedgal",
    linkedin: "https://www.linkedin.com/in/anthony-edgal-8ba13715b/",
    x: "https://x.com/TonyEdgal",
    xHandle: "@TonyEdgal",
  },
  current: {
    title: "Design Engineer / Fullstack Sales Engineer",
    organization: "RIGR AI",
    location: "Cork, Ireland",
    since: "2022-05",
  },
  experience: [
    {
      id: "rigr-ai",
      title: "Design Engineer / Fullstack Sales Engineer",
      organization: "RIGR AI",
      location: "Cork, Ireland",
      dates: "May 2022 – Present",
      start: "2022-05",
      products: [
        "ARICA: media-enabled investigative platform for transcription, OCR, summarisation, diarisation, face recognition, and video analysis",
        "VST: media catalogue and video-analysis application with a reusable design system and faster search and loading",
        "Tailli: offline licensing and activation platform for secure, air-gapped deployments",
        "Macha EST: desktop application for encrypted evidence workflows",
      ],
    },
    {
      id: "betterchalk",
      title: "Fullstack Web Developer Intern",
      organization: "Betterchalk",
      location: "Pennsylvania, USA",
      dates: "March – April 2022",
      start: "2022-03",
      end: "2022-04",
      products: ["Betterchalk: learning platform for publishing and completing online courses"],
    },
    {
      id: "muzzlab",
      title: "Frontend Developer",
      organization: "Muzzlab",
      location: "Lagos, Nigeria",
      dates: "March 2019 – December 2020",
      start: "2019-03",
      end: "2020-12",
      products: ["Biko.ng: ecommerce platform for shopping and order management"],
    },
  ],
  education: {
    degree: "B.Sc. Industrial Chemistry",
    school: "University of Benin",
    location: "Edo, Nigeria",
    dates: "2014 – 2018",
  },
  skills: {
    Frontend: ["React", "TypeScript", "JavaScript", "Next.js", "HTML", "CSS", "Tailwind CSS", "TanStack Query", "tRPC", "SSR"],
    "Backend and data": ["Python", "PostgreSQL", "Supabase", "Drizzle ORM", "REST APIs", "Elasticsearch"],
    "Testing and quality": ["Vitest", "Jest", "React Testing Library", "Playwright", "MSW", "CI/CD"],
    "Architecture and infrastructure": [
      "Design systems",
      "Component libraries",
      "Responsive UI",
      "Figma",
      "Azure",
      "Keycloak",
      "OAuth",
      "OIDC",
      "Docker",
      "Git",
      "Turborepo",
    ],
  },
  projects: [
    {
      key: "uiTheme",
      name: "UI-Theme",
      website: "https://ui-theme.dev",
      repository: "https://github.com/tonyedgal/ui-theme",
      description: "A framework-agnostic theming library for applications with multiple themes.",
    },
    {
      key: "spacemanTheme",
      name: "Spaceman React Theme Animation",
      website: "https://spaceman-rta-vite.netlify.app/",
      repository: "https://github.com/tonyedgal/spaceman-react-theme-animation",
      description: "Animated theme transitions for React applications.",
    },
    {
      key: "spacemanSkills",
      name: "Spaceman Skills",
      website: "https://www.skills.sh/spacemansh/spaceman-skills",
      repository: "https://github.com/spacemansh/spaceman-skills",
      description: "Small, composable skills for coding agents and repeatable development workflows.",
    },
  ],
  talks: [
    {
      id: "sailsconf-2026",
      kind: "Talk",
      title: "Building E2E Systems with AI",
      date: "2026-10-22",
      event: "SailsConf 2026",
      description:
        "Lessons on system design from a frontend engineer: how the UX decides what every layer must do, why precise words give the AI precise systems, and how skills and code review turn AI-built features into knowledge that sticks.",
    },
    {
      id: "ai-conference-benin-city-2",
      kind: "Panel",
      title: "Catalysing Africa's Digital Economy: What Will It Take to Scale AI Solutions?",
      date: "2026-09-26",
      event: "AI Conference Benin City 2.0",
      organizer: "GritinAI",
      venue: "Victor Uwaifo Hub",
      description:
        "What must be true, structurally and commercially, for AI solutions built in Africa to reach millions of users, across compute, talent, capital, data and policy.",
    },
    {
      id: "devfest-benin",
      kind: "Keynote",
      title: "Compound Components: The Idea Behind React's #1 Component Library",
      date: "2025-12-11",
      event: "DevFest Benin",
      organizer: "Google Developer Group (GDG) Benin",
      description:
        "Why shadcn/ui overtook Material UI, and how compound components power its flexibility.",
    },
    {
      id: "ai-conference-benin-city-1",
      kind: "Keynote",
      title: "Building Products with AI for Free",
      date: "2025-09-26",
      event: "AI Conference Benin City",
      description:
        "How to make free-tier LLMs perform like their paid counterparts, with short context windows, PRDs, plans and checklists, and the right free tool for each task.",
    },
    {
      id: "oscafest",
      kind: "Open-source showcase",
      title: "Spaceman React Theme Animation live demo",
      date: "2025-08-16",
      event: "OSCAFest",
      description: "A live demo of Spaceman React Theme Animation.",
    },
    {
      id: "modern-react",
      kind: "Workshop",
      title: "Modern React: Writing modern and bulletproof React",
      date: "2025-07-18",
      event: "Modern React workshop",
      organizer: "GritinAI",
      venue: "Mindshift Consultancy, Edo Innovation Hub",
      description: "A free public workshop on writing modern and bulletproof React.",
    },
  ],
} as const;

export const allSkills = Object.values(profile.skills).flat();
