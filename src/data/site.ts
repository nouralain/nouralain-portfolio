export const site = {
  name: "Nour Al-Ein Raafat",
  shortName: "Nour Al-Ein",
  logo: "NA.",
  role: "Full-Stack Developer",
  location: "Cairo, Egypt",
  email: "nourealainahmed1@gmail.com",
  github: "https://github.com/nouralain",
  githubUsername: "nouralain",
  linkedin: "https://www.linkedin.com/in/nour-el-ain-ayoub-22b545378",
  whatsapp: "https://wa.me/201041124587",
  cv: "/Nour_ElAin_Resume.pdf",
  url: "https://nouralain.vercel.app",
  title: "Nour Al-Ein | Full-Stack Developer",
  description:
    "Nour Al-Ein Raafat is a full-stack developer in Cairo building production-ready web products with Next.js, TypeScript, Node.js, PostgreSQL and Prisma: SaaS platforms, business websites, e-commerce and APIs.",
} as const;

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const;

export const hero = {
  badge: "Available for freelance",
  headlineStart: "I build web products that feel",
  headlineAccent: "effortless",
  headlineEnd: "from database to pixel.",
  intro:
    "Full-stack developer in Cairo. I design and ship fast, reliable apps with Next.js, TypeScript, Node.js and PostgreSQL.",
  coreStack: ["Next.js", "TypeScript", "React", "Node.js", "PostgreSQL", "Prisma", "MongoDB", "Tailwind CSS"],
} as const;

export const about = [
  "I'm Nour Al-Ein, a full-stack developer from Cairo who turns ideas into complete, production-ready web products, from the database to the last hover state.",
  "I work across the whole stack, mostly with Next.js and TypeScript on the front end, and Node.js with SQL databases like PostgreSQL (through Prisma) on the back end. I enjoy the parts many developers skip: clean data flow, solid authentication, and interfaces that feel fast. Whether it's a SaaS platform, a business website, an online store or a custom API, I take it from first idea to launch and build it to be easy to grow and maintain.",
  "Outside of code, you'll find me gaming, making graphic designs, or exploring new places.",
] as const;

export const services = [
  {
    title: "SaaS platforms",
    description: "Role-based portals, authentication, dashboards, real-time data.",
  },
  {
    title: "Business websites",
    description:
      "Fast and SEO-friendly, with a CMS your client can edit and working contact forms.",
  },
  {
    title: "E-commerce",
    description: "Product catalogs, cart, wishlist, checkout.",
  },
  {
    title: "APIs and backends",
    description: "REST and GraphQL APIs, databases, Docker and CI/CD.",
  },
] as const;

/** Lines typed out in the hero code editor. */
export const codeSnippet = `const nour = {
  role: "Full-Stack Developer",
  location: "Cairo, Egypt",
  stack: ["Next.js", "TypeScript", "Node.js"],
  database: ["PostgreSQL", "MongoDB", "Prisma", "SQL"],
  builds: ["SaaS", "Websites", "APIs"],
  available: true,
};`;
