import React from 'react'
import { cn } from '../../lib/utils'

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'hover' | 'glass'
    padding?: 'none' | 'sm' | 'md' | 'lg'
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
    ({ className, variant = 'default', padding = 'md', children, ...props }, ref) => {
        const variants = {
            default: 'bg-dark-900/50 backdrop-blur-xl border border-dark-800 shadow-card',
            hover: 'bg-dark-900/50 backdrop-blur-xl border border-dark-800 shadow-card hover:border-primary-500/30 hover:shadow-glow hover:-translate-y-1 transition-all duration-300',
            glass: 'bg-dark-900/30 backdrop-blur-xl border border-dark-800/50',
        }

        const paddings = {
            none: '',
            sm: 'p-4',
            md: 'p-6',
            lg: 'p-8',
        }

        return (
            <div
                ref={ref}
                className={cn(
                    'rounded-2xl',
                    variants[variant],
                    paddings[padding],
                    className
                )}
                {...props}
            >
                {children}
            </div>
        )
    }
)

Card.displayName = 'Card'

export const CardHeader: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
    className,
    children,
    ...props
}) => (
    <div className={cn('mb-4', className)} {...props}>
        {children}
    </div>
)

export const CardTitle: React.FC<React.HTMLAttributes<HTMLHeadingElement>> = ({
    className,
    children,
    ...props
}) => (
    <h3 className={cn('text-lg font-semibold text-dark-50', className)} {...props}>
        {children}
    </h3>
)

export const CardDescription: React.FC<React.HTMLAttributes<HTMLParagraphElement>> = ({
    className,
    children,
    ...props
}) => (
    <p className={cn('text-sm text-dark-400 mt-1', className)} {...props}>
        {children}
    </p>
)

export const CardContent: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
    className,
    children,
    ...props
}) => (
    <div className={cn('', className)} {...props}>
        {children}
    </div>
)

export const CardFooter: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
    className,
    children,
    ...props
}) => (
    <div className={cn('mt-4 pt-4 border-t border-dark-800', className)} {...props}>
        {children}
    </div>
)
