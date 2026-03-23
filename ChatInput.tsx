import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';

interface ChatInputProps {
  onSend: (text: string, deepSearch: boolean) => void;
  disabled?: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSend, disabled }) => {
  const [input, setInput] = useState('');
  const [deepSearch, setDeepSearch] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (input.trim() && !disabled) {
      onSend(input.trim(), deepSearch);
      setInput('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [input]);

  return (
    <div className="w-full max-w-3xl mx-auto px-4 pb-8">
      <form 
        onSubmit={handleSubmit}
        className={cn(
          "relative flex flex-col gap-2 rounded-[28px] bg-[var(--bg-input)] p-2 transition-all duration-200 border border-[var(--border-color)] focus-within:border-[var(--accent-color)]",
          disabled && "opacity-50"
        )}
      >
        <div className="flex items-end gap-2 px-2">
          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={deepSearch ? "Recherche approfondie activée..." : "Une question ?"}
            className="flex-1 bg-transparent border-none focus:ring-0 focus:outline-none text-[var(--text-main)] placeholder-[var(--text-muted)] py-3 resize-none max-h-[200px] text-base"
            disabled={disabled}
          />
          
          <div className="flex items-center gap-1 mb-1">
            <button
              type="button"
              onClick={() => setDeepSearch(!deepSearch)}
              className={cn(
                "p-2 rounded-full transition-colors",
                deepSearch ? "bg-[var(--accent-color)] text-[var(--bg-main)]" : "text-[var(--text-muted)] hover:bg-[var(--bg-hover)]"
              )}
              title={deepSearch ? "Désactiver la recherche approfondie" : "Activer la recherche approfondie"}
            >
              <Sparkles className="h-5 w-5" />
            </button>
            
            <button
              type="submit"
              disabled={!input.trim() || disabled}
              className={cn(
                "p-2 rounded-full transition-all",
                input.trim() && !disabled 
                  ? "bg-[var(--text-main)] text-[var(--bg-main)] hover:opacity-90" 
                  : "text-[var(--text-muted)] cursor-not-allowed"
              )}
            >
              <Send className="h-5 w-5" />
            </button>
          </div>
        </div>
      </form>
      <p className="text-[11px] text-center mt-3 text-[var(--text-muted)]">
        MachpIA peut faire des erreurs. Vérifiez les sources importantes.
      </p>
    </div>
  );
};
