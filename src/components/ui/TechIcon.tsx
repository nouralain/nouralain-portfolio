import type { IconType } from "react-icons";
import {
  SiBootstrap,
  SiClerk,
  SiConvex,
  SiCursor,
  SiDocker,
  SiExpress,
  SiGit,
  SiGithubactions,
  SiGraphql,
  SiJavascript,
  SiMongodb,
  SiMui,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiReact,
  SiReactquery,
  SiRedis,
  SiRedux,
  SiSanity,
  SiSentry,
  SiShadcnui,
  SiTailwindcss,
  SiTypescript,
  SiVitest,
  SiZod,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { FiKey, FiLock } from "react-icons/fi";

const icons: Record<string, IconType> = {
  "Next.js": SiNextdotjs,
  TypeScript: SiTypescript,
  React: SiReact,
  "React.js": SiReact,
  "Node.js": SiNodedotjs,
  MongoDB: SiMongodb,
  "Tailwind CSS": SiTailwindcss,
  JavaScript: SiJavascript,
  Redux: SiRedux,
  "TanStack Query": SiReactquery,
  Bootstrap: SiBootstrap,
  "Material UI": SiMui,
  Shadcn: SiShadcnui,
  Zod: SiZod,
  "Express.js": SiExpress,
  PostgreSQL: SiPostgresql,
  Prisma: SiPrisma,
  Convex: SiConvex,
  GraphQL: SiGraphql,
  Redis: SiRedis,
  "Auth.js": FiLock,
  Clerk: SiClerk,
  OAuth2: FiKey,
  Sanity: SiSanity,
  Git: SiGit,
  Docker: SiDocker,
  "CI/CD": SiGithubactions,
  Vitest: SiVitest,
  Postman: SiPostman,
  Sentry: SiSentry,
  "VS Code": VscVscode,
  Cursor: SiCursor,
};

export function TechIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name];
  if (!Icon) return null;
  return <Icon className={className} aria-hidden="true" />;
}
