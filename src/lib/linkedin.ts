import fs from "node:fs";
import path from "node:path";

export interface LinkedInProfile {
  name: string;
  headline: string;
  summary: string;
  location: string;
  industry: string;
}

export interface LinkedInExperience {
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  duration?: string;
  description: string;
  employmentType?: string;
  locationType?: string;
}

export interface LinkedInEducation {
  school: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
  duration?: string;
  activities: string;
  description: string;
  schoolLogo?: string;
}

export interface LinkedInCertification {
  name: string;
  authority: string;
  startDate: string;
  url: string;
  logo?: string;
}

export interface LinkedInData {
  lastUpdated: string;
  profile: LinkedInProfile | null;
  experience: LinkedInExperience[];
  education: LinkedInEducation[];
  skills: string[];
  certifications: LinkedInCertification[];
}

const EMPTY_DATA: LinkedInData = {
  lastUpdated: "",
  profile: null,
  experience: [],
  education: [],
  skills: [],
  certifications: [],
};

function readJson(filePath: string): LinkedInData | null {
  try {
    if (!fs.existsSync(filePath)) return null;
    return JSON.parse(fs.readFileSync(filePath, "utf-8")) as LinkedInData;
  } catch {
    return null;
  }
}

const FALLBACK_PATH = path.resolve("src/data/linkedin-fallback.json");

/**
 * Loads the data scraped by scripts/linkedin-scrape.mjs (used in CI), falling back
 * to a committed snapshot so local builds and forks still render the real content.
 */
export function loadLinkedInData(dataDir: string = "data"): LinkedInData {
  const scraped = readJson(path.resolve(dataDir, "linkedin", "profile.json"));
  if (scraped) return scraped;
  const fallback = readJson(FALLBACK_PATH);
  return fallback ?? EMPTY_DATA;
}

export function mergeSkills(
  configSkills: string[],
  linkedInSkills: string[]
): string[] {
  const seen = new Set<string>();
  const merged: string[] = [];

  for (const skill of [...configSkills, ...linkedInSkills]) {
    const normalized = skill.toLowerCase().trim();
    if (!normalized || seen.has(normalized)) continue;
    seen.add(normalized);
    merged.push(skill);
  }

  return merged;
}

/** Normalizes dates such as "Presente"/"Present" into a single UI-agnostic token. */
export function normalizeDateRange(startDate: string, endDate: string): {
  start: string;
  end: string;
  isCurrent: boolean;
} {
  const end = (endDate || "").trim();
  const isCurrent = /^(presente|present|atual|current|agora|o momento)$/i.test(end) || end === "";
  return { start: (startDate || "").trim(), end: isCurrent ? "" : end, isCurrent };
}

/**
 * Company name fallback: the LinkedIn scraper stores an empty string when the
 * experience has no company (self-employed). The UI shows a localized label.
 */
export function resolveCompany(company: string, fallbackLabel: string): string {
  return company?.trim() ? company.trim() : fallbackLabel;
}

const BOQUIM_LOCATION = {
  pt: "Boquim, Sergipe, Brasil",
  en: "Boquim, Sergipe, Brazil",
} as const;

/**
 * The LinkedIn scraper occasionally returns the location machine-translated
 * (e.g. "博金, SE" for Boquim) or with a different country spelling. Normalizes
 * known cases while leaving unrelated locations untouched.
 */
export function normalizeLocation(location: string, lang: "pt" | "en" = "pt"): string {
  const clean = (location || "").trim();
  if (!clean) return "";
  const hasCjk = /[\u3400-\u9fff]/.test(clean);
  if (hasCjk || /boquim/i.test(clean)) return BOQUIM_LOCATION[lang];
  if (lang === "en") return clean.replace(/\bBrasil\b/g, "Brazil");
  return clean.replace(/\bBrazil\b/g, "Brasil");
}
