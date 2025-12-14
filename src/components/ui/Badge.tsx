import React from 'react'
import { cn } from '../../lib/utils'

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger'
    size?: 'sm' | 'md'
}

export const Badge: React.FC<BadgeProps> = ({
    className,
    variant = 'default',
    size = 'md',
    children,
    ...props
}) => {
    const variants = {
        default: 'bg-dark-800 text-dark-300',
        primary: 'bg-primary-500/20 text-primary-400',
        success: 'bg-accent-500/20 text-accent-400',
        warning: 'bg-yellow-500/20 text-yellow-400',
        danger: 'bg-red-500/20 text-red-400',
    }

    const sizes = {
        sm: 'px-2 py-0.5 text-xs',
        md: 'px-2.5 py-1 text-sm',
    }

    return (
        <span
            className={cn(
                'inline-flex items-center font-medium rounded-full',
                variants[variant],
                sizes[size],
                className
            )}
            {...props}
        >
            {children}
        </span>
    )
}

interface SpinnerProps {
    size?: 'sm' | 'md' | 'lg'
    className?: string
}

export const Spinner: React.FC<SpinnerProps> = ({ size = 'md', className }) => {
    const sizes = {
        sm: 'h-4 w-4',
        md: 'h-6 w-6',
        lg: 'h-8 w-8',
    }

    return (
        <svg
            className={cn('animate-spin text-primary-500', sizes[size], className)}
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
        >
            <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
            />
            <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
        </svg>
    )
}

interface ProgressProps {
    value: number
    max?: number
    size?: 'sm' | 'md' | 'lg'
    showLabel?: boolean
    className?: string
}

export const Progress: React.FC<ProgressProps> = ({
    value,
    max = 100,
    size = 'md',
    showLabel = false,
    className,
}) => {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100)

    const sizes = {
        sm: 'h-1.5',
        md: 'h-2.5',
        lg: 'h-4',
    }

    return (
        <div className={cn('w-full', className)}>
            <div className={cn('w-full bg-dark-800 rounded-full overflow-hidden', sizes[size])}>
                <div
                    className="h-full bg-gradient-to-r from-primary-600 to-primary-400 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${percentage}%` }}
                />
            </div>
            {showLabel && (
                <p className="text-sm text-dark-400 mt-1.5">{Math.round(percentage)}% complete</p>
            )}
        </div>
    )
}

interface AvatarProps {
    src?: string
    alt?: string
    fallback?: string
    size?: 'sm' | 'md' | 'lg'
    className?: string
}

export const Avatar: React.FC<AvatarProps> = ({
    src,
    alt,
    fallback = '?',
    size = 'md',
    className,
}) => {
    const sizes = {
        sm: 'h-8 w-8 text-sm',
        md: 'h-10 w-10 text-base',
        lg: 'h-12 w-12 text-lg',
    }

    return (
        <div
            className={cn(
                'rounded-full bg-primary-500/20 flex items-center justify-center',
                'font-medium text-primary-400 overflow-hidden',
                sizes[size],
                className
            )}
        >
            {src ? (
                <img src={src} alt={alt} className="h-full w-full object-cover" />
            ) : (
                fallback.charAt(0).toUpperCase()
            )}
        </div>
    )
}

interface DividerProps {
    className?: string
    children?: React.ReactNode
}

export const Divider: React.FC<DividerProps> = ({ className, children }) => {
    if (children) {
        return (
            <div className={cn('flex items-center gap-4', className)}>
                <div className="flex-1 h-px bg-dark-800" />
                <span className="text-sm text-dark-500">{children}</span>
                <div className="flex-1 h-px bg-dark-800" />
            </div>
        )
    }
    return <div className={cn('h-px bg-dark-800', className)} />
}
