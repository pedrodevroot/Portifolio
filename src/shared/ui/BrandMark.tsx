import { cn } from '@/shared/lib'

/**
 * Marca do portfólio: "P" + cursor de terminal que, com a haste, forma o "L" (mesmo desenho de public/favicon.svg).
 * Decorativa: fica dentro de um link com texto ou aria-label. Cores e piscar: .brand-mark* em index.css.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={cn('size-8 shrink-0', className)}>
      <rect className="brand-mark-tile" x="1" y="1" width="62" height="62" rx="13" />
      <path
        className="brand-mark-ink"
        fillRule="evenodd"
        d="M19 11 H34 A10 10 0 0 1 34 31 H25 V45 H19 Z M25 17 V25 H34 A4 4 0 0 0 34 17 Z"
      />
      <rect className="brand-mark-cursor" x="19" y="45" width="25" height="6" />
    </svg>
  )
}
