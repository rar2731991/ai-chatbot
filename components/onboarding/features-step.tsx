import {
  ChatBubbleIcon,
  FileTextIcon,
  CodeIcon,
  ImageIcon,
} from "@radix-ui/react-icons";

export function FeaturesStep() {
  return (
    <div className="space-y-6">
      <p className="text-muted-foreground">
        Here's what you can do with this AI chat application:
      </p>
      <div className="space-y-4">
        <FeatureItem
          icon={<ChatBubbleIcon className="h-5 w-5" />}
          title="Interactive Chat"
          description="Have natural conversations with AI. Ask questions, get help with problems, or brainstorm ideas."
        />
        <FeatureItem
          icon={<FileTextIcon className="h-5 w-5" />}
          title="Document Creation"
          description="Create and edit text documents with AI assistance. Get suggestions for improvements and formatting."
        />
        <FeatureItem
          icon={<CodeIcon className="h-5 w-5" />}
          title="Code Editor"
          description="Write, edit, and debug code with intelligent completions and syntax highlighting."
        />
        <FeatureItem
          icon={<ImageIcon className="h-5 w-5" />}
          title="Multi-Modal Input"
          description="Upload images, files, and attachments to enhance your conversations."
        />
      </div>
      <div className="mt-6 rounded-lg border bg-muted/50 p-4">
        <p className="text-sm text-muted-foreground">
          <strong className="text-foreground">Tip:</strong> You can switch
          between different AI models and customize your experience in the
          settings menu.
        </p>
      </div>
    </div>
  );
}

function FeatureItem({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        {icon}
      </div>
      <div>
        <h4 className="font-medium">{title}</h4>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}
