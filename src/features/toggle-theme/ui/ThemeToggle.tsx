import { Moon, Sun } from 'lucide-react'
import { cn } from '@/shared/lib'
import { useTheme } from '../model/theme-context'

/** Botão redondo de vidro (38px) que alterna claro/escuro. */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggle } = useTheme()
  const dark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? 'Ativar tema claro' : 'Ativar tema escuro'}
      className={cn(
        'glass grid size-[38px] place-items-center rounded-pill text-text-2 transition-colors hover:text-text',
        className,
      )}
    >
      {dark ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  )
}
