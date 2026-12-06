import { TECHS, TECH_CATEGORIES, techsByCategory } from '@/shared/config'
import { cssVars } from '@/shared/lib'
import { Marquee, Section, SectionHeading, TechPill } from '@/shared/ui'

const HALF = Math.ceil(TECHS.length / 2)
const ROW_1 = TECHS.slice(0, HALF)
const ROW_2 = TECHS.slice(HALF)
const GROUPS = TECH_CATEGORIES.map((category) => ({ ...category, techs: techsByCategory(category.id) })).filter(
  (group) => group.techs.length > 0,
)

const AutazaDot = () => <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-accent align-middle" />

/**
 * Stack com ícones: duas faixas infinitas em sentidos opostos (decorativas, aria-hidden)
 * + grade por categoria (a lista acessível). Ponto verde = usado na Autaza.
 */
export function Stack() {
  return (
    <Section id="stack" labelledBy="stack-titulo" className="overflow-x-clip">
      <div className="page-x">
        <SectionHeading
          id="stack-titulo"
          eyebrow="Stack"
          title="Ferramentas do dia a dia."
          lead={
            <>
              Linguagens, frameworks e ferramentas que uso — as marcadas com <AutazaDot /> fazem parte do meu trabalho
              atual.
            </>
          }
        />
      </div>

      <div className="reveal mt-12 space-y-3" style={cssVars({ '--i': 1 })} aria-hidden="true">
        <Marquee>
          {ROW_1.map((tech) => (
            <TechPill key={tech.id} tech={tech} />
          ))}
        </Marquee>
        <Marquee reverse>
          {ROW_2.map((tech) => (
            <TechPill key={tech.id} tech={tech} />
          ))}
        </Marquee>
      </div>

      <div className="page-x mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {GROUPS.map((group, index) => (
          <section
            key={group.id}
            aria-labelledby={`stack-${group.id}`}
            className="reveal card p-6"
            style={cssVars({ '--i': (index % 3) + 2 })}
          >
            <h3 id={`stack-${group.id}`} className="flex items-baseline justify-between gap-3 text-[15px] font-semibold">
              {group.label}
              <span className="font-mono text-xs font-normal text-dim">{group.techs.length}</span>
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.techs.map((tech) => (
                <li key={tech.id}>
                  <TechPill tech={tech} size="sm" showAutaza />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <p className="page-x mt-6 flex items-center gap-2 text-sm text-muted">
        <AutazaDot />
        Usado na Autaza
      </p>
    </Section>
  )
}
