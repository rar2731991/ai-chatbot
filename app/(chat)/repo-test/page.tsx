"use client";

import { useState } from "react";
import { RepositoryBranchSelector } from "@/components/repository-branch-selector";

export default function RepoTestPage() {
  const [selection, setSelection] = useState<{
    repository?: {
      id: string;
      name: string;
      fullName: string;
      type: "private" | "public-url";
      url?: string;
    };
    branch?: {
      name: string;
      sha?: string;
    };
  }>({});

  return (
    <div className="flex flex-col gap-8 p-8">
      <div className="flex flex-col gap-4">
        <h1 className="text-2xl font-bold">Repository and Branch Selector</h1>
        <p className="text-muted-foreground">
          Select a private repository from your GitHub account or enter a public
          repository URL, then choose a branch.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold">Select Repository and Branch</h2>
        <RepositoryBranchSelector
          className="w-full"
          onSelectionChange={setSelection}
        />
      </div>

      {(selection.repository || selection.branch) && (
        <div className="flex flex-col gap-4 rounded-lg border p-4">
          <h2 className="text-lg font-semibold">Current Selection</h2>
          <div className="flex flex-col gap-2">
            {selection.repository && (
              <div className="flex flex-col gap-1">
                <span className="text-sm font-medium">Repository:</span>
                <code className="rounded bg-muted px-2 py-1 text-sm">
                  {selection.repository.fullName}
                </code>
                <span className="text-xs text-muted-foreground">
                  Type: {selection.repository.type}
                </span>
              </div>
            )}
            {selection.branch && (
              <div className="flex flex-col gap-1">
                <span className="text-sm font-medium">Branch:</span>
                <code className="rounded bg-muted px-2 py-1 text-sm">
                  {selection.branch.name}
                </code>
                {selection.branch.sha && (
                  <span className="text-xs text-muted-foreground">
                    SHA: {selection.branch.sha.substring(0, 7)}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      <div className="flex flex-col gap-4 rounded-lg border border-yellow-500/20 bg-yellow-500/10 p-4">
        <h2 className="text-lg font-semibold">Setup Instructions</h2>
        <div className="flex flex-col gap-2 text-sm">
          <p>
            To use private repositories, you need to set up a GitHub token:
          </p>
          <ol className="ml-4 list-decimal space-y-2">
            <li>
              Go to GitHub Settings → Developer settings → Personal access
              tokens → Tokens (classic)
            </li>
            <li>
              Generate a new token with <code className="rounded bg-muted px-1">repo</code> scope
            </li>
            <li>
              Add it to your <code className="rounded bg-muted px-1">.env</code> file:
              <pre className="mt-2 rounded bg-muted p-2 text-xs">
                GITHUB_TOKEN=your_token_here
              </pre>
            </li>
            <li>Restart your development server</li>
          </ol>
          <p className="mt-2">
            Public repositories work without authentication by just providing
            the GitHub URL or owner/repo format.
          </p>
        </div>
      </div>
    </div>
  );
}
