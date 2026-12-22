import { GamePlugin } from '../../engine/types';
import { FakeAProverbState, FakeAProverbContent } from './types';
import contentData from './content.json';
import { setupFakeAProverb, reduceFakeAProverb, scoreFakeAProverb } from './reducer';
import { FakeAProverbHostView } from './HostView';
import { FakeAProverbPlayerView } from './PlayerView';

export const fakeAProverbPlugin: GamePlugin<FakeAProverbState, FakeAProverbContent> = {
  meta: {
    id: 'fake-a-proverb',
    name: 'Finish the Proverb',
    tagline: 'Read the opening of a biblical proverb and complete it with the real ending.',
    description:
      'You are given the first half of a genuine biblical proverb—choose the true Scripture ending before time runs out. When playing with a group, everyone can also submit their own decoy endings and vote on which line is real!',
    rulesSteps: [
      'Read the opening half of a genuine biblical proverb.',
      'In solo play, pick the true Scripture ending before the timer runs out.',
      'In group play, write a convincing decoy ending and vote on the real verse.',
    ],
    minPlayers: 4,
    maxPlayers: 20,
    supportsTeams: true,
    supportedPlayModes: ['individuals', 'pairs', 'teams'],
    estimatedMinutes: 15,
    accentSeedColor: 'butter',
    iconName: 'Scroll',
    categoryTag: 'Party',
    supportsSoloPractice: true,
  },
  phases: [
    { id: 'prompt', name: 'Scripture Prompt', durationSeconds: 15, hasTimer: true },
    { id: 'write', name: 'Write Fake Ending', durationSeconds: 45, hasTimer: true },
    { id: 'vote', name: 'Vote on Genuine Verse', durationSeconds: 30, hasTimer: true },
    { id: 'reveal', name: 'Scripture Reveal & Scores', durationSeconds: 20, hasTimer: true },
  ],
  content: contentData as FakeAProverbContent,
  setup: setupFakeAProverb,
  reduce: reduceFakeAProverb,
  scoring: scoreFakeAProverb,
  HostView: FakeAProverbHostView,
  PlayerView: FakeAProverbPlayerView,
};
