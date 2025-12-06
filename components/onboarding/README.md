# Onboarding Feature

This directory contains the onboarding implementation for new users of the AI Chatbot application.

## Components

### OnboardingProvider
A React Context provider that manages the onboarding state and displays the onboarding modal when appropriate.

**Features:**
- Automatically detects if a user needs onboarding (regular users who haven't completed it)
- Guest users are not shown onboarding
- Integrates with NextAuth session management
- Updates the session after onboarding completion

**Usage:**
```tsx
import { OnboardingProvider } from "@/components/onboarding";

<OnboardingProvider>
  {children}
</OnboardingProvider>
```

### OnboardingModal
An animated modal that guides users through the application's key features.

**Features:**
- 4-step walkthrough with smooth animations
- Progress indicator dots
- Previous/Next navigation
- Skip option for users who want to explore on their own
- Responsive design

**Steps:**
1. Welcome to AI Chatbot - Introduction
2. Rich Conversations - Context and memory features
3. Multimodal Support - File upload capabilities
4. Customize Your Experience - Settings and model selection

### useOnboarding Hook
A custom hook to access onboarding state and actions from any component within the OnboardingProvider.

**Usage:**
```tsx
import { useOnboarding } from "@/components/onboarding";

function MyComponent() {
  const { showOnboarding, completeOnboarding, skipOnboarding } = useOnboarding();

  // Use these values/functions as needed
}
```

## Database Schema

The onboarding feature adds a new field to the User table:

```typescript
onboardingCompleted: boolean("onboardingCompleted").notNull().default(false)
```

## Server Actions

### completeOnboarding
Located in `/app/(auth)/actions.ts`

Marks the current user's onboarding as complete in the database.

**Usage:**
```typescript
import { completeOnboarding } from "@/app/(auth)/actions";

const result = await completeOnboarding();
// result: { status: "success" | "failed" }
```

## Session Integration

The onboarding status is included in the NextAuth session:

```typescript
session.user.onboardingCompleted // boolean
```

This allows server components and API routes to check if a user has completed onboarding.

## Implementation Details

1. **User Schema** (`lib/db/schema.ts`): Added `onboardingCompleted` field
2. **Database Queries** (`lib/db/queries.ts`): Added `getUserById` and `markOnboardingComplete` functions
3. **Auth Configuration** (`app/(auth)/auth.ts`): Extended session and JWT types to include `onboardingCompleted`
4. **Server Actions** (`app/(auth)/actions.ts`): Added `completeOnboarding` action
5. **Layout Integration** (`app/(chat)/layout.tsx`): Wrapped app with `OnboardingProvider`

## Customization

### Modifying Steps

Edit the `onboardingSteps` array in `onboarding-modal.tsx`:

```typescript
const onboardingSteps = [
  {
    title: "Your Title",
    description: "Short description",
    icon: YourIcon, // Lucide React icon
    content: "Detailed explanation...",
  },
  // Add more steps...
];
```

### Styling

The components use Tailwind CSS and shadcn/ui. Modify the className props to customize the appearance.

### Animation

Animations are powered by Framer Motion. Adjust the `slideVariants` object to change transition effects.

## Testing

To test the onboarding flow:

1. Register a new user account
2. The onboarding modal should appear automatically
3. Navigate through steps or skip
4. Verify that the modal doesn't appear on subsequent logins

## Migration

After deploying this feature, run the database migration:

```bash
npm run db:generate
npm run db:migrate
```

This will add the `onboardingCompleted` column to the User table with a default value of `false` for existing users.
