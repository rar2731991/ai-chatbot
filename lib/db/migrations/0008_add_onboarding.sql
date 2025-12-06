-- Add hasCompletedOnboarding column to User table
ALTER TABLE "User" ADD COLUMN "hasCompletedOnboarding" boolean DEFAULT false NOT NULL;
