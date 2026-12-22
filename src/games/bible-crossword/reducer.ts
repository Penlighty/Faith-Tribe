import { GameIntent, LeaderboardEntry, Player, SessionConfig, Team } from '../../engine/types';
import { BibleCrosswordState, CrosswordContent } from './types';

export function setupBibleCrossword(
  _config: SessionConfig,
  players: Player[],
  _teams: Team[],
  content: CrosswordContent
): BibleCrosswordState {
  const scores: Record<string, number> = {};
  const playerSolved: Record<string, boolean> = {};
  const playerProgress: Record<string, number> = {};

  players.forEach((p) => {
    scores[p.id] = 0;
    playerSolved[p.id] = false;
    playerProgress[p.id] = 0;
  });

  return {
    phaseIndex: 0,
    currentPhaseId: 'solve',
    roundNumber: 1,
    totalRounds: 1,
    phaseDuration: 300,
    phaseTimeRemaining: 300,
    phaseEndTimestamp: Date.now() + 300 * 1000,
    isGameOver: false,
    scores,
    puzzles: content.puzzles,
    currentPuzzleIndex: 0,
    playerSolved,
    playerProgress,
  };
}

export function reduceBibleCrossword(
  state: BibleCrosswordState,
  intent: GameIntent
): BibleCrosswordState {
  if (intent.type === 'UPDATE_PROGRESS') {
    const { solvedWords, score, completed } = intent.payload || {};
    return {
      ...state,
      playerProgress: {
        ...state.playerProgress,
        [intent.playerId]: typeof solvedWords === 'number' ? solvedWords : state.playerProgress[intent.playerId] || 0,
      },
      scores: {
        ...state.scores,
        [intent.playerId]: typeof score === 'number' ? score : state.scores[intent.playerId] || 0,
      },
      playerSolved: {
        ...state.playerSolved,
        [intent.playerId]: Boolean(completed),
      },
    };
  }

  if (intent.type === 'SELECT_PUZZLE' && typeof intent.payload?.index === 'number') {
    const idx = Math.max(0, Math.min(state.puzzles.length - 1, intent.payload.index));
    return {
      ...state,
      currentPuzzleIndex: idx,
      playerSolved: {},
      playerProgress: {},
    };
  }

  if (intent.type === 'END_GAME') {
    return { ...state, isGameOver: true };
  }

  return state;
}

export function scoreBibleCrossword(
  state: BibleCrosswordState,
  players: Player[]
): LeaderboardEntry[] {
  return players
    .map((p) => ({
      id: p.id,
      playerId: p.id,
      name: p.name,
      avatarSeed: p.avatarSeed,
      score: state.scores[p.id] || 0,
      secondaryScore: state.playerProgress[p.id] || 0,
      rank: 1,
    }))
    .sort((a, b) => b.score - a.score || (b.secondaryScore || 0) - (a.secondaryScore || 0))
    .map((entry, idx) => ({ ...entry, rank: idx + 1 }));
}
