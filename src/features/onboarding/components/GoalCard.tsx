import { Check } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface GoalCardProps {
  emoji: string;
  label: string;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
}

export function GoalCard({ emoji, label, selected = false, onClick, className }: GoalCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'relative p-4 md:p-5 rounded-2xl border transition-all duration-200 text-left',
        selected
          ? 'border-[var(--color-border-active)] bg-[var(--color-bg-card-selected)] shadow-[0_0_20px_rgba(0,229,255,0.3)]'
          : 'border-[var(--color-border)] bg-[var(--color-bg-card)] hover:border-[var(--color-text-muted)]',
        className
      )}
    >
      <div className="text-3xl md:text-4xl mb-2" aria-hidden>
        {emoji}
      </div>
      <div className="text-[var(--color-text-primary)] text-sm md:text-base font-medium">{label}</div>
      {selected && (
        <div
          className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[var(--color-border-active)] flex items-center justify-center"
          aria-hidden
        >
          <Check className="w-3 h-3 text-[var(--color-bg-base)]" />
        </div>
      )}
    </button>
  );
}
