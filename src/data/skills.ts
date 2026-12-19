export interface SkillGroup {
  key: "backend" | "mobile" | "data";
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    key: "backend",
    items: [
      "TypeScript",
      "JavaScript",
      "NestJS",
      "Node.js",
      "Python",
      "FastAPI",
      "Go",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
    ],
  },
  {
    key: "mobile",
    items: ["Flutter", "Dart", "Swift", "Kotlin", "Compose Multiplatform"],
  },
  {
    key: "data",
    items: ["AWS", "GCP", "Docker", "Cloudflare", "Linux"],
  },
];

export const allSkills = skillGroups.flatMap((group) => group.items);
