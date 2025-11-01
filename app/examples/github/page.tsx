"use client";

import { useState } from "react";
import { PublicRepoPicker } from "@/components/github/PublicRepoPicker";

export default function Page() {
  const [selection, setSelection] = useState<{
    owner: string;
    repo: string;
    branch: string;
  } | null>(null);

  return (
    <div className="mx-auto max-w-xl p-6 grid gap-6">
      <div>
        <h1 className="text-2xl font-semibold">Public GitHub Repo Picker</h1>
        <p className="text-sm text-muted-foreground">
          Enter a public GitHub repository URL and pick a branch.
        </p>
      </div>

      <PublicRepoPicker onChange={setSelection} />

      {selection ? (
        <div className="text-sm text-muted-foreground">
          You selected: {selection.owner}/{selection.repo}@{selection.branch}
        </div>
      ) : null}
    </div>
  );
}

