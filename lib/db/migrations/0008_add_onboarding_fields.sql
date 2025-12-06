ALTER TABLE "User" ADD COLUMN "hasCompletedOnboarding" boolean DEFAULT false NOT NULL;
ALTER TABLE "User" ADD COLUMN "onboardingCompletedAt" timestamp;
