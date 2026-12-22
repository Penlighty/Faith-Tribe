import React, { useState, useMemo } from 'react';
import {
  X,
  Calendar,
  CheckCircle2,
  Lock,
  Sparkles,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  BookOpen,
} from 'lucide-react';
import {
  getAllChronicleDays,
  getAllActs,
  getDayOfYear,
  getChronicleDayStatus,
  formatDayDate,
  ChronicleDay,
  ChronicleAct,
  ChronicleDayStatus,
} from '../../engine/journey/chronicleCurriculum';
import { BiblicalCharacter, BiblicalCharacterId, BIBLICAL_CHARACTERS } from './GamifiedMascot';
import { useTheme } from '../../theme/ThemeContext';

export interface JourneyOverviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  completedDays: number[];
  onSelectDay: (dayNumber: number) => void;
  todayDayOfYear?: number;
}

type FilterTab = 'all' | 'completed' | 'missed' | 'upcoming';

export const JourneyOverviewModal: React.FC<JourneyOverviewModalProps> = ({
  isOpen,
  onClose,
  completedDays,
  onSelectDay,
  todayDayOfYear = getDayOfYear(),
}) => {
  const { triggerHaptic } = useTheme();
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');
  const [expandedActs, setExpandedActs] = useState<Record<number, boolean>>(() => {
    // Expand the act containing today by default
    const acts = getAllActs();
    const currentAct = acts.find(
      (a) => todayDayOfYear >= a.startDay && todayDayOfYear <= a.endDay
    );
    const initial: Record<number, boolean> = {};
    acts.forEach((a) => {
      initial[a.actIndex] = currentAct ? a.actIndex === currentAct.actIndex : a.actIndex === 1;
    });
    return initial;
  });

  const allDays = useMemo(() => getAllChronicleDays(), []);
  const allActs = useMemo(() => getAllActs(), []);

  // Compute counts
  const completedCount = completedDays.length;
  const missedDays = useMemo(() => {
    return allDays.filter((d) => d.dayNumber < todayDayOfYear && !completedDays.includes(d.dayNumber));
  }, [allDays, todayDayOfYear, completedDays]);
  const missedCount = missedDays.length;
  const completionPercentage = Math.round((completedCount / 365) * 100);

  const toggleActExpanded = (actIndex: number) => {
    triggerHaptic('selection');
    setExpandedActs((prev) => ({
      ...prev,
      [actIndex]: !prev[actIndex],
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-2xl max-h-[92vh] bg-[var(--surface-card)] rounded-2xl shadow-2xl border border-[var(--border-tint)] flex flex-col overflow-hidden select-none">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[var(--border-tint)] flex items-center justify-between bg-[var(--surface-container)]">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[var(--accent-secondary-soft)] border border-[var(--accent-secondary)]/30 text-[var(--accent-secondary)] flex items-center justify-center shadow-xs">
              <Calendar size={22} />
            </div>
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--accent-secondary)] block">
                365-Day Biblical Chronicle
              </span>
              <h2 className="text-lg sm:text-xl font-black text-[var(--on-container)]">
                Genesis to Revelation Index
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              triggerHaptic('light');
              onClose();
            }}
            className="w-9 h-9 rounded-full bg-[var(--surface-container-high)] hover:bg-[var(--surface-container-highest)] text-[var(--on-container)] flex items-center justify-center transition-all cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Global Progress Bar & Stats */}
        <div className="p-4 sm:p-5 bg-[var(--surface-card)] border-b border-[var(--border-tint)]">
          <div className="flex items-center justify-between text-xs font-extrabold text-[var(--on-container)] mb-2">
            <span>Overall Scripture Journey</span>
            <span className="font-mono text-[var(--primary-action)]">
              {completedCount} / 365 Days ({completionPercentage}%)
            </span>
          </div>
          {/* Progress bar */}
          <div className="w-full h-3 bg-[var(--surface-container-high)] rounded-full overflow-hidden p-0.5">
            <div
              className="h-full bg-[var(--primary-action)] rounded-full transition-all duration-500"
              style={{ width: `${Math.max(2, completionPercentage)}%` }}
            />
          </div>

          {/* Quick Stats Pills */}
          <div className="grid grid-cols-3 gap-2 mt-3">
            <div className="p-2.5 rounded-2xl bg-[var(--surface-container)] border border-[var(--border-tint)] flex items-center gap-2">
              <CheckCircle2 size={17} className="text-[var(--primary-action)] shrink-0" />
              <div>
                <span className="text-[10px] font-bold text-[var(--on-container-variant)] uppercase block">
                  Completed
                </span>
                <span className="text-sm font-black text-[var(--on-container)] font-mono">
                  {completedCount} Days
                </span>
              </div>
            </div>

            <div className="p-2.5 rounded-2xl bg-[var(--surface-container)] border border-[var(--border-tint)] flex items-center gap-2">
              <AlertCircle size={17} className="text-[var(--accent-secondary)] shrink-0" />
              <div>
                <span className="text-[10px] font-bold text-[var(--on-container-variant)] uppercase block">
                  Catch-up
                </span>
                <span className="text-sm font-black text-[var(--on-container)] font-mono">
                  {missedCount} Missed
                </span>
              </div>
            </div>

            <div className="p-2.5 rounded-2xl bg-[var(--surface-container)] border border-[var(--border-tint)] flex items-center gap-2">
              <Calendar size={17} className="text-[var(--primary-action)] shrink-0" />
              <div>
                <span className="text-[10px] font-bold text-[var(--on-container-variant)] uppercase block">
                  Today
                </span>
                <span className="text-sm font-black text-[var(--on-container)] font-mono">
                  Day {todayDayOfYear}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Segmented Control */}
        <div className="px-4 py-2.5 border-b border-[var(--border-tint)] flex items-center gap-2 overflow-x-auto bg-[var(--surface-card)] scrollbar-none">
          {(
            [
              { id: 'all', label: 'All 365 Days' },
              { id: 'completed', label: `Completed (${completedCount})` },
              { id: 'missed', label: `Catch Up (${missedCount})` },
              { id: 'upcoming', label: 'Upcoming' },
            ] as const
          ).map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  triggerHaptic('selection');
                  setActiveFilter(tab.id);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer border ${
                  isActive
                    ? 'bg-[var(--primary-action)] text-[var(--primary-action-text)] border-[var(--primary-action)] shadow-xs'
                    : 'bg-[var(--surface-container)] text-[var(--on-container-variant)] border-[var(--border-tint)] hover:text-[var(--on-container)] hover:bg-[var(--surface-container-high)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Scrollable Acts and Days List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[var(--bg-tint)]">
          {allActs.map((act) => {
            const actDays = allDays.filter((d) => d.actIndex === act.actIndex);
            const actCompletedCount = actDays.filter((d) => completedDays.includes(d.dayNumber)).length;
            const isActExpanded = expandedActs[act.actIndex];

            // Filter days inside act
            const filteredDays = actDays.filter((d) => {
              const status = getChronicleDayStatus(d.dayNumber, completedDays, todayDayOfYear);
              if (activeFilter === 'completed') return status === 'completed';
              if (activeFilter === 'missed') return status === 'missed';
              if (activeFilter === 'upcoming') return status === 'locked';
              return true;
            });

            // If filter results in 0 days for this act, hide act unless 'all'
            if (filteredDays.length === 0 && activeFilter !== 'all') {
              return null;
            }

            return (
              <div
                key={act.actIndex}
                className="rounded-2xl border border-[var(--border-tint)] overflow-hidden bg-[var(--surface-card)] shadow-xs"
              >
                {/* Act Header (Collapsible) */}
                <button
                  type="button"
                  onClick={() => toggleActExpanded(act.actIndex)}
                  className="w-full p-4 flex items-center justify-between text-left transition-colors hover:bg-[var(--surface-container)]/60 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <BiblicalCharacter character={act.characterId} pose="idle" size={44} showGroundShadow={false} />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[var(--ft-primary-container)] text-[var(--ft-on-primary-container)]">
                          Days {act.startDay}–{act.endDay}
                        </span>
                        <span className="text-xs font-bold text-[var(--on-container-variant)]">
                          {actCompletedCount}/{act.totalDays} Done
                        </span>
                      </div>
                      <h3 className="text-base font-extrabold text-[var(--on-container)] mt-0.5">
                        {act.actTitle}
                      </h3>
                      <p className="text-xs text-[var(--on-container-variant)] font-medium line-clamp-1">
                        {act.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-[var(--on-container-variant)]">
                    {isActExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </div>
                </button>

                {/* Expanded Days Grid */}
                {isActExpanded && (
                  <div className="p-3 bg-[var(--surface-container)]/50 border-t border-[var(--border-tint)] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {filteredDays.map((day) => {
                      const status: ChronicleDayStatus = getChronicleDayStatus(
                        day.dayNumber,
                        completedDays,
                        todayDayOfYear
                      );
                      const isPlayable = status !== 'locked';

                      return (
                        <div
                          key={day.dayNumber}
                          onClick={() => {
                            if (isPlayable) {
                              triggerHaptic('medium');
                              onSelectDay(day.dayNumber);
                              onClose();
                            } else {
                              triggerHaptic('heavy');
                            }
                          }}
                          className={`p-3 rounded-2xl border transition-all flex flex-col justify-between select-none ${
                            status === 'completed'
                              ? 'bg-[var(--surface-card)] border-[var(--primary-action)]/40 hover:border-[var(--primary-action)] cursor-pointer'
                              : status === 'today'
                              ? 'bg-[var(--surface-card)] border-[var(--primary-action)] shadow-sm ring-2 ring-[var(--primary-action)]/20 cursor-pointer'
                              : status === 'missed'
                              ? 'bg-[var(--surface-card)] border-[var(--accent-secondary)]/40 hover:border-[var(--accent-secondary)] cursor-pointer'
                              : 'bg-[var(--surface-container)] border-[var(--border-tint)] opacity-60 cursor-not-allowed'
                          }`}
                        >
                          <div>
                            {/* Day Badge & Status Row */}
                            <div className="flex items-center justify-between mb-1.5">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--on-container-variant)] font-mono">
                                Day {day.dayNumber} • {formatDayDate(day.dayNumber)}
                              </span>

                              {status === 'completed' && (
                                <span className="flex items-center gap-1 text-[10px] font-bold text-[var(--ft-on-primary-container)] bg-[var(--ft-primary-container)] px-2 py-0.5 rounded-full">
                                  <CheckCircle2 size={11} />
                                  <span>Done</span>
                                </span>
                              )}

                              {status === 'today' && (
                                <span className="flex items-center gap-1 text-[10px] font-bold text-[var(--primary-action-text)] bg-[var(--primary-action)] px-2 py-0.5 rounded-full">
                                  <Sparkles size={11} />
                                  <span>Today</span>
                                </span>
                              )}

                              {status === 'missed' && (
                                <span className="flex items-center gap-1 text-[10px] font-bold text-[var(--accent-secondary-ink)] bg-[var(--accent-secondary-soft)] px-2 py-0.5 rounded-full">
                                  <span>Catch Up</span>
                                </span>
                              )}

                              {status === 'locked' && (
                                <span className="flex items-center gap-1 text-[10px] font-bold text-[var(--on-container-variant)] bg-[var(--surface-container-high)] px-2 py-0.5 rounded-full">
                                  <Lock size={10} />
                                  <span>Locked</span>
                                </span>
                              )}
                            </div>

                            {/* Title & Scripture */}
                            <h4 className="text-xs font-extrabold text-[var(--on-container)] line-clamp-1">
                              {day.storyTitle}
                            </h4>
                            <span className="text-[11px] font-medium text-[var(--on-container-variant)] block">
                              {day.scriptureRef}
                            </span>
                          </div>

                          {/* Footer with Character & Action Button */}
                          <div className="flex items-center justify-between mt-3 pt-2 border-t border-[var(--border-tint)]">
                            <span className="text-[10px] font-semibold text-[var(--on-container-variant)] flex items-center gap-1">
                              <span>Guide:</span>
                              <span className="text-[var(--on-container)] font-bold">
                                {day.characterName}
                              </span>
                            </span>

                            {isPlayable ? (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  triggerHaptic('medium');
                                  onSelectDay(day.dayNumber);
                                  onClose();
                                }}
                                className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[var(--surface-container)] hover:bg-[var(--primary-action)] hover:text-[var(--primary-action-text)] border border-[var(--border-tint)] text-[var(--on-container)] flex items-center gap-1 cursor-pointer active:scale-95 transition-all"
                              >
                                <span>{status === 'completed' ? 'Replay' : 'Play'}</span>
                                <ArrowRight size={11} />
                              </button>
                            ) : (
                              <span className="text-[10px] font-semibold text-[var(--on-container-variant)] flex items-center gap-1">
                                <Lock size={10} />
                                <span>Unlocks {formatDayDate(day.dayNumber)}</span>
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Modal Bottom Close Bar */}
        <div className="p-3.5 border-t border-[var(--border-tint)] bg-[var(--surface-container)] flex justify-end">
          <button
            type="button"
            onClick={() => {
              triggerHaptic('light');
              onClose();
            }}
            className="px-5 py-2 rounded-full bg-[var(--primary-action)] text-[var(--primary-action-text)] hover:bg-[var(--primary-action-hover)] text-xs font-bold active:scale-95 transition-all cursor-pointer"
          >
            Close Index
          </button>
        </div>
      </div>
    </div>
  );
};
