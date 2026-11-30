export type Project = {
  title: string;
  slug: string;
  description: string;
  tags: string[];
  demo: string;
  github?: string;
};

export const projects: Project[] = [
  {
    title: "Afaq Group",
    slug: "afaq",
    description:
      "Website for an exhibition and event management company with Sanity CMS, deep-linked service tabs, and a secure contact system (Server Actions, Zod, Resend).",
    tags: ["Next.js", "TypeScript", "Sanity", "Tailwind CSS", "Shadcn"],
    demo: "https://www.afaqegypt.com/",
  },
  {
    title: "In Light",
    slug: "inlight",
    description:
      "Market research platform powering MENA's first proprietary online consumer panel, with six role-based portals (Admin, Client, Accountant, Respondent, Medical Respondent, Moderator).",
    tags: ["Next.js", "TypeScript", "Convex", "Clerk", "Tailwind CSS", "Shadcn", "Zod"],
    demo: "https://www.in-light.tech/",
  },
  {
    title: "Egypt LogiTech Expo",
    slug: "logitech",
    description:
      "Website for Egypt's international warehousing, cold chain and logistics exhibition, with stand booking, visitor registration, and buyers' program applications stored in PostgreSQL.",
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS", "Shadcn"],
    demo: "https://logitech-eta.vercel.app/",
  },
  {
    title: "Cartify",
    slug: "cartify",
    description:
      "Full-stack e-commerce platform with product browsing, filtering, cart, wishlist, and checkout.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Shadcn", "Zod", "Auth.js", "Redux Toolkit"],
    demo: "https://cartify-v2.vercel.app/",
  },
  {
    title: "Flux Circle",
    slug: "flux-circle",
    description:
      "Social platform with posts, likes, comments and replies, and real-time notifications.",
    tags: ["React.js", "JavaScript", "Tailwind CSS", "TanStack Query", "Zod", "HeroUI", "Axios"],
    demo: "https://flux-circle-social-app-agw5.vercel.app/",
    github: "https://github.com/nouralain/FluxCircle-social-app",
  },
  {
    title: "Nutriplan",
    slug: "nutriplan",
    description:
      "Vanilla JS app for logging meals, tracking daily calories, and visualizing weekly nutrition, built with OOP.",
    tags: ["JavaScript", "Bootstrap", "OOP"],
    demo: "https://nutri-plan-rust.vercel.app/",
    github: "https://github.com/nouralain/NutriPlan",
  },
  {
    title: "ContactHub",
    slug: "contacthub",
    description:
      "CRUD contact manager with Favorites and Emergency categories, supporting 1,000+ contacts.",
    tags: ["JavaScript", "Bootstrap"],
    demo: "https://contact-hub-mu.vercel.app/",
    github: "https://github.com/nouralain/ContactHub",
  },
  {
    title: "UX Blog",
    slug: "ux-blog",
    description: "Blog website about tech, design, and culture.",
    tags: ["HTML", "CSS"],
    demo: "https://nouralain.github.io/The-UX-review-Blog-/",
    github: "https://github.com/nouralain/The-UX-review-Blog-",
  },
];
