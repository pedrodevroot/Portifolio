import { cn, cssVars } from '@/shared/lib'

const TONES = {
  accent: 'var(--accent)',
  attention: 'var(--attention)',
} as const

/** Ponto pulsando: accent = ativo/atual · attention = em desenvolvimento. */
export function StatusDot({ tone = 'accent', className }: { tone?: keyof typeof TONES; className?: string }) {
  return <span aria-hidden="true" className={cn('status-dot', className)} style={cssVars({ '--dot': TONES[tone] })} />
}
