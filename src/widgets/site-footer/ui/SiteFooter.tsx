import { profile, SocialLinks } from '@/entities/profile'
import { NAV_LINKS } from '@/shared/config'
import { cssVars, useInView } from '@/shared/lib'
import { BrandMark, StatusDot } from '@/shared/ui'

const ANO = new Date().getFullYear()

/** Rodapé da OpenBot: colunas que aparecem com footer-in (0.9s) + barra final com copyright e status. */
export function SiteFooter() {
  const { ref, inView } = useInView<HTMLElement>(0.1)

  return (
    <footer ref={ref} data-reveal={inView ? 'true' : 'false'} className="border-t border-border">
      <div className="page-x grid gap-12 py-16 md:grid-cols-[1.5fr_1fr_1fr]">
        <div className="reveal-footer" style={cssVars({ '--i': 0 })}>
          <a href="#inicio" className="brand-link inline-flex items-center gap-2.5">
            <BrandMark />
            <span className="text-[15px] font-semibold tracking-[-0.02em]">{profile.nomeCurto}</span>
          </a>
          <p className="type-body mt-4 max-w-[380px]">
            Desenvolvedor de Software Júnior na {profile.empresa}. Backend, full stack e visão computacional.
          </p>
          <SocialLinks className="mt-6" />
        </div>

        <nav aria-label="Rodapé" className="reveal-footer" style={cssVars({ '--i': 1 })}>
          <p className="type-eyebrow text-muted">Navegação</p>
          <ul className="mt-4 space-y-2.5">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className="text-sm text-text-2 transition-colors hover:text-text">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="reveal-footer" style={cssVars({ '--i': 2 })}>
          <p className="type-eyebrow text-muted">Contato</p>
          <ul className="mt-4 space-y-2.5 text-sm text-text-2">
            <li>
              <a href={`mailto:${profile.email}`} className="break-all transition-colors hover:text-text">
                {profile.email}
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-text">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-text">
                GitHub · @{profile.githubUser}
              </a>
            </li>
            <li className="text-muted">{profile.localizacao}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="page-x flex flex-col gap-3 py-6 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {ANO} {profile.nome}.
          </p>
          <p className="flex items-center gap-2">
            <StatusDot />
            Atualmente na {profile.empresa}
          </p>
        </div>
      </div>
    </footer>
  )
}
