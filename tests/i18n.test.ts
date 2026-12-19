import { describe, expect, it } from "vitest";
import { messages, getLangFromUrl, localePath } from "../src/i18n";

function flatten(obj: unknown, prefix = ""): string[] {
  if (Array.isArray(obj)) return [prefix];
  if (obj && typeof obj === "object") {
    return Object.entries(obj as Record<string, unknown>).flatMap(([key, value]) => {
      const next = prefix ? `${prefix}.${key}` : key;
      return typeof value === "object" && value !== null && !Array.isArray(value)
        ? flatten(value, next)
        : [next];
    });
  }
  return [prefix];
}

function leaves(obj: unknown, prefix = "", out: Record<string, unknown> = {}): Record<string, unknown> {
  if (Array.isArray(obj) || obj === null || typeof obj !== "object") {
    out[prefix] = obj;
    return out;
  }
  for (const [key, value] of Object.entries(obj as Record<string, unknown>)) {
    leaves(value, prefix ? `${prefix}.${key}` : key, out);
  }
  return out;
}

describe("i18n", () => {
  it("has identical key sets in Portuguese and English", () => {
    expect(flatten(messages.pt).sort()).toEqual(flatten(messages.en).sort());
  });

  it("has no empty placeholder copy and the same array lengths", () => {
    const pt = leaves(messages.pt);
    const en = leaves(messages.en);
    for (const key of Object.keys(pt)) {
      if (Array.isArray(pt[key])) {
        expect(Array.isArray(en[key]), `${key} should be an array in en`).toBe(true);
        expect((pt[key] as unknown[]).length).toBe((en[key] as unknown[]).length);
        (pt[key] as string[]).forEach((item, i) => {
          expect(item.trim(), `${key}[${i}] pt`).not.toBe("");
          expect((en[key] as string[])[i].trim(), `${key}[${i}] en`).not.toBe("");
        });
      } else {
        expect(String(pt[key]).trim(), `${key} pt`).not.toBe("");
        expect(String(en[key]).trim(), `${key} en`).not.toBe("");
      }
    }
  });

  it("never points to the retired devhuney.me domain", () => {
    const json = JSON.stringify(messages);
    expect(json.includes("devhuney.me")).toBe(false);
  });

  it("resolves language from the URL and builds localized paths", () => {
    expect(getLangFromUrl(new URL("https://huneyoliv.dev.br/"))).toBe("pt");
    expect(getLangFromUrl(new URL("https://huneyoliv.dev.br/en/"))).toBe("en");
    expect(localePath("pt", "/")).toBe("/");
    expect(localePath("en", "/")).toBe("/en/");
    expect(localePath("en", "/projects")).toBe("/en/projects");
  });
});
