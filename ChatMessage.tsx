import React from 'react';
import Markdown from 'react-markdown';
import { Message } from '../types';
import { cn } from '../lib/utils';
import { User, Flame, ExternalLink, Image as ImageIcon } from 'lucide-react';

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isAssistant = message.role === 'assistant';

  return (
    <div className={cn(
      "flex w-full gap-4 py-8 px-4 md:px-6",
      isAssistant ? "flex-row" : "flex-row-reverse"
    )}>
      <div className={cn(
        "flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-full border",
        isAssistant ? "bg-[var(--bg-sidebar)] border-[var(--border-color)]" : "bg-[var(--accent-color)] border-[var(--accent-color)]"
      )}>
        {isAssistant ? (
          <Flame className="h-5 w-5 text-[var(--accent-color)]" />
        ) : (
          <User className="h-5 w-5 text-white" />
        )}
      </div>
      <div className={cn(
        "flex flex-col gap-2 w-full max-w-[85%]",
        isAssistant ? "items-start" : "items-end"
      )}>
        <div className={cn(
          "flex flex-col gap-1",
          isAssistant ? "items-start" : "items-end"
        )}>
          <span className="text-[10px] font-medium text-[var(--text-muted)] uppercase tracking-wider">
            {isAssistant ? 'MachpIA' : 'Vous'}
          </span>
          <div className={cn(
            "p-4 rounded-2xl markdown-body",
            isAssistant 
              ? "bg-transparent border-none" 
              : "bg-[var(--accent-color)]/10 border border-[var(--accent-color)]/20 text-[var(--text-main)] rounded-tr-none"
          )}>
            <Markdown>{message.content}</Markdown>
          </div>
        </div>

        {message.sources && message.sources.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {message.sources.map((source, i) => (
              <a
                key={i}
                href={source.uri}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-white/70 hover:bg-white/10 transition-colors"
              >
                <ExternalLink className="h-3 w-3" />
                <span className="truncate max-w-[200px]">{source.title || 'Source'}</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
