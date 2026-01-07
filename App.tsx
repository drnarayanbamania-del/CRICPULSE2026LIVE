import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { LiveHero } from './components/LiveHero';
import { Scorecard } from './components/Scorecard';
import { Commentary } from './components/Commentary';
import { Upcoming } from './components/Upcoming';
import { AdBanner } from './components/AdBanner';
import { useMatchEngine } from './hooks/useMatchEngine';
import { TabOption } from './types';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [activeTab, setActiveTab] = useState<TabOption>('Live');
  const matchState = useMatchEngine(true); // Auto-play true

  // ✅ API KEY TEST (runs once on load)
  useEffect(() => {
    console.log(
      'GEMINI API KEY 👉',
      import.meta.env.VITE_GEMINI_API_KEY
    );
  }, []);

  // Handle Theme Toggle
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${
        darkMode ? 'bg-[#0f172a]' : 'bg-[#f0f9ff]'
      }`}
    >
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header isDarkMode={darkMode} toggleTheme={toggleTheme} />

        <main className="flex-1 w-full max-w-4xl mx-auto pb-20">
          <LiveHero match={matchState} />

          {/* Tab Navigation */}
          <div className="sticky top-16 z-40 bg-[#f0f9ff]/80 dark:bg-[#0f172a]/80 backdrop-blur-xl border-b border-slate-200 dark:border-white/5 mx-4 mt-8 mb-6 rounded-xl overflow-hidden shadow-lg shadow-black/5 dark:shadow-black/20">
            <div className="flex items-center p-1.5 space-x-1 overflow-x-auto no-scrollbar">
              {(['Live', 'Scorecard', 'Commentary', 'Upcoming'] as TabOption[]).map(
                (tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`
                      flex-1 px-4 py-2.5 text-sm font-bold rounded-lg transition-all duration-300 whitespace-nowrap relative overflow-hidden group
                      ${
                        activeTab === tab
                          ? 'bg-white dark:bg-white/10 text-blue-600 dark:text-white shadow-sm ring-1 ring-black/5 dark:ring-white/10'
                          : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5'
                      }
                    `}
                  >
                    <span className="relative z-10">{tab}</span>
                  </button>
                )
              )}
            </div>
          </div>

          {/* Dynamic Content */}
          <div className="px-4 min-h-[400px]">
            {activeTab === 'Live' && (
              <div className="animate-slide-up space-y-6">
                {/* Mini Highlights */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="glass-panel p-5 rounded-2xl border-l-4 border-green-500 hover:bg-white/5 transition-colors duration-300">
                    <h4 className="text-xs uppercase text-slate-500 dark:text-slate-400 font-bold mb-2 tracking-wider">
                      Last 12 Balls
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {matchState.commentary.slice(0, 12).map((c, i) => (
                        <span
                          key={i}
                          className={`
                            w-7 h-7 flex items-center justify-center rounded-full text-[10px] font-black shadow-sm transform transition-transform hover:scale-110
                            ${
                              ['4', '6'].includes(c.event)
                                ? 'bg-gradient-to-br from-green-400 to-green-600 text-white shadow-green-500/30'
                                : ''
                            }
                            ${
                              c.event === 'W'
                                ? 'bg-gradient-to-br from-red-400 to-red-600 text-white shadow-red-500/30'
                                : ''
                            }
                            ${
                              !['4', '6', 'W'].includes(c.event)
                                ? 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                                : ''
                            }
                          `}
                        >
                          {c.event === '0' ? '•' : c.event}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="glass-panel p-5 rounded-2xl border-l-4 border-blue-500 hover:bg-white/5 transition-colors duration-300">
                    <h4 className="text-xs uppercase text-slate-500 dark:text-slate-400 font-bold mb-2 tracking-wider">
                      Current Partnership
                    </h4>
                    <p className="text-2xl font-bold text-slate-800 dark:text-white flex items-baseline gap-2">
                      {matchState.batsmen[0].runs +
                        matchState.batsmen[1].runs}{' '}
                      <span className="text-base font-normal text-slate-500">
                        runs
                      </span>
                    </p>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                      in{' '}
                      {matchState.batsmen[0].balls +
                        matchState.batsmen[1].balls}{' '}
                      balls
                    </p>
                  </div>
                </div>

                <Commentary match={matchState} />
              </div>
            )}

            {activeTab === 'Scorecard' && (
              <Scorecard match={matchState} />
            )}

            {activeTab === 'Commentary' && (
              <Commentary match={matchState} />
            )}

            {activeTab === 'Upcoming' && <Upcoming />}
          </div>

          {/* Ads */}
          <AdBanner />
        </main>
      </div>
    </div>
  );
}