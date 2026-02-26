import { cn } from '@/utils/cn';
import type { HomeUserSummary } from '../types';

export interface HomeHeaderProps {
  userSummary?: HomeUserSummary | null;
  className?: string;
}

export function HomeHeader({ userSummary, className }: HomeHeaderProps) {
  const greeting = userSummary
    ? `${userSummary.displayName}님, 안녕하세요`
    : '안녕하세요';

  return (
    <header className={cn('', className)}>
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-[var(--color-text-primary)] text-xl md:text-2xl font-bold">
            {greeting}
          </h1>
          {userSummary?.levelLabel && (
            <p className="text-[var(--color-text-muted)] text-sm mt-0.5">
              {userSummary.levelLabel}
            </p>
          )}
        </div>
      </div>
    </header>
  );
}
