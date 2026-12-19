import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { projects, categoryOrder, getProject } from "../src/data/projects";
import { siteConfig } from "../src/config";

const root = path.resolve(__dirname, "..");

describe("curated projects", () => {
  it("has unique slugs and all required data in both locales", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const project of projects) {
      expect(project.name.trim()).not.toBe("");
      expect(project.tagline.pt.trim()).not.toBe("");
      expect(project.tagline.en.trim()).not.toBe("");
      expect(project.description.pt.trim()).not.toBe("");
      expect(project.description.en.trim()).not.toBe("");
      expect(project.highlights.pt.length).toBeGreaterThan(0);
      expect(project.highlights.pt.length).toBe(project.highlights.en.length);
      expect(project.stack.length).toBeGreaterThan(0);
      expect(categoryOrder).toContain(project.category);
      expect(project.codeUrl).toMatch(/^https:\/\/github\.com\/huneyoliv\//);
      expect(project.codeUrl.includes("devhuney.me")).toBe(false);
      if (project.demoUrl) expect(project.demoUrl).toMatch(/^https:\/\//);
    }
  });

  it("references image files that exist on disk with real dimensions", () => {
    for (const project of projects) {
      for (const image of project.images) {
        expect(image.src.startsWith("/projects/")).toBe(true);
        const file = path.join(root, "public", image.src);
        expect(fs.existsSync(file), `${image.src} missing`).toBe(true);
        expect(image.width).toBeGreaterThan(0);
        expect(image.height).toBeGreaterThan(0);
        expect(image.alt.pt.trim()).not.toBe("");
        expect(image.alt.en.trim()).not.toBe("");
      }
    }
  });

  it("exposes lookup by slug", () => {
    expect(getProject("desky")?.name).toBe("Desky");
    expect(getProject("missing")).toBeUndefined();
  });
});

describe("site config", () => {
  it("uses the live domain and email", () => {
    expect(siteConfig.siteUrl).toBe("https://huneyoliv.dev.br");
    expect(siteConfig.social.email).toBe("contato@huneyoliv.dev.br");
    expect(JSON.stringify(siteConfig).includes("devhuney.me")).toBe(false);
  });
});

describe("generated assets", () => {
  it("ships an optimized signature without metadata", () => {
    const svg = fs.readFileSync(path.join(root, "public", "assinatura.svg"), "utf-8");
    expect(svg.includes("currentColor")).toBe(true);
    expect(svg.includes("viewBox")).toBe(true);
    expect(svg.includes("<metadata")).toBe(false);
    expect(Buffer.byteLength(svg)).toBeLessThan(100 * 1024);
  });

  it("ships Open Graph images and a favicon", () => {
    for (const file of ["og-image.png", "og-image-en.png", "apple-touch-icon.png", "favicon.svg", "robots.txt"]) {
      expect(fs.existsSync(path.join(root, "public", file)), file).toBe(true);
    }
  });
});
