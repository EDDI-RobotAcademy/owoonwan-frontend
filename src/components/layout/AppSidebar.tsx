'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Dumbbell,
  BarChart3,
  MessageCircle,
  User,
  Flame,
  LogOut,
} from 'lucide-react';
import { cn } from '@/utils/cn';

const NAV_ITEMS = [
  { href: '/', label: '홈', icon: Home },
  { href: '/workout', label: '루틴', icon: Dumbbell },
  { href: '/report', label: '리포트', icon: BarChart3 },
  { href: '/consultation', label: '상담', icon: MessageCircle },
  { href: '/profile', label: '마이페이지', icon: User },
] as const;

const USER = {
  name: '박지수',
  initial: '박',
  status: '헬린이 탈출 중',
  streakDays: 12,
};

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-[var(--sidebar-width)] min-w-[var(--sidebar-width)] flex flex-col bg-[#12121F] border-r border-[var(--color-border)] min-h-screen shrink-0">
      {/* Logo — 문서: App wordmark "오운완" */}
      <div className="p-4 md:p-5 border-b border-[var(--color-border)]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 min-w-[var(--touch-min)] min-h-[var(--touch-min)] rounded-xl bg-gradient-to-br from-[var(--color-accent-start)] to-[var(--color-accent-end)] flex items-center justify-center">
            <Dumbbell className="w-6 h-6 text-white" aria-hidden />
          </div>
          <div className="min-w-0">
            <p className="text-white text-lg md:text-xl font-bold truncate">오운완</p>
            <p className="text-[var(--color-text-muted)] text-xs">
              피트니스 파트너
            </p>
          </div>
        </div>
      </div>

      {/* User card */}
      <div className="p-4 md:p-5 border-b border-[var(--color-border)]">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--color-accent-start)] to-[var(--color-accent-end)] flex items-center justify-center text-white font-bold text-lg">
            {USER.initial}
          </div>
          <div>
            <p className="text-white font-semibold">{USER.name}님</p>
            <p className="text-[var(--color-text-muted)] text-xs">
              🌱 {USER.status}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-[var(--color-bg-card)] px-3 py-2 rounded-lg">
          <Flame className="w-4 h-4 text-orange-500 shrink-0" aria-hidden />
          <span className="text-white text-sm font-semibold">
            {USER.streakDays}일 연속 스트릭
          </span>
        </div>
      </div>

      {/* Nav — 터치 최소 44px */}
      <nav className="flex-1 p-3 md:p-4">
        <ul className="space-y-1">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const isActive =
              href === '/'
                ? pathname === '/'
                : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={cn(
                    'w-full flex items-center gap-3 px-4 py-3 min-h-[var(--touch-min)] rounded-xl transition-all',
                    isActive
                      ? 'bg-gradient-to-r from-[var(--color-accent-start)] to-[var(--color-accent-end)] text-white shadow-lg'
                      : 'text-[var(--color-text-muted)] hover:bg-[var(--color-bg-card)] hover:text-white'
                  )}
                >
                  <Icon className="w-5 h-5 shrink-0" aria-hidden />
                  <span className="font-medium">{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Logout */}
      <div className="p-4 md:p-5 border-t border-[var(--color-border)]">
        <button
          type="button"
          className="min-h-[var(--touch-min)] min-w-[var(--touch-min)] text-[var(--color-text-muted)] text-sm hover:text-white transition-colors flex items-center gap-2 -m-2 p-2 rounded-lg"
        >
          <LogOut className="w-4 h-4" aria-hidden />
          로그아웃
        </button>
      </div>
    </aside>
  );
}
