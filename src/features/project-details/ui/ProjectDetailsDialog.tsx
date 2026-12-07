import type { ReactNode } from 'react'
import { BadgeCheck, CircleAlert, CircleCheck, ExternalLink, FileText, Star, Users, Wrench } from 'lucide-react'
import { LevelBadge, type ProjetoAPI, type TextoCase } from '@/entities/project'
import { asset, cn } from '@/shared/lib'
import { ButtonLink, Dialog, Github } from '@/shared/ui'

type ProjectDetailsDialogProps = {
  projeto: ProjetoAPI | null
  onClose: () => void
}

/**
 * Case completo do projeto num modal (substitui a antiga rota /projetos/:slug):
 * problema → solução → tecnologias (tabela ou texto) → contribuições → hard skills (com o uso no projeto) → soft skills (contexto + STAR);
 * blocos vazios não aparecem.
 */
export function ProjectDetailsDialog({ projeto, onClose }: ProjectDetailsDialogProps) {
  return (
    <Dialog open={projeto !== null} onClose={onClose} labelledBy="projeto-titulo">
      {projeto && <ProjectDetails projeto={projeto} />}
    </Dialog>
  )
}

function BlockTitle({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return <h3 className="flex items-center gap-2 text-[19px] font-semibold tracking-[-0.03em]">{icon}{children}</h3>
}

/** Parágrafos e listas do case, na ordem. String sozinha = um parágrafo. */
function Texto({ texto, className }: { texto: TextoCase; className?: string }) {
  const trechos = typeof texto === 'string' ? [texto] : texto
  return (
    <div className={cn('space-y-3', className)}>
      {trechos.map((trecho, index) =>
        typeof trecho === 'string' ? (
          <p key={index} className="type-body">
            {trecho}
          </p>
        ) : (
          <ul key={index} className="type-body list-disc space-y-1.5 pl-5 marker:text-accent">
            {trecho.itens.map((item) => (
              <li key={item.texto}>
                {item.rotulo && <strong className="font-semibold text-text">{item.rotulo}: </strong>}
                {item.texto}
              </li>
            ))}
          </ul>
        ),
      )}
    </div>
  )
}

function ProjectDetails({ projeto }: { projeto: ProjetoAPI }) {
  const pessoal = projeto.empresaParceira === 'Projeto pessoal'
  const periodo = projeto.semestre && projeto.ano ? `${projeto.semestre}º semestre · ${projeto.ano}` : null
  const contexto = pessoal ? 'Projeto pessoal' : [periodo, projeto.empresaParceira].filter(Boolean).join(' · ')
  const { github, docs, demo } = projeto.links
  return (
    <article className="p-6 sm:p-10">
      <header className="pr-12">
        <p className="font-mono text-[13px] text-accent">{contexto}</p>
        <h2 id="projeto-titulo" className="mt-3 text-[clamp(30px,4vw,44px)] leading-[1.05] font-medium tracking-[-0.05em]">
          {projeto.nome}
        </h2>
        <p className="type-lead mt-3">{projeto.resumo}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {[`Tipo: ${projeto.tipo}`, ...projeto.papeis.map((papel) => `Papel: ${papel}`)].map((chip) => (
            <li key={chip} className="rounded-pill border border-border px-2.5 py-1 font-mono text-[11px] text-muted">
              {chip}
            </li>
          ))}
        </ul>
        {(github || docs || demo) && (
          <div className="mt-6 flex flex-wrap gap-2">
            {github && (
              <ButtonLink href={github} target="_blank" rel="noopener noreferrer" size="sm">
                <Github size={15} />
                GitHub
              </ButtonLink>
            )}
            {docs && (
              <ButtonLink href={docs} target="_blank" rel="noopener noreferrer" size="sm" variant="glass">
                <FileText size={15} />
                Documentação
              </ButtonLink>
            )}
            {demo && (
              <ButtonLink href={demo} target="_blank" rel="noopener noreferrer" size="sm" variant="glass">
                <ExternalLink size={15} />
                Demo
              </ButtonLink>
            )}
          </div>
        )}
      </header>

      <img
        src={asset(projeto.capa)}
        alt={`Tela do projeto ${projeto.nome}`}
        className="mt-8 aspect-[16/9] w-full rounded-[20px] border border-border bg-surface-2 object-cover"
      />

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <section className="card p-6">
          <h3 className="type-eyebrow flex items-center gap-2 text-danger">
            <CircleAlert size={15} />O problema
          </h3>
          <Texto texto={projeto.problema} className="mt-3" />
        </section>
        <section className="card p-6">
          <h3 className="type-eyebrow flex items-center gap-2 text-accent">
            <CircleCheck size={15} />A solução
          </h3>
          <Texto texto={projeto.solucao} className="mt-3" />
        </section>
      </div>

      {projeto.tecnologias.length > 0 && (
        <section className="mt-10">
          <BlockTitle icon={<Wrench size={18} className="text-accent" />}>Tecnologias utilizadas</BlockTitle>
          <div className="mt-4 overflow-hidden rounded-2xl border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface text-muted">
                <tr>
                  <th scope="col" className="p-3 font-semibold">
                    Tecnologia
                  </th>
                  <th scope="col" className="p-3 font-semibold">
                    Finalidade
                  </th>
                  <th scope="col" className="hidden p-3 font-semibold sm:table-cell">
                    Onde foi usada
                  </th>
                </tr>
              </thead>
              <tbody>
                {projeto.tecnologias.map((tecnologia) => (
                  <tr key={tecnologia.nome} className="border-t border-border align-top">
                    <td className="p-3 font-mono font-semibold whitespace-nowrap text-accent">{tecnologia.nome}</td>
                    <td className="p-3 text-text-2">
                      {tecnologia.finalidade}
                      <span className="mt-1 block text-xs text-muted sm:hidden">{tecnologia.onde}</span>
                    </td>
                    <td className="hidden p-3 text-text-2 sm:table-cell">{tecnologia.onde}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {projeto.tecnologiasTexto && (
        <section className="mt-10">
          <BlockTitle icon={<Wrench size={18} className="text-accent" />}>{projeto.tecnologiasTexto.titulo}</BlockTitle>
          <Texto texto={projeto.tecnologiasTexto.trechos} className="mt-4" />
        </section>
      )}

      {projeto.contribuicoes.length > 0 && (
        <section className="mt-10 rounded-[22px] border border-accent/30 bg-accent/[0.06] p-6">
          <BlockTitle icon={<Star size={18} className="text-accent" />}>Minhas contribuições</BlockTitle>
          <p className="mt-1 text-sm text-muted">
            Papel: <strong className="font-semibold text-text">{projeto.papeis.join(' + ')}</strong>
          </p>
          <ul className="mt-4 space-y-3">
            {projeto.contribuicoes.map((contribuicao) => (
              <li key={contribuicao} className="type-body flex gap-3">
                <CircleCheck size={17} className="mt-[3px] shrink-0 text-accent" />
                {contribuicao}
              </li>
            ))}
          </ul>
        </section>
      )}

      {projeto.hardSkills.length > 0 && (
        <section className="mt-10">
          <BlockTitle icon={<BadgeCheck size={18} className="text-accent" />}>Hard skills do projeto</BlockTitle>
          <ul className="mt-4 grid gap-3 md:grid-cols-2">
            {projeto.hardSkills.map((skill) => (
              <li key={skill.tech} className="card p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[13px] font-semibold">{skill.tech}</span>
                  <LevelBadge nivel={skill.nivel} />
                </div>
                <p className="mt-2 text-sm text-text-2">{skill.uso}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {projeto.softSkills.length > 0 && (
        <section className="mt-10">
          <BlockTitle icon={<Users size={18} className="text-accent" />}>Soft skills (Contexto → Situação → Ação → Resultado)</BlockTitle>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {projeto.softSkills.map((star) => (
              <div key={star.competencia} className="card p-6">
                <h4 className="font-semibold tracking-[-0.01em]">{star.competencia}</h4>
                <dl className="mt-3 space-y-3 text-sm">
                  <div>
                    <dt className="type-eyebrow text-muted">Contexto</dt>
                    <dd className="mt-1 text-text-2">{star.contexto}</dd>
                  </div>
                  <div>
                    <dt className="type-eyebrow text-muted">Situação</dt>
                    <dd className="mt-1 text-text-2">{star.situacao}</dd>
                  </div>
                  <div>
                    <dt className="type-eyebrow text-muted">Ação</dt>
                    <dd className="mt-1 text-text-2">{star.acao}</dd>
                  </div>
                  <div>
                    <dt className="type-eyebrow text-accent">Resultado</dt>
                    <dd className="mt-1 text-text">{star.resultado}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
  )
}
