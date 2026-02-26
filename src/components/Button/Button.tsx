import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-2xl font-semibold text-base transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-active)]',
  {
    variants: {
      variant: {
        primary:
          'bg-gradient-to-r from-[var(--color-accent-start)] to-[var(--color-accent-end)] text-white shadow-lg hover:opacity-95',
        secondary:
          'border-2 border-[var(--color-border)] bg-[var(--color-bg-card)] text-[var(--color-text-primary)] hover:border-[var(--color-text-muted)]',
        disabled:
          'bg-[var(--color-border)] text-[var(--color-text-muted)] cursor-not-allowed',
      },
      size: {
        default: 'w-full py-4 px-4 md:py-5 md:px-6',
        sm: 'py-2 px-4 text-sm',
        lg: 'py-5 px-6 text-lg md:py-6 md:px-8',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
);
Button.displayName = 'Button';

export { Button, buttonVariants };
