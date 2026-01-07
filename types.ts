export interface Player {
  id: string;
  name: string;
  role: 'Batsman' | 'Bowler' | 'All-Rounder';
}

export interface BatsmanStats {
  playerId: string;
  runs: number;
  balls: number;
  fours: number;
  sixes: number;
  strikeRate: number;
  isOut: boolean;
  onStrike: boolean;
}

export interface BowlerStats {
  playerId: string;
  overs: number;
  maidens: number;
  runsConceded: number;
  wickets: number;
  ballsBowledInCurrentOver: number;
}

export interface CommentaryLine {
  id: string;
  over: string; // e.g., "14.2"
  text: string;
  event: '0' | '1' | '2' | '3' | '4' | '6' | 'W' | 'WD' | 'NB' | 'DOT';
}

export interface MatchState {
  totalRuns: number;
  wickets: number;
  oversBowled: number; // Integer part (completed overs)
  ballsInCurrentOver: number; // 0-5
  target: number;
  currentRunRate: number;
  requiredRunRate: number;
  batsmen: BatsmanStats[]; // Should strictly contain 2 active batsmen
  bowler: BowlerStats;
  commentary: CommentaryLine[];
  battingTeam: string;
  bowlingTeam: string;
  isMatchComplete: boolean;
  matchStatus: string; // "India needs 24 runs in 18 balls"
  manOfTheMatch: {
    id: string;
    name: string;
    role: string;
    performance: string;
    team: string;
  };
}

export type TabOption = 'Live' | 'Scorecard' | 'Commentary' | 'Upcoming';