import type { ReactNode } from 'react'
import { cn, useInView } from '@/shared/lib'

type SectionProps = {
  id: string
  className?: string
  labelledBy?: string
  children: ReactNode
}

/**
 * Seção da one-page. Liga data-reveal="true" quando entra na tela;
 * os filhos com .reveal / .reveal-heading / .word animam a partir disso.
 */
export function Section({ id, className, labelledBy, children }: SectionProps) {
  const { ref, inView } = useInView<HTMLElement>()
  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={labelledBy}
      data-reveal={inView ? 'true' : 'false'}
      className={cn('section-y relative', className)}
    >
      {children}
    </section>
  )
}
