CREATE TABLE "UserMetadata" (
  "userId" uuid PRIMARY KEY NOT NULL,
  "hasCompletedOnboarding" boolean DEFAULT false NOT NULL,
  "onboardingCompletedAt" timestamp,
  "createdAt" timestamp DEFAULT now() NOT NULL,
  "updatedAt" timestamp DEFAULT now() NOT NULL
);

ALTER TABLE "UserMetadata" ADD CONSTRAINT "UserMetadata_userId_User_id_fk" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE no action ON UPDATE no action;
