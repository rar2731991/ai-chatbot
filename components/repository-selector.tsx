"use client";

import { type ReactNode, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  CheckCircleFillIcon,
  ChevronDownIcon,
  GithubIcon,
  LinkIcon,
} from "./icons";

export type RepositoryType = "private" | "public-url";

export interface Repository {
  id: string;
  name: string;
  fullName: string;
  type: RepositoryType;
  url?: string;
}

interface RepositorySelectorProps {
  repositories?: Repository[];
  selectedRepository?: Repository;
  onRepositorySelect: (repository: Repository) => void;
  className?: string;
}

export function RepositorySelector({
  repositories = [],
  selectedRepository,
  onRepositorySelect,
  className,
}: RepositorySelectorProps) {
  const [open, setOpen] = useState(false);
  const [publicRepoUrl, setPublicRepoUrl] = useState("");
  const [showUrlInput, setShowUrlInput] = useState(false);

  const handlePublicRepoSubmit = () => {
    if (!publicRepoUrl.trim()) return;

    // Extract owner/repo from GitHub URL or use as-is if already in that format
    const match = publicRepoUrl.match(
      /github\.com\/([^\/]+\/[^\/]+?)(?:\.git)?$/
    );
    const fullName = match ? match[1] : publicRepoUrl;

    const publicRepo: Repository = {
      id: `public-${fullName}`,
      name: fullName.split("/")[1] || fullName,
      fullName,
      type: "public-url",
      url: publicRepoUrl,
    };

    onRepositorySelect(publicRepo);
    setPublicRepoUrl("");
    setShowUrlInput(false);
    setOpen(false);
  };

  const privateRepos = repositories.filter((repo) => repo.type === "private");

  return (
    <DropdownMenu onOpenChange={setOpen} open={open}>
      <DropdownMenuTrigger
        asChild
        className={cn(
          "w-fit data-[state=open]:bg-accent data-[state=open]:text-accent-foreground",
          className
        )}
      >
        <Button
          className="h-fit px-3 py-2 focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0"
          data-testid="repository-selector"
          variant="outline"
        >
          {selectedRepository ? (
            <>
              <div className="mr-2">
                {selectedRepository.type === "private" ? (
                  <GithubIcon />
                ) : (
                  <LinkIcon />
                )}
              </div>
              <span className="max-w-[200px] truncate">
                {selectedRepository.fullName}
              </span>
            </>
          ) : (
            <>
              <div className="mr-2">
                <GithubIcon />
              </div>
              <span>Select Repository</span>
            </>
          )}
          <div className="ml-2">
            <ChevronDownIcon />
          </div>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="start" className="min-w-[300px] max-h-[400px] overflow-y-auto">
        {!showUrlInput ? (
          <>
            {privateRepos.length > 0 && (
              <>
                <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground">
                  Your Repositories
                </div>
                {privateRepos.map((repo) => (
                  <DropdownMenuItem
                    className="group/item flex flex-row items-center justify-between gap-4"
                    data-active={selectedRepository?.id === repo.id}
                    data-testid={`repository-selector-item-${repo.id}`}
                    key={repo.id}
                    onSelect={() => {
                      onRepositorySelect(repo);
                      setOpen(false);
                    }}
                  >
                    <div className="flex flex-row items-center gap-2">
                      <GithubIcon />
                      <span className="text-sm">{repo.fullName}</span>
                    </div>
                    <div className="text-foreground opacity-0 group-data-[active=true]/item:opacity-100">
                      <CheckCircleFillIcon />
                    </div>
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
              </>
            )}
            <DropdownMenuItem
              className="flex flex-row items-center gap-2"
              onSelect={(e) => {
                e.preventDefault();
                setShowUrlInput(true);
              }}
            >
              <LinkIcon />
              <span className="text-sm">Add Public Repository URL</span>
            </DropdownMenuItem>
          </>
        ) : (
          <div className="p-2">
            <div className="mb-2 text-xs font-semibold text-muted-foreground">
              Public Repository
            </div>
            <div className="flex flex-col gap-2">
              <Input
                autoFocus
                className="text-sm"
                onChange={(e) => setPublicRepoUrl(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handlePublicRepoSubmit();
                  } else if (e.key === "Escape") {
                    setShowUrlInput(false);
                    setPublicRepoUrl("");
                  }
                }}
                placeholder="https://github.com/owner/repo or owner/repo"
                value={publicRepoUrl}
              />
              <div className="flex gap-2">
                <Button
                  className="flex-1 text-xs"
                  onClick={handlePublicRepoSubmit}
                  size="sm"
                >
                  Add
                </Button>
                <Button
                  className="flex-1 text-xs"
                  onClick={() => {
                    setShowUrlInput(false);
                    setPublicRepoUrl("");
                  }}
                  size="sm"
                  variant="outline"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
