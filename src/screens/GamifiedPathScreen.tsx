import React, { useState, useEffect, useMemo, useRef } from 'react';
import { GamifiedPathNode, PathNodeData, PathNodeState } from '../components/gamified/GamifiedPathNode';
import { GamifiedLessonScreen } from '../components/gamified/GamifiedLessonScreen';
import { GamifiedQuestCard, GamifiedChestModal, QuestItem } from '../components/gamified/GamifiedQuestsAndChests';
import { getStoredGamifiedStats, saveGamifiedStats, GamifiedStats } from '../theme/gamifiedTokens';
import { fireConfettiBurst } from '../components/ui/StreakCelebration';
import { soundManager } from '../engine/services/audio';
import {
  getAllChronicleDays,
  getAllActs,
  getDayOfYear,
  getChronicleDay,
  getChronicleDayStatus,
  formatDayDate,
  ChronicleDay,
} from '../engine/journey/chronicleCurriculum';
import { JourneyOverviewModal } from '../components/gamified/JourneyOverviewModal';
import { Calendar, ChevronLeft, ChevronRight, Sparkles, Star, Check, ArrowRight, Play, Compass } from 'lucide-react';
import { useTheme } from '../theme/ThemeContext';

export interface GamifiedPathScreenProps {
  onBackToLibrary?: () => void;
}

export const GamifiedPathScreen: React.FC<GamifiedPathScreenProps> = () => {
  const { triggerHaptic } = useTheme();
  const [stats, setStats] = useState<GamifiedStats>(getStoredGamifiedStats);
  const [showOverviewModal, setShowOverviewModal] = useState(false);
  const [showChestModal, setShowChestModal] = useState(false);
  const [pendingChestDayNumber, setPendingChestDayNumber] = useState<number | null>(null);
  const [activeLessonDayNumber, setActiveLessonDayNumber] = useState<number | null>(null);

  const todayDayOfYear = useMemo(() => getDayOfYear(), []);
  const allActs = useMemo(() => getAllActs(), []);
  const allDays = useMemo(() => getAllChronicleDays(), []);

  // Default active act to the one containing today
  const [selectedActIndex, setSelectedActIndex] = useState<number>(() => {
    const act = allActs.find((a) => todayDayOfYear >= a.startDay && todayDayOfYear <= a.endDay);
    return act ? act.actIndex : 1;
  });

  const activeAct = allActs.find((a) => a.actIndex === selectedActIndex) || allActs[0];
  const activeActDays = useMemo(
    () => allDays.filter((d) => d.actIndex === activeAct.actIndex),
    [allDays, activeAct]
  );

  const todayChronicle = useMemo(() => getChronicleDay(todayDayOfYear), [todayDayOfYear]);
  const isTodayCompleted = stats.completedDays.includes(todayDayOfYear);

  const [dailyQuest, setDailyQuest] = useState<QuestItem>({
    id: 'quest-365',
    title: 'Complete Today’s Scripture Milestone',
    current: isTodayCompleted ? 1 : 0,
    total: 1,
    rewardType: 'chest',
  });

  useEffect(() => {
    saveGamifiedStats(stats);
  }, [stats]);

  const handleDayNodeClick = (day: ChronicleDay) => {
    const status = getChronicleDayStatus(day.dayNumber, stats.completedDays, todayDayOfYear);
    if (status === 'locked') {
      soundManager.playWrong();
      triggerHaptic('heavy');
      return;
    }

    if (day.glyph === 'chest' && !stats.completedDays.includes(day.dayNumber)) {
      setPendingChestDayNumber(day.dayNumber);
      setShowChestModal(true);
      return;
    }

    soundManager.playTick();
    triggerHaptic('selection');
    setActiveLessonDayNumber(day.dayNumber);
  };

  const handleLessonFinish = (xpEarned: number, accuracy: number, finishedDay?: number) => {
    const dayToMark = finishedDay || activeLessonDayNumber || todayDayOfYear;
    const newCompletedDays = Array.from(new Set([...stats.completedDays, dayToMark]));
    const todayStr = new Date().toISOString().split('T')[0];

    const updated: GamifiedStats = {
      ...stats,
      xp: stats.xp + xpEarned,
      gems: stats.gems + (accuracy >= 100 ? 10 : 5),
      streak: stats.streak + 1,
      completedDays: newCompletedDays,
      lastCompletedDate: dayToMark === todayDayOfYear ? todayStr : stats.lastCompletedDate,
    };

    setStats(updated);
    setActiveLessonDayNumber(null);

    if (dayToMark === todayDayOfYear) {
      setDailyQuest((prev) => ({ ...prev, current: 1 }));
      fireConfettiBurst('high');
    }
  };

  const handleChestRewardClaim = (reward: { gems: number; xp: number }) => {
    setStats((prev) => ({
      ...prev,
      gems: prev.gems + reward.gems,
      xp: prev.xp + reward.xp,
      completedDays: pendingChestDayNumber
        ? Array.from(new Set([...prev.completedDays, pendingChestDayNumber]))
        : prev.completedDays,
    }));
    setPendingChestDayNumber(null);
    setShowChestModal(false);
  };

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const todayNodeRef = useRef<HTMLDivElement>(null);

  const scrollPathToToday = () => {
    const container = scrollContainerRef.current;
    const target = todayNodeRef.current;
    if (!container || !target) return;
    const containerRect = container.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const nextLeft =
      container.scrollLeft + (targetRect.left - containerRect.left) - containerRect.width / 2 + targetRect.width / 2;
    container.scrollTo({ left: Math.max(0, nextLeft), behavior: 'smooth' });
  };

  // Automatically center the current day horizontally inside the strip (never scrolls outer page)
  useEffect(() => {
    const timer = setTimeout(scrollPathToToday, 120);
    return () => clearTimeout(timer);
  }, [selectedActIndex]);

  const handleScrollToToday = () => {
    if (selectedActIndex !== todayChronicle.actIndex) {
      setSelectedActIndex(todayChronicle.actIndex);
    }
    setTimeout(scrollPathToToday, 100);
  };

  return (
    <div className="flex-1 min-h-[calc(100dvh-4rem)] w-full max-w-full overflow-x-clip bg-[var(--bg-tint)] text-[var(--on-container)] flex flex-col justify-between select-none animate-fadeIn relative">
      {/* Main Content Area */}
      <div className="w-full max-w-xl px-4 mx-auto flex flex-col items-center flex-1">
        {/* Sleek Chronicle Header */}
        <div className="w-full mt-3 px-3 sm:px-3.5 py-2.5 rounded-2xl bg-[var(--surface-card)] border border-[var(--border-tint)] flex items-center justify-between gap-2 shadow-xs">
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <div className="flex items-center gap-1 text-xs font-extrabold text-[var(--accent-secondary)] whitespace-nowrap">
              <Calendar size={13} className="shrink-0" />
              <span>Day {todayDayOfYear}</span>
            </div>
            <span className="text-xs text-[var(--on-container-variant)]/50">•</span>
            <span className="text-xs font-bold text-[var(--on-container-variant)] whitespace-nowrap">
              {stats.completedDays.length}/365<span className="hidden sm:inline"> Done</span>
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                triggerHaptic('light');
                handleScrollToToday();
              }}
              className="h-9 px-3 rounded-full bg-[var(--ft-primary-container)] text-[var(--ft-on-primary-container)] text-[11px] font-bold hover:brightness-95 active:scale-95 transition-all cursor-pointer flex items-center gap-1 whitespace-nowrap"
            >
              <Compass size={13} />
              <span>Today</span>
            </button>

            <button
              type="button"
              onClick={() => {
                triggerHaptic('light');
                setShowOverviewModal(true);
              }}
              className="h-9 px-3 rounded-full bg-[var(--surface-container)] hover:bg-[var(--surface-container-high)] text-[var(--on-container)] border border-[var(--border-tint)] text-[11px] font-bold active:scale-95 transition-all cursor-pointer flex items-center gap-1 whitespace-nowrap"
            >
              <span>Index</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </div>

        {/* Unified Act Card */}
        <div className="w-full mt-3 p-4 rounded-2xl bg-[#2F5D3A] dark:bg-[#1B3723] text-white border border-black/5 dark:border-[#86D696]/20 select-none transition-all shadow-sm">
          <div className="flex items-center justify-between">
            <button
              type="button"
              disabled={selectedActIndex <= 1}
              onClick={() => {
                triggerHaptic('selection');
                setSelectedActIndex((prev) => Math.max(1, prev - 1));
              }}
              className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 disabled:opacity-25 flex items-center justify-center transition-all cursor-pointer shrink-0"
              aria-label="Previous Act"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="text-center px-2 flex-1 min-w-0">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E9DFAC] block truncate">
                Act {activeAct.actIndex} of {allActs.length}
              </span>
              <h2 className="text-sm sm:text-base font-extrabold tracking-tight text-white truncate">
                {activeAct.subtitle}
              </h2>
            </div>

            <button
              type="button"
              disabled={selectedActIndex >= allActs.length}
              onClick={() => {
                triggerHaptic('selection');
                setSelectedActIndex((prev) => Math.min(allActs.length, prev + 1));
              }}
              className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 disabled:opacity-25 flex items-center justify-center transition-all cursor-pointer shrink-0"
              aria-label="Next Act"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Expansive Horizontal Journey Viewport */}
        <div className="w-full relative flex-1 flex flex-col justify-center py-6 sm:py-10 my-auto">
          <div
            ref={scrollContainerRef}
            className="w-full overflow-x-auto overflow-y-visible py-10 px-8 flex items-center gap-12 no-scrollbar scroll-smooth relative"
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            {/* Horizontal Track Line */}
            <div className="absolute top-[48%] left-4 right-4 h-2 bg-[var(--surface-container-high)] -translate-y-1/2 -z-0 rounded-full" />

            {activeActDays.map((day) => {
              const status = getChronicleDayStatus(day.dayNumber, stats.completedDays, todayDayOfYear);
              const isCompleted = status === 'completed';
              const isCurrent = status === 'today';
              const isMissed = status === 'missed';
              const state: PathNodeState = isCompleted
                ? 'complete'
                : isCurrent
                ? 'current'
                : isMissed
                ? 'missed'
                : 'locked';
              const isPlayable = status !== 'locked';

              const nodeData: PathNodeData = {
                id: `day-${day.dayNumber}`,
                title: `Day ${day.dayNumber}: ${day.storyTitle}`,
                subtitle: day.scriptureRef,
                glyph: day.glyph,
                xpReward: day.xpReward,
                gameId: day.gameStyle,
              };

              return (
                <div
                  key={day.dayNumber}
                  ref={isCurrent ? todayNodeRef : undefined}
                  className="relative flex flex-col items-center shrink-0 w-28 z-10 select-none"
                >
                  {/* Status Badge with fixed height and guaranteed spacing above the puck */}
                  <div
                    className={`h-7 flex items-center justify-center mb-3 ${
                      isPlayable ? 'cursor-pointer hover:opacity-90 active:scale-95 transition-all' : ''
                    }`}
                    onClick={isPlayable ? () => handleDayNodeClick(day) : undefined}
                  >
                    {isCurrent ? (
                      <div className="flex items-center gap-1 bg-[var(--primary-action)] text-[var(--primary-action-text)] text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-sm">
                        <Star size={10} fill="currentColor" stroke="none" />
                        <span>Today</span>
                      </div>
                    ) : isMissed ? (
                      <div className="flex items-center gap-1 bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary-ink)] border border-[var(--accent-secondary)]/30 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                        <Sparkles size={10} />
                        <span>Catch Up</span>
                      </div>
                    ) : isCompleted ? (
                      <div className="flex items-center gap-1 text-[10px] font-extrabold text-[var(--primary-action)] font-mono">
                        <Check size={11} strokeWidth={3} />
                        <span>DAY {day.dayNumber}</span>
                      </div>
                    ) : (
                      <div className="text-[10px] font-bold text-[var(--on-container-variant)] opacity-60 font-mono">
                        DAY {day.dayNumber}
                      </div>
                    )}
                  </div>

                  {/* Node Puck - yOffset is 0 so it aligns cleanly on track without overlapping badge */}
                  <GamifiedPathNode
                    node={nodeData}
                    state={state}
                    yOffset={0}
                    onClick={() => handleDayNodeClick(day)}
                    showTooltip={false}
                    onStartClick={() => handleDayNodeClick(day)}
                  />

                  {/* Date & Scripture Below Node */}
                  <div
                    className={`mt-3 text-center flex flex-col items-center max-w-[110px] ${
                      isPlayable ? 'cursor-pointer hover:opacity-80 active:scale-95 transition-all' : ''
                    }`}
                    onClick={isPlayable ? () => handleDayNodeClick(day) : undefined}
                  >
                    <span className="text-[10px] font-bold text-[var(--on-container)] uppercase tracking-wide">
                      {formatDayDate(day.dayNumber)}
                    </span>
                    <span className="text-[10px] font-medium text-[var(--on-container-variant)] truncate w-full" title={day.storyTitle}>
                      {day.scriptureRef}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Deck: Quest Card + Play FAB side-by-side cleanly elevated above bottom nav */}
      <div className="w-full max-w-xl mx-auto px-4 pb-28 md:pb-6 mt-auto">
        <div className="flex items-center gap-3">
          <div className="flex-1 min-w-0">
            <GamifiedQuestCard
              quest={{
                ...dailyQuest,
                title: 'Daily Milestone',
              }}
              onClaim={() => {
                fireConfettiBurst('medium');
                setShowChestModal(true);
              }}
            />
          </div>

          <button
            type="button"
            onClick={() => {
              triggerHaptic('heavy');
              handleDayNodeClick(todayChronicle);
            }}
            aria-label={isTodayCompleted ? 'Practice Today' : 'Play Today'}
            className="w-16 h-16 sm:w-[68px] sm:h-[68px] min-w-[64px] min-h-[64px] rounded-2xl bg-[var(--primary-action)] hover:bg-[var(--primary-action-hover)] active:scale-95 text-[var(--primary-action-text)] shadow-expressive flex items-center justify-center shrink-0 transition-all cursor-pointer group"
          >
            <Play size={26} fill="currentColor" stroke="none" className="ml-0.5 group-hover:scale-105 transition-transform" />
          </button>
        </div>
      </div>

      {/* Lesson Screen Modal for selected Day */}
      {activeLessonDayNumber !== null && (
        <GamifiedLessonScreen
          dayNumber={activeLessonDayNumber}
          onClose={() => setActiveLessonDayNumber(null)}
          onFinish={handleLessonFinish}
        />
      )}

      {/* 365 Days Chronicle Overview Index Modal */}
      <JourneyOverviewModal
        isOpen={showOverviewModal}
        onClose={() => setShowOverviewModal(false)}
        completedDays={stats.completedDays}
        todayDayOfYear={todayDayOfYear}
        onSelectDay={(dayNum) => {
          const day = getChronicleDay(dayNum);
          setSelectedActIndex(day.actIndex);
          setActiveLessonDayNumber(dayNum);
        }}
      />

      {/* Chest Reveal Modal */}
      <GamifiedChestModal
        isOpen={showChestModal}
        onClose={handleChestRewardClaim}
      />
    </div>
  );
};
