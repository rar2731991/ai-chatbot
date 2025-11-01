"use server";

import { Octokit } from "@octokit/rest";
import type { Branch } from "@/components/branch-selector";
import type { Repository } from "@/components/repository-selector";

/**
 * Fetch user's private repositories from GitHub
 * Requires GITHUB_TOKEN environment variable with repo scope
 */
export async function fetchUserRepositories(): Promise<{
  success: boolean;
  repositories?: Repository[];
  error?: string;
}> {
  try {
    const token = process.env.GITHUB_TOKEN;

    if (!token) {
      return {
        success: false,
        error: "GitHub token not configured. Set GITHUB_TOKEN environment variable.",
      };
    }

    const octokit = new Octokit({ auth: token });

    const { data } = await octokit.repos.listForAuthenticatedUser({
      sort: "updated",
      per_page: 100,
    });

    const repositories: Repository[] = data.map((repo) => ({
      id: repo.id.toString(),
      name: repo.name,
      fullName: repo.full_name,
      type: "private",
    }));

    return {
      success: true,
      repositories,
    };
  } catch (error) {
    console.error("Error fetching repositories:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to fetch repositories",
    };
  }
}

/**
 * Fetch branches for a repository
 * Works for both public and private repos
 * For private repos, uses GITHUB_TOKEN if available
 */
export async function fetchRepositoryBranches({
  owner,
  repo,
  isPrivate = false,
}: {
  owner: string;
  repo: string;
  isPrivate?: boolean;
}): Promise<{
  success: boolean;
  branches?: Branch[];
  error?: string;
}> {
  try {
    const token = isPrivate ? process.env.GITHUB_TOKEN : undefined;

    const octokit = new Octokit(token ? { auth: token } : {});

    const { data } = await octokit.repos.listBranches({
      owner,
      repo,
      per_page: 100,
    });

    const branches: Branch[] = data.map((branch) => ({
      name: branch.name,
      sha: branch.commit.sha,
    }));

    return {
      success: true,
      branches,
    };
  } catch (error) {
    console.error("Error fetching branches:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to fetch branches",
    };
  }
}

/**
 * Parse a GitHub URL or owner/repo string to extract owner and repo
 */
export function parseGitHubRepo(input: string): {
  owner: string;
  repo: string;
} | null {
  try {
    // Try to match GitHub URL format
    const urlMatch = input.match(
      /(?:https?:\/\/)?(?:www\.)?github\.com\/([^\/]+)\/([^\/]+?)(?:\.git)?$/
    );

    if (urlMatch) {
      return {
        owner: urlMatch[1],
        repo: urlMatch[2],
      };
    }

    // Try to match owner/repo format
    const parts = input.split("/");
    if (parts.length === 2) {
      return {
        owner: parts[0],
        repo: parts[1],
      };
    }

    return null;
  } catch (error) {
    console.error("Error parsing GitHub repo:", error);
    return null;
  }
}
