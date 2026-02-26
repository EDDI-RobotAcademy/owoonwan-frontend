'use client';

import Link from 'next/link';
import { Dumbbell } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface PrimaryCtaCardProps {
  title: string;
  description?: string;
  href: string;
  className?: string;
}

export function PrimaryCtaCard({
  title,
  description,
  href,
  className,
}: PrimaryCtaCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        'block p-5 md:p-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)]',
        'bg-gradient-to-br from-[var(--color-bg-card)] to-[var(--color-bg-card-selected)]',
        'hover:border-[var(--color-border-active)] hover:shadow-[0_0_24px_rgba(0,229,255,0.15)] transition-all duration-200',
        className
      )}
    >
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--color-accent-start)] to-[var(--color-accent-end)] flex items-center justify-center shrink-0">
          <Dumbbell className="w-6 h-6 text-white" aria-hidden />
        </div>
        <div>
          <h2 className="text-[var(--color-text-primary)] font-semibold text-base md:text-lg">
            {title}
          </h2>
          {description && (
            <p className="text-[var(--color-text-muted)] text-sm mt-0.5">
              {description}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
