'use client';

import { useState } from 'react';
import { TrendingUp, Flame, Trophy, Dumbbell, Zap } from 'lucide-react';
import { AppLayout } from '@/components';
import { ProgressBar } from '@/components';
import { cn } from '@/utils/cn';

const PERIODS = ['주간', '월간'] as const;
const KPI = [
  { label: '총 운동 시간', value: '4h 30m', change: '지난주 대비 12% 증가' },
  { label: '총 볼륨', value: '12,450kg', change: '지난주 대비 8% 증가' },
  { label: '출석일', value: '5일', status: '연속 스트릭 유지 중' },
];
const WEEKLY_VOLUME = [
  { day: '월', value: 2100 },
  { day: '화', value: 2400 },
  { day: '수', value: 1800 },
  { day: '목', value: 2600 },
  { day: '금', value: 2200 },
  { day: '토', value: 0 },
  { day: '일', value: 1500 },
];
const MAX_VOLUME = Math.max(...WEEKLY_VOLUME.map((d) => d.value));
const IMPROVEMENTS = [
  { name: '스쿼트', from: 60, to: 70, unit: 'kg' },
  { name: '데드리프트', from: 80, to: 90, unit: 'kg' },
  { name: '벤치프레스', from: 50, to: 55, unit: 'kg' },
];
const MILESTONES = [
  { icon: Trophy, text: '3주 연속 달성' },
  { icon: Dumbbell, text: '스쿼트 70kg 돌파' },
  { icon: Zap, text: '이번달 10회 출석' },
];

export function ReportView() {
  const [period, setPeriod] = useState<(typeof PERIODS)[number]>('주간');

  return (
    <AppLayout>
      <div className="p-4 md:p-6 lg:p-8 max-w-[var(--container-tablet)] mx-auto">
        <header className="mb-5 md:mb-6">
          <h1 className="text-white text-xl md:text-2xl font-bold flex items-center gap-2">
            나의 오운완 리포트
            <span className="text-lg" aria-hidden>📊</span>
          </h1>
          <p className="text-[var(--color-text-muted)] mt-1 text-sm md:text-base">
            당신의 성장을 한눈에 확인하세요
          </p>
        </header>

        <div className="flex gap-2 mb-5 md:mb-6">
          {PERIODS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPeriod(p)}
              className={cn(
                'px-4 py-2.5 rounded-xl font-medium text-sm transition-all',
                period === p
                  ? 'bg-gradient-to-r from-[var(--color-accent-start)] to-[var(--color-accent-end)] text-white'
                  : 'border border-[var(--color-border)] bg-[var(--color-bg-card)] text-[var(--color-text-muted)] hover:text-white'
              )}
            >
              {p}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 mb-5 md:mb-6">
          {KPI.map((item) => (
            <div
              key={item.label}
              className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4 md:p-5"
            >
              <p className="text-[var(--color-text-muted)] text-sm">
                {item.label}
              </p>
              <p className="text-white text-xl font-bold mt-1">{item.value}</p>
              {'change' in item && (
                <p className="text-emerald-400 text-xs mt-1 flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" aria-hidden />
                  {item.change}
                </p>
              )}
              {'status' in item && (
                <p className="text-orange-400 text-xs mt-1 flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5" aria-hidden />
                  {item.status}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-5 md:mb-6">
          <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4 md:p-5">
            <h3 className="text-white font-semibold mb-3 md:mb-4">주간 볼륨</h3>
            <div className="flex items-end justify-between gap-2 h-28">
              {WEEKLY_VOLUME.map(({ day, value }) => (
                <div
                  key={day}
                  className="flex-1 flex flex-col items-center gap-1 h-full"
                >
                  <span className="text-white text-xs font-medium">
                    {value ? `${(value / 1000).toFixed(1)}k` : '-'}
                  </span>
                  <div className="w-full flex-1 flex flex-col justify-end min-h-0">
                    <div
                      className="w-full rounded-t bg-gradient-to-t from-[var(--color-accent-end)] to-[var(--color-accent-start)]"
                      style={{
                        height: value
                          ? `${Math.max(8, (value / MAX_VOLUME) * 100)}%`
                          : '4px',
                      }}
                    />
                  </div>
                  <span className="text-[var(--color-text-muted)] text-xs">
                    {day}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4 md:p-5">
            <h3 className="text-white font-semibold mb-3 md:mb-4">3대 운동 향상</h3>
            <ul className="space-y-4">
              {IMPROVEMENTS.map(({ name, from, to, unit }) => {
                const pct = from > 0 ? ((to - from) / from) * 100 : 0;
                return (
                  <li key={name}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-white font-medium">{name}</span>
                      <span className="text-emerald-400">+{pct.toFixed(1)}%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ProgressBar
                        current={to - from}
                        total={to}
                        showLabel={false}
                        barClassName="rounded-full h-2"
                        trackClassName="h-2"
                      />
                      <span className="text-[var(--color-text-muted)] text-xs shrink-0">
                        {from}{unit} → {to}{unit}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 mb-5 md:mb-6">
          {MILESTONES.map(({ icon: Icon, text }) => (
            <div
              key={text}
              className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4 md:p-5 flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-[var(--color-bg-screen)] flex items-center justify-center">
                <Icon className="w-5 h-5 text-[var(--color-accent-start)]" aria-hidden />
              </div>
              <span className="text-white font-medium text-sm">{text}</span>
            </div>
          ))}
        </div>

        <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4 md:p-5">
          <p className="text-white text-sm md:text-base leading-relaxed">
            지난달보다 8% 더 강해졌어요! 계속 이 속도로 가면 다음 달엔 3대
            300 달성할 수 있어요 💪
          </p>
        </div>
      </div>
    </AppLayout>
  );
}
