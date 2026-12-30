// skill list order - grid reads top to bottom, left to right
export enum SkillNames {
  FLUTTER = "flutter",
  REACT_NATIVE = "reactnative",
  KOTLIN = "kotlin",
  REACT = "react",
  NEXTJS = "nextjs",
  DJANGO = "django",
  EXPRESS = "express",
  TAILWIND = "tailwind",
  FIBER = "fiber",
  RAILS = "rails",
  CPP = "cpp",
  FIGMA = "figma",
  SQL = "sql",
  MYSQL = "mysql",
  POSTGRES = "postgres",
  MONGODB = "mongodb",
  NODE_RED = "nodered",
  BLYNK = "blynk",
  PACKET_TRACER = "packettracer",
  PUTTY = "putty",
  WIRESHARK = "wireshark",
  GIT = "git",
  KNIME = "knime",
  POWER_BI = "powerbi",
  TABLEAU = "tableau",
}

export type Skill = {
  name: string;
  label: string;
  color: string;
  icon: string;
};

const devicon = (path: string) =>
  `https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/${path}.svg`;

// Ikon teks untuk TFTPD64 (belum ada file logo)
const badge = (text: string, bg: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="${bg}"/><text x="32" y="41" font-family="Arial, sans-serif" font-size="24" font-weight="700" text-anchor="middle" fill="#fff">${text}</text></svg>`,
  )}`;

const skill = (
  name: SkillNames,
  label: string,
  color: string,
  icon: string,
): Skill => ({ name, label, color, icon });

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.FLUTTER]: skill(SkillNames.FLUTTER, "Flutter", "#54c5f8", devicon("flutter/flutter-original")),
  [SkillNames.REACT_NATIVE]: skill(SkillNames.REACT_NATIVE, "React Native", "#61dafb", devicon("reactnative/reactnative-original")),
  [SkillNames.KOTLIN]: skill(SkillNames.KOTLIN, "Kotlin", "#7f52ff", devicon("kotlin/kotlin-original")),
  [SkillNames.REACT]: skill(SkillNames.REACT, "React.js", "#61dafb", devicon("react/react-original")),
  [SkillNames.NEXTJS]: skill(SkillNames.NEXTJS, "Next.js", "#fff", devicon("nextjs/nextjs-original")),
  [SkillNames.DJANGO]: skill(SkillNames.DJANGO, "Django", "#44b78b", devicon("django/django-plain")),
  [SkillNames.EXPRESS]: skill(SkillNames.EXPRESS, "Express.js", "#9ca3af", "https://cdn.simpleicons.org/express/9CA3AF"),
  [SkillNames.TAILWIND]: skill(SkillNames.TAILWIND, "Tailwind CSS", "#38bdf8", devicon("tailwindcss/tailwindcss-original")),
  [SkillNames.FIBER]: skill(SkillNames.FIBER, "Fiber", "#00acd7", devicon("fiber/fiber-original")),
  [SkillNames.RAILS]: skill(SkillNames.RAILS, "Ruby on Rails", "#cc0000", devicon("rails/rails-plain")),
  [SkillNames.CPP]: skill(SkillNames.CPP, "C++", "#00599c", devicon("cplusplus/cplusplus-original")),
  [SkillNames.FIGMA]: skill(SkillNames.FIGMA, "Figma", "#a259ff", devicon("figma/figma-original")),
  [SkillNames.SQL]: skill(SkillNames.SQL, "SQL", "#4479a1", "https://api.iconify.design/vscode-icons/file-type-sql.svg"),
  [SkillNames.MYSQL]: skill(SkillNames.MYSQL, "MySQL", "#00758f", devicon("mysql/mysql-original")),
  [SkillNames.POSTGRES]: skill(SkillNames.POSTGRES, "PostgreSQL", "#336791", devicon("postgresql/postgresql-original")),
  [SkillNames.MONGODB]: skill(SkillNames.MONGODB, "MongoDB", "#47a248", devicon("mongodb/mongodb-original")),
  [SkillNames.NODE_RED]: skill(SkillNames.NODE_RED, "Node-RED", "#8f0000", devicon("nodered/nodered-original")),
  [SkillNames.BLYNK]: skill(SkillNames.BLYNK, "Blynk", "#23c48e", "https://github.com/blynkkk.png?size=128"),
  [SkillNames.PACKET_TRACER]: skill(SkillNames.PACKET_TRACER, "Cisco Packet Tracer", "#1ba0d7", "https://cdn.simpleicons.org/cisco/1BA0D7"),
  [SkillNames.PUTTY]: skill(SkillNames.PUTTY, "PuTTY / MobaXterm", "#facc15", devicon("putty/putty-original")),
  [SkillNames.WIRESHARK]: skill(SkillNames.WIRESHARK, "Wireshark", "#1679a7", "https://cdn.simpleicons.org/wireshark/1679A7"),
  [SkillNames.GIT]: skill(SkillNames.GIT, "Git & GitHub", "#f1502f", devicon("git/git-original")),
  [SkillNames.KNIME]: skill(SkillNames.KNIME, "KNIME", "#fdd800", "https://cdn.simpleicons.org/knime/FDD800"),
  [SkillNames.POWER_BI]: skill(SkillNames.POWER_BI, "Power BI", "#f2c811", "https://api.iconify.design/logos/microsoft-power-bi.svg"),
  [SkillNames.TABLEAU]: skill(SkillNames.TABLEAU, "Tableau", "#e97627", "https://api.iconify.design/logos/tableau-icon.svg"),
};