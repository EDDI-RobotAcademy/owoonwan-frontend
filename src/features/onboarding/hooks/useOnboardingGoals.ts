import { useMemo } from 'react';
import type { OnboardingGoal } from '../types';

const GOALS: OnboardingGoal[] = [
  { id: 'weight_loss', emoji: '🔥', label: '체중 감량' },
  { id: 'strength', emoji: '💪', label: '근력 증가' },
  { id: 'posture', emoji: '🧘', label: '자세 교정' },
  { id: 'pain_relief', emoji: '🩺', label: '허리/무릎 통증 완화' },
  { id: 'stamina', emoji: '🏃', label: '체력 향상' },
  { id: 'body_profile', emoji: '✨', label: '바디 프로필' },
];

export function useOnboardingGoals(): OnboardingGoal[] {
  return useMemo(() => GOALS, []);
}
