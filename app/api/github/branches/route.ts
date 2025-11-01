import { NextResponse } from "next/server";
import { fetchBranches, fetchDefaultBranch, parseGitHubRepoUrl } from "@/lib/github";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const { url, owner, repo } = body ?? {};

    let ref = owner && repo ? { owner, repo } : undefined;
    if (!ref && typeof url === "string") {
      const parsed = parseGitHubRepoUrl(url);
      if (parsed) ref = parsed;
    }
    if (!ref) {
      return NextResponse.json(
        { error: "Provide either { owner, repo } or a valid GitHub repo URL" },
        { status: 400 }
      );
    }

    const [branches, defaultBranch] = await Promise.all([
      fetchBranches(ref),
      fetchDefaultBranch(ref),
    ]);

    return NextResponse.json({
      owner: ref.owner,
      repo: ref.repo,
      defaultBranch,
      branches: branches.map((b) => b.name),
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message ?? "Unknown error" },
      { status: 500 }
    );
  }
}

