import { cn } from '@/utils/cn';

export interface ProgressBarProps {
  current: number;
  total: number;
  className?: string;
  trackClassName?: string;
  barClassName?: string;
  showLabel?: boolean;
}

export function ProgressBar({
  current,
  total,
  className,
  trackClassName,
  barClassName,
  showLabel = true,
}: ProgressBarProps) {
  const value = total > 0 ? Math.min(current / total, 1) : 0;

  return (
    <div className={cn('', className)}>
      {showLabel && (
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-[var(--color-text-muted)]">
            {current} / {total}
          </span>
        </div>
      )}
      <div
        className={cn(
          'h-1.5 md:h-2 bg-[var(--color-bg-card)] rounded-full overflow-hidden',
          trackClassName
        )}
      >
        <div
          className={cn(
            'h-full rounded-full bg-gradient-to-r from-[var(--color-accent-start)] to-[var(--color-accent-end)] transition-[width] duration-300',
            barClassName
          )}
          style={{ width: `${value * 100}%` }}
        />
      </div>
    </div>
  );
}
