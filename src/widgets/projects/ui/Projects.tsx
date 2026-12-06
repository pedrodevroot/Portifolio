import { useState } from 'react'
import { ProjectDetailsDialog } from '@/features/project-details'
import { ProjectCard, projetos, type ProjetoAPI } from '@/entities/project'
import { cssVars } from '@/shared/lib'
import { Section, SectionHeading } from '@/shared/ui'

/**
 * Projetos acadêmicos numa grade uniforme (3 colunas no desktop, 2 no tablet, 1 no celular);
 * "Ver case" abre o case completo em modal (sem trocar de página).
 */
export function Projects() {
  const [aberto, setAberto] = useState<ProjetoAPI | null>(null)

  return (
    <Section id="projetos" labelledBy="projetos-titulo" className="page-x">
      <SectionHeading
        id="projetos-titulo"
        eyebrow="Projetos"
        title="Projetos acadêmicos."
        lead="Cases da FATEC: o problema, a solução e as minhas contribuições."
      />

      <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projetos.map((projeto, index) => (
          <li key={projeto.slug} className="reveal flex" style={cssVars({ '--i': index + 1 })}>
            <ProjectCard projeto={projeto} onOpen={setAberto} className="w-full" />
          </li>
        ))}
      </ul>

      <ProjectDetailsDialog projeto={aberto} onClose={() => setAberto(null)} />
    </Section>
  )
}
