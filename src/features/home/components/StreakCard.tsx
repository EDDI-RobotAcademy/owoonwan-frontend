import { Flame } from 'lucide-react';
import { cn } from '@/utils/cn';
import type { HomeUserSummary } from '../types';

export interface StreakCardProps {
  streakDays: number;
  className?: string;
}

export function StreakCard({ streakDays, className }: StreakCardProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-2 bg-[var(--color-bg-card)] border border-[var(--color-border)] px-4 py-3 rounded-xl',
        className
      )}
    >
      <Flame className="w-5 h-5 text-orange-500 shrink-0" aria-hidden />
      <span className="text-[var(--color-text-primary)] font-semibold text-sm">
        {streakDays}일 연속 스트릭
      </span>
    </div>
  );
}
