export type GoalId =
  | 'weight_loss'
  | 'strength'
  | 'posture'
  | 'pain_relief'
  | 'stamina'
  | 'body_profile';

export interface OnboardingGoal {
  id: GoalId;
  emoji: string;
  label: string;
}

export interface OnboardingGoalSelection {
  goalId: GoalId | null;
  step: number;
  totalSteps: number;
}
