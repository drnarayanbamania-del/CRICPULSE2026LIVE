import React from 'react';
import { MatchState } from '../types';
import { TEAM_INDIA, TEAM_AUSTRALIA } from '../constants';

interface ScorecardProps {
  match: MatchState;
}

export const Scorecard: React.FC<ScorecardProps> = ({ match }) => {
  const getPlayerName = (id: string) => {
    return TEAM_INDIA.find(p => p.id === id)?.name || TEAM_AUSTRALIA.find(p => p.id === id)?.name || 'Unknown';
  };

  const getPlayerFlag = (id: string) => {
    if (TEAM_INDIA.some(p => p.id === id)) return '🇮🇳';
    if (TEAM_AUSTRALIA.some(p => p.id === id)) return '🇦🇺';
    return '';
  };

  const getPlayerImage = (id: string) => {
    // Using DiceBear API for consistent, high-quality player avatars
    return `https://api.dicebear.com/9.x/micah/svg?seed=${id}&backgroundColor=b6e3f4,c0aede,d1d4f9`;
  };

  return (
    <div className="space-y-6 animate-slide-up pb-10">
      {/* Batting Card */}
      <div className="glass-panel rounded-2xl overflow-hidden shadow-sm">
        <div className="bg-slate-100/50 dark:bg-white/5 px-4 py-3 border-b border-gray-200 dark:border-white/10 flex justify-between items-center">
            <h3 className="font-bold text-slate-800 dark:text-white">Batting</h3>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">India Innings</span>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 dark:text-slate-400 uppercase bg-slate-50/50 dark:bg-white/5">
                <tr>
                <th className="px-3 py-3 min-w-[180px]">Batter</th>
                <th className="px-1 py-3 text-right font-semibold">R</th>
                <th className="px-1 py-3 text-right">B</th>
                <th className="px-1 py-3 text-right">4s</th>
                <th className="px-1 py-3 text-right">6s</th>
                <th className="px-2 py-3 text-right min-w-[60px]">SR</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-white/5">
                {match.batsmen.map((batsman) => (
                    <tr key={batsman.playerId} className={`${batsman.onStrike ? 'bg-blue-50/50 dark:bg-blue-900/20' : ''}`}>
                        <td className="px-3 py-2 font-medium text-slate-800 dark:text-slate-200">
                            <div className="flex items-center gap-3">
                                <img 
                                    src={getPlayerImage(batsman.playerId)} 
                                    alt={getPlayerName(batsman.playerId)}
                                    className="w-10 h-10 rounded-full bg-slate-200 dark:bg-white/10 p-0.5 border border-slate-300 dark:border-white/20"
                                />
                                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                                     <div className="flex items-center gap-2">
                                         <span className="text-lg leading-none filter grayscale-[0.2]" title="Nationality">
                                            {getPlayerFlag(batsman.playerId)}
                                         </span>
                                         <span>{getPlayerName(batsman.playerId)}</span>
                                     </div>
                                     {batsman.onStrike && <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse ml-1"></span>}
                                </div>
                            </div>
                        </td>
                        <td className="px-1 py-3 text-right font-bold text-slate-900 dark:text-white">{batsman.runs}</td>
                        <td className="px-1 py-3 text-right text-slate-500 dark:text-slate-400">{batsman.balls}</td>
                        <td className="px-1 py-3 text-right text-slate-700 dark:text-slate-300 font-medium">{batsman.fours}</td>
                        <td className="px-1 py-3 text-right text-slate-700 dark:text-slate-300 font-medium">{batsman.sixes}</td>
                        <td className="px-2 py-3 text-right font-bold text-slate-800 dark:text-slate-200">{batsman.strikeRate}</td>
                    </tr>
                ))}
            </tbody>
            </table>
        </div>
      </div>

      {/* Bowling Card */}
      <div className="glass-panel rounded-2xl overflow-hidden shadow-sm">
        <div className="bg-slate-100/50 dark:bg-white/5 px-4 py-3 border-b border-gray-200 dark:border-white/10 flex justify-between items-center">
            <h3 className="font-bold text-slate-800 dark:text-white">Bowling</h3>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">Australia</span>
        </div>
         <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 dark:text-slate-400 uppercase bg-slate-50/50 dark:bg-white/5">
                <tr>
                <th className="px-3 py-3 min-w-[180px]">Bowler</th>
                <th className="px-1 py-3 text-right">O</th>
                <th className="px-1 py-3 text-right">M</th>
                <th className="px-1 py-3 text-right">R</th>
                <th className="px-1 py-3 text-right">W</th>
                <th className="px-2 py-3 text-right">Econ</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-white/5">
                <tr>
                    <td className="px-3 py-2 font-medium text-slate-800 dark:text-slate-200">
                        <div className="flex items-center gap-3">
                             <img 
                                src={getPlayerImage(match.bowler.playerId)} 
                                alt={getPlayerName(match.bowler.playerId)}
                                className="w-10 h-10 rounded-full bg-slate-200 dark:bg-white/10 p-0.5 border border-slate-300 dark:border-white/20"
                            />
                            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                                <div className="flex items-center gap-2">
                                    <span className="text-lg leading-none filter grayscale-[0.2]" title="Nationality">
                                        {getPlayerFlag(match.bowler.playerId)}
                                    </span>
                                    <span>{getPlayerName(match.bowler.playerId)}</span>
                                </div>
                            </div>
                        </div>
                    </td>
                    <td className="px-1 py-3 text-right text-slate-500 dark:text-slate-400">{match.bowler.overs}.{match.bowler.ballsBowledInCurrentOver}</td>
                    <td className="px-1 py-3 text-right text-slate-500 dark:text-slate-400">{match.bowler.maidens}</td>
                    <td className="px-1 py-3 text-right text-slate-500 dark:text-slate-400">{match.bowler.runsConceded}</td>
                    <td className="px-1 py-3 text-right font-bold text-slate-900 dark:text-white">{match.bowler.wickets}</td>
                    <td className="px-2 py-3 text-right font-bold text-slate-800 dark:text-slate-200">
                        {((match.bowler.runsConceded) / (Math.max(1, match.bowler.overs * 6 + match.bowler.ballsBowledInCurrentOver) / 6)).toFixed(2)}
                    </td>
                </tr>
            </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};