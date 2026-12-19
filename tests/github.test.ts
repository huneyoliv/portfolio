import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchGitHubRepos, filterRepos } from "../src/lib/github";

afterEach(() => {
  vi.unstubAllGlobals();
});

const repo = (overrides: Record<string, unknown> = {}) => ({
  name: "demo",
  fork: false,
  private: false,
  archived: false,
  description: "A demo",
  homepage: "",
  html_url: "https://github.com/huneyoliv/demo",
  topics: [],
  stargazers_count: 0,
  language: "TypeScript",
  size: 10,
  pushed_at: "2026-01-01T00:00:00Z",
  ...overrides,
});

describe("github repo filtering", () => {
  it("drops forks, private, archived, profile and EFI repos", () => {
    const repos = [
      repo({ name: "keep" }),
      repo({ name: "forked", fork: true }),
      repo({ name: "secret", private: true }),
      repo({ name: "old", archived: true }),
      repo({ name: "huneyoliv" }),
      repo({ name: "portfolio" }),
      repo({ name: "EFI-OptiPlex3040" }),
    ];
    expect(filterRepos(repos as never).map((r) => r.name)).toEqual(["keep"]);
  });

  it("maps and sorts by stars then recency", async () => {
    const repos = [
      repo({ name: "older", stargazers_count: 0, pushed_at: "2025-01-01T00:00:00Z" }),
      repo({ name: "starred", stargazers_count: 16, pushed_at: "2025-01-01T00:00:00Z" }),
      repo({ name: "newer", stargazers_count: 0, pushed_at: "2026-06-01T00:00:00Z" }),
    ];
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response(JSON.stringify(repos), { status: 200 }))
    );
    const result = await fetchGitHubRepos("huneyoliv");
    expect(result.map((r) => r.name)).toEqual(["starred", "newer", "older"]);
  });
});

describe("fetchGitHubRepos", () => {
  it("fetches once and maps the response", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify([
          repo({
            name: "desky",
            stargazers_count: 3,
            homepage: "https://example.com",
            html_url: "https://github.com/huneyoliv/desky",
          }),
        ]),
        { status: 200, headers: { "content-type": "application/json" } }
      )
    );
    vi.stubGlobal("fetch", fetchMock);

    const repos = await fetchGitHubRepos("huneyoliv");
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(repos).toHaveLength(1);
    expect(repos[0]).toMatchObject({
      name: "desky",
      stars: 3,
      hasPreview: true,
      link: "https://example.com",
      codeLink: "https://github.com/huneyoliv/desky",
    });
  });

  it("returns an empty list on HTTP errors instead of failing the build", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("nope", { status: 500 })));
    expect(await fetchGitHubRepos("huneyoliv")).toEqual([]);
  });

  it("returns an empty list on network failures", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    expect(await fetchGitHubRepos("huneyoliv")).toEqual([]);
  });
});
