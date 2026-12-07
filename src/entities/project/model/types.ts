/* Tipos dos projetos (acadêmicos e profissionais). Base: o antigo src/types.ts (método Fatec). */
export type NivelProf = 'Ouvi falar' | 'Com ajuda' | 'Com autonomia' | 'Posso ensinar'

export type PapelProjeto = 'Desenvolvedor' | 'Scrum Master' | 'Product Owner'

export interface Tecnologia {
  nome: string
  finalidade: string
  onde: string
}

/** Hard skill descrita no projeto: o que foi feito com ela, não só o nome. */
export interface HardSkill {
  tech: string
  nivel: NivelProf
  /** Como a tecnologia foi usada neste projeto. */
  uso: string
}

/** Soft skill no formato STAR, precedida do contexto (as circunstâncias em que ela foi desenvolvida). */
export interface SoftSkillStar {
  competencia: string
  contexto: string
  situacao: string
  acao: string
  resultado: string
}

/** Item de lista do case; `rotulo` aparece em negrito antes do texto (ex.: "Backend: ..."). */
export interface ItemLista {
  rotulo?: string
  texto: string
}

/** Trecho de texto do case: parágrafo (string) ou lista com marcadores. */
export type Trecho = string | { itens: ItemLista[] }

/** Texto do case: um parágrafo (string) ou vários trechos, na ordem. */
export type TextoCase = string | Trecho[]

export interface ProjetoAPI {
  slug: string
  nome: string
  resumo: string
  /** Semestre do ano (1º = fev–jun, 2º = ago–dez). Projeto sem semestre/ano precisa de `selo`. */
  semestre?: number
  ano?: number
  empresaParceira: string
  /** Texto do selo sobre a capa do card. Sem ele: "Pessoal" ou "{semestre}º sem · {ano}". */
  selo?: string
  tipo: 'Web' | 'Mobile' | 'Desktop' | 'Bot' | 'Plugin'
  papeis: PapelProjeto[]
  capa: string
  destaque?: boolean
  problema: TextoCase
  solucao: TextoCase
  /** Tabela "Tecnologias utilizadas". Vazio = a tabela não aparece. */
  tecnologias: Tecnologia[]
  /** Tecnologias em texto (parágrafo ou lista rotulada), com título próprio, no lugar da tabela. */
  tecnologiasTexto?: { titulo: string; trechos: Trecho[] }
  /** Vazio = o bloco "Minhas contribuições" não aparece. */
  contribuicoes: string[]
  /** Autoavaliação do Pedro (método Fatec). Vazio = a seção não aparece no modal. */
  hardSkills: HardSkill[]
  /** Contexto + STAR. Vazio = a seção não aparece no modal. */
  softSkills: SoftSkillStar[]
  /** Projeto de cliente com código fechado: sem `github` (o botão não aparece). */
  links: { github?: string; docs?: string; demo?: string }
}
