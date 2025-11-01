"use client";

import { useCallback, useEffect, useState } from "react";
import useSWR from "swr";
import type { Branch } from "@/components/branch-selector";
import type { Repository } from "@/components/repository-selector";
import {
  fetchRepositoryBranches,
  fetchUserRepositories,
  parseGitHubRepo,
} from "@/lib/github/actions";

interface UseRepositorySelectionProps {
  initialRepository?: Repository;
  initialBranch?: Branch;
}

export function useRepositorySelection({
  initialRepository,
  initialBranch,
}: UseRepositorySelectionProps = {}) {
  const [selectedRepository, setSelectedRepository] = useState<
    Repository | undefined
  >(initialRepository);
  const [selectedBranch, setSelectedBranch] = useState<Branch | undefined>(
    initialBranch
  );

  // Fetch user's private repositories
  const {
    data: repositoriesData,
    isLoading: isLoadingRepositories,
    error: repositoriesError,
  } = useSWR("user-repositories", async () => {
    const result = await fetchUserRepositories();
    return result;
  });

  // Fetch branches for the selected repository
  const {
    data: branchesData,
    isLoading: isLoadingBranches,
    mutate: mutateBranches,
  } = useSWR(
    selectedRepository ? `branches-${selectedRepository.fullName}` : null,
    async () => {
      if (!selectedRepository) return null;

      const parsed = parseGitHubRepo(selectedRepository.fullName);
      if (!parsed) {
        return { success: false, error: "Invalid repository format" };
      }

      const result = await fetchRepositoryBranches({
        owner: parsed.owner,
        repo: parsed.repo,
        isPrivate: selectedRepository.type === "private",
      });

      return result;
    }
  );

  // Handle repository selection
  const handleRepositorySelect = useCallback(
    (repository: Repository) => {
      setSelectedRepository(repository);
      setSelectedBranch(undefined); // Reset branch when repository changes
    },
    []
  );

  // Handle branch selection
  const handleBranchSelect = useCallback((branch: Branch) => {
    setSelectedBranch(branch);
  }, []);

  // Auto-select default branch when branches are loaded
  useEffect(() => {
    if (
      branchesData?.success &&
      branchesData.branches &&
      branchesData.branches.length > 0 &&
      !selectedBranch
    ) {
      // Try to find main or master branch
      const defaultBranch =
        branchesData.branches.find(
          (b) => b.name === "main" || b.name === "master"
        ) || branchesData.branches[0];

      setSelectedBranch(defaultBranch);
    }
  }, [branchesData, selectedBranch]);

  return {
    // Repositories
    repositories: repositoriesData?.repositories || [],
    isLoadingRepositories,
    repositoriesError: repositoriesData?.error || repositoriesError,

    // Branches
    branches: branchesData?.branches || [],
    isLoadingBranches,
    branchesError: branchesData?.error,

    // Selection state
    selectedRepository,
    selectedBranch,

    // Handlers
    handleRepositorySelect,
    handleBranchSelect,

    // Utils
    refetchBranches: mutateBranches,
  };
}
