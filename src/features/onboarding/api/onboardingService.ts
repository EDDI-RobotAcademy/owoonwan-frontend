import { apiClient } from '@/api/client';
import type { GoalId } from '../types';

export interface SubmitOnboardingGoalRequest {
  goalId: GoalId;
  step: number;
}

export interface SubmitOnboardingGoalResponse {
  success: boolean;
}

/**
 * 온보딩 목표 선택 결과 제출 (Repository Pattern: 컴포넌트에서 직접 axios 호출하지 않음)
 */
export async function submitOnboardingGoal(
  payload: SubmitOnboardingGoalRequest
): Promise<SubmitOnboardingGoalResponse> {
  const { data } = await apiClient.post<SubmitOnboardingGoalResponse>(
    '/onboarding/goal',
    payload
  );
  return data;
}
