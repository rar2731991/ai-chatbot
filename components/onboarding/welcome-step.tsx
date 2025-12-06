import { RocketIcon } from "@radix-ui/react-icons";

export function WelcomeStep() {
  return (
    <div className="flex flex-col items-center justify-center space-y-6 py-8">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
        <RocketIcon className="h-10 w-10 text-primary" />
      </div>
      <div className="space-y-2 text-center">
        <h3 className="text-xl font-semibold">Welcome to AI Chat!</h3>
        <p className="text-muted-foreground">
          Let's take a quick tour to help you get started with all the amazing
          features.
        </p>
      </div>
      <div className="grid w-full gap-4 pt-4 sm:grid-cols-2">
        <FeatureCard
          title="Smart Conversations"
          description="Chat with advanced AI models that understand context and provide helpful responses."
        />
        <FeatureCard
          title="Document Editing"
          description="Create and edit documents with AI-powered suggestions and real-time collaboration."
        />
        <FeatureCard
          title="Code Generation"
          description="Generate, edit, and understand code with syntax highlighting and intelligent completion."
        />
        <FeatureCard
          title="Multi-Modal Support"
          description="Upload and analyze images, code snippets, and various file types."
        />
      </div>
    </div>
  );
}

function FeatureCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-lg border bg-card/50 p-4">
      <h4 className="font-medium">{title}</h4>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
