'use client';

const STATS = [
  { label: '완료한 운동', value: '5회' },
  { label: '총 운동 시간', value: '3시간 45분' },
  { label: '소비 칼로리', value: '2,450 kcal' },
];

export function HomeWeeklyStats() {
  return (
    <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4 md:p-5">
      <h3 className="text-white font-semibold mb-3 md:mb-4">이번 주 통계</h3>
      <ul className="space-y-3 md:space-y-4">
        {STATS.map(({ label, value }) => (
          <li key={label}>
            <p className="text-[var(--color-text-muted)] text-sm">{label}</p>
            <p className="text-white font-bold text-lg mt-0.5">{value}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
