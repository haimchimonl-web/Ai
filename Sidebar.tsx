import React from 'react';
import { Plus, MessageSquare, Settings, HelpCircle, History, Trash2, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { ChatSession } from '../types';

interface SidebarProps {
  isOpen: boolean;
  onNewChat: () => void;
  onClose: () => void;
  onSettingsClick: () => void;
  onHelpClick: () => void;
  onActivityClick: () => void;
  sessions: ChatSession[];
  currentSessionId: string;
  onSessionSelect: (session: ChatSession) => void;
  onSessionDelete: (id: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  isOpen, 
  onNewChat, 
  onClose, 
  onSettingsClick, 
  onHelpClick, 
  onActivityClick,
  sessions,
  currentSessionId,
  onSessionSelect,
  onSessionDelete
}) => {
  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={onClose}
        />
      )}
      
      <div className={cn(
        "fixed inset-y-0 left-0 z-50 w-[280px] bg-[var(--bg-sidebar)] transition-all duration-300 ease-in-out border-r border-[var(--border-color)] md:relative",
        !isOpen ? "-translate-x-full md:ml-[-280px]" : "translate-x-0 md:ml-0"
      )}>
      <div className="flex flex-col h-full p-4">
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={onNewChat}
            className="flex items-center gap-3 px-4 py-3 rounded-full bg-[var(--bg-hover)] text-[var(--text-main)] hover:opacity-80 transition-colors flex-1"
          >
            <Plus className="h-5 w-5" />
            <span className="text-sm font-medium">Nouveau chat</span>
          </button>
          
          <button 
            onClick={onClose}
            className="p-2 ml-2 hover:bg-[var(--bg-hover)] rounded-lg text-[var(--text-muted)] md:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-2">
          <div className="px-4 py-2 text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">
            Récent
          </div>
          {sessions.slice(0, 10).map((session) => (
            <div key={session.id} className="group relative">
              <button 
                onClick={() => onSessionSelect(session)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm text-left pr-10",
                  currentSessionId === session.id 
                    ? "bg-[var(--accent-color)] text-white" 
                    : "text-[var(--text-main)] hover:bg-[var(--bg-hover)]"
                )}
              >
                <MessageSquare className="h-4 w-4 shrink-0" />
                <span className="truncate">{session.title}</span>
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onSessionDelete(session.id);
                }}
                className={cn(
                  "absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500/20 text-red-500",
                  currentSessionId === session.id && "text-white hover:bg-white/20"
                )}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
          {sessions.length === 0 && (
            <div className="px-4 py-8 text-center text-xs text-[var(--text-muted)] italic">
              Aucun historique
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-[var(--border-color)] space-y-1">
          <button 
            onClick={onHelpClick}
            className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-[var(--text-main)] hover:bg-[var(--bg-hover)] transition-colors text-sm"
          >
            <HelpCircle className="h-4 w-4" />
            <span>Aide</span>
          </button>
          <button 
            onClick={onActivityClick}
            className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-[var(--text-main)] hover:bg-[var(--bg-hover)] transition-colors text-sm"
          >
            <History className="h-4 w-4" />
            <span>Activité</span>
          </button>
          <button 
            onClick={onSettingsClick}
            className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-[var(--text-main)] hover:bg-[var(--bg-hover)] transition-colors text-sm"
          >
            <Settings className="h-4 w-4" />
            <span>Paramètres</span>
          </button>
        </div>
      </div>
    </div>
    </>
  );
};
