'use client';

import Link from 'next/link';
import {
  Trophy,
  BarChart3,
  Settings,
  Bell,
  HelpCircle,
  ChevronRight,
  Pencil,
  Flame,
  LogOut,
} from 'lucide-react';
import { AppLayout } from '@/components';
import { cn } from '@/utils/cn';

const CONDITION_DAYS = [
  { day: '월요일', emoji: '👍', done: true },
  { day: '화요일', emoji: '👍', done: true },
  { day: '수요일', emoji: '😮', done: true },
  { day: '목요일', emoji: '👍', done: true },
  { day: '금요일', emoji: '👍', done: true },
  { day: '토요일', emoji: '👍', done: true },
  { day: '일요일', emoji: '-', done: false },
];

const SETTINGS_ITEMS = [
  { href: '/workout', icon: Trophy, label: '운동 내역' },
  { href: '/report', icon: BarChart3, label: '전체 리포트' },
  { href: '/profile', icon: Settings, label: '루틴 설정' },
  { href: '/profile', icon: Bell, label: '알림 설정' },
  { href: '/consultation', icon: HelpCircle, label: '도움말 / 실시간 상담' },
];

export function ProfileView() {
  return (
    <AppLayout>
      <div className="p-4 md:p-6 lg:p-8 max-w-[var(--container-tablet)] mx-auto">
        <header className="mb-5 md:mb-6">
          <h1 className="text-white text-xl md:text-2xl font-bold">마이페이지</h1>
          <p className="text-[var(--color-text-muted)] mt-1 text-sm md:text-base">
            프로필 및 설정 관리
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
          <div className="lg:col-span-2 space-y-4 md:space-y-6">
            <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5 md:p-6 flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[var(--color-accent-start)] to-[var(--color-accent-end)] flex items-center justify-center text-white text-2xl font-bold mb-3">
                박
              </div>
              <h2 className="text-white text-xl font-bold">박지수</h2>
              <span className="inline-flex items-center gap-1 mt-1 px-3 py-1 rounded-full bg-[var(--color-bg-screen)] text-emerald-400 text-sm">
                🌿 헬린이 탈출 중
              </span>
            </div>

            <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5 md:p-6">
              <h3 className="text-white font-semibold mb-3 md:mb-4">활동 요약</h3>
              <ul className="space-y-3">
                <li>
                  <p className="text-[var(--color-text-muted)] text-sm">
                    총 운동 횟수
                  </p>
                  <p className="text-white text-lg font-bold">47회</p>
                </li>
                <li>
                  <p className="text-[var(--color-text-muted)] text-sm">
                    연속 스트릭
                  </p>
                  <p className="text-white text-lg font-bold flex items-center gap-1">
                    <Flame className="w-4 h-4 text-orange-500" aria-hidden />
                    12일
                  </p>
                </li>
                <li>
                  <p className="text-[var(--color-text-muted)] text-sm">
                    총 소비 칼로리
                  </p>
                  <p className="text-white text-lg font-bold">18,420 kcal</p>
                </li>
              </ul>
            </div>

            <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5 md:p-6">
              <div className="flex items-center justify-between mb-3 md:mb-4">
                <h3 className="text-white font-semibold">나의 목표</h3>
                <button
                  type="button"
                  className="text-[var(--color-accent-start)] text-sm flex items-center gap-1 hover:underline"
                >
                  <Pencil className="w-3.5 h-3.5" aria-hidden />
                  수정
                </button>
              </div>
              <dl className="space-y-2 text-sm">
                <div>
                  <dt className="text-[var(--color-text-muted)]">목표</dt>
                  <dd className="text-white font-medium">
                    허리 통증 완화 + 체형 교정
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--color-text-muted)]">운동 수준</dt>
                  <dd className="text-white font-medium">입문자</dd>
                </div>
                <div>
                  <dt className="text-[var(--color-text-muted)]">
                    주 운동 빈도
                  </dt>
                  <dd className="text-white font-medium">3회</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5 md:p-6">
              <h3 className="text-white font-semibold mb-3 md:mb-4">
                최근 컨디션 기록
              </h3>
              <ul className="space-y-2">
                {CONDITION_DAYS.map(({ day, emoji, done }) => (
                  <li
                    key={day}
                    className="flex items-center justify-between py-2 border-b border-[var(--color-border)] last:border-0"
                  >
                    <span className="text-[var(--color-text-muted)] text-sm">
                      {day}
                    </span>
                    <span
                      className={cn(
                        'w-8 h-8 rounded-lg flex items-center justify-center text-sm',
                        done && emoji !== '-'
                          ? 'bg-emerald-500/20'
                          : emoji === '😮'
                            ? 'bg-amber-500/20'
                            : 'bg-[var(--color-bg-screen)]'
                      )}
                    >
                      {emoji}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-4 md:space-y-6">
            <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4">
              <ul className="space-y-0">
                {SETTINGS_ITEMS.map(({ href, icon: Icon, label }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="flex items-center justify-between gap-2 py-3 px-2 min-h-[var(--touch-min)] rounded-lg hover:bg-[var(--color-bg-screen)] transition-colors text-sm"
                    >
                      <span className="flex items-center gap-2 text-white">
                        <Icon className="w-4 h-4 text-[var(--color-text-muted)] shrink-0" aria-hidden />
                        {label}
                      </span>
                      <ChevronRight className="w-4 h-4 text-[var(--color-text-muted)] shrink-0" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              className="w-full flex items-center justify-center gap-2 py-3.5 min-h-[var(--touch-min)] rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-bg-card)] text-white font-medium hover:bg-[var(--color-bg-screen)] transition-colors"
            >
              <LogOut className="w-4 h-4" aria-hidden />
              로그아웃
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
