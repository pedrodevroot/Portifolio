import { useState } from 'react'
import { ProjectDetailsDialog } from '@/features/project-details'
import { ProjectCard, projetosProfissionais, type ProjetoAPI } from '@/entities/project'
import { cssVars } from '@/shared/lib'
import { Section, SectionHeading } from '@/shared/ui'

/* Nome da aba: provisório, escolhido pelo Pedro (ver dúvida 1 da skill ajustes-portfolio). */
const TITULO = 'Mercado de Trabalho.'

/**
 * Projetos profissionais (com cliente e pagos): plugin do Siemens NX e freelas. Mesmo card e mesmo modal dos
 * projetos acadêmicos; 3 colunas no desktop, 2 no tablet, 1 no celular.
 */
export function ProfessionalProjects() {
  const [aberto, setAberto] = useState<ProjetoAPI | null>(null)

  return (
    <Section id="projetos-profissionais" labelledBy="projetos-profissionais-titulo" className="page-x">
      <SectionHeading
        id="projetos-profissionais-titulo"
        eyebrow="Projetos"
        title={TITULO}
        lead="O plugin do Siemens NX e freelas: projetos feitos para clientes de verdade."
      />

      <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projetosProfissionais.map((projeto, index) => (
          <li key={projeto.slug} className="reveal flex" style={cssVars({ '--i': index + 1 })}>
            <ProjectCard projeto={projeto} onOpen={setAberto} className="w-full" />
          </li>
        ))}
      </ul>

      <ProjectDetailsDialog projeto={aberto} onClose={() => setAberto(null)} />
    </Section>
  )
}
