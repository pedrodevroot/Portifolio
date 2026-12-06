import { useState } from 'react'
import { ArrowRight, Download, Menu, X } from 'lucide-react'
import { ThemeToggle } from '@/features/toggle-theme'
import { profile } from '@/entities/profile'
import { NAV_LINKS, SECTION_IDS } from '@/shared/config'
import { asset, cn, useActiveSection, useScrolled } from '@/shared/lib'
import { BrandMark, ButtonLink } from '@/shared/ui'
import { MobileNav } from './MobileNav'

/**
 * Header da OpenBot: barra transparente no topo que vira uma "ilha" de vidro ao rolar
 * (data-stuck → .site-header::before). Menu central com scroll-spy; abaixo de 900px vira painel.
 */
export function SiteHeader() {
  const scrolled = useScrolled(8)
  const active = useActiveSection(SECTION_IDS)
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header" data-stuck={scrolled || menuOpen ? '' : undefined}>
      <a href="#inicio" aria-label={`${profile.nomeCurto} — início`} className="brand-link flex items-center gap-2.5 justify-self-start">
        <BrandMark />
        <span className="text-[15px] font-semibold tracking-[-0.02em]">{profile.nomeCurto}</span>
      </a>

      <nav aria-label="Seções" className="max-[900px]:hidden">
        <ul className="flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const current = active === link.id
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={current ? 'location' : undefined}
                  className={cn(
                    'inline-flex h-8 items-center rounded-pill px-3 text-[13px] font-medium text-muted transition-colors hover:text-text',
                    current && 'bg-fill text-text',
                  )}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="flex items-center gap-2 justify-self-end">
        <ThemeToggle />
        <ButtonLink href={asset(profile.cv)} download={profile.cvNome} size="sm">
          <Download size={14} />
          CV
        </ButtonLink>
        <ButtonLink href="#contato" variant="glass" size="sm" className="max-[480px]:hidden">
          Contato
          <ArrowRight size={14} />
        </ButtonLink>
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="menu-mobile"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          className="glass grid size-[38px] place-items-center rounded-pill text-text-2 transition-colors hover:text-text min-[900px]:hidden"
        >
          {menuOpen ? <X size={16} /> : <Menu size={16} />}
        </button>
      </div>

      {menuOpen && <MobileNav active={active} onClose={() => setMenuOpen(false)} />}
    </header>
  )
}
