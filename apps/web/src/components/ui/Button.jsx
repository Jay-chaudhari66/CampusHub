import { forwardRef } from 'react'
import { Loader2 } from 'lucide-react'
import { cn } from '../../utils/cn'

const Button = forwardRef(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      children,
      disabled,
      type = 'button',
      ...props
    },
    ref
  ) => {
    const variants = {
      primary:
        'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20 hover:-translate-y-0.5 hover:bg-indigo-400 hover:shadow-xl hover:shadow-indigo-500/25',

      secondary:
        'border border-white/10 bg-white/5 text-white backdrop-blur-xl hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/10',

      ghost:
        'bg-transparent text-zinc-400 hover:bg-white/5 hover:text-white',

      danger:
        'bg-red-500 text-white shadow-lg shadow-red-500/20 hover:-translate-y-0.5 hover:bg-red-400 hover:shadow-xl hover:shadow-red-500/20',

      outline:
        'border border-indigo-500/40 bg-indigo-500/5 text-indigo-300 hover:-translate-y-0.5 hover:border-indigo-400/60 hover:bg-indigo-500/10',
    }

    const sizes = {
      sm: 'h-8 px-3 text-xs',
      md: 'h-10 px-4 text-sm',
      lg: 'h-12 px-8 text-base',
    }

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || isLoading}
        className={cn(
          'inline-flex items-center justify-center rounded-xl font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:pointer-events-none disabled:opacity-50',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {isLoading && (
          <Loader2 className="mr-2 size-4 animate-spin" />
        )}

        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

export default Button