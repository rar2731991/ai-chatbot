ALTER TABLE "User" ADD COLUMN "onboardingCompleted" boolean DEFAULT false NOT NULL;
ALTER TABLE "User" ADD COLUMN "onboardingStep" varchar(32);
