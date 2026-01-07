import { useState, useEffect, useRef, useCallback } from 'react';
import { MatchState, BatsmanStats, BowlerStats, CommentaryLine } from '../types';
import { TEAM_INDIA, TEAM_AUSTRALIA, INITIAL_TARGET, MAX_OVERS } from '../constants';

const getRandomEvent = () => {
  const rand = Math.random();
  if (rand < 0.35) return '0'; // Dot ball
  if (rand < 0.65) return '1'; // Single
  if (rand < 0.75) return '2'; // Double
  if (rand < 0.85) return '4'; // Four
  if (rand < 0.90) return '6'; // Six
  if (rand < 0.95) return 'W'; // Wicket
  return 'WD'; // Wide
};

const getCommentaryText = (batsman: string, bowler: string, event: string): string => {
  switch (event) {
    case '0': return `${bowler} bowls a good length delivery, ${batsman} defends it back.`;
    case '1': return `${batsman} pushes it to long-on for a single.`;
    case '2': return `Good running! ${batsman} clips it away and comes back for two.`;
    case '4': return `FOUR! ${batsman} smashes it through the covers! Magnificent shot.`;
    case '6': return `SIX! That's huge! ${batsman} launches it over long-off into the stands.`;
    case 'W': return `OUT! ${bowler} strikes! ${batsman} is caught behind. Big moment in the game!`;
    case 'WD': return `Wide ball down the leg side from ${bowler}.`;
    default: return "";
  }
};

export const useMatchEngine = (isPlaying: boolean) => {
  // Initialize State
  const [matchState, setMatchState] = useState<MatchState>({
    totalRuns: 210,
    wickets: 3,
    oversBowled: 32,
    ballsInCurrentOver: 0,
    target: INITIAL_TARGET,
    currentRunRate: 6.56,
    requiredRunRate: 6.11,
    battingTeam: 'India',
    bowlingTeam: 'Australia',
    isMatchComplete: false,
    matchStatus: `India needs ${INITIAL_TARGET - 210} runs in ${((MAX_OVERS * 6) - (32 * 6))} balls`,
    batsmen: [
      { playerId: '3', runs: 82, balls: 65, fours: 8, sixes: 2, strikeRate: 126.1, isOut: false, onStrike: true }, // Kohli
      { playerId: '5', runs: 24, balls: 18, fours: 2, sixes: 0, strikeRate: 133.3, isOut: false, onStrike: false }, // KL Rahul
    ],
    bowler: { playerId: 'a9', overs: 6, maidens: 0, runsConceded: 42, wickets: 1, ballsBowledInCurrentOver: 0 },
    commentary: [
        { id: 'init-1', over: '32.0', text: 'End of over. India looking solid.', event: '0' }
    ],
    manOfTheMatch: {
      id: '3',
      name: 'V. Kohli',
      role: 'Batsman',
      performance: '82 (65)',
      team: 'India'
    }
  });

  const nextBatsmanIndex = useRef(5); // Start after current 2
  
  // Track Best Performer (Points based: Run=1, Wicket=25)
  const bestPlayerRef = useRef({
      id: '3',
      points: 82,
      name: 'V. Kohli',
      role: 'Batsman',
      team: 'India',
      performance: '82 (65)'
  });

  const processBall = useCallback(() => {
    setMatchState(prev => {
      if (prev.isMatchComplete) return prev;

      const event = getRandomEvent();
      const strikerIndex = prev.batsmen.findIndex(b => b.onStrike);
      const nonStrikerIndex = prev.batsmen.findIndex(b => !b.onStrike);
      
      let striker = { ...prev.batsmen[strikerIndex] };
      const nonStriker = { ...prev.batsmen[nonStrikerIndex] };
      let bowler = { ...prev.bowler };
      
      let runsScored = 0;
      let isWicket = false;
      let isWide = false;
      let ballIsLegal = true;

      // Logic
      if (event === 'WD') {
        runsScored = 1;
        isWide = true;
        ballIsLegal = false;
        bowler.runsConceded += 1;
      } else if (event === 'W') {
        isWicket = true;
        striker.balls += 1;
        bowler.ballsBowledInCurrentOver += 1;
        bowler.wickets += 1;
      } else {
        runsScored = parseInt(event);
        striker.runs += runsScored;
        striker.balls += 1;
        if (runsScored === 4) striker.fours += 1;
        if (runsScored === 6) striker.sixes += 1;
        
        bowler.runsConceded += runsScored;
        bowler.ballsBowledInCurrentOver += 1;
      }
      
      striker.strikeRate = striker.balls > 0 ? parseFloat(((striker.runs / striker.balls) * 100).toFixed(1)) : 0;

      // Update Totals
      const newTotalRuns = prev.totalRuns + runsScored;
      const newWickets = prev.wickets + (isWicket ? 1 : 0);

      // --- Man of the Match Logic ---
      let currentBest = { ...bestPlayerRef.current };
      
      // Update Striker Points
      const strikerPoints = striker.runs; 
      if (strikerPoints >= currentBest.points) {
          currentBest = {
              id: striker.playerId,
              points: strikerPoints,
              name: TEAM_INDIA.find(p => p.id === striker.playerId)?.name || 'Unknown',
              role: 'Batsman',
              team: 'India',
              performance: `${striker.runs} (${striker.balls})`
          };
      }
      
      // Update Bowler Points
      const bowlerPoints = bowler.wickets * 25; 
      if (bowlerPoints > currentBest.points) {
           currentBest = {
              id: bowler.playerId,
              points: bowlerPoints,
              name: TEAM_AUSTRALIA.find(p => p.id === bowler.playerId)?.name || 'Unknown',
              role: 'Bowler',
              team: 'Australia',
              performance: `${bowler.wickets}/${bowler.runsConceded}`
          };
      }
      bestPlayerRef.current = currentBest;
      // -----------------------------
      
      // Commentary
      const batsmanName = TEAM_INDIA.find(p => p.id === striker.playerId)?.name || "Batsman";
      const bowlerName = TEAM_AUSTRALIA.find(p => p.id === bowler.playerId)?.name || "Bowler";
      const commText = getCommentaryText(batsmanName, bowlerName, event);
      const currentOverDisplay = `${prev.oversBowled}.${prev.ballsInCurrentOver + (ballIsLegal ? 1 : 0)}`;

      const newCommentary: CommentaryLine = {
        id: Date.now().toString(),
        over: isWide ? `${prev.oversBowled}.${prev.ballsInCurrentOver}` : currentOverDisplay,
        text: commText,
        event: event as any
      };

      // Match Status Calc
      const totalBallsBowled = (prev.oversBowled * 6) + (prev.ballsInCurrentOver + (ballIsLegal ? 1 : 0));
      const ballsRemaining = (MAX_OVERS * 6) - totalBallsBowled;
      const runsNeeded = prev.target - newTotalRuns;
      
      let statusText = `India needs ${runsNeeded} runs in ${ballsRemaining} balls`;
      let matchComplete = false;

      if (runsNeeded <= 0) {
          statusText = "India wins by " + (10 - newWickets) + " wickets!";
          matchComplete = true;
      } else if (ballsRemaining <= 0 || newWickets >= 10) {
          statusText = "Australia wins!";
          matchComplete = true;
      }

      // Strike Rotation
      let newBatsmenList = [striker, nonStriker];
      
      if (isWicket) {
         if (nextBatsmanIndex.current < TEAM_INDIA.length) {
             const newPlayer = TEAM_INDIA[nextBatsmanIndex.current];
             nextBatsmanIndex.current += 1;
             const incomingBatsman: BatsmanStats = {
                 playerId: newPlayer.id,
                 runs: 0,
                 balls: 0,
                 fours: 0,
                 sixes: 0,
                 strikeRate: 0,
                 isOut: false,
                 onStrike: true
             };
             newBatsmenList = [incomingBatsman, nonStriker];
         } else {
             matchComplete = true;
             statusText = "Australia wins by " + (runsNeeded - 1) + " runs!";
         }
      } else {
          if (runsScored % 2 !== 0) {
             newBatsmenList = [
                 { ...nonStriker, onStrike: true },
                 { ...striker, onStrike: false }
             ];
          }
      }

      // Over Completion
      let newOversBowled = prev.oversBowled;
      let newBallsInCurrentOver = prev.ballsInCurrentOver + (ballIsLegal ? 1 : 0);
      
      if (newBallsInCurrentOver === 6) {
          newOversBowled += 1;
          newBallsInCurrentOver = 0;
          bowler.overs += 1;
          bowler.ballsBowledInCurrentOver = 0;
          
          if (!isWicket) { 
              const b1 = newBatsmenList[0];
              const b2 = newBatsmenList[1];
              newBatsmenList = [
                  { ...b2, onStrike: true },
                  { ...b1, onStrike: false }
              ];
          }
      }

      const crr = totalBallsBowled > 0 ? (newTotalRuns / (totalBallsBowled/6)) : 0;
      const rrr = ballsRemaining > 0 ? (runsNeeded / (ballsRemaining/6)) : 0;

      return {
          ...prev,
          totalRuns: newTotalRuns,
          wickets: newWickets,
          oversBowled: newOversBowled,
          ballsInCurrentOver: newBallsInCurrentOver,
          batsmen: newBatsmenList,
          bowler: bowler,
          commentary: [newCommentary, ...prev.commentary].slice(0, 50),
          currentRunRate: parseFloat(crr.toFixed(2)),
          requiredRunRate: parseFloat(rrr.toFixed(2)),
          matchStatus: statusText,
          isMatchComplete: matchComplete,
          manOfTheMatch: {
              id: currentBest.id,
              name: currentBest.name,
              role: currentBest.role,
              performance: currentBest.performance,
              team: currentBest.team
          }
      };
    });
  }, []);

  useEffect(() => {
    let interval: any;
    if (isPlaying && !matchState.isMatchComplete) {
      interval = setInterval(processBall, 2500); 
    }
    return () => clearInterval(interval);
  }, [isPlaying, matchState.isMatchComplete, processBall]);

  return matchState;
};