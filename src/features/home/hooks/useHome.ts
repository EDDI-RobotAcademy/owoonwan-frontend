import { useMemo } from 'react';
import type { HomeUserSummary } from '../types';

/** 홈 화면용 데이터 (추후 API 훅으로 교체 가능) */
export function useHome() {
  const userSummary = useMemo<HomeUserSummary | null>(
    () => ({
      displayName: '박지수',
      streakDays: 12,
      levelLabel: '헬린이 탈출 중',
    }),
    []
  );

  return { userSummary };
}
