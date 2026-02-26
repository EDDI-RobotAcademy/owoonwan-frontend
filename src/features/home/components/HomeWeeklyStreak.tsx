'use client';

import { Check } from 'lucide-react';
import { cn } from '@/utils/cn';

const DAYS = [
  { label: '월요일', done: true },
  { label: '화요일', done: true },
  { label: '수요일', done: false, value: '3' },
  { label: '목요일', done: true },
  { label: '금요일', done: true },
  { label: '토요일', done: true },
  { label: '일요일', done: false, value: '7' },
];

export function HomeWeeklyStreak() {
  return (
    <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4 md:p-5">
      <h3 className="text-white font-semibold mb-3 md:mb-4">주간 스트릭</h3>
      <ul className="space-y-3">
        {DAYS.map(({ label, done, value }) => (
          <li
            key={label}
            className="flex items-center justify-between text-sm"
          >
            <span className="text-[var(--color-text-muted)]">{label}</span>
            {done ? (
              <span className="w-6 h-6 rounded bg-[var(--color-border-active)]/20 flex items-center justify-center">
                <Check className="w-3.5 h-3.5 text-[var(--color-border-active)]" aria-hidden />
              </span>
            ) : (
              <span className="w-6 h-6 rounded bg-[var(--color-bg-screen)] flex items-center justify-center text-white text-xs font-medium">
                {value ?? '-'}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
