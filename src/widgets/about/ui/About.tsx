import { Briefcase, GraduationCap, Languages, ScanEye, type LucideIcon } from 'lucide-react'
import { formacoes } from '@/entities/education'
import { profile } from '@/entities/profile'
import { cssVars } from '@/shared/lib'
import { Section, SectionHeading } from '@/shared/ui'

const graduacao = formacoes[0]

const FACTS: { icon: LucideIcon; label: string; text: string }[] = [
  { icon: Briefcase, label: 'Hoje', text: `Dev júnior na ${profile.empresa} desde ${profile.desde}` },
  { icon: ScanEye, label: 'Foco', text: 'Visão computacional e redes neurais' },
  { icon: GraduationCap, label: 'Formação', text: `DSM na FATEC São José dos Campos (${graduacao.periodo})` },
  {
    icon: Languages,
    label: 'Idiomas',
    text: profile.idiomas.map(({ idioma, nivel }) => `${idioma} ${nivel.toLowerCase()}`).join(' · '),
  },
]

/** Sobre: título revelado palavra a palavra + 4 cards de fatos que entram em sequência. */
export function About() {
  return (
    <Section id="sobre" labelledBy="sobre-titulo" className="page-x">
      <SectionHeading
        id="sobre-titulo"
        eyebrow="Sobre"
        title="Backend e full stack com boa arquitetura."
        lead={profile.objetivo}
        words
      />
      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FACTS.map(({ icon: Icon, label, text }, index) => (
          <li key={label} className="reveal card p-6" style={cssVars({ '--i': index + 4 })}>
            <span className="grid size-10 place-items-center rounded-2xl bg-accent/10 text-accent">
              <Icon size={18} aria-hidden="true" />
            </span>
            <p className="type-eyebrow mt-5 text-muted">{label}</p>
            <p className="mt-2 text-[17px] leading-snug font-medium tracking-[-0.02em] text-text">{text}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
