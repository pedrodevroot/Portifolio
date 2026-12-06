import { ArrowRight } from 'lucide-react'
import { asset, cn } from '@/shared/lib'
import type { ProjetoAPI } from '../model/types'

type ProjectCardProps = {
  projeto: ProjetoAPI
  onOpen: (projeto: ProjetoAPI) => void
  className?: string
}

/** Card do bento de projetos. O botão "Ver case" cobre o card inteiro (stretched link) e abre o modal. */
export function ProjectCard({ projeto, onOpen, className }: ProjectCardProps) {
  const tag =
    projeto.selo ??
    (projeto.empresaParceira === 'Projeto pessoal' ? 'Pessoal' : `${projeto.semestre}º sem · ${projeto.ano}`)
  return (
    <article className={cn('card card-hover group relative flex flex-col gap-5 p-3 pb-6', className)}>
      <div className="relative aspect-[16/9] overflow-hidden rounded-[20px] bg-surface-2">
        <img
          src={asset(projeto.capa)}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover object-top transition-transform duration-500 ease-soft group-hover:scale-[1.03]"
        />
        {/* Fundo quase sólido: a capa pode ser clara ou escura, nos dois temas */}
        <span className="absolute top-3 left-3 rounded-pill border border-border bg-bg/85 px-2.5 py-1 font-mono text-[11px] font-medium text-text backdrop-blur-md">
          {tag}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 px-3">
        <ul className="flex flex-wrap gap-1.5">
          {[projeto.tipo, ...projeto.papeis].map((chip) => (
            <li key={chip} className="rounded-pill border border-border px-2.5 py-1 font-mono text-[11px] text-muted">
              {chip}
            </li>
          ))}
        </ul>
        <h3 className="type-title">{projeto.nome}</h3>
        <p className="type-body line-clamp-3">{projeto.resumo}</p>
        <button
          type="button"
          onClick={() => onOpen(projeto)}
          aria-label={`Ver case: ${projeto.nome}`}
          className="mt-auto inline-flex w-fit items-center gap-1.5 pt-1 text-sm font-semibold text-accent after:absolute after:inset-0 after:rounded-card after:content-['']"
        >
          Ver case
          <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </div>
    </article>
  )
}
