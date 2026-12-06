import { CircleCheck, ScanEye } from 'lucide-react'
import { experiencias } from '@/entities/experience'
import { AUTAZA_STACK, TECH_CATEGORIES } from '@/shared/config'
import { cssVars } from '@/shared/lib'
import { Section, SectionHeading, TechPill } from '@/shared/ui'

/* Stack da Autaza agrupada por categoria (só as categorias que têm algo da Autaza). */
const AUTAZA_GROUPS = TECH_CATEGORIES.map((category) => ({
  ...category,
  techs: AUTAZA_STACK.filter((tech) => tech.category === category.id),
})).filter((group) => group.techs.length > 0)

/**
 * Experiência: linha do tempo (trilho que se preenche, faísca descendo, pontos que "estouram")
 * + card verde com TODA a stack usada na Autaza.
 */
export function Experience() {
  return (
    <Section id="experiencia" labelledBy="experiencia-titulo" className="page-x">
      <SectionHeading
        id="experiencia-titulo"
        align="left"
        eyebrow="Experiência"
        title="Dev júnior na Autaza."
        lead="Python, visão computacional, treinamento de redes neurais e automações — desde abril de 2026."
      />

      <div className="mt-14 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-6">
        <div className="timeline">
          <span className="timeline-rail" aria-hidden="true" />
          <span className="timeline-spark" aria-hidden="true" />
          <ol>
            {experiencias.map((exp, index) => (
              <li key={exp.id} className="timeline-item reveal pb-12 last:pb-0" style={cssVars({ '--i': index + 1 })}>
                <span className="timeline-dot" aria-hidden="true" style={cssVars({ '--i': index })} />
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="type-title">{exp.empresa}</h3>
                  {exp.atual && (
                    <span className="spin-border glass rounded-pill px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.08em] text-accent uppercase">
                      Atual
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-muted">
                  {exp.cargo} · {exp.periodo}
                </p>
                {exp.foco && (
                  <p className="mt-4 inline-flex items-center gap-1.5 rounded-pill bg-accent/10 px-3 py-1 text-[13px] font-medium text-accent">
                    <ScanEye size={14} aria-hidden="true" />
                    Foco: {exp.foco}
                  </p>
                )}
                <ul className="mt-5 space-y-2.5">
                  {exp.atividades.map((atividade) => (
                    <li key={atividade} className="type-body flex gap-3">
                      <CircleCheck size={17} className="mt-[3px] shrink-0 text-accent" aria-hidden="true" />
                      {atividade}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>

        <aside
          aria-labelledby="stack-autaza-titulo"
          className="reveal rounded-card bg-accent p-7 text-on-accent sm:p-8 lg:sticky lg:top-28"
          style={cssVars({ '--i': 2 })}
        >
          <p className="type-eyebrow opacity-80">
            Autaza · {AUTAZA_STACK.length} tecnologias
          </p>
          <h3 id="stack-autaza-titulo" className="type-title mt-3">
            Stack que usamos na Autaza
          </h3>
          <div className="mt-6 space-y-5">
            {AUTAZA_GROUPS.map((group) => (
              <div key={group.id}>
                <p className="text-[12px] font-semibold opacity-75">{group.label}</p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {group.techs.map((tech) => (
                    <li key={tech.id}>
                      <TechPill tech={tech} size="sm" onAccent />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </Section>
  )
}
