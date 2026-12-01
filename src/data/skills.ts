export type SkillFolder = {
  id: "frontend" | "backend" | "tools";
  name: string;
  description: string;
  skills: string[];
};

export const skillFolders: SkillFolder[] = [
  {
    id: "frontend",
    name: "Frontend",
    description: "Interfaces, data fetching, state, styling and form validation.",
    skills: [
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Redux",
      "TanStack Query",
      "Tailwind CSS",
      "Bootstrap",
      "Material UI",
      "Shadcn",
      "Zod",
    ],
  },
  {
    id: "backend",
    name: "Backend and database",
    description: "APIs with Node.js, SQL databases like PostgreSQL through Prisma, and auth.",
    skills: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "PostgreSQL",
      "SQL",
      "Prisma",
      "Convex",
      "GraphQL",
      "Redis",
      "Auth.js",
      "Clerk",
      "OAuth2",
      "Sanity",
    ],
  },
  {
    id: "tools",
    name: "Tools and DevOps",
    description: "Version control, containers, testing, monitoring and editors.",
    skills: ["Git", "Docker", "CI/CD", "Vitest", "Postman", "Sentry", "VS Code", "Cursor"],
  },
];
