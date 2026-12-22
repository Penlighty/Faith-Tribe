import { GamePlugin } from '../../engine/types';
import { BibleCrosswordState, CrosswordContent } from './types';
import contentData from './content.json';
import { setupBibleCrossword, reduceBibleCrossword, scoreBibleCrossword } from './reducer';
import { BibleCrosswordHostView } from './HostView';
import { BibleCrosswordPlayerView } from './PlayerView';

export const bibleCrosswordPlugin: GamePlugin<BibleCrosswordState, CrosswordContent> = {
  meta: {
    id: 'bible-crossword',
    name: 'Bible Crossword',
    tagline: 'Solve intersecting Scripture clues across 6 themed crossword grids.',
    description:
      'Fill in classic biblical people, places, and promises using intersecting Across and Down clues. Use the built-in mobile keyboard, reveal letter hints when stuck, and complete each themed puzzle!',
    rulesSteps: [
      'Tap any square on the grid to highlight its Across or Down clue.',
      'Tap the same intersection square again to switch between Across and Down.',
      'Use the built-in keyboard to type letters, Check to spot errors, or Hint to reveal a letter.',
    ],
    minPlayers: 1,
    maxPlayers: 24,
    supportsTeams: true,
    supportedPlayModes: ['individuals', 'pairs', 'teams'],
    estimatedMinutes: 12,
    accentSeedColor: 'mint',
    iconName: 'grid',
    categoryTag: 'Solo',
    supportsSoloPractice: true,
    hostCanPlay: true,
  },
  phases: [
    { id: 'solve', name: 'Solve the Crossword', durationSeconds: 300, hasTimer: true },
  ],
  content: contentData as CrosswordContent,
  setup: setupBibleCrossword,
  reduce: reduceBibleCrossword,
  scoring: scoreBibleCrossword,
  HostView: BibleCrosswordHostView,
  PlayerView: BibleCrosswordPlayerView,
};
