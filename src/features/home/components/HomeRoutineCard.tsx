'use client';

import Link from 'next/link';
import { Clock } from 'lucide-react';
import { ProgressBar } from '@/components';
import { cn } from '@/utils/cn';

export function HomeRoutineCard() {
  const progress = 0;
  const estimatedMinutes = 45;

  return (
    <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4 md:p-5">
      <h2 className="text-white font-bold text-base md:text-lg mb-2">
        오늘의 루틴 · 하체 집중
      </h2>
      <div className="flex items-center gap-2 text-[var(--color-text-muted)] text-sm mb-3">
        <Clock className="w-4 h-4 shrink-0" aria-hidden />
        <span>⏱ 예상 {estimatedMinutes}분</span>
      </div>
      <div className="mb-4">
        <div className="flex justify-end text-[var(--color-text-muted)] text-xs mb-1">
          {progress}%
        </div>
        <ProgressBar
          current={progress}
          total={100}
          showLabel={false}
          barClassName="rounded-full"
        />
      </div>
      <Link
        href="/workout"
        className={cn(
          'w-full flex items-center justify-center gap-2 py-3.5 md:py-4 min-h-[var(--touch-min)] rounded-[var(--radius-button)] font-semibold text-white text-sm md:text-base',
          'bg-gradient-to-r from-[var(--color-accent-start)] to-[var(--color-accent-end)] shadow-lg hover:opacity-95 transition-opacity'
        )}
      >
        운동 시작하기 →
      </Link>
    </div>
  );
}
