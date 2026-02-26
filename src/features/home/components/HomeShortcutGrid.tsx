'use client';

import Link from 'next/link';
import { RefreshCw, MessageCircle, BarChart3, Settings } from 'lucide-react';
import { cn } from '@/utils/cn';

const ITEMS = [
  { href: '/workout', icon: RefreshCw, label: '대체 운동 찾기' },
  { href: '/consultation', icon: MessageCircle, label: '실시간 상담' },
  { href: '/report', icon: BarChart3, label: '내 리포트' },
  { href: '/profile', icon: Settings, label: '루틴 변경' },
] as const;

/** 문서: Quick action grid 2×2 — 대체 운동 찾기 / 실시간 상담 / 내 리포트 / 루틴 만들기 */
export function HomeShortcutGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 md:gap-4">
      {ITEMS.map(({ href, icon: Icon, label }) => (
        <Link
          key={href}
          href={href}
          className={cn(
            'flex flex-col items-center justify-center gap-2 py-4 md:py-5 min-h-[var(--touch-min)] rounded-[var(--radius-card)]',
            'border border-[var(--color-border)] bg-[var(--color-bg-card)]',
            'hover:border-[var(--color-border-active)] transition-colors'
          )}
        >
          <Icon className="w-6 h-6 text-[var(--color-text-muted)] shrink-0" aria-hidden />
          <span className="text-white text-sm md:text-base font-medium">{label}</span>
        </Link>
      ))}
    </div>
  );
}
