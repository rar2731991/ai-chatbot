"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { CheckCircleFillIcon, ChevronDownIcon, GitIcon } from "./icons";

export interface Branch {
  name: string;
  sha?: string;
}

interface BranchSelectorProps {
  branches?: Branch[];
  selectedBranch?: Branch;
  onBranchSelect: (branch: Branch) => void;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
}

export function BranchSelector({
  branches = [],
  selectedBranch,
  onBranchSelect,
  loading = false,
  disabled = false,
  className,
}: BranchSelectorProps) {
  const [open, setOpen] = useState(false);

  return (
    <DropdownMenu onOpenChange={setOpen} open={open}>
      <DropdownMenuTrigger
        asChild
        className={cn(
          "w-fit data-[state=open]:bg-accent data-[state=open]:text-accent-foreground",
          className
        )}
        disabled={disabled || loading}
      >
        <Button
          className="h-fit px-3 py-2 focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0"
          data-testid="branch-selector"
          variant="outline"
        >
          <div className="mr-2">
            <GitIcon />
          </div>
          {loading ? (
            <span className="text-muted-foreground">Loading branches...</span>
          ) : selectedBranch ? (
            <span className="max-w-[150px] truncate">{selectedBranch.name}</span>
          ) : (
            <span className="text-muted-foreground">Select Branch</span>
          )}
          <div className="ml-2">
            <ChevronDownIcon />
          </div>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="start" className="min-w-[250px] max-h-[400px] overflow-y-auto">
        {branches.length === 0 ? (
          <div className="px-2 py-4 text-center text-sm text-muted-foreground">
            No branches available
          </div>
        ) : (
          branches.map((branch) => (
            <DropdownMenuItem
              className="group/item flex flex-row items-center justify-between gap-4"
              data-active={selectedBranch?.name === branch.name}
              data-testid={`branch-selector-item-${branch.name}`}
              key={branch.name}
              onSelect={() => {
                onBranchSelect(branch);
                setOpen(false);
              }}
            >
              <div className="flex flex-row items-center gap-2">
                <GitIcon />
                <span className="text-sm">{branch.name}</span>
              </div>
              <div className="text-foreground opacity-0 group-data-[active=true]/item:opacity-100">
                <CheckCircleFillIcon />
              </div>
            </DropdownMenuItem>
          ))
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
