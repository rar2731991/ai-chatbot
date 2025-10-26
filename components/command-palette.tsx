'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import useSWR from 'swr';
import { Search, Clock, MessageSquare } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

import { fetcher } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sheet, SheetContent } from '@/components/ui/sheet';

const COMMAND_KEYBOARD_SHORTCUT = 'k';

interface Chat {
  id: string;
  title: string;
  createdAt: Date;
}

interface CommandPaletteProps {
  user?: {
    id: string;
  };
}

export function CommandPalette({ user }: CommandPaletteProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');
  const inputRef = React.useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Fetch chat history
  const { data: historyData } = useSWR<Array<Chat>>(
    user ? `/api/history?limit=100` : null,
    fetcher,
    {
      revalidateOnFocus: false,
      dedupingInterval: 60000, // Cache for 1 minute
    }
  );

  // Filter chats based on search query
  const filteredChats = React.useMemo(() => {
    if (!historyData) return [];
    if (!searchQuery.trim()) return historyData;

    const query = searchQuery.toLowerCase();
    return historyData.filter((chat) =>
      chat.title.toLowerCase().includes(query)
    );
  }, [historyData, searchQuery]);

  // Handle keyboard shortcut (Cmd+K or Ctrl+K)
  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === COMMAND_KEYBOARD_SHORTCUT &&
        (event.metaKey || event.ctrlKey)
      ) {
        event.preventDefault();
        setIsOpen((prev) => !prev);
      }

      // Close on Escape
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Focus input when opened
  React.useEffect(() => {
    if (isOpen) {
      // Small delay to ensure the sheet animation has started
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    } else {
      // Reset search when closed
      setSearchQuery('');
    }
  }, [isOpen]);

  // Handle chat selection
  const handleChatSelect = (chatId: string) => {
    setIsOpen(false);
    router.push(`/chat/${chatId}`);
  };

  // Handle keyboard navigation in results
  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' && filteredChats.length > 0) {
      handleChatSelect(filteredChats[0].id);
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent
        side="top"
        className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80"
        style={{
          maxHeight: '60vh',
          top: '10vh',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '90%',
          maxWidth: '640px',
          borderRadius: '0.75rem',
          border: '1px solid hsl(var(--border))',
        }}
      >
        <div className="flex flex-col gap-4">
          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              ref={inputRef}
              type="text"
              placeholder="Search chat history..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              className="pl-10 pr-4 h-12 text-base bg-background border-border focus-visible:ring-1 focus-visible:ring-ring"
            />
            <kbd className="pointer-events-none absolute right-3 top-1/2 hidden h-5 -translate-y-1/2 select-none items-center gap-1 rounded border border-border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
              <span className="text-xs">ESC</span>
            </kbd>
          </div>

          {/* Results */}
          <ScrollArea className="max-h-[400px]">
            {filteredChats.length > 0 ? (
              <div className="flex flex-col gap-1">
                {filteredChats.map((chat, index) => (
                  <button
                    key={chat.id}
                    onClick={() => handleChatSelect(chat.id)}
                    className="flex items-start gap-3 rounded-lg px-3 py-3 text-left transition-colors hover:bg-accent focus:bg-accent focus:outline-none group"
                  >
                    <MessageSquare className="h-4 w-4 mt-0.5 text-muted-foreground group-hover:text-foreground" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground group-hover:text-foreground line-clamp-2">
                        {chat.title}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <Clock className="h-3 w-3 text-muted-foreground" />
                        <p className="text-xs text-muted-foreground">
                          {formatDistanceToNow(new Date(chat.createdAt), {
                            addSuffix: true,
                          })}
                        </p>
                      </div>
                    </div>
                    {index === 0 && searchQuery && (
                      <kbd className="pointer-events-none hidden h-5 select-none items-center gap-1 rounded border border-border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
                        <span className="text-xs">↵</span>
                      </kbd>
                    )}
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <MessageSquare className="h-8 w-8 text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">
                  {searchQuery
                    ? 'No chats found matching your search'
                    : 'No chat history available'}
                </p>
              </div>
            )}
          </ScrollArea>

          {/* Footer hint */}
          <div className="flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <kbd className="pointer-events-none hidden h-5 select-none items-center gap-1 rounded border border-border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
                  ↵
                </kbd>
                <span>to select</span>
              </div>
              <div className="flex items-center gap-1">
                <kbd className="pointer-events-none hidden h-5 select-none items-center gap-1 rounded border border-border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
                  ESC
                </kbd>
                <span>to close</span>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <kbd className="pointer-events-none hidden h-5 select-none items-center gap-1 rounded border border-border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
                {typeof navigator !== 'undefined' &&
                navigator.platform.toLowerCase().includes('mac')
                  ? '⌘'
                  : 'Ctrl'}
              </kbd>
              <kbd className="pointer-events-none hidden h-5 select-none items-center gap-1 rounded border border-border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
                K
              </kbd>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
