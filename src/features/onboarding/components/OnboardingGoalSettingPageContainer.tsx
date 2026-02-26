'use client';

import { useRouter } from 'next/navigation';
import { OnboardingGoalSettingView } from './OnboardingGoalSettingView';

/**
 * Container: 온보딩 목표 설정 페이지 레이아웃 + 네비게이션 처리
 * PC 웹 최적화: 중앙 정렬, max-width 제한
 */
export function OnboardingGoalSettingPageContainer() {
  const router = useRouter();

  const handleNext = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg-base)] flex items-center justify-center p-4 md:p-8 lg:p-10">
      <div className="w-full max-w-[var(--container-tablet)]">
        <OnboardingGoalSettingView onNext={handleNext} />
      </div>
    </div>
  );
}
