import React from 'react';
import { CalendarIcon } from './Icons';

export const Upcoming: React.FC = () => {
    const matches = [
        { id: 1, t1: 'ENG', t2: 'SA', date: 'Tomorrow, 2:30 PM', type: 'T20' },
        { id: 2, t1: 'PAK', t2: 'NZ', date: 'Fri, 7:00 PM', type: 'ODI' },
        { id: 3, t1: 'CSK', t2: 'MI', date: 'Sat, 8:00 PM', type: 'IPL' },
    ];

    return (
        <div className="w-full overflow-x-auto pb-4 animate-slide-up">
            <div className="flex gap-4 min-w-max px-1">
                {matches.map(m => (
                    <div key={m.id} className="glass-panel p-5 rounded-2xl w-64 flex flex-col gap-3 hover:translate-y-[-2px] transition-transform duration-300 cursor-pointer">
                        <div className="flex justify-between items-center text-xs font-bold text-slate-400 uppercase tracking-wider">
                            <span>{m.type}</span>
                            <span className="flex items-center gap-1"><CalendarIcon className="w-3 h-3" /> {m.date}</span>
                        </div>
                        <div className="flex justify-between items-center py-2">
                             <div className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-slate-200 dark:bg-white/10 rounded-full flex items-center justify-center text-xs font-bold">{m.t1[0]}</div>
                                <span className="font-bold text-slate-700 dark:text-white">{m.t1}</span>
                             </div>
                             <span className="text-slate-400 text-xs">VS</span>
                             <div className="flex items-center gap-2">
                                <span className="font-bold text-slate-700 dark:text-white">{m.t2}</span>
                                <div className="w-8 h-8 bg-slate-200 dark:bg-white/10 rounded-full flex items-center justify-center text-xs font-bold">{m.t2[0]}</div>
                             </div>
                        </div>
                        <div className="mt-auto pt-2 border-t border-slate-100 dark:border-white/10">
                            <button className="w-full py-1.5 text-xs font-semibold text-blue-500 dark:text-cyan-400 hover:text-blue-600 dark:hover:text-cyan-300">
                                Remind Me
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};