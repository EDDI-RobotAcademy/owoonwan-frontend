'use client';

import { AppSidebar } from './AppSidebar';
import { cn } from '@/utils/cn';

export interface AppLayoutProps {
  children: React.ReactNode;
  /** 메인 영역 추가 클래스 (예: 3열일 때 오른쪽 패널 없음) */
  className?: string;
}

/**
 * 태블릿 최적화 공통 레이아웃: 좌측 사이드바 + 메인 영역.
 * 문서(owoonwan_doc) 기반 디자인, 768px~1024px 기준.
 */
export function AppLayout({ children, className }: AppLayoutProps) {
  return (
    <div className="flex min-h-screen bg-[var(--color-bg-base)] max-w-[var(--container-max)] mx-auto">
      <AppSidebar />
      <main
        className={cn(
          'flex-1 overflow-y-auto min-w-0',
          className
        )}
      >
        {children}
      </main>
    </div>
  );
}
