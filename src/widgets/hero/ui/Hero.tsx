import type { ReactNode } from 'react'
import { Download, MessageSquare } from 'lucide-react'
import { profile } from '@/entities/profile'
import { getTech, type TechId } from '@/shared/config'
import { asset, cssVars } from '@/shared/lib'
import { ButtonLink, GlassPill, TechIcon } from '@/shared/ui'
import { HeroTerminal } from './HeroTerminal'

/** Palavra-chave em negrito com o ícone da tecnologia na frente (os dois não se separam na quebra de linha). */
function Tech({ id, children }: { id: TechId; children: ReactNode }) {
  return (
    <strong className="font-semibold whitespace-nowrap text-text">
      <TechIcon tech={getTech(id)} size={18} className="mr-1 inline align-[-0.2em]" />
      {children}
    </strong>
  )
}

/**
 * Hero da OpenBot: pílula de vidro → título gigante com a foto no meio → lead → botões → janela.
 * Cada linha entra em sequência (.hero-line + --line: 40ms entre linhas, blur 3px, 12px, 0.5s).
 */
export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-titulo"
      className="relative isolate page-x pt-[clamp(60px,8vw,112px)] pb-[72px] text-center"
    >
      <div className="hero-beam" aria-hidden="true" />

      <div className="relative z-[1] flex flex-col items-center">
        <GlassPill chip="Atual" className="hero-line" style={cssVars({ '--line': 0 })}>
          Dev júnior na {profile.empresa} · {profile.foco}
        </GlassPill>

        <h1 id="hero-titulo" className="hero-line type-hero mt-7 text-balance" style={cssVars({ '--line': 1 })}>
          Olá, eu sou{' '}
          <img
            src={asset(profile.foto)}
            alt={`Foto de ${profile.nomeCurto}`}
            width={320}
            height={320}
            className="inline-block size-[0.82em] rounded-[22%] object-cover align-[-0.1em]"
          />{' '}
          {profile.nomeCurto}
        </h1>

        <p className="hero-line type-lead mt-7 max-w-[720px]" style={cssVars({ '--line': 2 })}>
          {profile.cargo} na <strong className="font-semibold text-text">{profile.empresa}</strong>. Trabalho com{' '}
          <Tech id="visao-computacional">visão computacional</Tech> e redes neurais, back-end em <Tech id="java">Java</Tech>{' '}
          e <Tech id="spring-boot">Spring Boot</Tech> e interfaces em <Tech id="react">React</Tech> — e hoje desenvolvo um
          plugin para o <Tech id="nxopen">Siemens NX</Tech>.
        </p>

        <div className="hero-line mt-9 flex flex-wrap justify-center gap-3" style={cssVars({ '--line': 3 })}>
          <ButtonLink href={asset(profile.cv)} download={profile.cvNome}>
            <Download size={16} />
            Baixar CV
          </ButtonLink>
          <ButtonLink href="#contato" variant="glass">
            <MessageSquare size={16} />
            Contato
          </ButtonLink>
        </div>

        <div className="hero-line mt-16 w-full max-w-[880px]" style={cssVars({ '--line': 4 })}>
          <HeroTerminal />
        </div>
      </div>
    </section>
  )
}
