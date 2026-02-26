'use client';

import { useEffect, useState } from 'react';
import { AppLayout } from '@/components';
import {
  ConditionCheckModal,
  getConditionCheckDone,
  setConditionCheckDone,
  type ConditionResult,
} from './ConditionCheckModal';
import { HomeConditionCard } from './HomeConditionCard';
import { HomeRoutineCard } from './HomeRoutineCard';
import { HomeShortcutGrid } from './HomeShortcutGrid';
import { HomeWeeklyStreak } from './HomeWeeklyStreak';
import { HomeWeeklyStats } from './HomeWeeklyStats';

/**
 * 홈 화면 (문서 Screen 2): 태블릿 2열 — 중앙(인사·컨디션·루틴·숏컷) + 우측(주간 스트릭·이번 주 통계)
 * 로그인 직후 1-Tap 컨디션 모달 강제 → 완벽해요 시 모달 종료, 불편해요 시 문진(더미) 후 종료.
 */
export function HomeView() {
  const [conditionResult, setConditionResult] = useState<ConditionResult | null>(null);
  const [showConditionModal, setShowConditionModal] = useState(false);

  useEffect(() => {
    const done = getConditionCheckDone();
    if (done) {
      setConditionResult(done);
      setShowConditionModal(false);
    } else {
      setShowConditionModal(true);
    }
  }, []);

  const handleCompletePerfect = () => {
    setConditionCheckDone('perfect');
    setConditionResult('perfect');
    setShowConditionModal(false);
  };

  const handleCompleteSurvey = () => {
    setConditionCheckDone('survey');
    setConditionResult('survey');
    setShowConditionModal(false);
  };

  const handleOpenConditionModal = () => {
    setShowConditionModal(true);
  };

  const handleResetCondition = () => {
    if (typeof window !== 'undefined') sessionStorage.removeItem('owoonwan_condition_check');
    setConditionResult(null);
    setShowConditionModal(true);
  };

  return (
    <AppLayout>
      <ConditionCheckModal
        open={showConditionModal}
        onCompletePerfect={handleCompletePerfect}
        onCompleteSurvey={handleCompleteSurvey}
      />
      <div className="flex flex-1 justify-center min-w-0">
        <div className="flex w-full max-w-[var(--container-tablet)]">
          {/* 중앙: 인사 + 컨디션 + 루틴 + 숏컷 */}
          <div className="flex-1 p-5 md:p-6 lg:p-8 max-w-3xl min-w-0">
            <div className="mb-5 md:mb-6">
              <h1 className="text-white text-2xl md:text-3xl font-bold">
                안녕하세요, 지수님 👋
              </h1>
              <p className="text-[var(--color-text-muted)] mt-1 text-sm md:text-base">
                오늘도 목표를 향해 함께 달려봐요
              </p>
            </div>
            <div className="space-y-4 md:space-y-5">
              <HomeConditionCard
                conditionResult={conditionResult}
                onOpenModal={handleOpenConditionModal}
                onReset={handleResetCondition}
              />
              <HomeRoutineCard />
              <HomeShortcutGrid />
            </div>
          </div>

          {/* 우측: 주간 스트릭 + 이번 주 통계 — 태블릿(md)부터 표시 */}
          <div className="w-72 lg:w-80 shrink-0 border-l border-[var(--color-border)] p-4 md:p-5 lg:p-6 space-y-4 md:space-y-5 hidden md:block">
            <HomeWeeklyStreak />
            <HomeWeeklyStats />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
