import type { ReactNode } from 'react'
import { Award, BookOpen, CalendarDays, ExternalLink, FileText, GraduationCap, Languages, type LucideIcon } from 'lucide-react'
import { certificados, eventos, formacoes, producoes } from '@/entities/education'
import { profile } from '@/entities/profile'
import { asset, cn, cssVars } from '@/shared/lib'
import { Section, SectionHeading, StatusDot } from '@/shared/ui'

function BentoCard({
  icon: Icon,
  title,
  index,
  className,
  children,
}: {
  icon: LucideIcon
  title: string
  index: number
  className?: string
  children: ReactNode
}) {
  return (
    <article className={cn('reveal card p-7', className)} style={cssVars({ '--i': index })}>
      <h3 className="flex items-center gap-2.5 text-[15px] font-semibold">
        <span className="grid size-8 place-items-center rounded-xl bg-accent/10 text-accent">
          <Icon size={16} aria-hidden="true" />
        </span>
        {title}
      </h3>
      <div className="mt-6">{children}</div>
    </article>
  )
}

/** Formação e trajetória em bento: formação, idiomas, certificados, eventos e produções acadêmicas. */
export function Education() {
  return (
    <Section id="formacao" labelledBy="formacao-titulo" className="page-x">
      <SectionHeading
        id="formacao-titulo"
        eyebrow="Formação"
        title="Formação e trajetória."
        lead="Da ETEC à FATEC — e o que construí pelo caminho."
      />

      <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
        <BentoCard icon={GraduationCap} title="Formação acadêmica" index={1} className="md:col-span-2 lg:col-span-7">
          <ol className="divide-y divide-border">
            {formacoes.map((formacao) => (
              <li
                key={formacao.curso}
                className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2 py-4 first:pt-0 last:pb-0"
              >
                <div>
                  <p className="font-semibold tracking-[-0.01em]">{formacao.curso}</p>
                  <p className="mt-0.5 text-sm text-muted">{formacao.instituicao}</p>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className="font-mono text-text-2">{formacao.periodo}</span>
                  {formacao.status === 'Em andamento' ? (
                    <span className="inline-flex items-center gap-1.5 rounded-pill bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">
                      <StatusDot />
                      Em andamento
                    </span>
                  ) : (
                    <span className="rounded-pill border border-border px-2.5 py-0.5 text-xs text-muted">Concluído</span>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </BentoCard>

        <BentoCard icon={Languages} title="Idiomas" index={2} className="lg:col-span-5">
          <ul className="space-y-3">
            {profile.idiomas.map(({ idioma, nivel }) => (
              <li
                key={idioma}
                className="flex items-center justify-between rounded-2xl border border-border bg-bg px-4 py-3"
              >
                <span className="font-medium">{idioma}</span>
                <span className="text-sm text-muted">{nivel}</span>
              </li>
            ))}
          </ul>
        </BentoCard>

        <BentoCard icon={Award} title="Certificados" index={3} className="lg:col-span-4">
          <ul className="space-y-4">
            {certificados.map((certificado) => (
              <li key={certificado.nome}>
                <p className="font-medium">{certificado.nome}</p>
                <p className="mt-0.5 text-sm text-muted">
                  {certificado.instituicao} · {certificado.ano}
                  {certificado.cargaHoraria && ` · ${certificado.cargaHoraria}`}
                </p>
                {certificado.arquivo && (
                  <a
                    href={asset(certificado.arquivo)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                  >
                    <FileText size={14} aria-hidden="true" />
                    Ver certificado
                  </a>
                )}
              </li>
            ))}
          </ul>
        </BentoCard>

        <BentoCard icon={CalendarDays} title="Eventos" index={4} className="lg:col-span-4">
          <ul className="space-y-4">
            {eventos.map((evento) => (
              <li key={evento.nome}>
                <p className="font-medium">{evento.nome}</p>
                <p className="mt-0.5 font-mono text-xs text-accent">
                  {evento.tipo} · {evento.ano}
                </p>
                <p className="mt-1.5 text-sm text-text-2">{evento.descricao}</p>
              </li>
            ))}
          </ul>
        </BentoCard>

        <BentoCard icon={BookOpen} title="Produções acadêmicas" index={5} className="lg:col-span-4">
          <ul className="space-y-4">
            {producoes.map((producao) => (
              <li key={producao.titulo}>
                <p className="font-medium">
                  {producao.link ? (
                    <a
                      href={producao.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-accent"
                    >
                      {producao.titulo}
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  ) : (
                    producao.titulo
                  )}
                </p>
                <p className="mt-0.5 font-mono text-xs text-accent">
                  {producao.tipo} · {producao.ano}
                </p>
                <p className="mt-1.5 text-sm text-text-2">{producao.resumo}</p>
              </li>
            ))}
          </ul>
        </BentoCard>
      </div>
    </Section>
  )
}
