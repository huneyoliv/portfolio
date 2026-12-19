import { siteConfig } from "../config";
import { fetchGitHubRepos, type GitHubRepo } from "./github";
import { loadLinkedInData, normalizeDateRange, type LinkedInData } from "./linkedin";
import { translateText } from "./translate";

export interface HomeData {
  lang: "pt" | "en";
  linkedin: LinkedInData;
  repos: GitHubRepo[];
  aboutMe: string;
}

async function translateIfNeeded<T extends string>(value: T, lang: "pt" | "en"): Promise<string> {
  return value ? translateText(value, lang === "pt" ? "pt" : "en") : value;
}

/**
 * Fetches everything the home page needs. For English, dynamic LinkedIn fields are
 * translated at build time (with the original text kept on any failure).
 */
export async function loadHomeData(lang: "pt" | "en"): Promise<HomeData> {
  const [repos, rawLinkedin] = await Promise.all([
    fetchGitHubRepos(siteConfig.githubUsername),
    Promise.resolve(loadLinkedInData()),
  ]);

  if (lang === "pt") {
    const linkedin: LinkedInData = {
      ...rawLinkedin,
      experience: rawLinkedin.experience.map((exp) => ({
        ...exp,
        company: exp.company?.trim() || "",
      })),
    };
    return { lang, linkedin, repos, aboutMe: siteConfig.aboutMe };
  }

  const [experience, education, certifications] = await Promise.all([
    Promise.all(
      rawLinkedin.experience.map(async (exp) => ({
        ...exp,
        translatedTitle: await translateIfNeeded(exp.title, "en"),
        translatedDescription: await translateIfNeeded(exp.description, "en"),
      }))
    ),
    Promise.all(
      rawLinkedin.education.map(async (edu) => ({
        ...edu,
        translatedDegree: await translateIfNeeded(edu.degree, "en"),
        translatedField: await translateIfNeeded(edu.fieldOfStudy, "en"),
      }))
    ),
    Promise.all(
      rawLinkedin.certifications.map(async (cert) => ({
        ...cert,
        translatedName: await translateIfNeeded(cert.name, "en"),
      }))
    ),
  ]);

  return {
    lang,
    linkedin: { ...rawLinkedin, experience, education, certifications } as LinkedInData,
    repos,
    aboutMe: siteConfig.aboutMeEn,
  };
}

export function hasValidDates(startDate: string, endDate: string): boolean {
  return Boolean(normalizeDateRange(startDate, endDate).start);
}
