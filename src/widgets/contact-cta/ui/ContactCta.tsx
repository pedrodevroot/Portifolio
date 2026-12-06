import { Download, Mail } from 'lucide-react'
import { CopyEmailButton } from '@/features/copy-email'
import { profile } from '@/entities/profile'
import { asset, cssVars } from '@/shared/lib'
import { ButtonLink, Linkedin, Section, SectionHeading } from '@/shared/ui'

/** CTA final da OpenBot: brilho verde que sobe do rodapé (.glow-rise) + título palavra a palavra. */
export function ContactCta() {
  return (
    <Section id="contato" labelledBy="contato-titulo" className="flex min-h-[620px] items-center">
      <div className="glow" aria-hidden="true">
        <div className="glow-rise" />
      </div>

      <div className="page-x relative z-[1]">
        <SectionHeading
          id="contato-titulo"
          eyebrow="Contato"
          title="Vamos conversar?"
          lead="Fale comigo por e-mail ou LinkedIn. O currículo completo está a um clique."
          words
        />
        <div className="reveal mt-9 flex flex-wrap justify-center gap-3" style={cssVars({ '--i': 4 })}>
          <ButtonLink href={`mailto:${profile.email}`}>
            <Mail size={16} />
            Enviar e-mail
          </ButtonLink>
          <CopyEmailButton email={profile.email} />
          <ButtonLink href={profile.linkedin} target="_blank" rel="noopener noreferrer" variant="glass">
            <Linkedin size={16} />
            LinkedIn
          </ButtonLink>
          <ButtonLink href={asset(profile.cv)} download={profile.cvNome} variant="glass">
            <Download size={16} />
            Baixar CV
          </ButtonLink>
        </div>
        <p className="reveal mt-6 text-center font-mono text-[13px] text-muted" style={cssVars({ '--i': 5 })}>
          {profile.email} · {profile.localizacao}
        </p>
      </div>
    </Section>
  )
}
