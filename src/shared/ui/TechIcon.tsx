import type { Tech } from '@/shared/config'

/** Ícone da tecnologia: path do simple-icons ou componente lucide. Herda a cor (currentColor). */
export function TechIcon({ tech, size = 18, className }: { tech: Tech; size?: number; className?: string }) {
  if (tech.icon.kind === 'simple') {
    return (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
        className={className}
      >
        <path d={tech.icon.icon.path} />
      </svg>
    )
  }
  const Icon = tech.icon.icon
  return <Icon size={size} strokeWidth={1.75} aria-hidden="true" className={className} />
}
