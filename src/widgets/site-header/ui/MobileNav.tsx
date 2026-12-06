import { useEffect } from 'react'
import { NAV_LINKS } from '@/shared/config'
import { cn } from '@/shared/lib'

const LINKS = [...NAV_LINKS, { id: 'contato', label: 'Contato' }] as const

type MobileNavProps = {
  active: string | null
  onClose: () => void
}

/** Painel do menu abaixo de 900px (.nav-sheet, entra com panel-in). Fecha com ESC ou ao escolher um link. */
export function MobileNav({ active, onClose }: MobileNavProps) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  return (
    <nav id="menu-mobile" aria-label="Menu" className="nav-sheet min-[900px]:hidden">
      <ul className="flex flex-col">
        {LINKS.map((link) => (
          <li key={link.id}>
            <a
              href={`#${link.id}`}
              onClick={onClose}
              aria-current={active === link.id ? 'location' : undefined}
              className={cn(
                'block rounded-2xl px-4 py-3 text-[15px] font-medium text-text-2 transition-colors hover:bg-fill hover:text-text',
                active === link.id && 'bg-fill text-text',
              )}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
