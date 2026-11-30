export type SkillFolder = {
  name: string;
  skills: string[];
};

export const skillFolders: SkillFolder[] = [
  {
    name: "Frontend",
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
    name: "Backend and database",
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
    name: "Tools and DevOps",
    skills: ["Git", "Docker", "CI/CD", "Vitest", "Postman", "Sentry", "VS Code", "Cursor"],
  },
];
