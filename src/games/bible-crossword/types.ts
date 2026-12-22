import { BaseGameState } from '../../engine/types';

export type CrosswordDirection = 'across' | 'down';

export interface CrosswordEntry {
  word: string;
  clue: string;
  ref: string;
  row: number;
  col: number;
  dir: CrosswordDirection;
}

export interface CrosswordPuzzle {
  id: string;
  title: string;
  subtitle: string;
  scripture: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  rows: number;
  cols: number;
  entries: CrosswordEntry[];
}

export interface CrosswordContent {
  puzzles: CrosswordPuzzle[];
}

export interface NumberedClue extends CrosswordEntry {
  number: number;
  key: string; // e.g., "1-across"
  cells: string[]; // array of "r,c" keys
}

export interface CrosswordCellMeta {
  key: string;
  row: number;
  col: number;
  solution: string;
  number?: number;
  acrossClueKey?: string;
  downClueKey?: string;
}

export interface BibleCrosswordState extends BaseGameState {
  puzzles: CrosswordPuzzle[];
  currentPuzzleIndex: number;
  playerSolved: Record<string, boolean>;
  playerProgress: Record<string, number>; // playerId -> solved word count
}
