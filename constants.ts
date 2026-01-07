import { Player } from './types';

export const CRIC_API_CONFIG = {
  apikey: "61f8dd51-0077-4cb4-b68e-209c24baacee",
  id: "b68d7d9a-cd90-402f-bd82-8a1e3539a0e1"
};

export const TEAM_INDIA: Player[] = [
  { id: '1', name: 'R. Sharma', role: 'Batsman' },
  { id: '2', name: 'S. Gill', role: 'Batsman' },
  { id: '3', name: 'V. Kohli', role: 'Batsman' },
  { id: '4', name: 'S. Yadav', role: 'Batsman' },
  { id: '5', name: 'K.L. Rahul', role: 'Batsman' },
  { id: '6', name: 'H. Pandya', role: 'All-Rounder' },
  { id: '7', name: 'R. Jadeja', role: 'All-Rounder' },
  { id: '8', name: 'R. Ashwin', role: 'Bowler' },
  { id: '9', name: 'J. Bumrah', role: 'Bowler' },
  { id: '10', name: 'M. Shami', role: 'Bowler' },
  { id: '11', name: 'M. Siraj', role: 'Bowler' },
];

export const TEAM_AUSTRALIA: Player[] = [
  { id: 'a1', name: 'D. Warner', role: 'Batsman' },
  { id: 'a2', name: 'T. Head', role: 'Batsman' },
  { id: 'a3', name: 'S. Smith', role: 'Batsman' },
  { id: 'a4', name: 'M. Labuschagne', role: 'Batsman' },
  { id: 'a5', name: 'G. Maxwell', role: 'All-Rounder' },
  { id: 'a6', name: 'M. Stoinis', role: 'All-Rounder' },
  { id: 'a7', name: 'A. Carey', role: 'Batsman' },
  { id: 'a8', name: 'P. Cummins', role: 'Bowler' },
  { id: 'a9', name: 'M. Starc', role: 'Bowler' },
  { id: 'a10', name: 'A. Zampa', role: 'Bowler' },
  { id: 'a11', name: 'J. Hazlewood', role: 'Bowler' },
];

export const INITIAL_TARGET = 320;
export const MAX_OVERS = 50;