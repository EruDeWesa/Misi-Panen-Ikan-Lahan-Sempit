import React from 'react';
import { Check, Lock } from 'lucide-react';
import { APP_CONFIG } from '../config/appConfig';

interface MissionStepperProps {
  currentStep: number;
  unlockedStep: number;
  points: number;
  earnedBadgesCount: number;
  onSelectStep: (stepId: number) => void;
}

export const MissionStepper: React.FC<MissionStepperProps> = ({
  currentStep,
  unlockedStep,
  points,
  earnedBadgesCount,
  onSelectStep,
}) => {
  const totalMissions = APP_CONFIG.missions.length;
  const progressPercent = Math.round((unlockedStep / (totalMissions - 1)) * 100);
  const currentLevel =
    [...APP_CONFIG.levels]
      .reverse()
      .find((lvl) => points >= lvl.minPoints) || APP_CONFIG.levels[0];

  return (
    <section
      aria-label="Peta Progres Misi"
      className="bg-white border border-[#CBE0E8] rounded-2xl p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div>
          <p className="text-xs text-[#476577]">
            {APP_CONFIG.subject} · {APP_CONFIG.gradeLevel} · {APP_CONFIG.duration}
          </p>
          <h2 className="font-display text-base sm:text-lg font-bold text-[#0F2938]">
            Peta Misi Budidaya ({progressPercent}% terbuka)
          </h2>
        </div>

        <div className="flex items-center gap-3 text-xs sm:text-sm text-[#476577] tabular-nums">
          <span className="font-semibold text-[#0F2938]">{points} poin</span>
          <span aria-hidden="true">·</span>
          <span>{earnedBadgesCount} lencana</span>
          <span aria-hidden="true">·</span>
          <span className="font-medium text-[#0284C7]">{currentLevel.title}</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div
        className="w-full h-2.5 bg-[#E6F2F6] rounded-full overflow-hidden mb-4"
        role="progressbar"
        aria-valuenow={progressPercent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Progres penyelesaian misi"
      >
        <div
          className="h-full bg-[#0284C7] transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Stepper buttons */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {APP_CONFIG.missions.map((mission) => {
          const isCurrent = currentStep === mission.id;
          const isCompleted = mission.id < unlockedStep;
          const isUnlocked = mission.id <= unlockedStep;

          return (
            <button
              key={mission.id}
              type="button"
              disabled={!isUnlocked}
              onClick={() => isUnlocked && onSelectStep(mission.id)}
              aria-current={isCurrent ? 'step' : undefined}
              title={
                isUnlocked
                  ? `${mission.shortLabel}: ${mission.title}`
                  : `Selesaikan tahap sebelumnya untuk membuka ${mission.title}`
              }
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 min-h-[40px] border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] ${
                isCurrent
                  ? 'bg-[#0284C7] text-white border-[#0284C7] font-semibold'
                  : isCompleted
                    ? 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
                    : isUnlocked
                      ? 'bg-[#F4F9FB] text-[#0F2938] border-[#CBE0E8] hover:bg-[#E6F2F6]'
                      : 'bg-slate-50 text-slate-400 border-slate-200 cursor-not-allowed'
              }`}
            >
              {isCompleted && !isCurrent ? (
                <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
              ) : !isUnlocked ? (
                <Lock className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              ) : null}
              <span>{mission.shortLabel}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
};
