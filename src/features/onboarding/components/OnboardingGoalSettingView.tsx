'use client';

import { Button, ProgressBar } from '@/components';
import { GoalCard } from './GoalCard';
import { useOnboardingGoals, useGoalSelection } from '../hooks';
import type { GoalId } from '../types';

export interface OnboardingGoalSettingViewProps {
  onNext: () => void;
}

export function OnboardingGoalSettingView({ onNext }: OnboardingGoalSettingViewProps) {
  const goals = useOnboardingGoals();
  const { selectedGoalId, selectGoal, step, totalSteps, canProceed } = useGoalSelection();

  const handleSelect = (goalId: GoalId) => {
    selectGoal(selectedGoalId === goalId ? null : goalId);
  };

  const handleNext = () => {
    if (canProceed) onNext();
  };

  return (
    <div className="min-h-[80vh] bg-[var(--color-bg-screen)] px-5 py-6 md:px-8 md:py-8 rounded-[var(--radius-card)] flex flex-col shadow-xl border border-[var(--color-border)]">
      <div className="mb-5 md:mb-6">
        <ProgressBar current={step} total={totalSteps} />
      </div>

      <div className="mb-5 md:mb-6">
        <h1 className="text-[var(--color-text-primary)] text-xl md:text-2xl font-bold mb-2">
          어떤 목표를 위해 운동하시나요?
        </h1>
        <p className="text-[var(--color-text-muted)] text-sm md:text-base">
          목표에 맞는 최적의 루틴을 제공해 드릴게요
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 mb-auto">
        {goals.map((goal) => (
          <GoalCard
            key={goal.id}
            emoji={goal.emoji}
            label={goal.label}
            selected={selectedGoalId === goal.id}
            onClick={() => handleSelect(goal.id)}
          />
        ))}
      </div>

      <Button
        variant={canProceed ? 'primary' : 'disabled'}
        size="default"
        onClick={handleNext}
        disabled={!canProceed}
        className="mt-6 md:mt-8"
      >
        다음 →
      </Button>
    </div>
  );
}
