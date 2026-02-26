'use client';

import { Zap, Frown, Check, RefreshCw } from 'lucide-react';
import { cn } from '@/utils/cn';
import type { ConditionResult } from './ConditionCheckModal';

export interface HomeConditionCardProps {
  /** 완료 시 결과: null = 미완료(모달 열림 또는 카드에서 열기), 'perfect' | 'survey' = 완료 */
  conditionResult: ConditionResult | null;
  /** 미완료 시 모달 열기 (카드 버튼 클릭) */
  onOpenModal: () => void;
  /** 완료 후 "다시 확인하기" 클릭 시 세션 초기화 후 모달 열기 */
  onReset: () => void;
}

export function HomeConditionCard({
  conditionResult,
  onOpenModal,
  onReset,
}: HomeConditionCardProps) {
  if (conditionResult === 'perfect') {
    return (
      <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4 md:p-5">
        <div className="flex items-center gap-2 mb-3">
          <span className="w-8 h-8 rounded-full bg-[var(--color-accent-start)]/20 flex items-center justify-center">
            <Check className="w-4 h-4 text-[var(--color-accent-start)]" aria-hidden />
          </span>
          <h2 className="text-white font-semibold text-base md:text-lg">
            오늘 컨디션 확인 완료
          </h2>
        </div>
        <p className="text-[var(--color-text-muted)] text-sm mb-3">
          👍 완벽해요 · 바로 운동 시작하실 수 있어요
        </p>
        <button
          type="button"
          onClick={onReset}
          className="text-[var(--color-accent-start)] text-sm font-medium hover:underline flex items-center gap-1.5"
        >
          <RefreshCw className="w-3.5 h-3.5" aria-hidden />
          다시 확인하기
        </button>
      </div>
    );
  }

  if (conditionResult === 'survey') {
    return (
      <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4 md:p-5">
        <div className="flex items-center gap-2 mb-3">
          <span className="w-8 h-8 rounded-full bg-[var(--color-accent-end)]/20 flex items-center justify-center">
            <Check className="w-4 h-4 text-[var(--color-accent-end)]" aria-hidden />
          </span>
          <h2 className="text-white font-semibold text-base md:text-lg">
            오늘 컨디션 확인 완료
          </h2>
        </div>
        <p className="text-[var(--color-text-muted)] text-sm mb-3">
          맞춤 루틴이 적용되었어요. 안전하게 운동해 보세요.
        </p>
        <button
          type="button"
          onClick={onReset}
          className="text-[var(--color-accent-start)] text-sm font-medium hover:underline flex items-center gap-1.5"
        >
          <RefreshCw className="w-3.5 h-3.5" aria-hidden />
          다시 확인하기
        </button>
      </div>
    );
  }

  /* 미완료: 카드에서 1-Tap 모달 열기 버튼 */
  return (
    <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4 md:p-5">
      <h2 className="text-white font-semibold mb-3 md:mb-4 text-base md:text-lg">
        오늘 운동 전, 컨디션 먼저 확인해요!
      </h2>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={onOpenModal}
          className={cn(
            'flex-1 flex items-center justify-center gap-2 py-3.5 md:py-4 min-h-[var(--touch-min)] rounded-[var(--radius-button)] font-medium text-sm md:text-base transition-all',
            'bg-gradient-to-r from-[var(--color-accent-start)] to-[var(--color-accent-end)] text-white shadow-lg hover:opacity-95'
          )}
        >
          <Zap className="w-4 h-4 shrink-0" aria-hidden />
          👍 완벽해요
        </button>
        <button
          type="button"
          onClick={onOpenModal}
          className={cn(
            'flex-1 flex items-center justify-center gap-2 py-3.5 md:py-4 min-h-[var(--touch-min)] rounded-[var(--radius-button)] font-medium text-sm md:text-base transition-all',
            'border border-[var(--color-border)] bg-[var(--color-bg-card)] text-[var(--color-text-muted)] hover:border-[var(--color-text-muted)]'
          )}
        >
          <Frown className="w-4 h-4 shrink-0" aria-hidden />
          🤕 불편한 곳이 있어요
        </button>
      </div>
      <p className="text-[var(--color-text-muted)] text-xs mt-3">
        클릭 시 컨디션 확인 모달이 열려요
      </p>
    </div>
  );
}
