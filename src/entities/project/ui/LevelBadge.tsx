import { cn } from '@/shared/lib'
import type { NivelProf } from '../model/types'

/* Rubrica Fatec de proficiência — mesmas cores do portfólio atual (neutro, azul, verde). */
const META: Record<NivelProf, string> = {
  'Ouvi falar': 'border-border bg-surface-2 text-muted',
  'Com ajuda': 'border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-400',
  'Com autonomia': 'border-accent/40 bg-accent/10 text-accent',
  'Posso ensinar': 'border-accent/60 bg-accent/20 font-semibold text-accent-strong',
}

export function LevelBadge({ nivel }: { nivel: NivelProf }) {
  return (
    <span className={cn('rounded-pill border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap', META[nivel])}>
      {nivel}
    </span>
  )
}
