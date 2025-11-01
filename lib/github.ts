import { headers } from "next/headers";

export type RepoRef = {
  owner: string;
  repo: string;
};

export type BranchInfo = {
  name: string;
};

export function parseGitHubRepoUrl(input: string): RepoRef | null {
  try {
    const url = new URL(input.trim());
    if (url.hostname !== "github.com") return null;
    const parts = url.pathname.replace(/^\/+|\/+$/g, "").split("/");
    // Support URLs like /owner/repo, optionally with extra segments like /tree/branch
    if (parts.length < 2) return null;
    const owner = parts[0]!;
    let repo = parts[1]!;
    // strip .git suffix
    repo = repo.replace(/\.git$/, "");
    if (!owner || !repo) return null;
    return { owner, repo };
  } catch {
    return null;
  }
}

function githubHeaders() {
  const h: Record<string, string> = {
    "Accept": "application/vnd.github+json",
    "User-Agent": "chat-sdk"
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) h["Authorization"] = `Bearer ${token}`;
  return h;
}

export async function fetchBranches(ref: RepoRef): Promise<BranchInfo[]> {
  const res = await fetch(
    `https://api.github.com/repos/${encodeURIComponent(ref.owner)}/${encodeURIComponent(ref.repo)}/branches?per_page=100`,
    { headers: githubHeaders(), next: { revalidate: 60 } }
  );
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to fetch branches: ${res.status} ${text}`);
  }
  const data = (await res.json()) as { name: string }[];
  return data.map((b) => ({ name: b.name }));
}

export async function fetchDefaultBranch(ref: RepoRef): Promise<string> {
  const res = await fetch(
    `https://api.github.com/repos/${encodeURIComponent(ref.owner)}/${encodeURIComponent(ref.repo)}`,
    { headers: githubHeaders(), next: { revalidate: 300 } }
  );
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to fetch repo: ${res.status} ${text}`);
  }
  const data = (await res.json()) as { default_branch?: string };
  return data.default_branch ?? "main";
}

