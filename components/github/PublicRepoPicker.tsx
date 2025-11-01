"use client";

import { useCallback, useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

type RepoSelection = {
  owner: string;
  repo: string;
  branch: string;
};

export type PublicRepoPickerProps = {
  className?: string;
  initialUrl?: string;
  onChange?: (selection: RepoSelection | null) => void;
};

export function PublicRepoPicker({
  className,
  initialUrl = "",
  onChange,
}: PublicRepoPickerProps) {
  const [url, setUrl] = useState(initialUrl);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [owner, setOwner] = useState<string | null>(null);
  const [repo, setRepo] = useState<string | null>(null);
  const [branches, setBranches] = useState<string[]>([]);
  const [branch, setBranch] = useState<string | null>(null);

  const canLoad = useMemo(() => url.trim().length > 0, [url]);

  const loadBranches = useCallback(async () => {
    if (!canLoad) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/github/branches", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Failed to load branches");
      setOwner(data.owner);
      setRepo(data.repo);
      setBranches(data.branches || []);
      setBranch(data.defaultBranch || data.branches?.[0] || null);
      onChange?.({ owner: data.owner, repo: data.repo, branch: data.defaultBranch || data.branches?.[0] });
    } catch (e: any) {
      setError(e?.message || "Could not fetch branches");
      setOwner(null);
      setRepo(null);
      setBranches([]);
      setBranch(null);
      onChange?.(null);
    } finally {
      setLoading(false);
    }
  }, [url, canLoad, onChange]);

  const onBranchChange = (value: string) => {
    setBranch(value);
    if (owner && repo) {
      onChange?.({ owner, repo, branch: value });
    }
  };

  return (
    <div className={cn("grid gap-3", className)}>
      <div className="grid gap-2">
        <Label htmlFor="public-repo-url">Public GitHub repository URL</Label>
        <div className="flex gap-2">
          <Input
            id="public-repo-url"
            placeholder="https://github.com/owner/repo"
            value={url}
            onChange={(e) => setUrl(e.currentTarget.value)}
          />
          <Button type="button" onClick={loadBranches} disabled={!canLoad || loading}>
            {loading ? "Loading…" : "Load"}
          </Button>
        </div>
        {error ? (
          <p className="text-sm text-destructive">{error}</p>
        ) : null}
      </div>

      {branches.length > 0 ? (
        <div className="grid gap-2">
          <Label htmlFor="public-repo-branch">Branch</Label>
          <Select value={branch ?? undefined} onValueChange={onBranchChange}>
            <SelectTrigger id="public-repo-branch">
              <SelectValue placeholder="Select a branch" />
            </SelectTrigger>
            <SelectContent>
              {branches.map((b) => (
                <SelectItem value={b} key={b}>
                  {b}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {owner && repo && branch ? (
            <p className="text-xs text-muted-foreground">
              Selected: {owner}/{repo}@{branch}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

