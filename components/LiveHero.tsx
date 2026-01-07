import React from 'react';
import { MatchState } from '../types';
import { TrophyIcon } from './Icons';

interface LiveHeroProps {
  match: MatchState;
}

export const LiveHero: React.FC<LiveHeroProps> = ({ match }) => {
  const progress = Math.min(100, (match.totalRuns / match.target) * 100);
  
  return (
    <section className="relative overflow-hidden rounded-3xl mx-4 mt-6 p-6 sm:p-10 shadow-2xl transition-all duration-300 group">
      {/* Background Mesh Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 dark:from-blue-900/40 dark:via-purple-900/40 dark:to-slate-900 z-0"></div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-400/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="relative z-10 flex flex-col items-center justify-center text-center space-y-8">
        
        {/* Teams - Flags below names */}
        <div className="flex items-center justify-between w-full max-w-lg text-slate-800 dark:text-white/90 font-medium tracking-wide">
            
            {/* Team India */}
            <div className="flex flex-col items-center gap-3 transition-transform duration-300 hover:scale-105 group/team">
                <span className="uppercase text-sm sm:text-base font-black tracking-widest opacity-90 text-blue-600 dark:text-blue-400">India</span>
                <div className="w-20 h-16 sm:w-24 sm:h-20 rounded-2xl bg-gradient-to-br from-blue-500/10 to-blue-600/5 shadow-[0_8px_32px_rgba(37,99,235,0.15)] flex items-center justify-center text-5xl sm:text-6xl border border-blue-400/20 backdrop-blur-md relative overflow-hidden group-hover/team:shadow-[0_8px_32px_rgba(37,99,235,0.3)] transition-all duration-300">
                   <div className="absolute inset-0 bg-gradient-to-t from-blue-500/10 to-transparent opacity-50"></div>
                   <span className="relative z-10 filter drop-shadow-lg transform transition-transform group-hover/team:scale-110 duration-300">🇮🇳</span>
                </div>
            </div>
            
            {/* Live Indicator */}
            <div className="flex flex-col items-center pb-4">
                 <span className="px-4 py-1.5 bg-red-500 text-white text-[10px] sm:text-xs font-bold uppercase tracking-widest rounded-full shadow-[0_0_15px_rgba(239,68,68,0.5)] animate-pulse border border-red-400/50">
                    Live
                 </span>
            </div>

            {/* Team Australia */}
            <div className="flex flex-col items-center gap-3 transition-transform duration-300 hover:scale-105 group/team">
                <span className="uppercase text-sm sm:text-base font-black tracking-widest opacity-90 text-yellow-600 dark:text-yellow-400">Australia</span>
                <div className="w-20 h-16 sm:w-24 sm:h-20 rounded-2xl bg-gradient-to-br from-yellow-500/10 to-yellow-600/5 shadow-[0_8px_32px_rgba(234,179,8,0.15)] flex items-center justify-center text-5xl sm:text-6xl border border-yellow-400/20 backdrop-blur-md relative overflow-hidden group-hover/team:shadow-[0_8px_32px_rgba(234,179,8,0.3)] transition-all duration-300">
                    <div className="absolute inset-0 bg-gradient-to-t from-yellow-500/10 to-transparent opacity-50"></div>
                    <span className="relative z-10 filter drop-shadow-lg transform transition-transform group-hover/team:scale-110 duration-300">🇦🇺</span>
                </div>
            </div>
        </div>

        {/* Score Display */}
        <div className="space-y-2 relative">
             <div className="absolute -inset-4 bg-blue-500/5 blur-2xl rounded-full"></div>
            <h1 className="relative text-6xl sm:text-8xl font-black text-slate-900 dark:text-white tracking-tighter drop-shadow-2xl">
                <span key={`runs-${match.totalRuns}`} className="inline-block animate-score-update">
                    {match.totalRuns}
                </span>
                <span className="text-slate-400/50 mx-1">/</span>
                <span key={`wickets-${match.wickets}`} className="inline-block animate-score-update">
                    {match.wickets}
                </span>
            </h1>
            <p className="text-xl sm:text-2xl text-slate-600 dark:text-slate-300 font-medium tracking-tight">
                Over {match.oversBowled}.{match.ballsInCurrentOver}
            </p>
        </div>

        {/* Man of the Match Display */}
        {match.manOfTheMatch && (
            <div className="animate-slide-up bg-gradient-to-r from-yellow-500/10 to-amber-500/10 border border-yellow-500/30 backdrop-blur-md rounded-xl p-3 px-6 flex items-center gap-4 shadow-lg ring-1 ring-yellow-500/20">
                <div className="p-2 bg-yellow-500/20 rounded-full text-yellow-600 dark:text-yellow-400 relative group-hover:scale-110 transition-transform duration-300">
                    <TrophyIcon className="w-5 h-5 relative z-10" />
                    <div className="absolute inset-0 bg-yellow-400/30 rounded-full animate-ping opacity-75"></div>
                </div>
                <div className="text-left">
                    <p className="text-[10px] uppercase font-bold tracking-wider text-yellow-600 dark:text-yellow-400 mb-0.5">
                        {match.isMatchComplete ? 'Man of the Match' : 'Projected MOTM'}
                    </p>
                    <p className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-2">
                        {match.manOfTheMatch.name} 
                        <span className="font-normal opacity-70 text-xs">({match.manOfTheMatch.team})</span>
                    </p>
                    <p className="text-xs font-mono text-slate-600 dark:text-slate-300 font-medium mt-0.5">
                        Performance: <span className="text-slate-800 dark:text-white">{match.manOfTheMatch.performance}</span>
                    </p>
                </div>
            </div>
        )}

        {/* Match Situation Status */}
        <div className="glass-panel px-8 py-3 rounded-full inline-block backdrop-blur-xl border border-white/10 shadow-lg">
            <p className="text-sm sm:text-base font-semibold text-blue-600 dark:text-cyan-400">
                {match.matchStatus}
            </p>
        </div>

        {/* Key Stats Grid */}
        <div className="grid grid-cols-2 gap-6 w-full max-w-sm mt-4">
            <div className="bg-white/40 dark:bg-white/5 p-4 rounded-2xl backdrop-blur-md border border-white/20 shadow-lg flex flex-col items-center">
                <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold tracking-widest mb-1">Current Rate</p>
                <p className="text-2xl font-bold text-slate-800 dark:text-white">{match.currentRunRate}</p>
            </div>
            <div className="bg-white/40 dark:bg-white/5 p-4 rounded-2xl backdrop-blur-md border border-white/20 shadow-lg flex flex-col items-center">
                <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold tracking-widest mb-1">Required Rate</p>
                <p className="text-2xl font-bold text-slate-800 dark:text-white">{match.requiredRunRate}</p>
            </div>
        </div>

        {/* Target Progress Bar */}
        <div className="w-full max-w-md h-3 bg-slate-200/50 dark:bg-slate-800/50 rounded-full overflow-hidden mt-6 border border-white/5">
            <div 
                className="h-full bg-gradient-to-r from-blue-500 via-cyan-400 to-teal-400 transition-all duration-1000 ease-out relative shadow-[0_0_10px_rgba(34,211,238,0.5)]"
                style={{ width: `${progress}%` }}
            >
                <div className="absolute right-0 top-0 bottom-0 w-1 bg-white shadow-[0_0_10px_white]"></div>
            </div>
        </div>
      </div>
    </section>
  );
};