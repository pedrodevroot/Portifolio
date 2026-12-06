import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/shared/lib'

type Variant = 'primary' | 'glass' | 'ghost'
type Size = 'sm' | 'md' | 'lg'
type StyleProps = { variant?: Variant; size?: Size; className?: string; children: ReactNode }

/* Botões pílula da OpenBot: sm 38px/13px · md 42px/14px · lg 48px/15px. Clique: scale(.97). */
const BASE =
  'inline-flex shrink-0 select-none items-center justify-center whitespace-nowrap rounded-pill font-medium ' +
  'transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97] ' +
  'disabled:pointer-events-none disabled:opacity-50 [&_svg]:shrink-0'

const SIZES: Record<Size, string> = {
  sm: 'h-[38px] gap-[7px] px-[17px] text-[13px]',
  md: 'h-[42px] gap-2 px-5 text-sm',
  lg: 'h-12 gap-[9px] px-6 text-[15px]',
}

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-accent text-on-accent hover:bg-accent-strong',
  glass: 'glass text-text hover:border-accent/50',
  ghost: 'border border-border text-text-2 hover:border-accent/50 hover:text-text',
}

const classes = (variant: Variant, size: Size, className?: string) =>
  cn(BASE, SIZES[size], VARIANTS[variant], className)

export function ButtonLink({
  variant = 'primary',
  size = 'lg',
  className,
  children,
  ...rest
}: StyleProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={classes(variant, size, className)} {...rest}>
      {children}
    </a>
  )
}

export function Button({
  variant = 'primary',
  size = 'lg',
  className,
  children,
  type = 'button',
  ...rest
}: StyleProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={classes(variant, size, className)} {...rest}>
      {children}
    </button>
  )
}
