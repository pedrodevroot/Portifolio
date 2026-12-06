import type { ReactNode } from 'react'
import { cn, cssVars } from '@/shared/lib'
import { WordReveal } from './WordReveal'

type SectionHeadingProps = {
  eyebrow?: string
  title: string
  lead?: ReactNode
  align?: 'center' | 'left'
  /** Revela o título palavra por palavra (efeito "Seus agentes trabalham juntos." da OpenBot). */
  words?: boolean
  /** id do <h2>, para usar em <Section labelledBy>. */
  id?: string
  titleClassName?: string
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'center',
  words = false,
  id,
  titleClassName,
}: SectionHeadingProps) {
  const centered = align === 'center'
  return (
    <header className={cn('max-w-[720px]', centered && 'mx-auto text-center', !words && 'reveal-heading')}>
      {eyebrow && (
        <p className={cn('type-eyebrow mb-4 text-muted', words && 'reveal')} style={words ? cssVars({ '--i': 0 }) : undefined}>
          {eyebrow}
        </p>
      )}
      <h2 id={id} className={cn('type-display', titleClassName)}>
        {words ? <WordReveal text={title} /> : title}
      </h2>
      {lead && (
        <p
          className={cn('type-lead mt-[22px] max-w-[620px]', centered && 'mx-auto', words && 'reveal')}
          style={words ? cssVars({ '--i': 3 }) : undefined}
        >
          {lead}
        </p>
      )}
    </header>
  )
}
