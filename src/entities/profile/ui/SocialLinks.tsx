import { Mail } from 'lucide-react'
import { cn } from '@/shared/lib'
import { Github, Linkedin } from '@/shared/ui'
import { profile } from '../model/profile'

const LINKS = [
  { label: 'GitHub', href: profile.github, Icon: Github, external: true },
  { label: 'LinkedIn', href: profile.linkedin, Icon: Linkedin, external: true },
  { label: 'E-mail', href: `mailto:${profile.email}`, Icon: Mail, external: false },
] as const

/** Botões redondos de 38px (rodapé da OpenBot). */
export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn('flex gap-2', className)}>
      {LINKS.map(({ label, href, Icon, external }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
            className="grid size-[38px] place-items-center rounded-pill border border-border bg-bg text-muted transition-colors hover:border-accent/50 hover:text-text"
          >
            <Icon size={16} />
          </a>
        </li>
      ))}
    </ul>
  )
}
