import { useState, useCallback } from 'react';
import type { GoalId } from '../types';

const ONBOARDING_STEP = 2;
const ONBOARDING_TOTAL_STEPS = 4;

export function useGoalSelection() {
  const [selectedGoalId, setSelectedGoalId] = useState<GoalId | null>(null);

  const selectGoal = useCallback((goalId: GoalId | null) => {
    setSelectedGoalId(goalId);
  }, []);

  return {
    selectedGoalId,
    selectGoal,
    step: ONBOARDING_STEP,
    totalSteps: ONBOARDING_TOTAL_STEPS,
    canProceed: selectedGoalId !== null,
  };
}
