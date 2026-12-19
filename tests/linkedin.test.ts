import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { loadLinkedInData, mergeSkills, normalizeDateRange, normalizeLocation, resolveCompany } from "../src/lib/linkedin";

const tempDirs: string[] = [];

function makeTempDir(): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-li-"));
  tempDirs.push(dir);
  return dir;
}

afterEach(() => {
  for (const dir of tempDirs.splice(0)) fs.rmSync(dir, { recursive: true, force: true });
});

describe("linkedin data", () => {
  it("falls back to the committed snapshot when the scrape is missing", () => {
    const data = loadLinkedInData(makeTempDir());
    expect(data.profile?.name).toBe("Huney Oliveira");
    expect(data.experience.length).toBe(2);
    expect(data.education.length).toBe(2);
    expect(data.certifications.length).toBe(1);
    expect(data.experience[0].company).toBe("");
  });

  it("prefers scraped data when present", () => {
    const dir = makeTempDir();
    fs.mkdirSync(path.join(dir, "linkedin"), { recursive: true });
    fs.writeFileSync(
      path.join(dir, "linkedin", "profile.json"),
      JSON.stringify({
        lastUpdated: "2026-01-01T00:00:00.000Z",
        profile: { name: "Fresh Name" },
        experience: [],
        education: [],
        skills: [],
        certifications: [],
      })
    );
    const data = loadLinkedInData(dir);
    expect(data.profile?.name).toBe("Fresh Name");
    expect(data.experience).toEqual([]);
  });

  it("survives malformed scrape output by falling back", () => {
    const dir = makeTempDir();
    fs.mkdirSync(path.join(dir, "linkedin"), { recursive: true });
    fs.writeFileSync(path.join(dir, "linkedin", "profile.json"), "{ not json");
    expect(loadLinkedInData(dir).profile?.name).toBe("Huney Oliveira");
  });

  it("normalizes empty company to the localized label", () => {
    expect(resolveCompany("", "Autônomo")).toBe("Autônomo");
    expect(resolveCompany("  ", "Self-employed")).toBe("Self-employed");
    expect(resolveCompany("TeraBoss", "Autônomo")).toBe("TeraBoss");
  });

  it("normalizes date ranges including current roles", () => {
    expect(normalizeDateRange("Nov 2023", "Dec 2025")).toEqual({ start: "Nov 2023", end: "Dec 2025", isCurrent: false });
    expect(normalizeDateRange("Jan 2022", "Presente")).toEqual({ start: "Jan 2022", end: "", isCurrent: true });
    expect(normalizeDateRange("Jan 2022", "Present")).toEqual({ start: "Jan 2022", end: "", isCurrent: true });
    expect(normalizeDateRange("Jan 2022", "")).toEqual({ start: "Jan 2022", end: "", isCurrent: true });
  });

  it("normalizes machine-translated Boquim locations", () => {
    expect(normalizeLocation("博金, SE", "pt")).toBe("Boquim, Sergipe, Brasil");
    expect(normalizeLocation("博金, SE", "en")).toBe("Boquim, Sergipe, Brazil");
    expect(normalizeLocation("Boquim, Sergipe, Brasil", "pt")).toBe("Boquim, Sergipe, Brasil");
    expect(normalizeLocation("Boquim, Sergipe, Brazil", "en")).toBe("Boquim, Sergipe, Brazil");
    expect(normalizeLocation("Recife, Pernambuco, Brasil", "en")).toBe("Recife, Pernambuco, Brazil");
    expect(normalizeLocation("", "pt")).toBe("");
  });

  it("merges skills case-insensitively without duplicates", () => {
    expect(mergeSkills(["TypeScript", "Node"], ["typescript", "Python", "node"])).toEqual(["TypeScript", "Node", "Python"]);
  });
});
