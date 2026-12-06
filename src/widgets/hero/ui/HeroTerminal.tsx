import { cssVars } from '@/shared/lib'

type Line = { kind: 'cmd'; text: string } | { kind: 'out'; text: string; note?: string }

/* Conteúdo: currículo 2026 (atividades na Autaza + plugin Siemens NX). */
const LINES: Line[] = [
  { kind: 'cmd', text: 'whoami' },
  { kind: 'out', text: 'pedro-lucas — Desenvolvedor de Software Júnior @ Autaza' },
  { kind: 'cmd', text: 'cat foco.txt' },
  { kind: 'out', text: 'visão computacional · treinamento de redes neurais' },
  { kind: 'out', text: 'back-end Java + Spring Boot (microsserviços) · PostgreSQL' },
  { kind: 'out', text: 'interfaces React · tempo real com WebSocket e WebRTC' },
  { kind: 'cmd', text: 'ls projetos/ --em-andamento' },
  { kind: 'out', text: 'plugin-siemens-nx/', note: '# Python + NXOpen · em desenvolvimento' },
]

/** Janela de terminal (o "app window" do hero da OpenBot). As linhas sobem uma a uma, 140ms entre elas. */
export function HeroTerminal() {
  return (
    <div className="window text-left">
      <div className="window-bar">
        <span className="window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="flex-1 text-center font-mono text-xs text-muted">pedro@autaza: ~</span>
        <span className="w-[52px]" aria-hidden="true" />
      </div>
      <div className="p-5 font-mono text-[12px] leading-[1.75] break-words whitespace-pre-wrap text-text-2 sm:p-6 sm:text-sm">
        {LINES.map((line, index) => (
          <p key={line.text} className="term-line" style={cssVars({ '--l': index })}>
            {line.kind === 'cmd' ? (
              <>
                <span className="text-accent">$</span> <span className="text-text">{line.text}</span>
              </>
            ) : (
              <>
                {line.text}
                {line.note && <span className="text-dim">{`  ${line.note}`}</span>}
              </>
            )}
          </p>
        ))}
        <p className="term-line" style={cssVars({ '--l': LINES.length })}>
          <span className="text-accent">$</span> <span className="term-cursor" aria-hidden="true" />
        </p>
      </div>
    </div>
  )
}
