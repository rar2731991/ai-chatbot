"use client";

import { BranchSelector } from "@/components/branch-selector";
import { RepositorySelector } from "@/components/repository-selector";
import { useRepositorySelection } from "@/hooks/use-repository-selection";

interface RepositoryBranchSelectorProps {
  onSelectionChange?: (selection: {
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
  }) => void;
  className?: string;
}

export function RepositoryBranchSelector({
  onSelectionChange,
  className,
}: RepositoryBranchSelectorProps) {
  const {
    repositories,
    isLoadingRepositories,
    repositoriesError,
    branches,
    isLoadingBranches,
    branchesError,
    selectedRepository,
    selectedBranch,
    handleRepositorySelect,
    handleBranchSelect,
  } = useRepositorySelection();

  // Notify parent component when selection changes
  const handleRepoSelect = (repo: typeof selectedRepository) => {
    handleRepositorySelect(repo!);
    onSelectionChange?.({
      repository: repo,
      branch: undefined,
    });
  };

  const handleBranchSelectWrapper = (branch: typeof selectedBranch) => {
    handleBranchSelect(branch!);
    onSelectionChange?.({
      repository: selectedRepository,
      branch,
    });
  };

  return (
    <div className={className}>
      <div className="flex flex-col gap-3 sm:flex-row sm:gap-2">
        <RepositorySelector
          onRepositorySelect={handleRepoSelect}
          repositories={repositories}
          selectedRepository={selectedRepository}
        />

        <BranchSelector
          branches={branches}
          disabled={!selectedRepository}
          loading={isLoadingBranches}
          onBranchSelect={handleBranchSelectWrapper}
          selectedBranch={selectedBranch}
        />
      </div>

      {repositoriesError && (
        <p className="mt-2 text-sm text-red-500">
          Error loading repositories: {repositoriesError}
        </p>
      )}

      {branchesError && (
        <p className="mt-2 text-sm text-red-500">
          Error loading branches: {branchesError}
        </p>
      )}
    </div>
  );
}
