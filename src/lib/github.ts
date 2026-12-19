export interface GitHubRepo {
  name: string;
  description: string;
  link: string;
  codeLink: string;
  skills: string[];
  hasPreview: boolean;
  images: string[];
  stars: number;
  language: string | null;
  size: number;
  updatedAt: string;
}

interface GitHubApiRepo {
  name: string;
  fork: boolean;
  private: boolean;
  description: string | null;
  homepage: string | null;
  html_url: string;
  topics?: string[];
  stargazers_count?: number;
  language?: string | null;
  size?: number;
  archived?: boolean;
  pushed_at?: string;
  updated_at?: string;
}

const EXCLUDED = new Set(["huneyoliv", "portfolio"]);

export function filterRepos(repos: GitHubApiRepo[]): GitHubApiRepo[] {
  return repos.filter((repo) => {
    if (repo.fork || repo.private || repo.archived) return false;
    const name = repo.name.toLowerCase();
    if (EXCLUDED.has(name) || name.startsWith("efi")) return false;
    return true;
  });
}

/**
 * Fetches the public repositories once (no per-repo image requests).
 * Curation and media for featured projects live in src/data/projects.ts.
 */
export async function fetchGitHubRepos(
  username: string,
  options: { token?: string; timeoutMs?: number } = {}
): Promise<GitHubRepo[]> {
  const token = options.token ?? import.meta.env.GITHUB_TOKEN;
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": `${username}-portfolio`,
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  try {
    const res = await fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=100&type=owner`,
      { headers, signal: AbortSignal.timeout(options.timeoutMs ?? 10_000) }
    );
    if (!res.ok) return [];

    const repos = (await res.json()) as GitHubApiRepo[];
    if (!Array.isArray(repos)) return [];

    return filterRepos(repos)
      .map((repo) => ({
        name: repo.name,
        description: repo.description?.trim() || "",
        link: repo.homepage?.trim() || repo.html_url,
        codeLink: repo.html_url,
        skills: repo.topics ?? [],
        hasPreview: Boolean(repo.homepage?.trim()),
        images: [],
        stars: repo.stargazers_count ?? 0,
        language: repo.language ?? null,
        size: repo.size ?? 0,
        updatedAt: repo.pushed_at || repo.updated_at || "",
      }))
      .sort((a, b) => {
        const byStars = b.stars - a.stars;
        if (byStars !== 0) return byStars;
        return b.updatedAt.localeCompare(a.updatedAt);
      });
  } catch {
    return [];
  }
}

/** Backwards-compatible alias used by earlier page code. */
export async function fetchGitHubProjects(username: string): Promise<GitHubRepo[]> {
  return fetchGitHubRepos(username);
}
