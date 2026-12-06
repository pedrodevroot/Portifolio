import type { ReactNode } from 'react'
import { cn } from '@/shared/lib'

/** Largura máxima 1280px com respiro lateral clamp(20px, 4vw, 48px). */
export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('page-x', className)}>{children}</div>
}
