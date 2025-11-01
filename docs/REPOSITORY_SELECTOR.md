# Repository and Branch Selector

A React component system that allows users to select GitHub repositories (both private and public) and their branches within your application.

## Features

- **Private Repository Support**: Access your private GitHub repositories using a GitHub token
- **Public Repository Support**: Add any public GitHub repository by providing its URL or `owner/repo` format
- **Branch Selection**: Automatically fetch and select branches from the chosen repository
- **Unified Interface**: Consistent UI for both private and public repositories
- **Auto-detection**: Automatically selects the default branch (main/master) when available
- **Error Handling**: Clear error messages for connection issues or invalid repositories

## Components

### 1. `RepositoryBranchSelector`

The main component that combines repository and branch selection.

```tsx
import { RepositoryBranchSelector } from "@/components/repository-branch-selector";

function MyComponent() {
  const handleSelectionChange = (selection) => {
    console.log("Selected repo:", selection.repository);
    console.log("Selected branch:", selection.branch);
  };

  return (
    <RepositoryBranchSelector onSelectionChange={handleSelectionChange} />
  );
}
```

**Props:**
- `onSelectionChange?: (selection: { repository?, branch? }) => void` - Callback when selection changes
- `className?: string` - Optional CSS class for styling

### 2. `RepositorySelector`

Standalone repository selector component.

```tsx
import { RepositorySelector } from "@/components/repository-selector";

<RepositorySelector
  repositories={repositories}
  selectedRepository={selectedRepository}
  onRepositorySelect={handleRepoSelect}
/>
```

**Features:**
- Lists user's private repositories
- Allows adding public repository URLs
- Validates GitHub URLs and owner/repo format

### 3. `BranchSelector`

Standalone branch selector component.

```tsx
import { BranchSelector } from "@/components/branch-selector";

<BranchSelector
  branches={branches}
  selectedBranch={selectedBranch}
  onBranchSelect={handleBranchSelect}
  loading={isLoading}
  disabled={!repository}
/>
```

## Hooks

### `useRepositorySelection`

Custom hook for managing repository and branch selection state.

```tsx
import { useRepositorySelection } from "@/hooks/use-repository-selection";

const {
  repositories,
  isLoadingRepositories,
  branches,
  isLoadingBranches,
  selectedRepository,
  selectedBranch,
  handleRepositorySelect,
  handleBranchSelect,
} = useRepositorySelection({
  initialRepository,
  initialBranch,
});
```

**Returns:**
- `repositories`: Array of available repositories
- `isLoadingRepositories`: Loading state for repositories
- `repositoriesError`: Error message if repository fetch fails
- `branches`: Array of branches for selected repository
- `isLoadingBranches`: Loading state for branches
- `branchesError`: Error message if branch fetch fails
- `selectedRepository`: Currently selected repository
- `selectedBranch`: Currently selected branch
- `handleRepositorySelect`: Function to update repository selection
- `handleBranchSelect`: Function to update branch selection
- `refetchBranches`: Function to manually refetch branches

## Server Actions

### `fetchUserRepositories()`

Fetches the authenticated user's repositories from GitHub.

```tsx
import { fetchUserRepositories } from "@/lib/github/actions";

const result = await fetchUserRepositories();
// Returns: { success: boolean, repositories?: Repository[], error?: string }
```

### `fetchRepositoryBranches({ owner, repo, isPrivate })`

Fetches branches for a specific repository.

```tsx
import { fetchRepositoryBranches } from "@/lib/github/actions";

const result = await fetchRepositoryBranches({
  owner: "facebook",
  repo: "react",
  isPrivate: false,
});
// Returns: { success: boolean, branches?: Branch[], error?: string }
```

### `parseGitHubRepo(input)`

Parses a GitHub URL or owner/repo string.

```tsx
import { parseGitHubRepo } from "@/lib/github/actions";

const parsed = parseGitHubRepo("https://github.com/facebook/react");
// Returns: { owner: "facebook", repo: "react" }

const parsed2 = parseGitHubRepo("facebook/react");
// Returns: { owner: "facebook", repo: "react" }
```

## Setup

### 1. Install Dependencies

The feature uses `@octokit/rest` for GitHub API integration:

```bash
pnpm add @octokit/rest
```

### 2. Configure GitHub Token (for Private Repositories)

To access private repositories, you need a GitHub Personal Access Token:

1. Go to GitHub Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token (classic)"
3. Give it a descriptive name (e.g., "My App Private Repos")
4. Select the `repo` scope (Full control of private repositories)
5. Generate the token and copy it

Add the token to your `.env` or `.env.local` file:

```env
GITHUB_TOKEN=ghp_your_token_here
```

**Note**: Public repositories work without authentication.

### 3. Restart Development Server

After adding the environment variable, restart your development server:

```bash
pnpm dev
```

## Usage Examples

### Basic Usage

```tsx
import { RepositoryBranchSelector } from "@/components/repository-branch-selector";

export default function MyPage() {
  return (
    <div>
      <h1>Select a Repository</h1>
      <RepositoryBranchSelector
        onSelectionChange={(selection) => {
          console.log(selection);
        }}
      />
    </div>
  );
}
```

### With Form Integration

```tsx
import { useState } from "react";
import { RepositoryBranchSelector } from "@/components/repository-branch-selector";

export default function DeploymentForm() {
  const [config, setConfig] = useState({
    repository: null,
    branch: null,
  });

  const handleDeploy = () => {
    if (!config.repository || !config.branch) {
      alert("Please select a repository and branch");
      return;
    }

    // Deploy logic here
    console.log("Deploying:", config);
  };

  return (
    <form>
      <RepositoryBranchSelector
        onSelectionChange={(selection) => {
          setConfig({
            repository: selection.repository,
            branch: selection.branch,
          });
        }}
      />
      <button onClick={handleDeploy}>Deploy</button>
    </form>
  );
}
```

### Advanced: Using Individual Components

```tsx
import { useState } from "react";
import { RepositorySelector } from "@/components/repository-selector";
import { BranchSelector } from "@/components/branch-selector";
import { useRepositorySelection } from "@/hooks/use-repository-selection";

export default function CustomLayout() {
  const {
    repositories,
    branches,
    isLoadingBranches,
    selectedRepository,
    selectedBranch,
    handleRepositorySelect,
    handleBranchSelect,
  } = useRepositorySelection();

  return (
    <div className="grid grid-cols-2 gap-4">
      <div>
        <h2>Repository</h2>
        <RepositorySelector
          repositories={repositories}
          selectedRepository={selectedRepository}
          onRepositorySelect={handleRepositorySelect}
        />
      </div>
      <div>
        <h2>Branch</h2>
        <BranchSelector
          branches={branches}
          selectedBranch={selectedBranch}
          onBranchSelect={handleBranchSelect}
          loading={isLoadingBranches}
          disabled={!selectedRepository}
        />
      </div>
    </div>
  );
}
```

## Demo

Visit `/repo-test` to see a working demo of the repository and branch selector.

## Type Definitions

### Repository

```typescript
interface Repository {
  id: string;
  name: string;
  fullName: string;
  type: "private" | "public-url";
  url?: string;
}
```

### Branch

```typescript
interface Branch {
  name: string;
  sha?: string;
}
```

## Troubleshooting

### "GitHub token not configured" error

- Make sure you've added `GITHUB_TOKEN` to your `.env` file
- Restart your development server after adding the token
- Verify the token has the `repo` scope

### "Failed to fetch repositories" error

- Check that your GitHub token is valid and not expired
- Verify your network connection
- Check the browser console for detailed error messages

### Public repository not working

- Ensure the URL format is correct: `https://github.com/owner/repo` or `owner/repo`
- Verify the repository exists and is public
- Check for typos in the owner or repository name

### No branches showing

- Wait for the branches to load (check the loading indicator)
- Verify the repository has at least one branch
- Check the browser console for API errors

## File Structure

```
├── components/
│   ├── repository-selector.tsx          # Repository selection dropdown
│   ├── branch-selector.tsx              # Branch selection dropdown
│   ├── repository-branch-selector.tsx   # Combined component
│   └── icons.tsx                        # GitHub and Link icons
├── hooks/
│   └── use-repository-selection.ts      # State management hook
├── lib/
│   └── github/
│       └── actions.ts                   # Server actions for GitHub API
├── app/(chat)/
│   └── repo-test/
│       └── page.tsx                     # Demo page
└── docs/
    └── REPOSITORY_SELECTOR.md          # This file
```

## Security Considerations

1. **Token Security**: Never commit your GitHub token to version control
2. **Environment Variables**: Always use environment variables for sensitive data
3. **Server-Side Actions**: GitHub token is only accessed server-side, never exposed to the client
4. **Rate Limiting**: Be aware of GitHub API rate limits (5,000 requests/hour with authentication)

## Future Enhancements

Possible improvements for future versions:

- [ ] Search/filter repositories by name
- [ ] Display repository metadata (stars, description, last updated)
- [ ] Support for GitHub Enterprise
- [ ] Cache repository and branch data
- [ ] Pagination for repositories with 100+ repos
- [ ] Support for tags in addition to branches
- [ ] OAuth flow for GitHub authentication instead of manual tokens
