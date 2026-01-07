import React from 'react';
import { MatchState } from '../types';

interface CommentaryProps {
  match: MatchState;
}

export const Commentary: React.FC<CommentaryProps> = ({ match }) => {
  return (
    <div className="space-y-4 animate-slide-up">
      {match.commentary.map((comm, index) => {
        let eventColor = 'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300';
        if (['4', '6'].includes(comm.event)) eventColor = 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-400 border border-green-200 dark:border-green-800';
        if (comm.event === 'W') eventColor = 'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-400 border border-red-200 dark:border-red-800';
        
        return (
            <div key={comm.id} className="glass-panel p-4 rounded-2xl flex gap-4 items-start">
                <div className="flex flex-col items-center gap-1 min-w-[3rem]">
                    <span className="text-sm font-mono font-bold text-slate-500 dark:text-slate-400">
                        {comm.over}
                    </span>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shadow-sm ${eventColor}`}>
                        {comm.event === '0' ? '•' : comm.event}
                    </div>
                </div>
                <div className="flex-1 pt-0.5">
                    <p className={`text-sm sm:text-base ${comm.event === 'W' || ['4','6'].includes(comm.event) ? 'font-semibold text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-300'}`}>
                        {comm.text}
                    </p>
                </div>
            </div>
        );
      })}
      
      <div className="text-center py-8 text-slate-400 text-sm">
        Start of commentary feed
      </div>
    </div>
  );
};