import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'ghost' | 'subtle';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  asChild?: boolean;
  children: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'default', size = 'default', asChild = false, children, ...props }, ref) => {
    const baseStyles =
      'inline-flex items-center justify-center rounded-lg font-medium transition-all duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-40 select-none';

    const variants = {
      default:
        'bg-primary text-primary-foreground hover:bg-primary/90 active:scale-[0.98] shadow-glow-primary-sm hover:shadow-glow-primary',
      secondary:
        'bg-secondary text-secondary-foreground hover:bg-secondary/80 active:scale-[0.98] border border-border/60',
      outline:
        'border border-border bg-transparent text-foreground hover:bg-secondary hover:border-primary/40 active:scale-[0.98]',
      ghost:
        'bg-transparent text-muted-foreground hover:bg-secondary hover:text-foreground active:scale-[0.98]',
      subtle:
        'bg-primary/10 text-primary border border-primary/25 hover:bg-primary/20 hover:border-primary/40 active:scale-[0.98]',
    };

    const sizes = {
      default: 'h-11 px-6 py-2.5 text-sm',
      sm: 'h-8 rounded-md px-4 text-xs',
      lg: 'h-13 rounded-lg px-9 py-3 text-sm',
      icon: 'h-10 w-10 rounded-lg',
    };

    const Comp = asChild ? Slot : 'button';

    return (
      <Comp
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);

Button.displayName = 'Button';

export { Button };
