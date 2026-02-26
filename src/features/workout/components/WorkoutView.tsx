'use client';

import { useState } from 'react';
import Link from 'next/link';
import { RefreshCw, MessageCircle, Check } from 'lucide-react';
import { AppLayout } from '@/components';
import { ProgressBar } from '@/components';
import { cn } from '@/utils/cn';

const EXERCISE = {
  name: '랫 풀 다운',
  tags: ['광배근', '이두근'],
  setsTotal: 3,
  setsDone: 0,
  reps: 12,
  weight: 60,
};
const ROUTINE_PROGRESS = { current: 3, total: 7 };

export function WorkoutView() {
  const [reps, setReps] = useState(EXERCISE.reps);
  const [weight, setWeight] = useState(EXERCISE.weight);
  const [currentSet, setCurrentSet] = useState(1);

  const routinePercent =
    ROUTINE_PROGRESS.total > 0
      ? Math.round((ROUTINE_PROGRESS.current / ROUTINE_PROGRESS.total) * 100)
      : 0;

  return (
    <AppLayout>
      <div className="p-4 md:p-6 lg:p-8 max-w-[var(--container-tablet)] mx-auto">
        <header className="flex items-center justify-between mb-5 md:mb-6">
          <h1 className="text-white text-xl md:text-2xl font-bold">운동 진행 중</h1>
          <span className="text-[var(--color-text-muted)] text-sm">
            {ROUTINE_PROGRESS.current}/{ROUTINE_PROGRESS.total} 운동 완료
          </span>
        </header>

        <div className="text-center mb-6">
          <h2 className="text-white text-xl md:text-2xl font-bold mb-2">
            {EXERCISE.name}
          </h2>
          <div className="flex justify-center gap-2 flex-wrap">
            {EXERCISE.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full bg-[var(--color-bg-card)] border border-[var(--color-border)] text-white text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-card)] aspect-video flex flex-col items-center justify-center gap-2 mb-5 md:mb-6">
          <span className="text-6xl" aria-hidden>🏋️</span>
          <p className="text-[var(--color-text-muted)] text-sm">
            운동 애니메이션
          </p>
        </div>

        <p className="text-[var(--color-text-muted)] text-sm text-center mb-2">
          {EXERCISE.setsTotal} 세트 중 {currentSet}세트
        </p>
        <div className="flex justify-center gap-2 mb-6">
          {Array.from({ length: EXERCISE.setsTotal }).map((_, i) => (
            <span
              key={i}
              className={cn(
                'w-2.5 h-2.5 rounded-full',
                i + 1 === currentSet
                  ? 'bg-[var(--color-accent-start)]'
                  : 'bg-[var(--color-border)]'
              )}
              aria-hidden
            />
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 md:gap-4 mb-5 md:mb-6">
          <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4 md:p-5">
            <p className="text-[var(--color-text-muted)] text-sm mb-2">
              횟수
            </p>
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                className="w-10 h-10 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-screen)] text-white flex items-center justify-center hover:bg-[var(--color-bg-card)] transition-colors"
                onClick={() => setReps((r) => Math.max(0, r - 1))}
                aria-label="횟수 감소"
              >
                −
              </button>
              <span className="text-white text-2xl font-bold">{reps}회</span>
              <button
                type="button"
                className="w-10 h-10 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-screen)] text-white flex items-center justify-center hover:bg-[var(--color-bg-card)] transition-colors"
                onClick={() => setReps((r) => r + 1)}
                aria-label="횟수 증가"
              >
                +
              </button>
            </div>
          </div>
          <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4 md:p-5">
            <p className="text-[var(--color-text-muted)] text-sm mb-2">무게</p>
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                className="w-10 h-10 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-screen)] text-white flex items-center justify-center hover:bg-[var(--color-bg-card)] transition-colors"
                onClick={() => setWeight((w) => Math.max(0, w - 5))}
                aria-label="무게 감소"
              >
                −
              </button>
              <span className="text-white text-2xl font-bold">{weight}kg</span>
              <button
                type="button"
                className="w-10 h-10 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-screen)] text-white flex items-center justify-center hover:bg-[var(--color-bg-card)] transition-colors"
                onClick={() => setWeight((w) => w + 5)}
                aria-label="무게 증가"
              >
                +
              </button>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="w-full flex items-center justify-center gap-2 py-4 min-h-[var(--touch-min)] rounded-[var(--radius-button)] font-semibold text-white bg-gradient-to-r from-[var(--color-accent-start)] to-[var(--color-accent-end)] shadow-lg hover:opacity-95 transition-opacity mb-4"
        >
          <Check className="w-5 h-5" aria-hidden />
          세트 완료
        </button>

        <div className="flex gap-3 mb-6 md:mb-8">
          <Link
            href="/workout"
            className="flex-1 flex items-center justify-center gap-2 py-3 min-h-[var(--touch-min)] rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-bg-card)] text-[var(--color-text-primary)] text-sm font-medium hover:border-[var(--color-text-muted)] transition-colors"
          >
            <RefreshCw className="w-4 h-4 shrink-0" aria-hidden />
            대체 운동 찾기
          </Link>
          <Link
            href="/consultation"
            className="flex-1 flex items-center justify-center gap-2 py-3 min-h-[var(--touch-min)] rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-bg-card)] text-[var(--color-text-primary)] text-sm font-medium hover:border-[var(--color-text-muted)] transition-colors"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden />
            문제가 생겼어요
          </Link>
        </div>

        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-[var(--color-text-muted)]">
              루틴 진행률
            </span>
            <span className="text-white font-medium">{routinePercent}%</span>
          </div>
          <ProgressBar
            current={ROUTINE_PROGRESS.current}
            total={ROUTINE_PROGRESS.total}
            showLabel={false}
          />
        </div>
      </div>
    </AppLayout>
  );
}
