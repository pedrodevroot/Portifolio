import type { CSSProperties, ReactNode } from 'react'
import { cn } from '@/shared/lib'

/** Pílula de vidro com chip mono opcional (o "NOVO · Disponível para…" da OpenBot). */
export function GlassPill({
  chip,
  children,
  className,
  style,
}: {
  chip?: string
  children: ReactNode
  className?: string
  style?: CSSProperties
}) {
  return (
    <p
      className={cn(
        'glass-strong inline-flex items-center gap-2 rounded-pill py-1 pr-3 text-[11px] leading-none font-medium tracking-[0.01em] text-text-2',
        chip ? 'pl-1' : 'pl-3',
        className,
      )}
      style={style}
    >
      {chip && <span className="mono-chip">{chip}</span>}
      {children}
    </p>
  )
}
