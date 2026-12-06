import type { ReactNode } from 'react'
import { cn } from '@/shared/lib'

/** Faixa infinita (36s, linear, fade nas bordas, pausa no hover). O conteúdo é duplicado para o loop. */
export function Marquee({
  children,
  reverse = false,
  className,
}: {
  children: ReactNode
  reverse?: boolean
  className?: string
}) {
  return (
    <div className={cn('marquee', className)}>
      <div className="marquee-track" data-reverse={reverse ? '' : undefined}>
        <div className="flex shrink-0 gap-3">{children}</div>
        <div className="flex shrink-0 gap-3" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  )
}
