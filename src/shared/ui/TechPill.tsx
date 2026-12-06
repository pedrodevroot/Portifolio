import type { Tech } from '@/shared/config'
import { cn, cssVars } from '@/shared/lib'
import { TechIcon } from './TechIcon'

type TechPillProps = {
  tech: Tech
  size?: 'sm' | 'md'
  /** Mostra o ponto verde "usado na Autaza". */
  showAutaza?: boolean
  /** Versão para fundo verde (card de destaque). */
  onAccent?: boolean
  className?: string
}

/** Pílula ícone + nome (os "provider pills" da OpenBot). No hover o ícone ganha a cor da marca. */
export function TechPill({ tech, size = 'md', showAutaza = false, onAccent = false, className }: TechPillProps) {
  const autaza = showAutaza && tech.autaza
  const brand: Record<`--${string}`, string> = {}
  if (tech.brandLight) brand['--brand-light'] = tech.brandLight
  if (tech.brandDark) brand['--brand-dark'] = tech.brandDark
  return (
    <span
      className={cn('tech-pill', size === 'sm' && 'tech-pill--sm', onAccent && 'tech-pill--on-accent', className)}
      style={cssVars(brand)}
      data-autaza={autaza ? '' : undefined}
      title={autaza ? `${tech.label} — usado na Autaza` : undefined}
    >
      <TechIcon tech={tech} />
      {tech.label}
      {autaza && <span className="sr-only"> (usado na Autaza)</span>}
    </span>
  )
}
