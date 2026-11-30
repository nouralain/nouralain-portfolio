export type Role = {
  title: string;
  company: string;
  dates: string;
  location?: string;
  bullets: string[];
  tags: string[];
};

export const experience: Role[] = [
  {
    title: "Freelance Full-Stack Developer",
    company: "In Light Consumer Insights",
    dates: "May 2026 – Present",
    bullets: [
      "Built and shipped the company's marketing website with Next.js, Shadcn UI and Server Actions, plus a contact pipeline using Resend, React Hook Form and Zod.",
      "Designed and built a full-stack survey and rewards platform with six role-based portals (Admin, Client, Accountant, Respondent, Medical Respondent, Moderator) using Next.js, TypeScript and Convex.",
      "Implemented Clerk authentication and a typed status-return pattern for business logic across Convex queries and mutations.",
    ],
    tags: ["Next.js", "TypeScript", "Convex", "Clerk", "Shadcn", "Zod"],
  },
  {
    title: "Freelance Full-Stack Developer",
    company: "Afaq (Exhibitions and Events)",
    dates: "June 2026 – July 2026",
    bullets: [
      "Built a high-performance website for an event and exhibition agency with Next.js, TypeScript and Tailwind CSS.",
      "Integrated Sanity CMS so non-technical team members can manage page content.",
      "Set up a secure contact form (Server Actions, Zod, Resend), custom domain DNS, Vercel deployment and Google Analytics.",
    ],
    tags: ["Next.js", "TypeScript", "Sanity", "Tailwind CSS", "Resend"],
  },
  {
    title: "Frontend Developer Intern",
    company: "Route Academy",
    dates: "June 2025 – Feb 2026",
    location: "Dokki, Egypt",
    bullets: [
      "Built and deployed 2+ full-stack web apps from scratch with React.js, TypeScript, Next.js and REST APIs.",
      "Used production patterns: custom hooks, protected routes, SSR with the App Router, React Hook Form + Zod.",
      "Managed global state with Redux Toolkit and server state with TanStack Query.",
    ],
    tags: ["React.js", "Next.js", "TypeScript", "Redux Toolkit", "TanStack Query"],
  },
];
