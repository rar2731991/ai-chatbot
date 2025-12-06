# Onboarding Setup Guide

## Quick Start

### 1. Apply Database Migration

Before running the application, you need to apply the database migration to add the `hasCompletedOnboarding` field to the User table.

```bash
# Make sure you have POSTGRES_URL set in your environment
pnpm db:migrate
```

### 2. Start the Development Server

```bash
pnpm dev
```

### 3. Test the Onboarding Flow

#### Test New User Registration
1. Navigate to `/register`
2. Create a new account with email and password
3. After registration, you'll be redirected to the chat page
4. The onboarding dialog should appear automatically
5. Go through the 4 steps or click "Skip"

#### Test Existing User (No Onboarding)
1. Login with an existing account
2. You should NOT see the onboarding dialog
3. You'll go directly to the chat interface

#### Test Guest User (No Onboarding)
1. Visit the homepage without logging in
2. You'll be automatically logged in as a guest
3. No onboarding dialog should appear

## Environment Variables

Make sure you have the following environment variables set:

```env
POSTGRES_URL=your_postgres_connection_string
AUTH_SECRET=your_auth_secret
```

## Onboarding Features

### 4 Onboarding Steps

1. **Welcome** - Introduction to the AI Chat
2. **Powerful Conversations** - Explains chat features
3. **Create Artifacts** - Introduces code/document generation
4. **Ready to Start** - Final confirmation

### User Controls

- **Next Button** - Proceed to next step
- **Previous Button** - Go back to previous step (appears after step 1)
- **Skip Button** - Skip onboarding entirely
- **Progress Dots** - Click to jump to any step
- **Get Started Button** - Appears on final step to complete onboarding

### Design Features

- ✨ Smooth animations with Framer Motion
- 📱 Fully responsive (mobile & desktop)
- ♿ Accessible with keyboard navigation
- 🎨 Matches existing design system
- 🚀 Optimized performance

## Troubleshooting

### Onboarding Not Appearing

**Problem:** Onboarding doesn't show for new users

**Solutions:**
1. Check if database migration was applied: `pnpm db:migrate`
2. Verify user's `hasCompletedOnboarding` is `false` in database
3. Make sure you're not logged in as a guest user
4. Clear browser cache and cookies

### Migration Fails

**Problem:** `pnpm db:migrate` fails with "POSTGRES_URL is not defined"

**Solution:**
1. Create a `.env` file in the project root
2. Add your PostgreSQL connection string:
   ```env
   POSTGRES_URL=postgresql://user:password@host:port/database
   ```
3. Or use Vercel CLI to pull environment variables:
   ```bash
   vercel env pull
   ```

### TypeScript Errors

**Problem:** TypeScript compilation errors

**Solution:**
```bash
# Check for errors
npx tsc --noEmit

# If errors persist, try:
rm -rf node_modules .next
pnpm install
```

## Customization

### Modify Onboarding Steps

Edit `components/onboarding-dialog.tsx`:

```typescript
const steps = [
  {
    title: "Your Custom Title",
    description: "Your custom description",
    icon: YourIcon, // Import from lucide-react
  },
  // Add more steps...
];
```

### Change Styling

The onboarding uses Tailwind CSS classes. Modify the className props in `components/onboarding-dialog.tsx`.

### Disable Onboarding for All Users

In `app/(chat)/page.tsx`, change:

```typescript
const showOnboarding = !isGuest && user && !user.hasCompletedOnboarding;
```

to:

```typescript
const showOnboarding = false;
```

## Database Schema

The migration adds this column to the User table:

```sql
ALTER TABLE "User" 
ADD COLUMN "hasCompletedOnboarding" boolean DEFAULT false NOT NULL;
```

### Manual Database Update

If you need to manually reset a user's onboarding:

```sql
-- Reset onboarding for a specific user
UPDATE "User" 
SET "hasCompletedOnboarding" = false 
WHERE email = 'user@example.com';

-- Reset onboarding for all users
UPDATE "User" 
SET "hasCompletedOnboarding" = false;
```

## Production Deployment

### Vercel Deployment

1. Push your code to GitHub
2. Vercel will automatically detect the changes
3. The migration will run during build: `pnpm build`
4. Make sure `POSTGRES_URL` is set in Vercel environment variables

### Manual Deployment

1. Build the project: `pnpm build`
2. Run migrations: `pnpm db:migrate`
3. Start the server: `pnpm start`

## Support

For issues or questions:
- Check the main documentation: `ONBOARDING_IMPLEMENTATION.md`
- Review the code in `components/onboarding-dialog.tsx`
- Check database schema in `lib/db/schema.ts`
